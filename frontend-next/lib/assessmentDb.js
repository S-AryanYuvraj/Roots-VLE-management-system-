import { MongoClient, ObjectId } from 'mongodb';

const MONGODB_URI = process.env.MONGODB_URI_1 || 'mongodb://localhost:27017';
const DB_NAME = 'priyansh';

let client = null;

async function connectToDatabase() {
  if (client) return client;
  client = new MongoClient(MONGODB_URI);
  await client.connect();
  return client;
}

async function getDatabase() {
  const client = await connectToDatabase();
  return client.db(DB_NAME);
}

export async function addAssessment(villageId, answers) {
  try {
    const db = await getDatabase();
    const assessments = db.collection('assessments');
    const result = await assessments.updateOne(
      { villageId },
      { $set: { villageId, answers, updatedAt: new Date() } },
      { upsert: true }
    );
    return { success: true, result };
  } catch (error) {
    return { success: false, message: error.message };
  }
}

export async function getAssessmentByVillageId(villageId) {
  try {
    const db = await getDatabase();
    const assessments = db.collection('assessments');
    return await assessments.findOne({ villageId });
  } catch (error) {
    return null;
  }
}

export async function getAllAssessments() {
  try {
    const db = await getDatabase();
    const assessments = db.collection('assessments');
    return await assessments.find({}).toArray();
  } catch (error) {
    return [];
  }
} 