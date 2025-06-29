import { NextResponse } from 'next/server';
import { addUser, findUserByEmail } from '../../../lib/mongoDb.js';

export async function GET() {
  try {
    // Check if admin user already exists in MongoDB
    const adminExists = await findUserByEmail('admin@reachingroots.org');
    
    if (!adminExists) {
      const adminUser = {
        firstName: 'Admin',
        lastName: 'User',
        email: 'admin@reachingroots.org',
        phone: '+91-9876543210',
        organization: 'Reaching Roots Foundation',
        role: 'admin',
        password: 'admin123' // In production, this should be hashed
      };
      
      const result = await addUser(adminUser);
      if (result.success) {
        return NextResponse.json({
          success: true,
          message: 'Default admin user created successfully in MongoDB',
          user: result.user
        });
      } else {
        return NextResponse.json(
          { success: false, message: result.message },
          { status: 500 }
        );
      }
    } else {
      return NextResponse.json({
        success: true,
        message: 'Admin user already exists in MongoDB',
        user: adminExists
      });
    }
  } catch (error) {
    console.error('Database initialization error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
} 