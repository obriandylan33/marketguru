require('dotenv').config();
const nodemailer = require('nodemailer');
const config = require('./config');

async function testEmail() {
  try {
    console.log('📧 Testing Email Configuration...\n');
    
    const transporter = nodemailer.createTransport(config.email);
    
    const mailOptions = {
      from: config.email.auth.user,
      to: config.notifications.adminEmail,
      subject: 'Test Email - E-commerce Store',
      html: `
        <h2>Test Email</h2>
        <p>This is a test email to verify your email configuration.</p>
        <p><strong>From:</strong> ${config.email.auth.user}</p>
        <p><strong>To:</strong> ${config.notifications.adminEmail}</p>
        <p><strong>Time:</strong> ${new Date().toLocaleString()}</p>
        <hr>
        <p><em>If you receive this email, your email configuration is working correctly!</em></p>
      `
    };
    
    console.log('📤 Sending test email...');
    const info = await transporter.sendMail(mailOptions);
    
    console.log('✅ Email sent successfully!');
    console.log('📧 Message ID:', info.messageId);
    console.log('📬 Check your email inbox for the test message.');
    
  } catch (error) {
    console.error('❌ Email test failed:');
    console.error('Error:', error.message);
    
    if (error.code === 'EAUTH') {
      console.log('\n🔧 Solution:');
      console.log('1. Make sure 2-factor authentication is enabled on your Gmail');
      console.log('2. Generate an app password for your Gmail account');
      console.log('3. Update EMAIL_PASS in your .env file with the app password');
    }
  }
}

testEmail(); 