# Authentication System Documentation

## Overview

This authentication system implements a simple sign-in/sign-up logic with employee-only registration for the Reaching Roots Foundation platform.

## Key Features

### 1. Employee-Only Registration
- Only pre-approved employees can register for accounts
- Employee verification is done against a predefined list in `lib/employeeAuth.js`
- Non-employees cannot be added to the database

### 2. Simple Sign-In/Sign-Up
- Single page authentication interface (`/auth`)
- Toggle between sign-in and sign-up modes
- Form validation and error handling
- Success/error message display

### 3. MongoDB Integration
- User data stored in MongoDB database
- Connection management with proper error handling
- User authentication against stored credentials

## File Structure

```
lib/
├── mongoDb.js          # MongoDB connection and user management
├── employeeAuth.js     # Employee verification and approved list
└── authContext.js      # React context for authentication state

app/
├── auth/
│   └── page.js         # Authentication UI (sign-in/sign-up)
├── api/auth/
│   ├── signup/
│   │   └── route.js    # Sign-up API endpoint
│   ├── signin/
│   │   └── route.js    # Sign-in API endpoint
│   └── logout/
│       └── route.js    # Logout API endpoint
└── dashboard/
    └── page.js         # Protected dashboard page

components/
└── ProtectedRoute.js   # Route protection component
```

## API Endpoints

### POST `/api/auth/signup`
- **Purpose**: Register new employee users
- **Validation**: 
  - All required fields (firstName, lastName, email, phone, password)
  - Employee verification against approved list
- **Response**: Success/error with user data or error message

### POST `/api/auth/signin`
- **Purpose**: Authenticate existing users
- **Validation**: Email and password required
- **Response**: Success/error with user data or error message

### POST `/api/auth/logout`
- **Purpose**: Logout user (client-side session cleanup)
- **Response**: Success message

## Approved Employees

The system includes 5 pre-approved employees for testing:

1. **John Doe** - Field Officer (Agriculture)
   - Email: john.doe@reachingroots.org
   - Phone: +91-9876543210

2. **Jane Smith** - Project Manager (Operations)
   - Email: jane.smith@reachingroots.org
   - Phone: +91-9876543211

3. **Rajesh Kumar** - Field Officer (Entrepreneurship)
   - Email: rajesh.kumar@reachingroots.org
   - Phone: +91-9876543212

4. **Priya Sharma** - Data Analyst (Monitoring)
   - Email: priya.sharma@reachingroots.org
   - Phone: +91-9876543213

5. **Amit Patel** - Field Officer (Agriculture)
   - Email: amit.patel@reachingroots.org
   - Phone: +91-9876543214

## Usage

### For Testing Registration:
1. Go to `/auth` page
2. Click "Sign Up" to switch to registration mode
3. Use one of the approved employee emails and phone numbers
4. Fill in the form and submit
5. You should see a success message

### For Testing Sign-In:
1. Go to `/auth` page
2. Use the email and password from a registered user
3. Submit the form
4. You should be redirected to the dashboard

### For Testing Unauthorized Access:
1. Try to register with a non-approved email/phone
2. You should see an error message about employee verification

## Security Notes

⚠️ **Important**: This is a development implementation with basic security:

- Passwords are stored in plain text (should be hashed in production)
- No JWT tokens or session management (uses localStorage)
- No rate limiting or brute force protection
- MongoDB connection string should be in environment variables

## Environment Setup

Make sure to set up your MongoDB connection:

```bash
# Add to your .env.local file
MONGODB_URI=mongodb://localhost:27017
```

## Future Enhancements

1. **Password Hashing**: Implement bcrypt for password security
2. **JWT Tokens**: Add proper session management
3. **Rate Limiting**: Prevent brute force attacks
4. **Email Verification**: Add email confirmation for new registrations
5. **Password Reset**: Implement forgot password functionality
6. **Role-Based Access**: Add different permission levels
7. **Audit Logging**: Track authentication events 