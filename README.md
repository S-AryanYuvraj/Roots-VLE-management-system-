# Team-43

# Twilio Voice Call Server

A Node.js + Express server that handles incoming Twilio voice calls with interactive voice response (IVR) functionality.

## Features

- Handles incoming Twilio voice calls at `/voice` endpoint
- Uses Twilio's `<Gather>` element to collect user input
- Processes user responses at `/process` endpoint
- Logs caller information and responses
- Provides voice confirmation messages

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Create a `.env` file (optional for local development):

```env
PORT=3000
```

### 3. Start the Server

For development (with auto-restart):
```bash
npm run dev
```

For production:
```bash
npm start
```

The server will start on port 3000 (or the port specified in your environment variables).

## API Endpoints

### POST `/voice`
- **Purpose**: Handles incoming Twilio voice calls
- **Action**: Presents a voice prompt asking about weekly income
- **Response**: TwiML with `<Gather>` element

### POST `/process`
- **Purpose**: Processes user input from the voice call
- **Action**: Logs caller number and digit pressed, then provides confirmation
- **Response**: TwiML with confirmation message

### GET `/`
- **Purpose**: Health check endpoint
- **Response**: JSON with server status and available endpoints

## Twilio Configuration

To use this server with Twilio:

1. **Set up a Twilio phone number** in your Twilio console
2. **Configure the webhook URL** for voice calls to point to your server:
   - For local development: Use ngrok or similar tool to expose your local server
   - For production: Use your deployed server URL
3. **Set the webhook URL** to: `https://your-domain.com/voice`

## Example Flow

1. User calls your Twilio number
2. Twilio sends a POST request to `/voice`
3. Server responds with TwiML asking about weekly income
4. User presses 1 or 2
5. Twilio sends a POST request to `/process` with the digit
6. Server logs the information and responds with confirmation
7. Call ends

## Logging

The server logs the following information for each call:
- Caller's phone number
- Digit pressed by the caller

## Development

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Twilio account (for testing with real calls)

### Local Development with ngrok

To test with real Twilio calls locally:

1. Install ngrok: `npm install -g ngrok`
2. Start your server: `npm run dev`
3. In another terminal, run: `ngrok http 3000`
4. Use the ngrok URL as your Twilio webhook URL

## License

MIT 
