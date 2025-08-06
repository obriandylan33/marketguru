# Fix Gmail Authentication Issue

## 🔧 Step-by-Step Solution

### Step 1: Enable 2-Factor Authentication
1. Go to your Google Account: https://myaccount.google.com/
2. Click **"Security"** in the left sidebar
3. Find **"2-Step Verification"** and click **"Get started"**
4. Follow the setup process (usually involves your phone)

### Step 2: Generate App Password
1. Go to your Google Account: https://myaccount.google.com/
2. Click **"Security"** in the left sidebar
3. Find **"App passwords"** (under "2-Step Verification")
4. Click **"App passwords"**
5. Select **"Mail"** from the dropdown
6. Click **"Generate"**
7. **Copy the 16-character password** (it looks like: `abcd efgh ijkl mnop`)

### Step 3: Update Your .env File
1. Open your `.env` file
2. Find the line: `EMAIL_PASS=your-app-password`
3. Replace `your-app-password` with the 16-character app password you copied
4. Save the file

### Step 4: Test the Fix
Run this command to test:
```bash
node test-email.js
```

## 🎯 Expected Result
You should see:
```
✅ Email sent successfully!
📧 Message ID: [some-id]
📬 Check your email inbox for the test message.
```

## ❌ If Still Not Working
If you still get authentication errors:
1. Make sure you're using the correct Gmail address
2. Make sure the app password is exactly 16 characters (no spaces)
3. Try generating a new app password
4. Check if your Gmail account has any security restrictions

## 📧 Alternative: Use a Different Email Service
If Gmail continues to have issues, you can switch to:
- Outlook/Hotmail
- Yahoo Mail
- Or any other SMTP service 