require('dotenv').config();
const config = require('./config');

console.log('🔧 Configuration Checker');
console.log('========================\n');

// Check Google Sheets Configuration
console.log('📊 Google Sheets Configuration:');
console.log('Client Email:', config.googleSheets.clientEmail);
console.log('Spreadsheet ID:', config.googleSheets.spreadsheetId);
console.log('Private Key:', config.googleSheets.privateKey.substring(0, 50) + '...');
console.log('Status:', config.googleSheets.clientEmail !== 'your-service-account@your-project.iam.gserviceaccount.com' ? '✅ Configured' : '❌ Not Configured');
console.log('');

// Check Email Configuration
console.log('📧 Email Configuration:');
console.log('Email User:', config.email.auth.user);
console.log('Admin Email:', config.notifications.adminEmail);
console.log('Email Password:', config.email.auth.pass !== 'your-app-password' ? '✅ Set' : '❌ Not Set');
console.log('Status:', config.email.auth.user !== 'your-email@gmail.com' ? '✅ Configured' : '❌ Not Configured');
console.log('');

// Check Environment Variables
console.log('🌍 Environment Variables:');
console.log('GOOGLE_CLIENT_EMAIL:', process.env.GOOGLE_CLIENT_EMAIL ? '✅ Set' : '❌ Not Set');
console.log('GOOGLE_PRIVATE_KEY:', process.env.GOOGLE_PRIVATE_KEY ? '✅ Set' : '❌ Not Set');
console.log('GOOGLE_SPREADSHEET_ID:', process.env.GOOGLE_SPREADSHEET_ID ? '✅ Set' : '❌ Not Set');
console.log('EMAIL_USER:', process.env.EMAIL_USER ? '✅ Set' : '❌ Not Set');
console.log('EMAIL_PASS:', process.env.EMAIL_PASS ? '✅ Set' : '❌ Not Set');
console.log('ADMIN_EMAIL:', process.env.ADMIN_EMAIL ? '✅ Set' : '❌ Not Set');
console.log('');

// Recommendations
console.log('💡 Recommendations:');
if (config.googleSheets.clientEmail === 'your-service-account@your-project.iam.gserviceaccount.com') {
  console.log('1. Follow the SETUP_GUIDE.md to configure Google Sheets API');
  console.log('2. Create a service account and download the JSON key file');
  console.log('3. Update your .env file with the correct credentials');
}

if (config.email.auth.user === 'your-email@gmail.com') {
  console.log('4. Set up Gmail app password for email notifications');
  console.log('5. Update EMAIL_USER and EMAIL_PASS in your .env file');
}

console.log('\n📝 Note: Even if Google Sheets/Email are not configured,');
console.log('   customer data will still be saved to orders.json file.'); 