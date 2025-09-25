const fs = require('fs').promises;
const path = require('path');

async function saveCall(callData) {
    const filePath = path.join(__dirname, '../data/calls.json');
    const existingData = await getCalls();
    existingData.push(callData);
    await fs.writeFile(filePath, JSON.stringify(existingData, null, 2));
}

async function getCalls() {
    const filePath = path.join(__dirname, '../data/calls.json');
    const data = await fs.readFile(filePath, 'utf8');
    return JSON.parse(data);
}

module.exports = { saveCall, getCalls };