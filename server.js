require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const twilio = require('twilio');
const fs = require('fs');
const { MongoClient } = require('mongodb');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;

// Validate Twilio credentials
if (!accountSid || !authToken) {
  console.error('Missing Twilio credentials. Please check TWILIO_ACCOUNT_SID and TWILIO_AUTH_TOKEN environment variables.');
}

const client = require('twilio')(accountSid, authToken);

// Log Twilio setup
console.log('Twilio setup:', {
  accountSid: accountSid ? 'Set' : 'Missing',
  authToken: authToken ? 'Set' : 'Missing',
  baseUrl: process.env.BASE_URL || 'Not set',
  phoneNumber: process.env.TWILIO_PHONE_NUMBER || 'Not set'
});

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

// Hindi onboarding questions (IVR) - Updated with multiple choice options and reduced count
const onboardingQuestions = [
  {
    hindi: 'कृपया अपना नाम बताएं।',
    english: 'Please tell us your name.',
    type: 'speech'
  },
  {
    hindi: 'आपकी आयु क्या है?  1 यदि आपकी आयु 18 से 25 वर्ष के बीच है,  2 यदि 26 से 35 वर्ष के बीच है,  3 यदि 36 से 45 वर्ष के बीच है,  4 यदि 46 से 55 वर्ष के बीच है,  5 यदि आपकी आयु 55 वर्ष से अधिक है',
    english: 'What is your age? Press 1 for 18 to 25 years, Press 2 for 26 to 35 years, Press 3 for 36 to 45 years, Press 4 for 46 to 55 years, Press 5 for above 55 years',
    type: 'dtmf',
    numDigits: 1
  },
  {
    hindi: 'आपकी शैक्षिक योग्यता क्या है? प्रेस 1 यदि आपकी शैक्षिक योग्यता प्राथमिक स्तर तक है, प्रेस 2 यदि आप माध्यमिक स्तर तक शिक्षित हैं, प्रेस 3 यदि आप उच्च माध्यमिक तक पढ़े हैं, प्रेस 4 यदि आप स्नातक हैं, प्रेस 5 यदि आप स्नातकोत्तर हैं',
    english: 'What is your educational qualification? Press 1 for Primary, Press 2 for Secondary, Press 3 for Higher Secondary, Press 4 for Graduate',
    type: 'dtmf',
    numDigits: 1
  },
  {
    hindi: 'आपके पास कितनी ज़मीन है? प्रेस 1 यदि आपके पास कोई ज़मीन नहीं है, प्रेस 2 यदि आपके पास 1 से 2 एकड़ ज़मीन है, प्रेस 3 यदि आपके पास 3 से 5 एकड़ ज़मीन है, प्रेस 4 यदि आपके पास 6 से 10 एकड़ ज़मीन है, प्रेस 5 यदि आपके पास 10 एकड़ से ज्यादा ज़मीन है',
    english: 'How much land do you own? Press 1 for no land, Press 2 for 1 to 2 acres, Press 3 for 3 to 5 acres, Press 4 for 6 to 10 acres, Press 5 for more than 10 acres',
    type: 'dtmf',
    numDigits: 1
  },
  {
    hindi: 'आपका लिंग क्या है? प्रेस 1 यदि आप पुरुष हैं, प्रेस 2 यदि आप महिला हैं, प्रेस 3 यदि आप अन्य हैं',
    english: 'What is your gender? Press 1 for Male, Press 2 for Female',
    type: 'dtmf',
    numDigits: 1
  },
  {
    hindi: 'आप किस राज्य से हैं? प्रेस 1 यदि आप उत्तर प्रदेश से हैं, प्रेस 2 यदि आप बिहार से हैं, प्रेस 3 यदि आप मध्य प्रदेश से हैं, प्रेस 4 यदि आप राजस्थान से हैं, प्रेस 5 यदि आप अन्य राज्य से हैं',
    english: 'Which state are you from? Press 1 for Uttar Pradesh, Press 2 for Bihar, Press 3 for Madhya Pradesh, Press 4 for Rajasthan, Press 5 for Other',
    type: 'dtmf',
    numDigits: 1
  },
  {
    hindi: 'आपकी आय का मुख्य स्रोत क्या है? प्रेस 1 यदि आपकी आय का मुख्य स्रोत कृषि और संबंधित गतिविधियां हैं, प्रेस 2 यदि आप छोटा व्यवसाय करते हैं, प्रेस 3 यदि आप मजदूरी करते हैं',
    english: 'What is your primary source of income? Press 1 for farming and allied activities, Press 2 for small business, Press 3 for wage labour',
    type: 'dtmf',
    numDigits: 1
  },
  {
    hindi: 'आपकी श्रेणी क्या है? प्रेस 1 यदि आप इलेक्ट्रिशियन हैं, प्रेस 2 यदि आप मैकेनिक हैं, प्रेस 3 यदि आपके पास पूर्व अनुभव है, प्रेस 4 यदि आप लौटे हुए प्रवासी हैं, प्रेस 5 यदि आपने ITI या डिप्लोमा किया है, प्रेस 6 यदि आप अन्य श्रेणी में आते हैं',
    english: 'What is your category? Press 1 for Electrician, Press 2 for Mechanic, Press 3 for Past experience, Press 4 for Return migrant, Press 5 for ITI/Diploma, Press 6 for Other',
    type: 'dtmf',
    numDigits: 1
  },
  {
    hindi: 'क्या आपके पास कार्यशाला के लिए जगह है? प्रेस 1 यदि आपके पास जगह है, प्रेस 2 यदि आपके पास जगह नहीं है',
    english: 'Do you have space for a workshop? Press 1 for Yes, Press 2 for No',
    type: 'dtmf',
    numDigits: 1
  },
  {
    hindi: 'क्या आप यात्रा के लिए तैयार हैं? प्रेस 1 यदि आप यात्रा करने के लिए तैयार हैं, प्रेस 2 यदि आप यात्रा नहीं करना चाहते हैं',
    english: 'Are you willing to travel? Press 1 for Yes, Press 2 for No',
    type: 'dtmf',
    numDigits: 1
  },
  {
    hindi: 'क्या आपके पास मैकेनिकल या इलेक्ट्रिकल का अनुभव है? प्रेस 1 यदि आपके पास मैकेनिकल का अनुभव है, प्रेस 2 यदि आपके पास इलेक्ट्रिकल का अनुभव है, प्रेस 3 यदि आपके पास दोनों का अनुभव है, प्रेस 4 यदि आपके पास कोई अनुभव नहीं है',
    english: 'Do you have mechanical or electrical experience? Press 1 for Mechanical, Press 2 for Electrical, Press 3 for Both, Press 4 for None',
    type: 'dtmf',
    numDigits: 1
  },
  {
    hindi: 'आप किस क्षेत्र में रुचि रखते हैं? प्रेस 1 यदि आप बिक्री के लिए रुचि रखते हैं, प्रेस 2 यदि आप सेवा के लिए रुचि रखते हैं, प्रेस 3 यदि आप कस्टमाइज के लिए रुचि रखते हैं, प्रेस 4 यदि आप कस्टम हायरिंग के लिए रुचि रखते हैं',
    english: 'Which area are you interested in? Press 1 for Sales, Press 2 for Service, Press 3 for Customize, Press 4 for Custom hiring',
    type: 'dtmf',
    numDigits: 1
  },
  {
    hindi: 'कौन सा उपकरण या मशीनरी खरीदना चाहते हैं? प्रेस 1 यदि आप ट्रैक्टर खरीदना चाहते हैं, प्रेस 2 यदि आप पंप सेट खरीदना चाहते हैं, प्रेस 3 यदि आप थ्रेशर खरीदना चाहते हैं, प्रेस 4 यदि आप अन्य उपकरण खरीदना चाहते हैं',
    english: 'Which equipment or machinery do you want to purchase? Press 1 for Tractor, Press 2 for Pump set, Press 3 for Thresher, Press 4 for Other',
    type: 'dtmf',
    numDigits: 1
  }
];

// Mappings for DTMF answersf
const ageMap = {
  '1': '18-25 years',
  '2': '26-35 years', 
  '3': '36-45 years',
  '4': '46-55 years',
  '5': 'Above 55 years'
};

const educationMap = {
  '1': 'Primary',
  '2': 'Secondary',
  '3': 'Higher Secondary',
  '4': 'Graduate',
  '5': 'Post Graduate'
};

const landMap = {
  '1': 'No land',
  '2': '1-2 acres',
  '3': '3-5 acres',
  '4': '6-10 acres',
  '5': 'More than 10 acres'
};

const genderMap = {
  '1': 'Male',
  '2': 'Female',
  '3': 'Other'
};

const stateMap = {
  '1': 'Uttar Pradesh',
  '2': 'Bihar',
  '3': 'Madhya Pradesh',
  '4': 'Rajasthan',
  '5': 'Other'
};

const incomeSourceMap = {
  '1': 'Farming and allied activities',
  '2': 'Small business',
  '3': 'Wage labour'
};

const categoryMap = {
  '1': 'Electrician',
  '2': 'Mechanic',
  '3': 'Past experience',
  '4': 'Return migrant',
  '5': 'ITI/Diploma',
  '6': 'Other'
};

const yesNoMap = {
  '1': 'Yes',
  '2': 'No'
};

const experienceMap = {
  '1': 'Mechanical',
  '2': 'Electrical',
  '3': 'Both',
  '4': 'None'
};

const interestMap = {
  '1': 'Sales',
  '2': 'Service',
  '3': 'Customize',
  '4': 'Custom hiring'
};

const equipmentMap = {
  '1': 'Tractor',
  '2': 'Pump set',
  '3': 'Thresher',
  '4': 'Other'
};

// VLE Evaluation Criteria and Scoring System
const vleEvaluationCriteria = {
  // Age criteria (prefer 18-45 age group)
  age: {
    '18-25 years': 8,
    '26-35 years': 10,
    '36-45 years': 8,
    '46-55 years': 6,
    'Above 55 years': 4
  },
  
  // Education criteria (prefer higher education)
  education: {
    'Primary': 4,
    'Secondary': 6,
    'Higher Secondary': 8,
    'Graduate': 10,
    'Post Graduate': 10
  },
  
  // Land ownership (prefer some land ownership)
  land: {
    'No land': 3,
    '1-2 acres': 6,
    '3-5 acres': 8,
    '6-10 acres': 9,
    'More than 10 acres': 10
  },
  
  // Category criteria (prefer technical background)
  category: {
    'Electrician': 10,
    'Mechanic': 10,
    'Past experience': 8,
    'Return migrant': 7,
    'ITI/Diploma': 9,
    'Other': 5
  },
  
  // Workshop space (critical requirement)
  workshopSpace: {
    'Yes': 10,
    'No': 0
  },
  
  // Travel willingness (important for VLE role)
  travelWillingness: {
    'Yes': 10,
    'No': 3
  },
  
  // Experience criteria (prefer technical experience)
  experience: {
    'Mechanical': 8,
    'Electrical': 8,
    'Both': 10,
    'None': 2
  },
  
  // Interest area (prefer service-oriented)
  interestArea: {
    'Sales': 7,
    'Service': 10,
    'Customize': 8,
    'Custom hiring': 9
  }
};

// VLE Evaluation function
function evaluateVLE(answers) {
  let totalScore = 0;
  let maxPossibleScore = 0;
  const evaluation = {
    scores: {},
    totalScore: 0,
    maxScore: 0,
    percentage: 0,
    status: 'rejected',
    feedback: []
  };

  // Evaluate each answer based on criteria
  if (answers.length >= 13) {
    // Age evaluation (index 1)
    const ageScore = vleEvaluationCriteria.age[answers[1]] || 0;
    evaluation.scores.age = { value: answers[1], score: ageScore, max: 10 };
    totalScore += ageScore;
    maxPossibleScore += 10;

    // Education evaluation (index 2)
    const educationScore = vleEvaluationCriteria.education[answers[2]] || 0;
    evaluation.scores.education = { value: answers[2], score: educationScore, max: 10 };
    totalScore += educationScore;
    maxPossibleScore += 10;

    // Land evaluation (index 3)
    const landScore = vleEvaluationCriteria.land[answers[3]] || 0;
    evaluation.scores.land = { value: answers[3], score: landScore, max: 10 };
    totalScore += landScore;
    maxPossibleScore += 10;

    // Category evaluation (index 7)
    const categoryScore = vleEvaluationCriteria.category[answers[7]] || 0;
    evaluation.scores.category = { value: answers[7], score: categoryScore, max: 10 };
    totalScore += categoryScore;
    maxPossibleScore += 10;

    // Workshop space evaluation (index 8)
    const workshopScore = vleEvaluationCriteria.workshopSpace[answers[8]] || 0;
    evaluation.scores.workshopSpace = { value: answers[8], score: workshopScore, max: 10 };
    totalScore += workshopScore;
    maxPossibleScore += 10;

    // Travel willingness evaluation (index 9)
    const travelScore = vleEvaluationCriteria.travelWillingness[answers[9]] || 0;
    evaluation.scores.travelWillingness = { value: answers[9], score: travelScore, max: 10 };
    totalScore += travelScore;
    maxPossibleScore += 10;

    // Experience evaluation (index 10)
    const experienceScore = vleEvaluationCriteria.experience[answers[10]] || 0;
    evaluation.scores.experience = { value: answers[10], score: experienceScore, max: 10 };
    totalScore += experienceScore;
    maxPossibleScore += 10;

    // Interest area evaluation (index 11)
    const interestScore = vleEvaluationCriteria.interestArea[answers[11]] || 0;
    evaluation.scores.interestArea = { value: answers[11], score: interestScore, max: 10 };
    totalScore += interestScore;
    maxPossibleScore += 10;
  }

  evaluation.totalScore = totalScore;
  evaluation.maxScore = maxPossibleScore;
  evaluation.percentage = maxPossibleScore > 0 ? Math.round((totalScore / maxPossibleScore) * 100) : 0;

  // Determine acceptance criteria
  const acceptanceThreshold = 70; // 70% score required
  const criticalCriteria = ['workshopSpace', 'travelWillingness'];
  
  // Check if critical criteria are met
  const criticalCriteriaMet = criticalCriteria.every(criteria => {
    const score = evaluation.scores[criteria];
    return score && score.score >= 5; // At least 5/10 for critical criteria
  });

  // Determine status
  if (evaluation.percentage >= acceptanceThreshold && criticalCriteriaMet) {
    evaluation.status = 'accepted';
    evaluation.feedback.push('Congratulations! You meet the VLE criteria.');
  } else {
    evaluation.status = 'rejected';
    if (evaluation.percentage < acceptanceThreshold) {
      evaluation.feedback.push(`Your overall score (${evaluation.percentage}%) is below the required threshold (${acceptanceThreshold}%).`);
    }
    if (!criticalCriteriaMet) {
      evaluation.feedback.push('You do not meet critical requirements (workshop space or travel willingness).');
    }
  }

  // Add specific feedback based on scores
  Object.entries(evaluation.scores).forEach(([criteria, data]) => {
    if (data.score < 5) {
      evaluation.feedback.push(`Consider improving your ${criteria.replace(/([A-Z])/g, ' $1').toLowerCase()}.`);
    }
  });

  return evaluation;
}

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
  try {
    console.log('Voice endpoint called with body:', req.body);
    
    const twiml = new twilio.twiml.VoiceResponse();
    const caller = req.body.From;
    const vle = vleData[caller] || { "VLE Name": "Aadya", "Machine Details": "your machine" };
    
    console.log('VLE data for caller:', caller, vle);
    console.log('Farmer prompts available:', farmerPrompts.length);
    
    twiml.say(`Hi, this is ${vle["VLE Name"]} with ${vle["Machine Details"]}.`);
    
    if (!farmerPrompts || !farmerPrompts[0]) {
      console.error('Farmer prompts not available');
      twiml.say('System error: Prompts not configured. Please contact support.');
      res.type('text/xml');
      res.send(twiml.toString());
      return;
    }
    
    const gather = twiml.gather({
      input: farmerPrompts[0].type,
      timeout: 5,
      action: '/process?step=0&farmerIdx=0',
      method: 'POST'
    });
    gather.say(farmerPrompts[0].text);
    twiml.say('We didn\'t receive any input. Goodbye!');
    
    const twimlString = twiml.toString();
    console.log('Generated TwiML:', twimlString);
    
    res.type('text/xml');
    res.send(twimlString);
  } catch (error) {
    console.error('Error in voice endpoint:', error);
    
    // Send a simple error response
    const twiml = new twilio.twiml.VoiceResponse();
    twiml.say('An error occurred. Please try again later. Goodbye.');
    res.type('text/xml');
    res.send(twiml.toString());
  }
});

// Process each answer, handle multiple farmers, and store in MongoDB
app.post('/process', async (req, res) => {
  try {
    console.log('Process endpoint called with body:', req.body);
    console.log('Process endpoint called with query:', req.query);
    
    const callerNumber = req.body.From;
    const step = parseInt(req.query.step, 10) || 0; // 0-3 for farmer prompts, 4 for anotherPrompt
    const farmerIdx = parseInt(req.query.farmerIdx, 10) || 0;
    let farmers = [];
    if (req.query.farmers) {
      farmers = JSON.parse(decodeURIComponent(req.query.farmers));
    }
    let currentFarmer = req.query.currentFarmer ? JSON.parse(decodeURIComponent(req.query.currentFarmer)) : [];

    console.log('Processing step:', step, 'for caller:', callerNumber);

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
  } catch (error) {
    console.error('Error in process endpoint:', error);
    
    // Send a simple error response
    const twiml = new twilio.twiml.VoiceResponse();
    twiml.say('An error occurred while processing your response. Please try again later. Goodbye.');
    res.type('text/xml');
    res.send(twiml.toString());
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
    },
    environment: {
      baseUrl: process.env.BASE_URL || 'Not set',
      twilioPhone: process.env.TWILIO_PHONE_NUMBER || 'Not set',
      accountSid: process.env.TWILIO_ACCOUNT_SID ? 'Set' : 'Not set',
      authToken: process.env.TWILIO_AUTH_TOKEN ? 'Set' : 'Not set'
    }
  });
});

// Test environment endpoint
app.get('/test-env', (req, res) => {
  res.json({
    BASE_URL: process.env.BASE_URL || 'Not set',
    TWILIO_PHONE_NUMBER: process.env.TWILIO_PHONE_NUMBER || 'Not set',
    TWILIO_ACCOUNT_SID: process.env.TWILIO_ACCOUNT_SID ? 'Set' : 'Not set',
    TWILIO_AUTH_TOKEN: process.env.TWILIO_AUTH_TOKEN ? 'Set' : 'Not set',
    PORT: process.env.PORT || 3000,
    webhookUrl: `${process.env.BASE_URL || 'http://localhost:3000'}/voice`
  });
});

// Farmer registration route - Updated
app.post('/api/register-farmer', async (req, res) => {
  const { name, phone, village, district, state, organization } = req.body;
  
  if (!phone || !name) {
    return res.status(400).json({ error: 'Name and phone number are required' });
  }

  // Validate phone number format
  if (!/^[0-9]{10}$/.test(phone)) {
    return res.status(400).json({ error: 'Please provide a valid 10-digit phone number' });
  }

  try {
    // Save registration to DB
    if (db) {
      await db.collection('farmer_registrations').insertOne({ 
        name, 
        phone, 
        village,
        district,
        state,
        organization,
        status: 'pending',
        timestamp: new Date() 
      });
      // Immediately add to onboarded_vles with status 'pending'
      await db.collection('onboarded_vles').insertOne({
        phone: '+91' + phone,
        name,
        village,
        district,
        state,
        organization,
        status: 'pending',
        timestamp: new Date(),
        evaluation: null,
        answers: [],
        questionCount: 0
      });
      console.log('VLE registered and added to onboarded_vles (pending):', { name, phone });
    } else {
      console.error('DB not connected during registration');
    }

    // Re-enable Twilio call
    const call = await client.calls.create({
      url: `${process.env.BASE_URL}/twilio/onboard`,
      to: `+91${phone}`,
      from: process.env.TWILIO_PHONE_NUMBER
    });
    console.log(`Call initiated to ${phone} with SID: ${call.sid}`);
    
    res.json({ 
      message: 'Farmer registration successful and IVR call initiated',
      callSid: call.sid,
      phone: phone
    });
  } catch (err) {
    console.error('Error in farmer registration:', err);
    res.status(500).json({ 
      error: 'Failed to register farmer or initiate call', 
      details: err.message 
    });
  }
});

// Add language selection prompt
const languagePrompt = {
  english: "Press 1 for English. Press 2 for Hindi.",
  hindi: "अंग्रेजी के लिए 1 दबाएं। हिंदी के लिए 2 दबाएं।",
  type: "dtmf",
  numDigits: 1
};

// Update /twilio/onboard route
app.post('/twilio/onboard', async (req, res) => {
  const twiml = new twilio.twiml.VoiceResponse();
  try {
    let questionIdx = parseInt(req.query.q, 10) || 0;
    let answers = [];
    let language = 'english'; // default

    if (req.query.answers) {
      answers = JSON.parse(decodeURIComponent(req.query.answers));
    }

    // Language selection step
    if (questionIdx === 0) {
      // If language already chosen, move to next question
      if (answers.length === 0 && req.body.Digits) {
        language = req.body.Digits === '2' ? 'hindi' : 'english';
        answers.push(language);
        questionIdx++;
      }
    } else {
      language = answers[0]; // first answer is language
    }

    // If still at language selection, prompt for it
    if (answers.length === 0) {
      const gather = twiml.gather({
        input: 'dtmf',
        numDigits: 1,
        timeout: 10,
        action: `/twilio/onboard?q=0&answers=${encodeURIComponent(JSON.stringify(answers))}`,
        method: 'POST'
      });
      gather.say(languagePrompt.english, { language: 'en-US' });
      gather.say(languagePrompt.hindi, { language: 'hi-IN' });
      res.type('text/xml');
      res.send(twiml.toString());
      return;
    }

    // Now ask onboarding questions in the selected language
    const onboardingIdx = questionIdx - 1; // because language is at idx 0
    if (onboardingIdx < onboardingQuestions.length) {
      const currentQuestion = onboardingQuestions[onboardingIdx];
      // Get answer from previous question and map it if it's DTMF
      let answer = req.body.SpeechResult || req.body.Digits || '';
      if (onboardingIdx > 0 && answer) {
        if (currentQuestion.type === 'dtmf' && req.body.Digits) {
          answer = mapDTMFResponse(onboardingIdx - 1, req.body.Digits);
        }
        answers.push(answer);
      }
      const gatherOptions = {
        input: currentQuestion.type,
        timeout: currentQuestion.type === 'speech' ? 15 : 10,
        action: `/twilio/onboard?q=${questionIdx + 1}&answers=${encodeURIComponent(JSON.stringify(answers))}`,
        method: 'POST'
      };
      if (currentQuestion.type === 'dtmf') {
        gatherOptions.numDigits = currentQuestion.numDigits;
      }
      const gather = twiml.gather(gatherOptions);
      if (language === 'hindi') {
        gather.say(currentQuestion.hindi, { language: 'hi-IN' });
      } else {
        gather.say(currentQuestion.english, { language: 'en-US' });
      }
      res.type('text/xml');
      res.send(twiml.toString());
      return;
    }

    // ...rest of your onboarding logic (evaluation, saving, etc.)...
    // Evaluate VLE candidate
    const evaluation = evaluateVLE(answers.slice(1)); // skip language
    // Store all answers and evaluation results
    try {
      if (db) {
        await db.collection('onboarded_vles').insertOne({
          phone: req.body.From,
          answers: answers.slice(1), // skip language
          evaluation,
          status: evaluation.status,
          timestamp: new Date(),
          questionCount: onboardingQuestions.length
        });
        // Update farmer registration status
        await db.collection('farmer_registrations').updateOne(
          { phone: req.body.From.replace('+91', '') },
          { 
            $set: { 
              status: evaluation.status, 
              onboardedAt: new Date(),
              evaluation: evaluation
            } 
          }
        );
      }
    } catch (e) {
      console.error('Error saving onboarding data:', e);
    }
    // Provide feedback based on evaluation
    if (evaluation.status === 'accepted') {
      if (language === 'hindi') {
        twiml.say('बधाई हो! आप VLE के लिए चयनित हो गए हैं। हम जल्द ही आपसे संपर्क करेंगे और आपको प्रशिक्षण देंगे। धन्यवाद!', { language: 'hi-IN' });
      } else {
        twiml.say('Congratulations! You have been selected as a VLE. We will contact you soon and provide training. Thank you!', { language: 'en-US' });
      }
    } else {
      if (language === 'hindi') {
        twiml.say('आपका आवेदन वर्तमान में स्वीकार नहीं किया गया है। कृपया अपनी योग्यता में सुधार करें और भविष्य में फिर से आवेदन करें। धन्यवाद!', { language: 'hi-IN' });
      } else {
        twiml.say('Your application has not been accepted at this time. Please improve your qualifications and apply again in the future. Thank you!', { language: 'en-US' });
      }
    }
    res.type('text/xml');
    res.send(twiml.toString());
  } catch (e) {
    console.error('Twilio Onboard Error:', e);
    twiml.say('We are sorry, an application error has occurred. Please try again later.');
    res.type('text/xml');
    res.send(twiml.toString());
  }
});

// Function to map DTMF responses to meaningful values
function mapDTMFResponse(questionIndex, digit) {
  switch (questionIndex) {
    case 1: // Age
      return ageMap[digit] || digit;
    case 2: // Education
      return educationMap[digit] || digit;
    case 3: // Land
      return landMap[digit] || digit;
    case 4: // Gender
      return genderMap[digit] || digit;
    case 5: // State
      return stateMap[digit] || digit;
    case 6: // Income source
      return incomeSourceMap[digit] || digit;
    case 7: // Category
      return categoryMap[digit] || digit;
    case 8: // Workshop space
      return yesNoMap[digit] || digit;
    case 9: // Travel willingness
      return yesNoMap[digit] || digit;
    case 10: // Experience
      return experienceMap[digit] || digit;
    case 11: // Interest area
      return interestMap[digit] || digit;
    case 12: // Equipment
      return equipmentMap[digit] || digit;
    default:
      return digit;
  }
}

// Serve the main page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Serve the dashboard page
app.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
});

// API endpoint for dashboard statistics
app.get('/api/dashboard-stats', async (req, res) => {
  try {
    if (!db) return res.status(500).json({ error: 'MongoDB not connected' });
    
    const totalRegistrations = await db.collection('farmer_registrations').countDocuments();
    const pendingOnboarding = await db.collection('farmer_registrations').countDocuments({ status: 'pending' });
    const completedOnboarding = await db.collection('farmer_registrations').countDocuments({ status: 'onboarded' });
    const successRate = totalRegistrations > 0 ? Math.round((completedOnboarding / totalRegistrations) * 100) : 0;
    
    res.json({
      totalRegistrations,
      pendingOnboarding,
      completedOnboarding,
      successRate
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch dashboard stats', details: err.message });
  }
});

// API endpoint for recent registrations
app.get('/api/registrations', async (req, res) => {
  try {
    if (!db) return res.status(500).json({ error: 'MongoDB not connected' });
    
    const registrations = await db.collection('farmer_registrations')
      .find({})
      .sort({ timestamp: -1 })
      .limit(20)
      .toArray();
    
    res.json(registrations);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch registrations', details: err.message });
  }
});

// API endpoint for recent onboarding data
app.get('/api/onboarding', async (req, res) => {
  try {
    if (!db) return res.status(500).json({ error: 'MongoDB not connected' });
    
    const onboarding = await db.collection('onboarded_vles')
      .find({})
      .sort({ timestamp: -1 })
      .limit(20)
      .toArray();
    
    res.json(onboarding);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch onboarding data', details: err.message });
  }
});

// Serve the VLE progress page
app.get('/vle-progress', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'vle-progress.html'));
});

// API endpoint for VLE statistics
app.get('/api/vle-stats', async (req, res) => {
  try {
    if (!db) return res.status(500).json({ error: 'MongoDB not connected' });
    
    const totalVLEs = await db.collection('onboarded_vles').countDocuments({ status: 'accepted' });
    const rejectedVLEs = await db.collection('onboarded_vles').countDocuments({ status: 'rejected' });
    const activeVLEs = await db.collection('onboarded_vles').countDocuments({ 
      status: 'accepted',
      lastCall: { $exists: true, $ne: null }
    });
    const weeklyCalls = await db.collection('weekly_calls').countDocuments();
    const totalServices = await db.collection('ivr_responses').countDocuments();
    
    // Calculate total income from services
    const services = await db.collection('ivr_responses').find({}).toArray();
    const totalIncome = services.reduce((sum, service) => {
      return sum + (service.totalIncome || 0);
    }, 0);
    
    // Calculate acceptance rate
    const totalApplications = totalVLEs + rejectedVLEs;
    const acceptanceRate = totalApplications > 0 ? Math.round((totalVLEs / totalApplications) * 100) : 0;
    
    res.json({
      totalVLEs,
      rejectedVLEs,
      activeVLEs,
      weeklyCalls,
      totalServices,
      totalIncome,
      acceptanceRate,
      totalApplications
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch VLE stats', details: err.message });
  }
});

// API endpoint for VLE list
app.get('/api/vle-list', async (req, res) => {
  try {
    if (!db) return res.status(500).json({ error: 'MongoDB not connected' });
    
    const vles = await db.collection('onboarded_vles')
      .find({ status: 'accepted' })
      .sort({ timestamp: -1 })
      .toArray();
    
    // Add weekly service data for each VLE
    const vlesWithProgress = await Promise.all(vles.map(async (vle) => {
      const phone = vle.phone.replace('+91', '');
      
      // Get last call date
      const lastCall = await db.collection('weekly_calls')
        .findOne({ vlePhone: phone }, { sort: { timestamp: -1 } });
      
      // Get weekly services count and income
      const weekStart = new Date();
      weekStart.setDate(weekStart.getDate() - 7);
      
      const weeklyServices = await db.collection('ivr_responses')
        .find({ 
          callerNumber: phone,
          timestamp: { $gte: weekStart }
        }).toArray();
      
      const weeklyIncome = weeklyServices.reduce((sum, service) => {
        return sum + (service.totalIncome || 0);
      }, 0);
      
      return {
        ...vle,
        lastCall: lastCall ? lastCall.timestamp : null,
        weeklyServices: weeklyServices.length,
        weeklyIncome,
        evaluationScore: vle.evaluation ? vle.evaluation.percentage : 0
      };
    }));
    
    res.json(vlesWithProgress);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch VLE list', details: err.message });
  }
});

// API endpoint for service reports
app.get('/api/service-reports', async (req, res) => {
  try {
    if (!db) return res.status(500).json({ error: 'MongoDB not connected' });
    
    const services = await db.collection('ivr_responses')
      .find({})
      .sort({ timestamp: -1 })
      .limit(50)
      .toArray();
    
    // Add VLE names to services
    const servicesWithVLE = await Promise.all(services.map(async (service) => {
      const vle = await db.collection('onboarded_vles')
        .findOne({ phone: service.callerNumber });
      
      return {
        ...service,
        vleName: vle ? vle.answers[0] : 'Unknown VLE'
      };
    }));
    
    res.json(servicesWithVLE);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch service reports', details: err.message });
  }
});

// API endpoint to initiate weekly call
app.post('/api/initiate-weekly-call', async (req, res) => {
  const { vlePhone, callType } = req.body;
  
  if (!vlePhone || !callType) {
    return res.status(400).json({ error: 'VLE phone and call type are required' });
  }

  try {
    // Validate environment variables
    if (!process.env.BASE_URL) {
      console.error('BASE_URL environment variable is not set');
      return res.status(500).json({ error: 'BASE_URL not configured' });
    }
    
    if (!process.env.TWILIO_PHONE_NUMBER) {
      console.error('TWILIO_PHONE_NUMBER environment variable is not set');
      return res.status(500).json({ error: 'TWILIO_PHONE_NUMBER not configured' });
    }

    console.log('Initiating weekly call with:', {
      vlePhone,
      callType,
      baseUrl: process.env.BASE_URL,
      twilioPhone: process.env.TWILIO_PHONE_NUMBER,
      webhookUrl: `${process.env.BASE_URL}/voice`
    });

    // Store call record
    if (db) {
      await db.collection('weekly_calls').insertOne({
        vlePhone: vlePhone.replace('+91', ''),
        callType,
        timestamp: new Date(),
        status: 'initiated'
      });
    }

    // Trigger Twilio call for weekly progress
    const call = await client.calls.create({
      url: `${process.env.BASE_URL}/voice`,
      to: `+91${vlePhone}`,
      from: process.env.TWILIO_PHONE_NUMBER
    });

    console.log(`Weekly call initiated to ${vlePhone} with SID: ${call.sid}`);
    
    res.json({ 
      message: 'Weekly call initiated successfully',
      callSid: call.sid,
      vlePhone: vlePhone,
      webhookUrl: `${process.env.BASE_URL}/voice`
    });
  } catch (err) {
    console.error('Error initiating weekly call:', err);
    res.status(500).json({ 
      error: 'Failed to initiate weekly call', 
      details: err.message 
    });
  }
});

// API endpoint to add service report
app.post('/api/add-service-report', async (req, res) => {
  const { farmerName, farmerPhone, serviceType, incomeRange } = req.body;
  
  if (!farmerName || !farmerPhone || !serviceType || !incomeRange) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    // Calculate income
    const income = incomeRangeMid[incomeRange] || 0;
    
    // Store service report
    if (db) {
      await db.collection('ivr_responses').insertOne({
        callerNumber: 'manual_entry',
        timestamp: new Date(),
        farmers: [{
          name: farmerName,
          phone: farmerPhone,
          service: serviceType,
          income: incomeRange
        }],
        totalIncome: income
      });
    }
    
    res.json({ 
      message: 'Service report added successfully',
      farmerName,
      serviceType,
      incomeRange
    });
  } catch (err) {
    console.error('Error adding service report:', err);
    res.status(500).json({ 
      error: 'Failed to add service report', 
      details: err.message 
    });
  }
});

// API endpoint for evaluation statistics
app.get('/api/evaluation-stats', async (req, res) => {
  try {
    if (!db) return res.status(500).json({ error: 'MongoDB not connected' });
    
    const allEvaluations = await db.collection('onboarded_vles')
      .find({ evaluation: { $exists: true } })
      .toArray();
    
    // Calculate average scores by criteria
    const criteriaStats = {};
    const criteriaList = ['age', 'education', 'land', 'category', 'workshopSpace', 'travelWillingness', 'experience', 'interestArea'];
    
    criteriaList.forEach(criteria => {
      const scores = allEvaluations
        .map(vle => vle.evaluation?.scores?.[criteria]?.score || 0)
        .filter(score => score > 0);
      
      if (scores.length > 0) {
        const avgScore = scores.reduce((sum, score) => sum + score, 0) / scores.length;
        criteriaStats[criteria] = {
          averageScore: Math.round(avgScore * 10) / 10,
          totalCandidates: scores.length,
          maxScore: 10
        };
      }
    });
    
    // Calculate score distribution
    const scoreRanges = [
      { range: '90-100%', min: 90, max: 100, count: 0 },
      { range: '80-89%', min: 80, max: 89, count: 0 },
      { range: '70-79%', min: 70, max: 79, count: 0 },
      { range: '60-69%', min: 60, max: 69, count: 0 },
      { range: '50-59%', min: 50, max: 59, count: 0 },
      { range: 'Below 50%', min: 0, max: 49, count: 0 }
    ];
    
    allEvaluations.forEach(vle => {
      const percentage = vle.evaluation?.percentage || 0;
      const range = scoreRanges.find(r => percentage >= r.min && percentage <= r.max);
      if (range) range.count++;
    });
    
    // Get top performing criteria
    const topCriteria = Object.entries(criteriaStats)
      .sort(([,a], [,b]) => b.averageScore - a.averageScore)
      .slice(0, 3)
      .map(([criteria, stats]) => ({
        criteria: criteria.replace(/([A-Z])/g, ' $1').toLowerCase(),
        averageScore: stats.averageScore
      }));
    
    res.json({
      totalEvaluations: allEvaluations.length,
      criteriaStats,
      scoreDistribution: scoreRanges,
      topCriteria,
      acceptanceThreshold: 70
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch evaluation stats', details: err.message });
  }
});

// API endpoint for weekly calls
app.get('/api/weekly-calls', async (req, res) => {
  try {
    if (!db) return res.status(500).json({ error: 'MongoDB not connected' });
    
    const calls = await db.collection('weekly_calls')
      .find({})
      .sort({ timestamp: -1 })
      .limit(100)
      .toArray();
    
    res.json(calls);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch weekly calls', details: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Voice endpoint: http://localhost:${PORT}/voice`);
  console.log(`Process endpoint: http://localhost:${PORT}/process`);
  console.log(`Call endpoint: http://localhost:${PORT}/call`);
}); 