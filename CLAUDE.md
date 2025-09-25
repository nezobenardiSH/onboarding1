# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is the Onboarding Call Processor - a web-based system that automates the processing of Aircall recordings for merchant onboarding. The system transcribes calls, extracts key information, and presents it in a dashboard for the onboarding team.

## Custom Commands Workflow

This project uses a three-stage development workflow:

1. **`/start`** - Project idea gathering and clarification
   - Conducts adaptive questioning to understand requirements
   - Outputs: `docs/idea-summary.md`

2. **`/prp-generator`** - Product Requirements Prompts generation
   - Creates technical requirements from idea summary
   - Reads: `docs/idea-summary.md`
   - Outputs: `docs/prp.md`

3. **`/implementation`** - Implementation plan creation
   - Breaks PRP into micro-tasks with test cases
   - Reads: `docs/prp.md`
   - Outputs: `docs/implementation-plan.md`

## Development Principles

### Micro-Task Implementation
- Tasks are limited to 10-15 lines of code maximum
- Each batch contains 2-3 tasks to manage context window
- Total project scope: 8-12 micro-tasks

### Testing Philosophy
- Manual testing after EVERY task completion
- Specific test commands and expected outputs provided
- Stop and fix if any test fails before proceeding

### Document Updates
- After each batch completion, update `docs/implementation-plan.md` with:
  - Actual implementation details
  - Test results
  - Files created/modified
  - Completion timestamp

## Current Project Details

### What We're Building
- **Purpose**: Automate onboarding call documentation 
- **Input**: Aircall recording links (manual paste initially)
- **Processing**: 
  1. Fetch call metadata and recording from Aircall API
  2. Transcribe audio using Google Speech-to-Text
  3. Extract key fields (business email, delivery date, installation date)
- **Output**: Dashboard showing transcript and extracted information

### Tech Stack
- **Frontend**: HTML/CSS/Vanilla JavaScript
- **Backend**: Node.js + Express
- **APIs**: Aircall API (for recordings), Google Speech-to-Text (for transcription)
- **Storage**: JSON files (local filesystem for POC)
- **Deployment**: Local (localhost:3000)

### Implementation Status
- ⬜ Batch 1: Foundation setup (server, UI, dependencies)
- ⬜ Batch 2: Core services (Aircall API, transcription, storage)
- ⬜ Batch 3: Integration (field extraction, API endpoints, frontend)

## Project Structure

```
onboarding1/
├── .claude/
│   └── commands/              # Custom commands for workflow
├── docs/                      # Project documentation
│   ├── idea-summary.md       # Project requirements summary
│   ├── prp.md               # Technical requirements (PRP)
│   └── implementation-plan.md # Detailed task breakdown
├── public/
│   └── index.html            # Frontend interface
├── services/
│   ├── aircall.js           # Aircall API integration
│   ├── transcribe.js        # Google Speech-to-Text
│   ├── extractor.js         # Field extraction logic
│   └── storage.js           # JSON file operations
├── data/
│   └── calls.json           # Processed calls storage
├── server.js                # Express server
├── package.json             # Dependencies
└── .env                     # API credentials (not in git)
```

## Key Implementation Guidelines

### Code Quality Requirements
- Verbose, readable code over compact solutions
- Maximum 15 lines per function
- Descriptive variable names
- Comments explaining business logic
- No nested ternary operators
- Separate files for different concerns

### Conversation Management
- Start fresh conversation for each batch
- Always provide PRP context when starting
- Reference completed work from previous batches
- Use provided conversation templates in implementation plan

## Working with This Repository

When implementing a project:
1. Always read the current `docs/implementation-plan.md` first
2. Check task status indicators (⬜ Not Started, 🟦 In Progress, ✅ Complete)
3. Implement tasks in order within each batch
4. Run manual tests after each task
5. Update documentation after batch completion

## Important Notes

- This is a skeleton-first approach - focus on MVP functionality
- No automated testing in initial implementation
- Each batch should be completed in a single conversation session
- If context window becomes an issue, start a fresh conversation using the provided templates

## API Requirements

### Aircall API
- **Credentials needed**: API ID and API Token (from Aircall dashboard)
- **Base URL**: `https://api.aircall.io/v1`
- **Authentication**: Basic Auth
- **Key endpoint**: `GET /v1/calls/:id` (returns call details with recording URL)
- **Note**: Recording URLs expire after 1 hour

### Google Speech-to-Text
- **Credentials needed**: Google Cloud service account JSON
- **Languages**: English, Bahasa Malaysia, Chinese (multi-language support)
- **Audio format**: Must handle various formats from Aircall

## Next Steps
1. Set up API credentials in `.env` file
2. Start with Batch 1 tasks from `docs/implementation-plan.md`
3. Test each component manually before proceeding
4. Update implementation plan after each batch completion