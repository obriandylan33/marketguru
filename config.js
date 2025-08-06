module.exports = {
  // Google Sheets Configuration
  googleSheets: {
    // You'll need to replace these with your actual Google Sheets credentials
    // Follow the setup instructions below
    clientEmail: process.env.GOOGLE_CLIENT_EMAIL || 'your-service-account@your-project.iam.gserviceaccount.com',
    privateKey: process.env.GOOGLE_PRIVATE_KEY || '-----BEGIN PRIVATE KEY-----\nYOUR_PRIVATE_KEY_HERE\n-----END PRIVATE KEY-----',
    spreadsheetId: process.env.GOOGLE_SPREADSHEET_ID || 'your-spreadsheet-id-here',
    sheetName: 'Customer Orders' // Name of the sheet tab
  },
  
  // Email Configuration
  email: {
    // Gmail SMTP settings
    host: 'smtp.gmail.com',
    port: 587,
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.EMAIL_USER || 'your-email@gmail.com',
      pass: process.env.EMAIL_PASS || 'your-app-password'
    }
  },
  
  // Notification settings
  notifications: {
    adminEmail: process.env.ADMIN_EMAIL || 'your-admin-email@gmail.com',
    subject: 'New Customer Order - E-commerce Store'
  }
}; 