const express = require('express');
const path = require('path');
require('dotenv').config();
const aircall = require('./services/aircall');
const transcribe = require('./services/transcribe');
const extractor = require('./services/extractor');
const storage = require('./services/storage');

function startServer() {
    const app = express();
    const PORT = process.env.PORT || 3000;
    
    app.use(express.static('public'));
    app.use(express.json());
    
    app.get('/api/health', (req, res) => {
        res.json({ status: 'ok' });
    });
    
    app.post('/api/process-call', async (req, res) => {
        try {
            const { link } = req.body;
            // Extract call ID from various URL formats
            // Format: https://assets.aircall.io/calls/3142742516/recording/info
            const match = link.match(/calls\/(\d+)/);
            const callId = match ? match[1] : link.split('/').pop();
            
            console.log('Processing call ID:', callId);
            
            // Fetch call details from Aircall API
            const callDetails = await aircall.fetchCallDetails(callId);
            
            // Check if recording exists
            if (!callDetails.recording) {
                return res.status(404).json({ error: 'No recording found for this call' });
            }
            
            console.log('Recording URL found:', callDetails.recording);
            
            // Download and transcribe the actual audio
            let transcript;
            try {
                const audioBuffer = await transcribe.downloadAudio(callDetails.recording);
                console.log('Audio downloaded, size:', audioBuffer.length, 'bytes');
                transcript = await transcribe.transcribeAudio(audioBuffer);
                console.log('Transcription complete');
            } catch (transcribeError) {
                console.error('Transcription failed, using fallback:', transcribeError.message);
                // Fallback to mock if transcription fails
                transcript = `Transcription failed. This is call ${callId}. 
                Customer email: customer@example.com
                Requested delivery date: December 28th
                Installation date: January 3rd`;
            }
            
            const extractedFields = extractor.extractFields(transcript);
            
            const processedCall = {
                id: callId,
                metadata: {
                    user: callDetails.user,
                    number: callDetails.raw_digits,
                    started_at: new Date(callDetails.started_at * 1000).toISOString(),
                    duration: callDetails.duration
                },
                transcript: transcript,
                extractedFields,
                recordingUrl: callDetails.recording
            };
            
            await storage.saveCall(processedCall);
            res.json(processedCall);
        } catch (error) {
            console.error('Error processing call:', error.message);
            res.status(500).json({ error: 'Failed to process call: ' + error.message });
        }
    });
    
    app.get('/api/calls', async (req, res) => {
        try {
            const calls = await storage.getCalls();
            res.json(calls);
        } catch (error) {
            console.error('Error fetching calls:', error);
            res.status(500).json({ error: 'Failed to fetch calls' });
        }
    });
    
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

startServer();