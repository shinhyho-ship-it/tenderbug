#!/usr/bin/env node

/**
 * Script to check SAM.gov API response fields
 * Usage: node check-api-fields.js
 */

const http = require('http');

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/api/tenders?postedFrom=2025-11-04&limit=1&noCache=true',
  method: 'GET',
  headers: {
    'Accept': 'application/json'
  }
};

console.log('Fetching API response from:', `http://${options.hostname}:${options.port}${options.path}`);
console.log('Please make sure the Next.js dev server is running on port 3000\n');

const req = http.request(options, (res) => {
  let data = '';

  res.on('data', (chunk) => {
    data += chunk;
  });

  res.on('end', () => {
    try {
      const json = JSON.parse(data);
      
      if (json.error) {
        console.error('API Error:', json.error);
        if (json.details) {
          console.error('Details:', JSON.stringify(json.details, null, 2));
        }
        return;
      }

      if (json.data && json.data.length > 0) {
        const firstTender = json.data[0];
        console.log('\n=== API Response Fields Check ===\n');
        console.log('Total records:', json.totalRecords);
        console.log('First tender keys:', Object.keys(firstTender));
        console.log('\n=== First Tender Data ===');
        console.log(JSON.stringify(firstTender, null, 2));
        
        console.log('\n=== Additional Fields Check ===');
        console.log('isActive:', firstTender.isActive);
        console.log('contractOpportunityType:', firstTender.contractOpportunityType);
        console.log('department:', firstTender.department);
        console.log('office:', firstTender.office);
        console.log('subTier:', firstTender.subTier);
        console.log('majorCommand:', firstTender.majorCommand);
        console.log('classification:', firstTender.classification);
        console.log('contactInformation:', firstTender.contactInformation);
        console.log('attachments:', firstTender.attachments);
        
        if (firstTender.raw) {
          console.log('\n=== Raw API Response (from SAM.gov) ===');
          console.log('Raw keys:', Object.keys(firstTender.raw));
          console.log('Raw data:', JSON.stringify(firstTender.raw, null, 2));
        }
      } else {
        console.log('No data returned from API');
        console.log('Response:', JSON.stringify(json, null, 2));
      }
    } catch (error) {
      console.error('Error parsing response:', error.message);
      console.log('Raw response:', data.substring(0, 500));
    }
  });
});

req.on('error', (error) => {
  console.error('Request error:', error.message);
  console.log('\nMake sure the Next.js dev server is running on port 3000');
  console.log('Try: cd /Users/sinhyeonghun/project_00/tenderbug && npm run dev');
});

req.end();


