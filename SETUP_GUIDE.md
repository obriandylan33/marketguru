# Google Sheets & Email Setup Guide

## Prerequisites
- Google account
- Gmail account for sending emails

## Step 1: Set up Google Sheets API

### 1.1 Create a Google Cloud Project
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google Sheets API:
   - Go to "APIs & Services" > "Library"
   - Search for "Google Sheets API"
   - Click on it and press "Enable"

### 1.2 Create Service Account
1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "Service Account"
3. Fill in the service account details:
   - Name: "E-commerce Sheets Service"
   - Description: "Service account for e-commerce customer data"
4. Click "Create and Continue"
5. Skip the optional steps and click "Done"

### 1.3 Generate Service Account Key
1. Click on your newly created service account
2. Go to the "Keys" tab
3. Click "Add Key" > "Create New Key"
4. Choose "JSON" format
5. Download the JSON file
6. **IMPORTANT**: Keep this file secure and never commit it to version control

### 1.4 Create Google Spreadsheet
1. Go to [Google Sheets](https://sheets.google.com/)
2. Create a new spreadsheet
3. Name it "Customer Orders" or similar
4. Copy the Spreadsheet ID from the URL:
   - URL format: `https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit`
   - Copy the SPREADSHEET_ID part = 1buFdkvfcamLaHDHGOloC_CKLUPzxAG2t8Sahuex7dsU

## Step 2: Configure Email Settings

### 2.1 Enable Gmail App Passwords
1. Go to your Google Account settings
2. Navigate to "Security"
3. Enable "2-Step Verification" if not already enabled
4. Go to "App passwords"
5. Generate a new app password for "Mail"
6. Save this password securely

## Step 3: Update Configuration

### 3.1 Environment Variables (Recommended)
Create a `.env` file in your project root:

```env
# Google Sheets Configuration
GOOGLE_CLIENT_EMAIL=your-service-account@your-project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_PRIVATE_KEY_HERE\n-----END PRIVATE KEY-----"
GOOGLE_SPREADSHEET_ID=your-spreadsheet-id-here

# Email Configuration
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Admin Email for Notifications
ADMIN_EMAIL=your-admin-email@gmail.com
```

### 3.2 Direct Configuration (Alternative)
Update `config.js` with your actual values:

```javascript
module.exports = {
  googleSheets: {
    clientEmail: 'your-service-account@your-project.iam.gserviceaccount.com',
    privateKey: '-----BEGIN PRIVATE KEY-----\nYOUR_PRIVATE_KEY_HERE\n-----END PRIVATE KEY-----',
    spreadsheetId: 'your-spreadsheet-id-here',
    sheetName: 'Customer Orders'
  },
  email: {
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
      user: 'your-email@gmail.com',
      pass: 'your-app-password'
    }
  },
  notifications: {
    adminEmail: 'your-admin-email@gmail.com',
    subject: 'New Customer Order - E-commerce Store'
  }
};
```

## Step 4: Install Dependencies

```bash
npm install dotenv
```

## Step 5: Load Environment Variables

Add this to the top of `app.js`:

```javascript
require('dotenv').config();
```

## Step 6: Test the Setup

1. Start your server: `npm start`
2. Complete a test checkout
3. Check your Google Sheets for new data
4. Check your email for notifications

## Troubleshooting

### Common Issues:

1. **"Invalid private key" error**
   - Make sure the private key is properly formatted with newlines
   - Use the exact format from the downloaded JSON file

2. **"Permission denied" error**
   - Make sure the service account has access to the spreadsheet
   - Share the spreadsheet with the service account email

3. **Email not sending**
   - Check that 2-factor authentication is enabled
   - Verify the app password is correct
   - Make sure "Less secure app access" is disabled

4. **Spreadsheet not found**
   - Verify the spreadsheet ID is correct
   - Make sure the spreadsheet is shared with the service account

## Security Notes

- Never commit credentials to version control
- Use environment variables for production
- Regularly rotate app passwords
- Monitor API usage in Google Cloud Console 
