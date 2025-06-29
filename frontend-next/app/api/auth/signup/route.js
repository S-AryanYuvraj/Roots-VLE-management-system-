import { NextResponse } from 'next/server';
import { addUser } from '../../../../lib/mongoDb.js';
import { verifyEmployee } from '../../../../lib/employeeAuth.js';

export async function POST(request) {
  try {
    const body = await request.json();
    const { firstName, lastName, email, phone, password, organization } = body;

    // Validate required fields
    if (!firstName || !lastName || !email || !phone || !password) {
      return NextResponse.json(
        { success: false, message: 'All fields are required' },
        { status: 400 }
      );
    }

    // Verify if the employee is approved
    const verification = verifyEmployee(email, phone);
    
    if (!verification.success) {
      return NextResponse.json(
        { success: false, message: verification.message },
        { status: 403 }
      );
    }

    // Create user data with employee information
    const userData = {
      firstName,
      lastName,
      email: email.toLowerCase(),
      phone,
      password,
      organization: organization || 'Reaching Roots Foundation',
      role: verification.employee.role,
      department: verification.employee.department,
      employeeId: verification.employee.id,
      isEmployee: true
    };

    // Add user to database
    const result = await addUser(userData);

    if (result.success) {
      // Remove password from response
      const { password: _, ...userWithoutPassword } = result.user;
      
      return NextResponse.json({
        success: true,
        message: 'Employee registered successfully',
        user: userWithoutPassword
      });
    } else {
      return NextResponse.json(
        { success: false, message: result.message },
        { status: 400 }
      );
    }

  } catch (error) {
    console.error('Signup error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
} 