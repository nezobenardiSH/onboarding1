const axios = require('axios');
const speech = require('@google-cloud/speech');
const fs = require('fs');

async function downloadAudio(recordingUrl) {
    const response = await axios.get(recordingUrl, {
        responseType: 'arraybuffer'
    });
    const audioBuffer = Buffer.from(response.data);
    return audioBuffer;
}

async function transcribeAudio(audioBuffer) {
    const client = new speech.SpeechClient();
    
    // Trim audio to first 5 minutes
    // MP3 at 128kbps = 16KB/s = 960KB/minute = 4.8MB for 5 minutes
    // But this call seems to be lower bitrate, so let's use proportional trimming
    const maxDuration = 5 * 60; // 5 minutes in seconds
    const estimatedBitrate = 32; // kbps (low quality phone recording)
    const maxBytes = (estimatedBitrate * 1000 / 8) * maxDuration; // approximately 1.2MB for 5 minutes
    
    let trimmedBuffer = audioBuffer;
    if (audioBuffer.length > maxBytes) {
        console.log(`Trimming audio from ${audioBuffer.length} bytes to ${maxBytes} bytes (first 5 minutes)`);
        trimmedBuffer = audioBuffer.slice(0, maxBytes);
    }
    
    const audioBytes = trimmedBuffer.toString('base64');
    
    const config = {
        encoding: 'MP3',
        sampleRateHertz: 8000,  // Phone audio standard sample rate
        languageCode: 'en-US',
        enableAutomaticPunctuation: true,
        model: 'phone_call',
        useEnhanced: true,
        // Add common business terms to improve recognition
        speechContexts: [{
            phrases: [
                'StoreHub', 'POS', 'point of sale', 'merchant',
                'onboarding', 'installation', 'delivery', 'setup',
                'router', 'device', 'cashier', 'receipt printer',
                'package', 'license', 'branches', 'store',
                'training', 'technician', 'business', 'cafe',
                'restaurant', 'retail', 'payment', 'online ordering',
                'Kuala Lumpur', 'Malaysia', 'Ringgit', 'RM'
            ],
            boost: 10  // Weight given to these terms
        }]
    };
    
    try {
        // Use regular sync recognition for trimmed audio
        const request = {
            audio: { content: audioBytes },
            config: config
        };
        
        console.log('Starting transcription of trimmed audio...');
        const [response] = await client.recognize(request);
        
        // Process results
        let transcript = '';
        
        if (response.results && response.results.length > 0) {
            transcript = response.results
                .map(result => result.alternatives[0].transcript)
                .join(' ');
        }
        
        console.log('Transcription complete');
        return transcript.trim() || 'No speech detected in audio';
    } catch (error) {
        console.error('Speech-to-Text error:', error.message);
        throw error;
    }
}

module.exports = { downloadAudio, transcribeAudio };