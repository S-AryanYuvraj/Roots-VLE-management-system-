# Rewired Roots Foundation - VLE Management System - Backend API

A comprehensive backend API system for managing Village Level Entrepreneurs (VLEs) with automated IVR onboarding and evaluation.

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

### 📞 IVR Integration
- **Bilingual Support**: Hindi and English voice prompts
- **Multiple Choice**: DTMF-based responses for clarity
- **Real-time Processing**: Immediate evaluation and feedback
- **Twilio Integration**: Reliable call handling

## System Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Express       │    │   MongoDB       │    │   Twilio        │
│   Backend API   │◄──►│   Database      │    │   IVR Calls     │
│   (Port 3000)   │    │                 │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │
         │
         ▼
┌─────────────────┐
│   REST API      │
│   Endpoints     │
└─────────────────┘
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
   npm install
   ```

2. **Environment Setup**
   ```bash
   cp .env.example .env
   # Edit .env with your credentials
   ```

3. **Start the Server**
   ```bash
   # Start in development mode
   npm run dev
   
   # Start in production mode
   npm start
   ```

### Access Points

- **Backend API**: http://localhost:3000
- **API Documentation**: See `API_DOCUMENTATION.md`

## VLE Evaluation Process

### 1. IVR Onboarding
- 13 questions in Hindi and English
- Multiple choice responses (Press 1, 2, 3...)
- Real-time answer collection

### 2. Automated Evaluation
- **Scoring System**: Each criteria scored 0-10
- **Weighted Calculation**: Total score converted to percentage
- **Acceptance Criteria**: 70% threshold + critical requirements
- **Feedback Generation**: Detailed evaluation report

### 3. Result Processing
- **Accepted VLEs**: Profile created, training scheduled
- **Rejected Candidates**: Feedback provided for improvement
- **Database Update**: Status and evaluation stored

## API Endpoints

### VLE Management
- `GET /api/vle-stats` - Overall VLE statistics
- `GET /api/vle-list` - List of accepted VLEs
- `GET /api/evaluation-stats` - Detailed evaluation metrics

### IVR Integration
- `POST /voice` - Handle IVR voice calls
- `POST /process` - Process DTMF inputs
- `POST /call` - Initiate outbound calls

### Service Management
- `GET /api/service-reports` - Get service reports
- `POST /api/add-service-report` - Add service report
- `POST /api/initiate-weekly-call` - Initiate weekly call

## Database Collections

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

## Testing the System

### 1. Test IVR Onboarding
1. Use Twilio webhook URL: `http://your-domain/voice`
2. Call the registered number
3. Answer the 13 questions
4. Check evaluation results via API

### 2. API Testing
1. Test VLE statistics: `GET http://localhost:3000/api/vle-stats`
2. Test VLE list: `GET http://localhost:3000/api/vle-list`
3. Test evaluation stats: `GET http://localhost:3000/api/evaluation-stats`

### 3. Service Report Testing
1. Add service report: `POST http://localhost:3000/api/add-service-report`
2. Get service reports: `GET http://localhost:3000/api/service-reports`

## Environment Variables

```env
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=your_twilio_phone_number
MONGODB_URI=your_mongodb_connection_string
BASE_URL=your_base_url_for_webhooks
```

## API Documentation

For detailed API documentation, see `API_DOCUMENTATION.md`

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