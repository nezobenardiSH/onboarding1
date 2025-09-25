// Field extraction service for transcripts

// Extract email, delivery date, and installation date
function extractFields(transcript) {
    const emailMatch = transcript.match(/([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)/);
    const businessEmail = emailMatch ? emailMatch[0] : null;
    
    const dates = extractDates(transcript);
    
    return {
        businessEmail,
        deliveryDate: dates.delivery,
        installationDate: dates.installation
    };
}

// Extract date patterns from text
function extractDates(text) {
    const datePattern = /(January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{1,2}|\d{1,2}\/\d{1,2}\/\d{2,4}|\d{1,2}-\d{1,2}-\d{2,4}/gi;
    const matches = text.match(datePattern) || [];
    
    const deliveryKeywords = /deliver|delivery|ship|shipping/i;
    const installKeywords = /install|installation|setup|set up/i;
    
    let delivery = null;
    let installation = null;
    
    const sentences = text.split(/[.!?]+/);
    sentences.forEach(sentence => {
        if (deliveryKeywords.test(sentence) && !delivery) {
            const dateMatch = sentence.match(datePattern);
            if (dateMatch) delivery = dateMatch[0];
        }
        if (installKeywords.test(sentence) && !installation) {
            const dateMatch = sentence.match(datePattern);
            if (dateMatch) installation = dateMatch[0];
        }
    });
    
    return { delivery, installation };
}

module.exports = {
    extractFields,
    extractDates
};