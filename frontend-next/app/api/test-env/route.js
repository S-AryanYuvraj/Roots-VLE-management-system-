import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const envVars = {
      MONGODB_URI: process.env.MONGODB_URI || 'Not set (using default)',
      NODE_ENV: process.env.NODE_ENV || 'Not set',
      NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL || 'Not set'
    };
    
    return NextResponse.json({
      success: true,
      message: 'Environment variables check',
      environment: envVars
    });
  } catch (error) {
    console.error('Environment check error:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'Environment check failed',
        error: error.message 
      },
      { status: 500 }
    );
  }
} 