# Fix Google Sheets Permission Issue

## 🔧 Step-by-Step Solution

### Step 1: Open Your Google Spreadsheet
1. Go to this URL: `https://docs.google.com/spreadsheets/d/1buFdkvfcamLaHDHGOloC_CKLUPzxAG2t8Sahuex7dsU/edit`

### Step 2: Share the Spreadsheet
1. Click the **"Share"** button (top right corner, next to your profile picture)
2. In the "Share with people and groups" dialog that opens:
   - **Email address**: `e-commerce-sheets-service@cohesive-memory-468221-j6.iam.gserviceaccount.com`
   - **Role**: Select **"Editor"** from the dropdown
   - **Uncheck** "Notify people" (optional)
3. Click **"Share"**

### Step 3: Verify the Share
1. You should see the service account email listed in the sharing settings
2. Make sure it has "Editor" permissions

### Step 4: Test the Fix
Run this command to test:
```bash
node test-sheets.js
```

## 🎯 Expected Result
You should see:
```
✅ Successfully accessed spreadsheet!
✅ Successfully appended test data!
🎉 Google Sheets is working correctly!
```

## ❌ If Still Not Working
If you still get permission errors:
1. Make sure you're logged into the correct Google account
2. Try sharing with "Viewer" first, then change to "Editor"
3. Check if the spreadsheet is in a shared drive (may need different permissions) 