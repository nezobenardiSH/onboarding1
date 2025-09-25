# Implementation & Testing Plan: Onboarding Call Processor

## Quick Reference
**PRP Status:** ✅ Approved  
**Total Tasks:** 9 tasks across 3 conversation batches  
**Estimated Timeline:** 3 conversations over 1-2 sessions

## Conversation Batching Strategy
**CRITICAL: Keep batches small to manage context window**
- **Batch 1:** Foundation (3 micro-tasks: Setup, server structure, basic UI)
- **Batch 2:** Core Processing (3 micro-tasks: Aircall API, transcription, data storage)
- **Batch 3:** Integration & Extraction (3 micro-tasks: Field extraction, API endpoints, display)

**Each batch = One conversation session**

---

## BATCH 1: Foundation & Setup
**Status:** ⬜ Not Started  
**Goal:** Create project structure, basic Express server, and simple HTML interface
**Context Window Strategy:** Fresh conversation, 3 tasks maximum

### Task 1: Project Setup & Dependencies
**Status:** ⬜
**Implementation Checklist:**
- [ ] Create package.json with Express, Axios, dotenv dependencies
- [ ] Create folder structure (public/, services/, data/)
- [ ] Create .gitignore for node_modules and .env
- [ ] Create .env file with AIRCALL_API_ID and AIRCALL_API_TOKEN placeholders

**Manual Test Commands:**
```bash
# Test command 1
npm install
# Expected output: Dependencies installed successfully

# Test command 2  
ls -la
# Expected output: Should see package.json, public/, services/, data/ folders
```

**Success Criteria:** Project structure created with dependencies installed

---

### Task 2: Basic Express Server
**Status:** ⬜
**Implementation Checklist:**
- [ ] Create file: server.js
- [ ] Add function: startServer() with Express setup (10 lines max)
- [ ] Add route: GET / to serve static files
- [ ] Add route: GET /api/health for server check

**Manual Test Commands:**
```bash
# Test command 1
node server.js
# Expected output: Server running on port 3000

# Test command 2 (in new terminal)
curl http://localhost:3000/api/health
# Expected output: {"status":"ok"}
```

**Visual Verification:**
- [ ] Open http://localhost:3000 and verify page loads
- [ ] Check browser console for no errors

**Success Criteria:** Express server running on port 3000 with health check

---

### Task 3: Basic HTML Interface
**Status:** ⬜
**Implementation Checklist:**
- [ ] Create file: public/index.html
- [ ] Add form: URL input field and Process button
- [ ] Add div: Area for results display
- [ ] Add basic CSS styling inline

**Manual Test Commands:**
```bash
# Test command 1 (server should be running)
curl http://localhost:3000
# Expected output: HTML content with form

# Test command 2
# Open browser to http://localhost:3000
# Expected: See input field and Process Call button
```

**Visual Verification:**
- [ ] Open http://localhost:3000 and see form
- [ ] Input field accepts text
- [ ] Process button is clickable
- [ ] Results area is visible but empty

**Success Criteria:** Basic UI with form for Aircall link input

---

**Batch 1 Completion Checklist:**
- [ ] All tasks marked as ✅ Complete
- [ ] Server runs without errors
- [ ] UI loads and displays form
- [ ] Ready for Batch 2: Foundation ready for API integration

**Update After Completion:**
When this batch is done, update this section with:
- Actual files created
- Any deviations from plan
- Issues encountered
- Batch completion timestamp

---

## BATCH 2: Core Processing
**Status:** ⬜ Not Started  
**Goal:** Add real Aircall API integration, field extraction logic, and data storage
**Conversation Management:** Fresh start with Batch 1 context

### Task 4: Aircall API Integration & Storage Setup
**Status:** ⬜
**Implementation Checklist:**
- [ ] Create file: services/aircall.js
- [ ] Add function: fetchCallDetails() using GET /v1/calls/:id (15 lines max)
- [ ] Extract: user, raw_digits, started_at, duration, recording URL
- [ ] Create file: data/calls.json with empty array []
- [ ] Handle recording URL (expires in 1 hour - download or process immediately)

**Manual Test Commands:**
```bash
# Test command 1 (need valid call ID from Aircall)
node
> const aircall = require('./services/aircall.js')
> aircall.fetchCallDetails('YOUR_CALL_ID')
# Expected output: {user, raw_digits, started_at, duration, recording: '...'}

# Test command 2
cat data/calls.json
# Expected output: []

# Test command 3 - Test API connection
curl -u YOUR_API_ID:YOUR_API_TOKEN https://api.aircall.io/v1/calls
# Expected: List of recent calls with recording URLs
```

**Success Criteria:** Aircall API returns call data with recording URL

---

### Task 5: Audio Transcription Setup
**Status:** ⬜
**Implementation Checklist:**
- [ ] Create file: services/transcribe.js
- [ ] Add function: downloadAudio() to fetch from Aircall URL (10 lines max)
- [ ] Add function: transcribeAudio() using Google Speech-to-Text (15 lines max)
- [ ] Set up Google Cloud credentials in .env
- [ ] Handle audio format conversion if needed

**Manual Test Commands:**
```bash
# Test command 1 (need recording URL from Aircall)
node
> const transcribe = require('./services/transcribe.js')
> transcribe.downloadAudio('RECORDING_URL')
# Expected output: Audio file buffer or path

# Test command 2 (with test audio)
> transcribe.transcribeAudio('path/to/audio')
# Expected output: "Hello, I would like to schedule delivery..."
```

**Success Criteria:** Can download audio and get text transcript

---

### Task 6: Storage Functions
**Status:** ⬜
**Implementation Checklist:**
- [ ] Create file: services/extractor.js
- [ ] Add function: extractFields() for email regex (10 lines max)
- [ ] Add function: extractDates() for date patterns (10 lines max)
- [ ] Return object with businessEmail, deliveryDate, installationDate

**Manual Test Commands:**
```bash
# Test command 1 (in Node REPL)
node
> const extractor = require('./services/extractor.js')
> extractor.extractFields('Email is test@example.com deliver on March 15')
# Expected output: {businessEmail: 'test@example.com', deliveryDate: 'March 15', installationDate: null}

# Test command 2
> extractor.extractFields('no data here')
# Expected output: {businessEmail: null, deliveryDate: null, installationDate: null}
```

**Success Criteria:** Extraction functions identify email and date patterns

---

### Task 6: Storage Functions
**Status:** ⬜
**Implementation Checklist:**
- [ ] Create file: services/storage.js
- [ ] Add function: saveCall() to write to calls.json (10 lines max)
- [ ] Add function: getCalls() to read from calls.json (8 lines max)
- [ ] Handle file read/write errors

**Manual Test Commands:**
```bash
# Test command 1 (in Node REPL)
node
> const storage = require('./services/storage.js')
> storage.saveCall({id: 'test1', transcript: 'test'})
# Expected: Function completes without error

# Test command 2
> storage.getCalls()
# Expected output: Array with one call object

# Test command 3
cat data/calls.json
# Expected: JSON array with the saved call
```

**Success Criteria:** Can save and retrieve calls from JSON file

---

**Batch 2 Completion Checklist:**
- [ ] Real Aircall API connection works
- [ ] Can fetch call details and recording URL
- [ ] Audio transcription produces text
- [ ] Storage reads/writes to JSON
- [ ] Ready for Batch 3: Core services ready for integration

---

## BATCH 3: Integration & Extraction
**Status:** ⬜ Not Started  
**Goal:** Add field extraction, connect components with API endpoints, and display results
**Conversation Management:** Fresh start with previous batches context

### Task 7: Field Extraction Logic
**Status:** ⬜
**Implementation Checklist:**
- [ ] Create file: services/extractor.js
- [ ] Add function: extractFields() for email regex (10 lines max)
- [ ] Add function: extractDates() for date patterns (10 lines max)
- [ ] Return object with businessEmail, deliveryDate, installationDate

**Manual Test Commands:**
```bash
# Test command 1 (in Node REPL)
node
> const extractor = require('./services/extractor.js')
> extractor.extractFields('Email is test@example.com deliver on March 15')
# Expected output: {businessEmail: 'test@example.com', deliveryDate: 'March 15', installationDate: null}

# Test command 2
> extractor.extractFields('no data here')
# Expected output: {businessEmail: null, deliveryDate: null, installationDate: null}
```

**Success Criteria:** Extraction functions identify email and date patterns

---

### Task 8: API Endpoint Integration
**Status:** ⬜
**Implementation Checklist:**
- [ ] Update server.js: Add POST /api/process-call endpoint
- [ ] Connect: aircall.js + extractor.js + storage.js in endpoint
- [ ] Add: GET /api/calls endpoint for retrieval
- [ ] Return: Processed call data as JSON

**Manual Test Commands:**
```bash
# Test command 1
curl -X POST http://localhost:3000/api/process-call \
  -H "Content-Type: application/json" \
  -d '{"link":"test-aircall-link"}'
# Expected output: JSON with id, metadata, transcript, extractedFields

# Test command 2
curl http://localhost:3000/api/calls
# Expected output: Array of processed calls

# Test command 3
cat data/calls.json
# Expected: Updated with new call entry
```

**Success Criteria:** API processes calls end-to-end and stores results

---

### Task 9: Frontend Integration
**Status:** ⬜
**Implementation Checklist:**
- [ ] Update index.html: Add JavaScript for form submission
- [ ] Add function: submitCall() to POST to API (12 lines max)
- [ ] Add function: displayResults() to show response (10 lines max)
- [ ] Add: Recent calls list display

**Manual Test Commands:**
```bash
# Test command 1 - Visual test
# 1. Open http://localhost:3000
# 2. Enter "test-link" in input field
# 3. Click Process Call
# Expected: See mock transcript and extracted fields

# Test command 2 - Check network
# Open browser DevTools > Network tab
# Submit form
# Expected: POST request to /api/process-call with 200 response

# Test command 3 - Check display
# After submission
# Expected: Results show metadata, transcript, and extracted fields
```

**Visual Verification:**
- [ ] Form submission shows loading state
- [ ] Results display after processing
- [ ] Extracted fields are editable
- [ ] Recent calls list updates

**Success Criteria:** Complete flow from UI input to results display works

---

**Batch 3 Completion Checklist:**
- [ ] Field extraction identifies patterns
- [ ] API endpoints connected and working
- [ ] Frontend submits and displays results
- [ ] End-to-end flow: input → fetch → transcribe → extract → display → save
- [ ] Manual tests all passing

---

## Conversation Briefing Templates

### Starting Fresh Conversation:
```
I'm implementing the Onboarding Call Processor from the PRP document. 

**Completed So Far:**
- [List completed batches/tasks]

**Current Focus - Batch [X]: [Batch Name]**
Tasks for this conversation:
1. [Task name and brief description]
2. [Task name and brief description]

**Key PRP Requirements:**
- HTML/JS frontend, Node.js/Express backend
- Mock Aircall for testing, field extraction for email/dates
- JSON file storage, verbose readable code

Please help me implement these tasks following the PRP specifications.
```

### Debugging/Reset Template:
```
I need to debug/fix the Onboarding Call Processor implementation.

**Issue:**
[Describe what's broken]

**Current State:**
- [What's been built]
- [What's working]
- [What's failing]

**PRP Reference:**
Web-based system processing Aircall recordings with extraction of business email, delivery date, installation date.

Please help me fix this issue and get back on track.
```

### Continue Conversation Template:
```
Continuing implementation of Onboarding Call Processor.

**Just Completed:**
- [Task(s) just finished]

**Next Tasks in Batch [X]:**
- [Next task name]
- [Following task]

Let's proceed with [specific next task].
```

## Progress Tracking System

### Status Indicators:
- ⬜ Not Started
- 🟦 In Progress  
- ✅ Complete
- ❌ Blocked
- 🔄 Needs Revision

### Regression Testing Checklist:
After each batch, verify:
- [ ] Previous batch functionality still works
- [ ] No breaking changes introduced
- [ ] Integration points are stable
- [ ] Manual tests from previous batches pass

---

## Implementation Guidelines

### Task Breakdown Rules:
- **Maximum 10-15 lines of code per task**
- **2-3 tasks per batch maximum**
- Each task independently testable
- Clear file/function targets
- No task dependencies within same batch
- Every task must have specific manual test steps

### Testing Philosophy:
- **Test after EVERY task, not just at batch end**
- Manual verification with specific commands/actions
- No automated testing in skeleton phase
- Focus on observable behavior
- If a test fails, STOP and fix before proceeding

### Conversation Management:
- Start fresh after 3 tasks
- Always provide PRP context
- Reference completed work
- Clear next steps

## Critical Reminders:
- Follow PRP specifications exactly
- Verbose, readable code (no clever shortcuts)
- Test after EVERY task
- Document any deviations from plan
- Set up Aircall API credentials in .env file
- English extraction only for MVP

---

**Generated from:** `docs/prp.md`  
**Date:** 2025-09-25  
**Ready to implement:** Start with Batch 1, Task 1