import { NextResponse } from 'next/server';
import { authenticateUser } from '../../../../lib/mongoDb.js';
import { isEmployeeEmail } from '../../../../lib/employeeAuth.js';

export async function POST(request) {
  try {
    const body = await request.json();
    const { email, password } = body;

    // Validate required fields
    if (!email || !password) {
      return NextResponse.json(
        { success: false, message: 'Email and password are required' },
        { status: 400 }
      );
    }

    // Authenticate user
    const authResult = await authenticateUser(email.toLowerCase(), password);

    if (authResult.success) {
      // Check if user is an employee (optional additional check)
      const isEmployee = isEmployeeEmail(email);
      
      return NextResponse.json({
        success: true,
        message: 'Sign in successful',
        user: {
          ...authResult.user,
          isEmployee: isEmployee
        }
      });
    } else {
      return NextResponse.json(
        { success: false, message: authResult.message },
        { status: 401 }
      );
    }

  } catch (error) {
    console.error('Signin error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
} 