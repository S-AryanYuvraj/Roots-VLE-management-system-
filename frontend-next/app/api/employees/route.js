import { NextResponse } from 'next/server';
import { getApprovedEmployees } from '../../../lib/employeeAuth.js';

export async function GET() {
  try {
    const employees = getApprovedEmployees();
    
    return NextResponse.json({
      success: true,
      count: employees.length,
      employees: employees
    });
  } catch (error) {
    console.error('Error fetching employees:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch employees' },
      { status: 500 }
    );
  }
} 