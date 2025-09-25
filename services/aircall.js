const axios = require('axios');
require('dotenv').config();

async function fetchCallDetails(callId) {
    const apiId = process.env.AIRCALL_API_ID;
    const apiToken = process.env.AIRCALL_API_TOKEN;
    const auth = Buffer.from(`${apiId}:${apiToken}`).toString('base64');
    
    const response = await axios.get(`https://api.aircall.io/v1/calls/${callId}`, {
        headers: { 'Authorization': `Basic ${auth}` }
    });
    
    const call = response.data.call;
    return {
        user: call.user?.name || 'Unknown',
        raw_digits: call.raw_digits,
        started_at: call.started_at,
        duration: call.duration,
        recording: call.recording
    };
}

module.exports = { fetchCallDetails };