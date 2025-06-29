// Approved employees list - only these employees can register
const APPROVED_EMPLOYEES = [
  {
    id: 'EMP001',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@reachingroots.org',
    phone: '+91-9876543210',
    organization: 'Reaching Roots Foundation',
    role: 'admin',
    department: 'Agriculture'
  },
  {
    id: 'EMP002',
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane.smith@reachingroots.org',
    phone: '+91-9876543211',
    organization: 'Reaching Roots Foundation',
    role: 'project_manager',
    department: 'Operations'
  },
  {
    id: 'EMP003',
    firstName: 'Rajesh',
    lastName: 'Kumar',
    email: 'rajesh.kumar@reachingroots.org',
    phone: '+91-9876543212',
    organization: 'Reaching Roots Foundation',
    role: 'field_officer',
    department: 'Entrepreneurship'
  },
  {
    id: 'EMP004',
    firstName: 'Priya',
    lastName: 'Sharma',
    email: 'priya.sharma@reachingroots.org',
    phone: '+91-9876543213',
    organization: 'Reaching Roots Foundation',
    role: 'data_analyst',
    department: 'Monitoring'
  },
  {
    id: 'EMP005',
    firstName: 'Amit',
    lastName: 'Patel',
    email: 'amit.patel@reachingroots.org',
    phone: '+91-9876543214',
    organization: 'Reaching Roots Foundation',
    role: 'field_officer',
    department: 'Agriculture'
  }
];

// Get all approved employees
export function getApprovedEmployees() {
  return APPROVED_EMPLOYEES;
}

// Verify if an employee is approved for registration
export function verifyEmployee(email, phone) {
  const employee = APPROVED_EMPLOYEES.find(emp => 
    emp.email.toLowerCase() === email.toLowerCase() || 
    emp.phone === phone
  );
  
  if (employee) {
    return {
      success: true,
      employee: employee,
      message: 'Employee verified successfully'
    };
  }
  
  return {
    success: false,
    message: 'Employee not found in approved list. Only pre-approved employees can register.'
  };
}

// Check if email is already registered (for sign-in)
export function isEmployeeEmail(email) {
  return APPROVED_EMPLOYEES.some(emp => 
    emp.email.toLowerCase() === email.toLowerCase()
  );
}

// Get employee by email
export function getEmployeeByEmail(email) {
  return APPROVED_EMPLOYEES.find(emp => 
    emp.email.toLowerCase() === email.toLowerCase()
  );
} 