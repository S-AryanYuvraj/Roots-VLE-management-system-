import { NextResponse } from 'next/server';
import { MongoClient } from 'mongodb';

const MONGODB_URI1 = process.env.MONGODB_URI_1;
const DB_NAME = 'VisitedVillages'; // Use your actual DB name (case-sensitive!)


export async function GET() {
    try {
      const client = new MongoClient(MONGODB_URI1);
      await client.connect();
      const db = client.db(DB_NAME);
      const villages = await db.collection('villages').find({}).toArray();
      await client.close();
      return NextResponse.json({ success: true, villages });
    } catch (error) {
      return NextResponse.json({ success: false, message: error.message }, { status: 500 });
    }
  }

  
export async function POST(request) {
  try {
    const data = await request.json();
    const client = new MongoClient(MONGODB_URI1);
    await client.connect();
    const db = client.db(DB_NAME);
    const villages = db.collection('villages');
    const result = await villages.insertOne({
      ...data,
      createdAt: new Date(),
      status: 'Assessment Pending',
    });
    await client.close();
    return NextResponse.json({ success: true, id: result.insertedId });
  } catch (error) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}