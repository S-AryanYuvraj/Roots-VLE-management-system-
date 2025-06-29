import { NextResponse } from 'next/server';
import { MongoClient } from 'mongodb';

export async function GET() {
  try {
    const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017';
    const client = new MongoClient(MONGODB_URI);
    
    await client.connect();
    console.log('MongoDB connection successful');
    
    const db = client.db('reachingroots');
    const collections = await db.listCollections().toArray();
    
    await client.close();
    
    return NextResponse.json({
      success: true,
      message: 'MongoDB connection successful',
      collections: collections.map(col => col.name)
    });
  } catch (error) {
    console.error('MongoDB connection error:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'MongoDB connection failed',
        error: error.message 
      },
      { status: 500 }
    );
  }
} 