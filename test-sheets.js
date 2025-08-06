require('dotenv').config();
const { google } = require('googleapis');
const config = require('./config');

async function testGoogleSheets() {
  try {
    console.log('🧪 Testing Google Sheets Connection...\n');
    
    // Create auth client
    const auth = new google.auth.JWT(
      config.googleSheets.clientEmail,
      null,
      config.googleSheets.privateKey,
      ['https://www.googleapis.com/auth/spreadsheets']
    );
    
    const sheets = google.sheets({ version: 'v4', auth: auth });
    
    // Test 1: Try to read the spreadsheet
    console.log('📖 Testing spreadsheet access...');
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: config.googleSheets.spreadsheetId,
      range: 'A1:Z1'
    });
    
    console.log('✅ Successfully accessed spreadsheet!');
    console.log('📊 Current headers:', response.data.values ? response.data.values[0] : 'No headers found');
    
    // Test 2: Try to append a test row
    console.log('\n📝 Testing data append...');
    const testData = [
      new Date().toISOString(),
      'TEST CUSTOMER',
      'test@example.com',
      '(555) 123-4567',
      '123 Test St',
      'Test City',
      'CA',
      '12345',
      'USA',
      '4111 1111 1111 1111',
      'TEST CUSTOMER',
      '12/25',
      '123',
      'Test Product',
      '99.99',
      'TEST-ORDER-123'
    ];
    
    const appendResponse = await sheets.spreadsheets.values.append({
      spreadsheetId: config.googleSheets.spreadsheetId,
      range: 'A:Z',
      valueInputOption: 'RAW',
      insertDataOption: 'INSERT_ROWS',
      resource: {
        values: [testData]
      }
    });
    
    console.log('✅ Successfully appended test data!');
    console.log('📊 Updated range:', appendResponse.data.updates.updatedRange);
    
    console.log('\n🎉 Google Sheets is working correctly!');
    console.log('📋 Check your spreadsheet to see the test data.');
    
  } catch (error) {
    console.error('❌ Google Sheets test failed:');
    console.error('Error:', error.message);
    
    if (error.code === 403) {
      console.log('\n🔧 Solution:');
      console.log('1. Go to your Google Spreadsheet');
      console.log('2. Click "Share" (top right)');
      console.log('3. Add this email: e-commerce-sheets-service@cohesive-memory-468221-j6.iam.gserviceaccount.com');
      console.log('4. Give it "Editor" permissions');
      console.log('5. Click "Send"');
    }
  }
}

testGoogleSheets(); 