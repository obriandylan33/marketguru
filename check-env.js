require('dotenv').config();

console.log('🔍 Environment Variables Check');
console.log('==============================\n');

// Check if variables are set (without showing values)
const checks = [
  { name: 'GOOGLE_CLIENT_EMAIL', value: process.env.GOOGLE_CLIENT_EMAIL },
  { name: 'GOOGLE_PRIVATE_KEY', value: process.env.GOOGLE_PRIVATE_KEY },
  { name: 'GOOGLE_SPREADSHEET_ID', value: process.env.GOOGLE_SPREADSHEET_ID },
  { name: 'EMAIL_USER', value: process.env.EMAIL_USER },
  { name: 'EMAIL_PASS', value: process.env.EMAIL_PASS },
  { name: 'ADMIN_EMAIL', value: process.env.ADMIN_EMAIL }
];

checks.forEach(check => {
  const status = check.value ? '✅ Set' : '❌ Not Set';
  const length = check.value ? check.value.length : 0;
  console.log(`${check.name}: ${status} (${length} characters)`);
});

console.log('\n📋 Summary:');
const setCount = checks.filter(c => c.value).length;
const totalCount = checks.length;
console.log(`${setCount}/${totalCount} environment variables are set`);

if (setCount === totalCount) {
  console.log('🎉 All environment variables are configured!');
} else {
  console.log('⚠️  Some environment variables are missing.');
  console.log('Please check your .env file and ensure all variables are set.');
} 