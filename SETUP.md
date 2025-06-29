# Setup Guide - Reaching Roots Farmer Registration System

## Quick Setup

### 1. Environment Variables
Create a `.env` file in the root directory with the following variables:

```env
# Twilio Configuration
TWILIO_ACCOUNT_SID=your_twilio_account_sid_here
TWILIO_AUTH_TOKEN=your_twilio_auth_token_here
TWILIO_PHONE_NUMBER=your_twilio_phone_number_here

# Server Configuration
BASE_URL=https://your-domain.com
PORT=3000
```

### 2. Twilio Setup
1. Sign up for a Twilio account at https://www.twilio.com
2. Get your Account SID and Auth Token from the Twilio Console
3. Purchase a phone number with voice capabilities
4. For testing, verify your phone numbers in the Twilio Console

### 3. MongoDB Setup
The system uses MongoDB Atlas. The connection string is already configured in `server.js`:
```
mongodb+srv://Team43:CFG2025@cluster0.lpzb7ta.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
```

### 4. Installation & Running
```bash
npm install
npm start
```

The server will start on port 3000.

## Testing the System

### Local Testing
1. Start the server: `npm start`
2. Open http://localhost:3000 in your browser
3. Use the farmer registration form
4. View the dashboard at http://localhost:3000/dashboard

### Twilio Testing
1. Use ngrok to expose your local server:
   ```bash
   npx ngrok http 3000
   ```
2. Use the ngrok URL as your `BASE_URL` in the `.env` file
3. Verify your test phone numbers in Twilio Console
4. Test the IVR flow with real calls

## Features Overview

### 🌱 Farmer Registration
- Clean web interface for FPOs/NGOs
- Phone number validation
- Organization tracking

### 📞 IVR Onboarding
- 26 questions in Hindi
- Automated voice calls
- Comprehensive VLE assessment

### 📊 Dashboard
- Real-time statistics
- Registration tracking
- Onboarding progress monitoring

## API Endpoints

- `GET /` - Farmer registration form
- `GET /dashboard` - Monitoring dashboard
- `POST /register-farmer` - Register farmer and initiate call
- `GET /api/dashboard-stats` - Dashboard statistics
- `GET /api/registrations` - Recent registrations
- `GET /api/onboarding` - Recent onboarding data

## Troubleshooting

### Common Issues
1. **Twilio verification error**: Verify your phone numbers in Twilio Console
2. **MongoDB connection error**: Check the connection string in server.js
3. **Port already in use**: Change the PORT in .env file

### Support
For technical support, check the main README.md file or contact the development team. 