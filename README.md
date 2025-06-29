# VLE Management System with IVR Onboarding

A comprehensive system for managing Village Level Entrepreneurs (VLEs) with automated IVR onboarding and evaluation.

## Features

### 🎯 VLE Evaluation System
- **Automated Assessment**: 13-question IVR questionnaire in Hindi and English
- **Smart Scoring**: Multi-criteria evaluation system with weighted scoring
- **Acceptance/Rejection**: Automatic VLE selection based on 70% threshold
- **Critical Criteria**: Workshop space and travel willingness are mandatory

### 📊 Evaluation Criteria
- **Age Group** (18-45 preferred)
- **Education Level** (Higher education preferred)
- **Land Ownership** (Some land ownership preferred)
- **Technical Category** (Electrician/Mechanic preferred)
- **Workshop Space** (Critical requirement)
- **Travel Willingness** (Critical requirement)
- **Experience** (Technical experience preferred)
- **Interest Area** (Service-oriented preferred)

### 🎨 Modern Next.js Frontend
- **Dashboard**: Real-time VLE statistics and evaluation metrics
- **Registration**: User-friendly farmer registration form
- **Progress Monitoring**: Detailed VLE performance tracking
- **Responsive Design**: Mobile-friendly interface

### 📞 IVR Integration
- **Bilingual Support**: Hindi and English voice prompts
- **Multiple Choice**: DTMF-based responses for clarity
- **Real-time Processing**: Immediate evaluation and feedback
- **Twilio Integration**: Reliable call handling

## System Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Next.js       │    │   Express       │    │   MongoDB       │
│   Frontend      │◄──►│   Backend       │◄──►│   Database      │
│   (Port 3001)   │    │   (Port 3000)   │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │
         │                       │
         ▼                       ▼
┌─────────────────┐    ┌─────────────────┐
│   Browser       │    │   Twilio        │
│   Interface     │    │   IVR Calls     │
└─────────────────┘    └─────────────────┘
```

## Quick Start

### Prerequisites
- Node.js 18+ 
- MongoDB
- Twilio Account (for IVR calls)

### Installation

1. **Clone and Install Dependencies**
   ```bash
   git clone <repository-url>
   cd reachingroots
   npm run install:all
   ```

2. **Environment Setup**
   ```bash
   cp .env.example .env
   # Edit .env with your credentials
   ```

3. **Start the System**
   ```bash
   # Start both backend and frontend
   npm run dev:full
   
   # Or start individually:
   npm run dev          # Backend only (Port 3000)
   npm run frontend     # Frontend only (Port 3001)
   ```

### Access Points

- **Main Dashboard**: http://localhost:3001
- **Farmer Registration**: http://localhost:3001/register
- **VLE Progress**: http://localhost:3001/vle-progress
- **Backend API**: http://localhost:3000

## VLE Evaluation Process

### 1. Farmer Registration
- FPO/NGO registers farmer with basic details
- System stores registration in MongoDB
- Triggers IVR call to farmer's phone

### 2. IVR Onboarding
- 13 questions in Hindi and English
- Multiple choice responses (Press 1, 2, 3...)
- Real-time answer collection

### 3. Automated Evaluation
- **Scoring System**: Each criteria scored 0-10
- **Weighted Calculation**: Total score converted to percentage
- **Acceptance Criteria**: 70% threshold + critical requirements
- **Feedback Generation**: Detailed evaluation report

### 4. Result Processing
- **Accepted VLEs**: Profile created, training scheduled
- **Rejected Candidates**: Feedback provided for improvement
- **Database Update**: Status and evaluation stored

## API Endpoints

### VLE Management
- `GET /api/vle-stats` - Overall VLE statistics
- `GET /api/vle-list` - List of accepted VLEs
- `GET /api/evaluation-stats` - Detailed evaluation metrics

### Registration
- `POST /api/register-farmer` - Register new farmer

### IVR Integration
- `POST /twilio/onboard` - Handle IVR onboarding calls

## Database Collections

### `farmer_registrations`
- Basic farmer information
- Registration status and evaluation results

### `onboarded_vles`
- Complete onboarding responses
- Evaluation scores and feedback
- VLE status (accepted/rejected)

### `weekly_calls`
- Weekly monitoring call records
- VLE activity tracking

### `ivr_responses`
- Service-related IVR responses
- Income and service data

## Evaluation Scoring

| Criteria | Weight | Max Score |
|----------|--------|-----------|
| Age | 10% | 10 |
| Education | 10% | 10 |
| Land Ownership | 10% | 10 |
| Category | 10% | 10 |
| Workshop Space | 10% | 10 |
| Travel Willingness | 10% | 10 |
| Experience | 10% | 10 |
| Interest Area | 10% | 10 |

**Critical Requirements:**
- Workshop Space: Must have (0 or 10 points)
- Travel Willingness: Must be willing (3 or 10 points)

## Frontend Features

### Dashboard
- Real-time VLE statistics
- Acceptance rate visualization
- Score distribution charts
- Top performing criteria

### Registration Form
- Comprehensive farmer details
- Form validation
- Success feedback
- Process explanation

### VLE Progress
- Individual VLE performance
- Weekly activity tracking
- Detailed evaluation breakdown
- Interactive data tables

## Testing the System

### 1. Register a Farmer
1. Go to http://localhost:3001/register
2. Fill in farmer details
3. Submit registration
4. Check MongoDB for stored data

### 2. Test IVR Onboarding
1. Use Twilio webhook URL: `http://your-domain/twilio/onboard`
2. Call the registered number
3. Answer the 13 questions
4. Check evaluation results

### 3. Monitor Progress
1. View dashboard at http://localhost:3001
2. Check VLE progress at http://localhost:3001/vle-progress
3. Review evaluation statistics

## Environment Variables

```env
# MongoDB
MONGODB_URI=mongodb://localhost:27017/vle_system

# Twilio
TWILIO_ACCOUNT_SID=your_account_sid
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_PHONE_NUMBER=your_twilio_number

# Server
PORT=3000
NODE_ENV=development
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For technical support or questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

---

**Team 43** - Building sustainable VLE ecosystems through technology