# Product Requirements Plan (PRP) - Onboarding Call Processor

## 1. Core Identity
Web-based system that processes Aircall recordings through Google Speech-to-Text transcription and AI extraction to automatically populate onboarding forms with merchant information from calls.

## 2. Single Success Scenario
- User does: Pastes Aircall call link into web interface and clicks "Process Call"
- System responds: Displays transcribed text and extracted fields (business email, delivery date, installation date) 
- User verifies: Reviews extracted data, manually corrects if needed, and saves to system

## 3. User Flows
**PRIMARY FLOW:**
1. User starts at dashboard showing recent processed calls
2. User pastes Aircall link → system fetches audio/metadata → shows processing status
3. System displays: call metadata, full transcript, extracted fields form
4. User reviews/edits extracted fields → clicks Save
5. Result: Call data saved, appears in recent calls list

**ERROR HANDLING:**
- Invalid Aircall link → "Unable to fetch call. Please check link"
- Transcription fails → "Audio processing failed. Try manual upload"
- No fields extracted → Show empty form for manual entry

## 4. Technical Stack & Architecture
**STACK:**
- Frontend: HTML/CSS/Vanilla JavaScript (simple forms and display)
- Backend: Node.js + Express
- Data Storage: JSON files in local filesystem
- Deployment: Local Node server (localhost:3000)

**FILE STRUCTURE:**
- `server.js` - Express server and API routes
- `public/index.html` - Main interface
- `services/aircall.js` - Aircall API integration
- `services/transcribe.js` - Google Speech-to-Text handler
- `data/calls.json` - Processed calls storage

## 5. API Design & Data Models
**DATA MODELS:**
```javascript
Call = {
  id: string,
  aircallMetadata: {name, phone, dateTime, duration},
  transcript: string,
  extractedFields: {businessEmail, deliveryDate, installationDate},
  processedAt: timestamp
}
```

**ENDPOINTS:**
- POST `/api/process-call` - Submit Aircall link for processing
- GET `/api/calls` - Retrieve recent processed calls
- PUT `/api/calls/:id` - Update extracted fields

**STORAGE:** JSON file (`data/calls.json`) with array of Call objects

## 6. Core Functions & Data Flow
**FUNCTIONS:**
- `fetchAircallData(link)` - Gets audio file and metadata from Aircall API
- `transcribeAudio(audioFile)` - Sends to Google Speech-to-Text, returns transcript
- `extractFields(transcript)` - Uses regex/keywords to find dates and email
- `saveCall(callData)` - Writes to JSON file
- `renderCallView(call)` - Displays transcript and fields in browser

**FLOW:** Aircall link → Fetch audio → Transcribe → Extract → Display → Save
**INTEGRATION:** REST API between frontend and backend, file system for storage

## 7. Dependencies & Constraints
**ALLOWED:**
- Express.js for server
- Google Cloud Speech-to-Text client library
- Axios for Aircall API calls

**FORBIDDEN FOR SKELETON:**
- Database systems (use JSON files)
- Frontend frameworks (keep vanilla)
- Authentication system

**LIMITS:**
- Manual link input only (no webhooks)
- English transcription first (add languages later)
- 3 extraction fields maximum initially

## 8. Code Quality Requirements
- Verbose, readable code over compact solutions
- Maximum 15 lines per function
- Descriptive variable names (merchantEmailAddress not email)
- Comments explaining business logic and WHY
- No nested ternary operators
- No method chaining beyond 2 levels
- Separate files for different concerns
- Explicit error handling where critical
- One responsibility per function

## 9. Definition of Done
**SKELETON COMPLETE WHEN:**
- Can paste Aircall link and see transcript within 30 seconds
- Extracts at least one field correctly 50% of the time
- Saves processed calls to JSON file
- Displays list of previous calls
- Manual field editing works
- All functions under 15 lines
- Clear error messages for common failures