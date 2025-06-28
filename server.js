require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const twilio = require('twilio');
const fs = require('fs');
const { MongoClient } = require('mongodb');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = require('twilio')(accountSid, authToken);

// Load VLE data from JSON
let vleData = {};
try {
  vleData = JSON.parse(fs.readFileSync('vle_data.json', 'utf8'));
} catch (e) {
  console.error('Could not load vle_data.json:', e);
}

// Income range midpoints for summing
const incomeRangeMid = {
  '₹0 to ₹3,000': 1500,
  '₹3,001 to ₹6,000': 4500,
  '₹6,001 to ₹9,000': 7500,
  '₹9,001 to ₹12,000': 10500,
  '₹12,001 to ₹15,000': 13500
};

// Farmer prompts (name, phone, service, income)
const farmerPrompts = [
  { text: 'Please say the farmer\'s first name after the beep.', type: 'speech' },
  { text: 'Enter the 10-digit phone number of the farmer.', type: 'dtmf', numDigits: 10 },
  { text: 'What kind of service did you provide? Press 1 for Demo, 2 for Sale, 3 for Rental, 4 for Service.', type: 'dtmf', numDigits: 1 },
  { text: 'What was the income earned from this activity? Press 1 for 0 to 3,000 rupees, 2 for 3,001 to 6,000, 3 for 6,001 to 9,000, 4 for 9,001 to 12,000, 5 for 12,001 to 15,000.', type: 'dtmf', numDigits: 1 }
];
const anotherPrompt = { text: 'Do you want to enter another farmer\'s details? Press 1 for Yes, 2 for No.', type: 'dtmf', numDigits: 1 };

// Mappings for DTMF answers
const serviceTypeMap = {
  '1': 'Demo',
  '2': 'Sale',
  '3': 'Rental',
  '4': 'Service'
};
const incomeRangeMap = {
  '1': '₹0 to ₹3,000',
  '2': '₹3,001 to ₹6,000',
  '3': '₹6,001 to ₹9,000',
  '4': '₹9,001 to ₹12,000',
  '5': '₹12,001 to ₹15,000'
};

// MongoDB setup
const mongoUri = 'mongodb+srv://Team43:CFG2025@cluster0.lpzb7ta.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';
const clientMongo = new MongoClient(mongoUri, { useNewUrlParser: true, useUnifiedTopology: true });
let db;
clientMongo.connect().then(() => {
  db = clientMongo.db('ivr_db'); // Use or create 'ivr_db'
  console.log('Connected to MongoDB');
}).catch(err => {
  console.error('MongoDB connection error:', err);
});

// Start IVR: greet and ask the first farmer's first question
app.post('/voice', (req, res) => {
  const twiml = new twilio.twiml.VoiceResponse();
  const caller = req.body.From;
  const vle = vleData[caller] || { "VLE Name": "Aadya", "Machine Details": "your machine" };
  twiml.say(`Hi, this is ${vle["VLE Name"]} with ${vle["Machine Details"]}.`);
  const gather = twiml.gather({
    input: farmerPrompts[0].type,
    timeout: 5,
    action: '/process?step=0&farmerIdx=0',
    method: 'POST'
  });
  gather.say(farmerPrompts[0].text);
  twiml.say('We didn\'t receive any input. Goodbye!');
  res.type('text/xml');
  res.send(twiml.toString());
});

// Process each answer, handle multiple farmers, and store in MongoDB
app.post('/process', async (req, res) => {
  const callerNumber = req.body.From;
  const step = parseInt(req.query.step, 10) || 0; // 0-3 for farmer prompts, 4 for anotherPrompt
  const farmerIdx = parseInt(req.query.farmerIdx, 10) || 0;
  let farmers = [];
  if (req.query.farmers) {
    farmers = JSON.parse(decodeURIComponent(req.query.farmers));
  }
  let currentFarmer = req.query.currentFarmer ? JSON.parse(decodeURIComponent(req.query.currentFarmer)) : [];

  let answer;
  if (step < 4) {
    // Farmer prompts
    const currentQ = farmerPrompts[step];
    if (currentQ.type === 'speech') {
      answer = req.body.SpeechResult || '';
    } else {
      answer = req.body.Digits || '';
      if (step === 2) answer = serviceTypeMap[answer] || answer;
      if (step === 3) answer = incomeRangeMap[answer] || answer;
    }
    currentFarmer.push(answer);
    // If not last farmer prompt, ask next
    if (step < 3) {
      const nextStep = step + 1;
      const twiml = new twilio.twiml.VoiceResponse();
      const gather = twiml.gather({
        input: farmerPrompts[nextStep].type,
        timeout: 5,
        numDigits: farmerPrompts[nextStep].numDigits,
        action: `/process?step=${nextStep}&farmerIdx=${farmerIdx}&farmers=${encodeURIComponent(JSON.stringify(farmers))}&currentFarmer=${encodeURIComponent(JSON.stringify(currentFarmer))}`,
        method: 'POST'
      });
      gather.say(farmerPrompts[nextStep].text);
      twiml.say('We didn\'t receive any input. Goodbye!');
      res.type('text/xml');
      res.send(twiml.toString());
      return;
    } else {
      // After last farmer prompt, ask if another farmer
      const twiml = new twilio.twiml.VoiceResponse();
      const gather = twiml.gather({
        input: anotherPrompt.type,
        timeout: 5,
        numDigits: anotherPrompt.numDigits,
        action: `/process?step=4&farmerIdx=${farmerIdx}&farmers=${encodeURIComponent(JSON.stringify(farmers))}&currentFarmer=${encodeURIComponent(JSON.stringify(currentFarmer))}`,
        method: 'POST'
      });
      gather.say(anotherPrompt.text);
      twiml.say('We didn\'t receive any input. Goodbye!');
      res.type('text/xml');
      res.send(twiml.toString());
      return;
    }
  } else if (step === 4) {
    // After anotherPrompt
    const another = req.body.Digits;
    // Add the just-completed farmer
    if (currentFarmer.length === 4) {
      farmers.push({
        name: currentFarmer[0],
        phone: currentFarmer[1],
        service: currentFarmer[2],
        income: currentFarmer[3]
      });
    }
    if (another === '1') {
      // Start next farmer
      const twiml = new twilio.twiml.VoiceResponse();
      const gather = twiml.gather({
        input: farmerPrompts[0].type,
        timeout: 5,
        action: `/process?step=0&farmerIdx=${farmerIdx + 1}&farmers=${encodeURIComponent(JSON.stringify(farmers))}`,
        method: 'POST'
      });
      gather.say(farmerPrompts[0].text);
      twiml.say('We didn\'t receive any input. Goodbye!');
      res.type('text/xml');
      res.send(twiml.toString());
      return;
    } else {
      // End call, store all farmers
      let totalIncome = 0;
      for (const f of farmers) {
        totalIncome += incomeRangeMid[f.income] || 0;
      }
      const vle = vleData[callerNumber] || { "VLE Name": "Aadya", "Machine Details": "your machine" };
      try {
        if (db) {
          await db.collection('ivr_responses').insertOne({
            callerNumber,
            timestamp: new Date(),
            vle,
            farmers,
            totalIncome
          });
          console.log('Response saved to MongoDB:', { callerNumber, farmers, totalIncome });
        } else {
          console.error('MongoDB not connected, could not save response');
        }
      } catch (err) {
        console.error('Error saving to MongoDB:', err);
      }
      const twiml = new twilio.twiml.VoiceResponse();
      twiml.say('Thank you. Your responses have been recorded. Goodbye!');
      res.type('text/xml');
      res.send(twiml.toString());
      return;
    }
  }
});

app.post('/call', async (req, res) => {
  try {
    const call = await client.calls.create({
      url: `${process.env.BASE_URL}/voice`,
      to: process.env.TARGET_PHONE_NUMBER,
      from: process.env.TWILIO_PHONE_NUMBER
    });
    res.json({ message: 'Call initiated', sid: call.sid });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to initiate call' });
  }
});

// Monitoring route: summary of IVR progress
app.get('/monitor', async (req, res) => {
  try {
    if (!db) return res.status(500).json({ error: 'MongoDB not connected' });
    const responses = await db.collection('ivr_responses').find({}).toArray();
    const totalCalls = responses.length;
    const totalFarmers = responses.reduce((sum, doc) => sum + (doc.farmers ? doc.farmers.length : 0), 0);
    const totalIncome = responses.reduce((sum, doc) => sum + (doc.totalIncome || 0), 0);
    res.json({
      totalCalls,
      totalFarmers,
      totalIncome
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch monitoring data', details: err.message });
  }
});

// Health check endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: 'Twilio Voice Server is running',
    endpoints: {
      voice: 'POST /voice',
      process: 'POST /process',
      call: 'POST /call'
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Voice endpoint: http://localhost:${PORT}/voice`);
  console.log(`Process endpoint: http://localhost:${PORT}/process`);
  console.log(`Call endpoint: http://localhost:${PORT}/call`);
}); 