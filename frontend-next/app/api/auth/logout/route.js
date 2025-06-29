import { NextResponse } from 'next/server';

export async function POST() {
  try {
    // In a real application, you would invalidate the session/token here
    // For now, we'll just return a success response
    // The client-side will handle clearing localStorage
    
    return NextResponse.json({
      success: true,
      message: 'Logged out successfully'
    });
  } catch (error) {
    console.error('Logout error:', error);
    return NextResponse.json(
      { success: false, message: 'Logout failed' },
      { status: 500 }
    );
  }
} 