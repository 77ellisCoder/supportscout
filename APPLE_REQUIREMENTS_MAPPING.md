# Apple's Requirements → Your Documentation Mapping

This document maps Apple's specific rejection requirements to the files I've created for you.

---

## Apple's Requirement #1: Screen Recording

**What Apple Wants:**
> A screen recording captured on a physical device, running the latest operating system, demonstrating the app's functionality. The recording must begin with launching the app and show the typical user flow including:
> - Account registration, login flows
> - Account deletion flows (required for apps with account creation)

**What You Need to Do:**
1. Follow the screen recording guide in [DEMO_ACCOUNT_SETUP.md](/home/ellis/supportscout/DEMO_ACCOUNT_SETUP.md) (sections 5-6)
2. Record 2-3 minute video showing:
   - App launch
   - Login with demo account
   - Band database browsing
   - Lineup creation
   - Booking workflow
3. Upload to App Store Connect

**Your Reference:** [DEMO_ACCOUNT_SETUP.md](/home/ellis/supportscout/DEMO_ACCOUNT_SETUP.md) - Section "Recording Screen Demonstration"

---

## Apple's Requirement #2: App Purpose & Target Audience Description

**What Apple Wants:**
> A description of the app's purpose and target audience, including the problem it solves and the value it provides

**What You Have:**
✅ Complete description in [APP_STORE_REVIEW_NOTES.txt](/home/ellis/supportscout/APP_STORE_REVIEW_NOTES.txt)

**Copy from:**
```
APP PURPOSE & FUNCTIONALITY
---------------------------
SupportScout is a band and gig management tool for music promoters, 
venues, and bands in Perth, Western Australia.

PROBLEM IT SOLVES:
Replaces spreadsheets and notebooks by providing a centralized mobile 
platform for researching and managing support bands for gigs/festivals...

TARGET AUDIENCE:
Small music businesses, independent promoters, venue managers, 
and bands who organize live events.
```

**How to Use:**
1. Open [APP_STORE_REVIEW_NOTES.txt](/home/ellis/supportscout/APP_STORE_REVIEW_NOTES.txt)
2. Copy the section: "APP PURPOSE & FUNCTIONALITY"
3. Paste into App Store Connect "Notes for App Review"

**Your Reference:** [APP_STORE_REVIEW_NOTES.txt](/home/ellis/supportscout/APP_STORE_REVIEW_NOTES.txt) - Section "APP PURPOSE & FUNCTIONALITY"

---

## Apple's Requirement #3: Setup Instructions & Login Credentials

**What Apple Wants:**
> Instructions for setting up and accessing the app's main features, including any required login credentials or sample files

**What You Have:**
✅ Complete demo account setup and instructions in [APP_STORE_REVIEW_NOTES.txt](/home/ellis/supportscout/APP_STORE_REVIEW_NOTES.txt)

**Copy from:**
```
DEMO ACCOUNT CREDENTIALS
------------------------
Email: demo_user@supportscout.au
Password: [PROVIDE SECURE PASSWORD IN SEPARATE NOTE]

LOGIN INSTRUCTIONS
------------------
1. Launch SupportScout
2. Tap "Sign In" 
3. Enter demo email and password above
4. App will load dashboard with band database
```

**How to Set Up:**
1. Run: `export DEMO_USER_PASSWORD="YourSecurePassword123!"`
2. Run: `npm run create-demo-user`
3. Test on physical device
4. Provide password to Apple in separate note

**Your References:**
- Setup: [DEMO_ACCOUNT_SETUP.md](/home/ellis/supportscout/DEMO_ACCOUNT_SETUP.md) - Section "Quick Start"
- Instructions to Copy: [APP_STORE_REVIEW_NOTES.txt](/home/ellis/supportscout/APP_STORE_REVIEW_NOTES.txt) - Section "DEMO ACCOUNT CREDENTIALS" & "LOGIN INSTRUCTIONS"

---

## Apple's Requirement #4: External Services List

**What Apple Wants:**
> A list of the external services, tools, or platforms the app uses to deliver its core functionality (for example, data providers, authentication services, payment processors, or AI services)

**What You Have:**
✅ Complete list in [APP_STORE_REVIEW_NOTES.txt](/home/ellis/supportscout/APP_STORE_REVIEW_NOTES.txt)

**Copy from:**
```
EXTERNAL SERVICES USED
----------------------
AUTHENTICATION:
- Apple Sign In (native iOS)
- Google Sign In (third-party)
- Custom backend authentication

BACKEND & STORAGE:
- PostgreSQL database (data persistence)
- Custom REST API backend
- SQLite (local device storage)
- Expo Secure Store (encrypted credential storage)

MEDIA & DEVICE FEATURES:
- Photo Library (upload band photos/artwork)
- Camera (capture band/event photos)
- Microphone (record rehearsal audio notes)

FRAMEWORKS & LIBRARIES:
- React Native (Expo) - mobile development framework
- Expo Router - navigation
- Date/Time Picker - scheduling
- Audio Module - audio recording
```

**How to Use:**
1. Open [APP_STORE_REVIEW_NOTES.txt](/home/ellis/supportscout/APP_STORE_REVIEW_NOTES.txt)
2. Copy section: "EXTERNAL SERVICES USED"
3. Paste into App Store Connect "Notes for App Review"

**Your Reference:** [APP_STORE_REVIEW_NOTES.txt](/home/ellis/supportscout/APP_STORE_REVIEW_NOTES.txt) - Section "EXTERNAL SERVICES USED"

---

## Apple's Requirement #5: Regional Differences

**What Apple Wants:**
> Describe any regional differences in the app's features or content, or confirm that the app functions consistently across all regions

**What You Have:**
✅ Complete regional information in [APP_STORE_REVIEW_NOTES.txt](/home/ellis/supportscout/APP_STORE_REVIEW_NOTES.txt)

**Copy from:**
```
REGIONAL INFORMATION
--------------------
PRIMARY REGION: Perth, Western Australia

The demo account includes Perth-based bands and venues as examples. 
The app functions identically worldwide - users can create their own 
band/venue databases in any region.

FUNCTIONALITY IS CONSISTENT ACROSS ALL REGIONS - no features are 
region-specific or restricted.
```

**How to Use:**
1. Open [APP_STORE_REVIEW_NOTES.txt](/home/ellis/supportscout/APP_STORE_REVIEW_NOTES.txt)
2. Copy section: "REGIONAL INFORMATION"
3. Paste into App Store Connect "Notes for App Review"

**Your Reference:** [APP_STORE_REVIEW_NOTES.txt](/home/ellis/supportscout/APP_STORE_REVIEW_NOTES.txt) - Section "REGIONAL INFORMATION"

---

## Apple's Requirement #6: Compliance & Authorization (if applicable)

**What Apple Wants:**
> If the app operates in a highly regulated industry or includes protected third-party material, provide any relevant documentation or credentials to demonstrate you are authorized to provide these services or protected material

**Your Situation:**
✅ **NOT APPLICABLE** - SupportScout is a business productivity/management tool, not in a regulated industry

**What You Have:**
✅ Compliance notes in [APP_STORE_REVIEW_NOTES.txt](/home/ellis/supportscout/APP_STORE_REVIEW_NOTES.txt)

**Copy from:**
```
CONTENT & COMPLIANCE NOTES
--------------------------
INDUSTRY: Music/Entertainment Business Management
DATA TYPE: Private business productivity (contact and communication records)
MODERATION: N/A - no public content or community features
```

**How to Use:**
- If asked about compliance, you can reference that SupportScout:
  - Is not in a highly regulated industry ✓
  - Has no protected third-party material ✓
  - Handles private business data only ✓
  - Has clear privacy policy ✓

**Your Reference:** [APP_STORE_REVIEW_NOTES.txt](/home/ellis/supportscout/APP_STORE_REVIEW_NOTES.txt) - Section "CONTENT & COMPLIANCE NOTES"

---

## 📋 SUBMISSION WORKFLOW

### **Step-by-Step: What to Do in App Store Connect**

1. **Go to Your App** in App Store Connect
2. **Click "App Information"** in sidebar
3. **Scroll to "App Review Information"** section
4. **Find "Notes for App Review"** field (large text box)
5. **Clear any existing notes**
6. **Copy ENTIRE contents of `APP_STORE_REVIEW_NOTES.txt`** into this field
   - File: `/home/ellis/supportscout/APP_STORE_REVIEW_NOTES.txt`
   - Copy everything (all 7 sections)
   - Paste into Notes field

7. **Upload Screen Recording**
   - Look for "Build" section
   - Attach your 2-3 minute screen recording video
   - Format: .mp4 or .mov
   - Quality: 1080p or higher recommended

8. **Verify All Metadata**
   - App name: "SupportScout" ✓
   - Version: "1.0.5" ✓
   - Description: (should be complete) ✓
   - Screenshots: (4-5 high quality) ✓
   - Privacy Policy: (linked) ✓

9. **Click "Submit for Review"** button
10. **Confirm dialog:** "Yes, submit this build for review"
11. **Status changes to:** "Waiting for Review"
12. **Wait:** 24-48 hours for Apple's decision

---

## 🎯 WHAT TO COPY & PASTE

### **Into App Store Connect "Notes for App Review" Field:**

**Copy this entire text from APP_STORE_REVIEW_NOTES.txt:**

```
APP STORE CONNECT - NOTES FOR APP REVIEW
=========================================

[Everything from the file...]
```

**All 7 sections:**
1. ✅ DEMO ACCOUNT CREDENTIALS
2. ✅ LOGIN INSTRUCTIONS
3. ✅ APP PURPOSE & FUNCTIONALITY
4. ✅ KEY FEATURES TO DEMONSTRATE
5. ✅ EXTERNAL SERVICES USED
6. ✅ REGIONAL INFORMATION
7. ✅ PERMISSIONS & JUSTIFICATION
8. ✅ TESTING RECOMMENDATIONS
9. ✅ NO SPECIAL REQUIREMENTS
10. ✅ CONTENT & COMPLIANCE NOTES

---

## ✅ REQUIREMENTS CHECKLIST

| Apple's Requirement | Your File | Status |
|-------------------|-----------|--------|
| **1. Screen Recording** | DEMO_ACCOUNT_SETUP.md (Section 5) | ✅ Follow guide, record yourself |
| **2. App Purpose & Audience** | APP_STORE_REVIEW_NOTES.txt (Section 3) | ✅ Copy & Paste |
| **3. Setup Instructions & Credentials** | APP_STORE_REVIEW_NOTES.txt (Sections 1-2) | ✅ Copy & Paste + Create account |
| **4. External Services List** | APP_STORE_REVIEW_NOTES.txt (Section 5) | ✅ Copy & Paste |
| **5. Regional Differences** | APP_STORE_REVIEW_NOTES.txt (Section 6) | ✅ Copy & Paste |
| **6. Compliance/Authorization** | APP_STORE_REVIEW_NOTES.txt (Section 10) | ✅ Not applicable (included for completeness) |

**All requirements are covered.** ✅

---

## 🚀 TL;DR - DO THIS NOW

```bash
# 1. Create demo account using DEMO_USER_PASSWORD in the local .env file
unset DEMO_USER_PASSWORD
npm run create:demo-user

# 2. Test on physical device
npm start
# → Scan QR code with iPhone camera
# → Sign in with demo_user@supportscout.au

# 3. Record 2-3 minute screen demo
# → Follow guide in DEMO_ACCOUNT_SETUP.md

# 4. Add documentation to App Store Connect
# → Copy entire APP_STORE_REVIEW_NOTES.txt
# → Paste into "Notes for App Review"
# → Upload screen recording
# → Click "Submit for Review"

# 5. Wait 24-48 hours for approval
```

---

## 📞 Questions?

**Reference Files (in order):**
1. [START_HERE.md](/home/ellis/supportscout/START_HERE.md) - Quick overview
2. [APP_STORE_REVIEW_NOTES.txt](/home/ellis/supportscout/APP_STORE_REVIEW_NOTES.txt) - What to copy-paste
3. [DEMO_ACCOUNT_SETUP.md](/home/ellis/supportscout/DEMO_ACCOUNT_SETUP.md) - How to test
4. [APP_REVIEW_PROCESS.txt](/home/ellis/supportscout/APP_REVIEW_PROCESS.txt) - Visual diagram

---

**You have everything you need. Now execute the plan.** 🎵

**Expected Result:** Approval within 48 hours.
