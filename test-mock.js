// Mock test for complete flow
const storage = require('./services/storage');
const extractor = require('./services/extractor');

async function testCompleteFlow() {
    console.log('Testing complete flow...');
    
    // Test extractor with sample transcript
    const mockTranscript = 'Hello, my email is john@example.com. We need delivery on March 20 and installation on March 25.';
    const extracted = extractor.extractFields(mockTranscript);
    console.log('Extracted fields:', extracted);
    
    // Test storage
    const mockCall = {
        id: 'test-' + Date.now(),
        metadata: {
            user: 'Test User',
            number: '+1234567890',
            started_at: new Date().toISOString(),
            duration: 120
        },
        transcript: mockTranscript,
        extractedFields: extracted
    };
    
    await storage.saveCall(mockCall);
    console.log('Call saved successfully');
    
    const calls = await storage.getCalls();
    console.log('Total calls in storage:', calls.length);
    console.log('Latest call:', calls[calls.length - 1]);
}

testCompleteFlow().catch(console.error);