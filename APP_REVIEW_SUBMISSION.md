# SupportScout - App Store Review Submission Documentation

This document contains all required information for Apple App Store Review submission.

---

## 1. APP PURPOSE & DESCRIPTION

**App Name:** SupportScout

**Version:** 1.0.5

**Primary Purpose:**
SupportScout is a band and gig management application designed for music promoters, venues, and bands in Perth, Western Australia. It replaces spreadsheets and notebooks by providing a centralized platform for researching, ranking, and managing support acts for gigs and festivals.

**Target Audience:**
Small music businesses, independent promoters, venue managers, and bands in Perth and surrounding Western Australian regions who organize live events and need to manage band lineups efficiently.

**Problem It Solves:**
Music promoters and venues traditionally rely on spreadsheets, emails, and notebooks to track:
- Available support bands and their details
- Band compatibility and audience overlap
- Previous gig history and performance quality
- Booking contacts and communication history
- Lineup combinations and expected audience draw

SupportScout consolidates all of this into a mobile application, enabling faster decision-making and professional lineup curation.

**Value Proposition:**
- **Band Database:** Centralized profiles with genres, member info, social media links, and contact details
- **Compatibility Scoring:** Algorithmic ranking of bands based on musical fit, audience overlap, and performance quality
- **Gig History Tracking:** Records of previous performances and upcoming events
- **Booking CRM:** Contact management with email history and follow-up reminders
- **Lineup Builder:** Visual tools to construct complete gigs and analyze expected draw and compatibility

---

## 2. DEMO ACCOUNT CREDENTIALS

**Email:** `demo_user@supportscout.au`

**Password:** *(Provided in separate secure note to App Review team)*

**Setup Instructions:**
1. Launch SupportScout
2. Tap "Sign In"
3. Enter the email and password above
4. You will be logged into the demo account with sample band data

**Demo Account Features:**
- Pre-populated band database with Perth-based bands
- Sample gig records and venue information
- Demonstration of the ranking engine and compatibility scoring
- Booking contact records with communication history
- Lineup builder with pre-constructed example lineups

---

## 3. KEY USER FLOWS TO TEST

### 3.1 Account Registration & Login Flow
1. **Login Screen:** App launches with authentication screen
2. **Sign In:** Enter demo credentials to authenticate
3. **Dashboard Access:** After successful login, user is taken to band database view
4. **Session Persistence:** App maintains session across app closes and reopens

### 3.2 Core Features Demonstration

#### Band Management
1. Browse band database (populated with Perth-based bands)
2. View band profile details:
   - Band name and genres
   - Member information
   - Social media links
   - Contact information
3. Edit band details
4. Add notes and internal comments

#### Compatibility Scoring
1. View compatibility scores for each band
2. Understand scoring factors:
   - Musical compatibility
   - Audience overlap
   - Current momentum
   - Professionalism
   - Availability
3. Sort/filter bands by compatibility score

#### Gig & Lineup Management
1. Create a new gig
2. Select venue from database
3. Build lineup by adding bands
4. View aggregated metrics:
   - Expected audience draw
   - Overall compatibility score
   - Genre diversity
5. Save lineup for future reference

#### Booking CRM
1. View band contact information
2. Access email communication history
3. Create follow-up reminders
4. Record booking conversations

#### Calendar/Schedule References
1. View calendar with upcoming gigs
2. Check band availability for dates
3. Plan rehearsals and rehearsal schedules

### 3.3 Account Deletion Flow
*If user initiates account deletion:*
1. Access account settings
2. Select "Delete Account"
3. Confirm deletion with password
4. All user data is permanently deleted
5. User is returned to login screen

---

## 4. EXTERNAL SERVICES & INTEGRATIONS

### Authentication
- **Apple Sign In** - iOS native authentication
- **Google Sign In** - Third-party authentication option
- **Custom Email/Password Auth** - Backend authentication service

### Backend Services
- **PostgreSQL Database** - Primary data storage (hosted backend)
- **Custom REST API** - Application backend for data persistence

### Storage & Media
- **Photo Library Access** - For uploading band photos and artwork
- **Camera** - For capturing live band photos and event documentation
- **Audio Recording** - For recording rehearsal audio and performance notes

### Mobile Frameworks
- **React Native (Expo)** - Cross-platform mobile development
- **Expo Router** - Navigation and routing
- **SQLite (via expo-sqlite)** - Local device storage
- **Expo Secure Store** - Secure credential storage

### Additional Libraries
- **Date/Time Picker** - For scheduling and date selection
- **Audio Module** - For audio recording functionality

---

## 5. REGIONAL INFORMATION

**Primary Region:** Perth, Western Australia

**Regional Functionality:**
- Database includes Perth-based bands and venues
- Venue and location information specific to Western Australian venues
- Contact information for local promoters and musicians

**Consistency Across Regions:**
The app functions identically across all regions. Users in other locations can:
- Create their own band profiles
- Build their own venue database
- Establish their own lineups and gigs

The core functionality is location-agnostic; the demo data is simply Perth-focused as an example.

---

## 6. TESTING NOTES FOR REVIEWERS

### Device Requirements
- **iOS Minimum:** iOS 14.0 or later
- **Device Types:** iPhone and iPad (universal app)
- **Testing Recommendation:** Test on latest iOS version and at least one iPad to verify tablet compatibility

### Expected Functionality
- App should launch without crashes
- Demo login should work immediately with provided credentials
- Band database should load with 20+ sample bands
- Lineup builder should respond smoothly to band selection
- Scoring calculations should display instantly
- Photo upload should work (using simulator photo library or device photos)

### Sample Data Included
The demo account is pre-populated with:
- **20+ Band Profiles** with realistic Perth music scene data
- **5 Venue Records** with capacity and stage information
- **3 Sample Gigs** demonstrating lineup construction
- **Email Communication History** showing booking process
- **Performance Ratings** and compatibility scores

### No Special Requirements
- No subscription is required to use the demo account
- No in-app purchases
- No premium features hidden behind paywalls
- All features are accessible to all users

---

## 7. COMPLIANCE & DATA HANDLING

### Privacy & Data
- User data is encrypted in transit (HTTPS)
- Passwords are hashed and salted in database
- Photo uploads are stored securely on backend
- Local device data is encrypted via Expo Secure Store

### Permissions Used
**iOS Permissions:**
- **Photo Library:** To allow users to upload band photos
- **Camera:** To capture live event photos
- **Microphone:** To record rehearsal audio for performance notes

**Android Permissions:**
- Record audio for rehearsal documentation
- Audio settings modification for playback control
- Foreground services for media playback

### Content Moderation
- User-generated band profiles are managed by account owner
- No public-facing community features or user-generated content sharing
- No third-party content moderation required (private usage)

### Industry Classification
- **Industry:** Music/Entertainment Management
- **Data Classification:** Business productivity tool
- **Sensitive Data:** Contact information and business communication history (all encrypted)

---

## 8. VIDEO DEMONSTRATION REQUIREMENTS

Your screen recording should demonstrate:

✅ **App Launch** - Show app icon and launch splash screen

✅ **Login Flow** - Sign in with demo account credentials

✅ **Band Database** - Scroll through list of 20+ bands with details

✅ **Band Profile** - Tap a band to view full details:
- Photos
- Member information
- Genres and social links
- Compatibility score

✅ **Compatibility Scoring** - Explain how bands are ranked

✅ **Lineup Creation** - Build a sample gig lineup:
- Select venue
- Add 4-5 bands
- Show final metrics

✅ **Booking Management** - View contact info and communication history

✅ **Calendar Integration** - Show gig dates and scheduling

✅ **Settings/Account** - Demonstrate account structure (but do not delete account during recording)

---

## ADDITIONAL RESOURCES

- **Privacy Policy:** [Include link or attach]
- **Terms of Service:** [Include link or attach]
- **Support Email:** [support@supportscout.au]
- **Developer Website:** [Include if available]

---

## SUBMISSION CHECKLIST

- [ ] Screen recording uploaded showing full app workflow
- [ ] Demo account credentials provided to App Review team
- [ ] This documentation added to "Notes for App Review" section
- [ ] All required permissions explained and justified
- [ ] Privacy policy and terms of service attached/linked
- [ ] Build tested on physical iOS device (not just simulator)
- [ ] All features responsive and bug-free on demo account
- [ ] External services list complete and accurate

---

**Last Updated:** December 12, 2024
**App Version:** 1.0.5
**Bundle ID:** au.supportscout.app
