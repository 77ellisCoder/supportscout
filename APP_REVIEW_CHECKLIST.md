# Apple App Store Review - Submission Checklist

**App Name:** SupportScout  
**Version:** 1.0.5  
**Bundle ID:** au.supportscout.app  
**Submission Date:** December 2024

---

## PRE-SUBMISSION PREPARATION

### Code & Build Quality
- [ ] Latest build compiled and tested on physical iOS device
- [ ] No crashes or errors during testing
- [ ] All features work smoothly on latest iOS version
- [ ] Tested on both iPhone and iPad (universal app)
- [ ] Build submitted via Testflight for internal testing
- [ ] No debug symbols or test code in production build
- [ ] All console errors/warnings addressed

### Demo Account
- [ ] Demo account created with `npm run create-demo-user`
- [ ] Email: `demo_user@supportscout.au`
- [ ] Password: [SECURE PASSWORD - not in repo]
- [ ] Demo account tested on physical device
- [ ] All features accessible in demo account
- [ ] Sample data loaded (20+ bands, venues, gigs)
- [ ] Photo upload tested and working
- [ ] Booking contacts and history visible

### Documentation Preparation
- [ ] APP_REVIEW_SUBMISSION.md created ✓
- [ ] APP_STORE_REVIEW_NOTES.txt created ✓
- [ ] DEMO_ACCOUNT_SETUP.md created ✓
- [ ] Privacy Policy drafted/completed
- [ ] Terms of Service drafted/completed
- [ ] Support contact email confirmed

---

## APP STORE CONNECT CONFIGURATION

### Metadata & Descriptions
- [ ] App name: "SupportScout"
- [ ] Subtitle: "Band & Gig Management Tool"
- [ ] Description written and reviewed
- [ ] Keywords: band, gig, booking, venue, Perth, music
- [ ] Category: Productivity or Business
- [ ] Support URL: [link to support page]
- [ ] Privacy Policy URL: [link to privacy policy]

### Screenshots
- [ ] 4-5 high-quality screenshots prepared
- [ ] Shows band database, compatibility scoring, lineup builder
- [ ] Text overlay explaining each feature
- [ ] Screenshots taken on latest iOS version
- [ ] Screenshots on physical device (not simulator)
- [ ] All text readable and clear

### Preview Video
- [ ] 30-second preview video recorded
- [ ] Shows app launch, login, key features
- [ ] Clear video quality, no glitches
- [ ] Demonstrates primary value proposition

---

## APP REVIEW INFORMATION - NOTES SECTION

Add to App Store Connect "Notes for App Review" field:

### Required Information
- [ ] Demo account credentials (email: demo_user@supportscout.au)
- [ ] Demo password in separate secure note
- [ ] Login instructions (copy from APP_STORE_REVIEW_NOTES.txt)
- [ ] App purpose and target audience description
- [ ] List of key features and user flows to test
- [ ] External services and integrations list
- [ ] Permission justifications (camera, photo, mic)
- [ ] Regional information (Perth/WA focus)
- [ ] Data handling and privacy approach

### Content Sections to Copy-Paste
1. Copy "APP PURPOSE & FUNCTIONALITY" section
2. Copy "DEMO ACCOUNT CREDENTIALS & INSTRUCTIONS"
3. Copy "KEY FEATURES TO DEMONSTRATE"
4. Copy "EXTERNAL SERVICES USED"
5. Copy "PERMISSIONS & JUSTIFICATION"
6. Copy "TESTING RECOMMENDATIONS"

---

## BUILD SUBMISSION

### Testflight Distribution
- [ ] Latest build uploaded to Testflight
- [ ] Demo account accessible on Testflight build
- [ ] Internal testing completed and passed
- [ ] All reviewers can access and test

### App Store Submission
- [ ] Version number correct (1.0.5)
- [ ] Build number incremented
- [ ] Release notes prepared and accurate
- [ ] "Automatic release after review" selected (or manual)
- [ ] All required fields filled in
- [ ] No warnings or errors in submission tool

---

## TECHNICAL REQUIREMENTS

### Permissions
- [ ] Privacy policy mentions all permissions
- [ ] Permission prompts are clear and timely
- [ ] Camera/Photo/Microphone actually used in app
- [ ] No unused permissions requested

### Authentication
- [ ] Apple Sign In implemented and working
- [ ] Google Sign In implemented and working
- [ ] Demo account login works immediately
- [ ] Session persistence verified
- [ ] Logout/sign out working

### Data & Security
- [ ] HTTPS used for all network requests
- [ ] Passwords hashed and salted
- [ ] Sensitive data encrypted at rest
- [ ] No hardcoded credentials in code
- [ ] No sensitive data in logs/console

### Device Compatibility
- [ ] Minimum iOS version: 14.0 (or higher, as specified in app.json)
- [ ] Tested on latest iOS version
- [ ] Responsive on iPhone and iPad
- [ ] Handles all screen sizes gracefully
- [ ] No crashes on any supported device

---

## FEATURE DEMONSTRATIONS

### Core Features to Verify Work
- [ ] Band database loads without crashes
- [ ] 20+ sample bands visible in demo account
- [ ] Band profiles display completely
- [ ] Compatibility scores calculated correctly
- [ ] Can create new gig
- [ ] Can add bands to lineup
- [ ] Lineup metrics display (draw, compatibility)
- [ ] Booking contacts visible
- [ ] Email history shown
- [ ] Calendar/scheduling visible
- [ ] Photos upload from camera or library
- [ ] No crashes during any workflow

### Account Flows
- [ ] Login succeeds with demo credentials
- [ ] Dashboard loads after login
- [ ] User profile/settings accessible
- [ ] Account information accurate
- [ ] Can navigate between all major sections
- [ ] Back buttons work correctly
- [ ] Session persists across app close/reopen

---

## CONTENT REVIEW CHECKLIST

### Screenshots & Marketing
- [ ] No placeholder text or Lorem Ipsum
- [ ] No broken images or missing content
- [ ] No reference to other apps or competing services
- [ ] Screenshots show actual app UI (not mock-ups)
- [ ] Marketing copy is accurate and professional
- [ ] No promises of features not in app

### In-App Content
- [ ] All text properly spelled and formatted
- [ ] No offensive or inappropriate content
- [ ] No auto-generated gibberish data
- [ ] Sample data is realistic (Perth bands, venues)
- [ ] Contact information is accurate
- [ ] No third-party branding misuse

### Compliance
- [ ] No prohibited functionality
- [ ] No health/medical claims (if applicable)
- [ ] Data usage complies with stated privacy policy
- [ ] No cryptocurrency or regulated financial services
- [ ] No gambling or lotteries

---

## COMMON REJECTION ISSUES - PREVENTION

### 2.1 App Completeness
- ✅ Demo account fully functional
- ✅ All major features working
- ✅ No obvious bugs or crashes
- ✅ Instructions clear and accurate
- ✅ Sample data sufficient for testing
- ✅ Phone/tablet both tested

### 2.3.3 Screenshots
- ✅ Shows app in actual use
- ✅ Not just login screen or splash
- ✅ All text readable and correct
- ✅ Taken on latest iOS

### 3.1.1 In-App Purchase (if applicable)
- ✅ Not applicable to SupportScout (no IAP)

### Privacy
- ✅ Privacy policy clear and complete
- ✅ All permissions explained
- ✅ User data handling transparent
- ✅ No unexpected data collection

---

## FINAL REVIEW BEFORE SUBMISSION

**24 Hours Before Submission:**
- [ ] Test demo account one final time on physical device
- [ ] Verify all documentation is complete and accurate
- [ ] Check App Store Connect entry for typos
- [ ] Confirm screenshots are properly sized and styled
- [ ] Review app review notes for clarity

**During Submission:**
- [ ] Don't update code after submission starts
- [ ] Keep demo account active and accessible
- [ ] Don't delete or modify demo data
- [ ] Monitor for rejection emails
- [ ] Be ready to respond to any questions within 24 hours

**After Submission:**
- [ ] Don't update marketing copy unnecessarily
- [ ] Keep demo account working until app is reviewed
- [ ] Monitor rejection status daily
- [ ] Prepare response plan if rejected
- [ ] Keep build in Testflight for testing

---

## RESUBMISSION NOTES

If rejected, follow this process:

1. **Review rejection reason** carefully
2. **Fix the specific issue** (not just random improvements)
3. **Re-test on physical device**
4. **Update all documentation** if needed
5. **Add explanatory note** to App Review explaining the fix
6. **Increment build number** and re-submit

Common rejection fixes:
- More detailed demo account instructions
- Higher quality screenshots
- Clearer app description
- Bug fixes and testing verification
- Additional external services documentation

---

## SUBMIT FOR REVIEW

When ready, in App Store Connect:

1. Go to "App Information" → "Pricing and Availability"
2. Set price (free if applicable)
3. Go to "Build" → Select latest build
4. Go to "App Review Information" → Notes section
5. **Add all required information from APP_STORE_REVIEW_NOTES.txt**
6. Click "Submit for Review"
7. Confirm submission

**Expected Review Time:** 24-48 hours

---

**Last Updated:** December 12, 2024  
**Status:** Ready for Submission  
**Demo Account:** demo_user@supportscout.au  

✅ All documentation prepared  
✅ Demo account functional  
✅ Ready to resubmit for App Review
