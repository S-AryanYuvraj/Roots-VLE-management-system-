import { NextResponse } from 'next/server';
import { getUsers } from '../../../lib/mongoDb.js';

export async function GET() {
  try {
    const users = await getUsers();
    
    return NextResponse.json({
      success: true,
      count: users.length,
      users: users
    });
  } catch (error) {
    console.error('Error fetching users:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch users' },
      { status: 500 }
    );
  }
} 