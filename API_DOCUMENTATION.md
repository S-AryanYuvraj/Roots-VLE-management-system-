# VLE Management System - API Documentation

## Base URL
`http://localhost:3000`

## Available Endpoints

### 1. IVR Voice Endpoint
- **URL**: `/voice`
- **Method**: `POST`
- **Description**: Twilio webhook for IVR voice calls
- **Purpose**: Handles incoming voice calls for VLE onboarding

### 2. IVR Process Endpoint
- **URL**: `/process`
- **Method**: `POST`
- **Description**: Processes DTMF inputs from IVR calls
- **Purpose**: Handles user responses during onboarding

### 3. IVR Call Endpoint
- **URL**: `/call`
- **Method**: `POST`
- **Description**: Initiates outbound IVR calls
- **Purpose**: Starts onboarding calls to potential VLEs

### 4. VLE List API
- **URL**: `/api/vle-list`
- **Method**: `GET`
- **Description**: Retrieves list of all onboarded VLEs with progress data
- **Response**: JSON array of VLE objects with evaluation scores and weekly progress

### 5. VLE Statistics API
- **URL**: `/api/vle-stats`
- **Method**: `GET`
- **Description**: Retrieves aggregated statistics for all VLEs
- **Response**: JSON object with total VLEs, average scores, and performance metrics

### 6. Service Reports API
- **URL**: `/api/service-reports`
- **Method**: `GET`
- **Description**: Retrieves service reports from VLEs
- **Response**: JSON array of service reports with VLE names

### 7. Weekly Call Initiation API
- **URL**: `/api/initiate-weekly-call`
- **Method**: `POST`
- **Description**: Initiates a weekly progress call to a VLE
- **Body**: `{ "vlePhone": "1234567890", "callType": "weekly" }`
- **Response**: JSON object with call status and SID

### 8. Service Report Addition API
- **URL**: `/api/add-service-report`
- **Method**: `POST`
- **Description**: Manually adds a service report
- **Body**: `{ "farmerName": "John Doe", "farmerPhone": "1234567890", "serviceType": "Sale", "incomeRange": "₹3,001 to ₹6,000" }`
- **Response**: JSON object with confirmation

### 9. Evaluation Statistics API
- **URL**: `/api/evaluation-stats`
- **Method**: `GET`
- **Description**: Retrieves detailed evaluation statistics
- **Response**: JSON object with criteria scores, score distribution, and top performing criteria

## Environment Variables Required

```env
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=your_twilio_phone_number
MONGODB_URI=your_mongodb_connection_string
BASE_URL=your_base_url_for_webhooks
```

## Running the Server

```bash
# Install dependencies
npm install

# Start in development mode
npm run dev

# Start in production mode
npm start
```

## Database Collections

- `onboarded_vles`: Stores VLE onboarding data and evaluations
- `ivr_responses`: Stores service reports and farmer interactions
- `weekly_calls`: Stores weekly call records and progress tracking 