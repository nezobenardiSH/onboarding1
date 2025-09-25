# Onboarding Call Processing Platform

## Project Understanding
**Core Problem:** Onboarding team manually processes call recordings and updates systems after each merchant call, leading to time-consuming documentation and potential information loss

**Target Users:** 
- Primary: Internal onboarding team members who conduct merchant calls
- Secondary: Other internal team members who need visibility into onboarding progress
- Context: Merchants being onboarded (subjects of the calls)

**Solution Approach:** Automated system that pulls call recordings from Aircall, transcribes them in multiple languages, extracts key onboarding information, and presents both transcript and extracted data in a unified platform

**Key User Journey:** 
1. Call ends on Aircall
2. System automatically (or manually via link) retrieves audio and metadata
3. Audio gets transcribed with language detection (English/Bahasa Malaysia/Chinese)
4. AI extracts specific form fields from conversation
5. Team views transcript, call metadata, and extracted information in platform
6. Team can verify/edit extracted data before finalizing

**Success Looks Like:** 
- Onboarding team saves 15-30 minutes per call on documentation
- No missed information from calls
- Searchable transcript history for reference
- Accurate extraction of key dates and merchant details

**Technical Direction:**
- Integration: Aircall API for call recordings
- Transcription: Multi-language support (English, Bahasa Malaysia, Chinese)
- Platform: Web-based interface for viewing transcripts and extracted data
- Storage: Database for transcripts and extracted information
- Access: Company email authentication (future consideration)

**First Version Focus:**
- Pull call recording and metadata from Aircall (manual link input acceptable)
  - Metadata includes: caller name, phone number, date/time, duration
- Transcribe audio with language detection
- Extract specific fields from transcript: business email, hardware delivery date, installation date, etc.
- Display call metadata, transcript, and extracted summary in simple web interface
- Allow manual correction of extracted fields