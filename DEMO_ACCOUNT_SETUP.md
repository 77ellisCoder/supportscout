# Demo Account Setup Guide

## Quick Start

Before submitting to App Review, ensure your demo account is set up and ready:

### 1. Create/Reset Demo Account

```bash
# Set the demo user password (must be 12+ characters)
export DEMO_USER_PASSWORD="YourSecurePassword123!"

# Create the demo account (will skip if already exists)
npm run create-demo-user

# Or reset password if account already exists
npm run create-demo-user -- --reset-password
```

**Password Requirements:**
- Minimum 12 characters
- Maximum 72 bytes
- Include mix of uppercase, lowercase, numbers, special chars for security

### 2. Verify Demo Account Works

After creating the account:

1. Build and run the app on your device:
   ```bash
   npm start
   # or
   expo start
   ```
   Then scan the QR code with your iPhone camera or Expo app

2. When app launches, tap **Sign In**

3. Enter:
   - **Email:** `demo_user@supportscout.au`
   - **Password:** The password you set above

4. Verify:
   - Login succeeds without errors
   - Band database loads (should show 20+ bands)
   - You can tap on bands to view full profiles
   - Lineup builder works (create a sample gig)
   - Booking contacts are visible

### 3. Prepare Demo Account Data

The demo account should include:

**Band Profiles (20+):**
- Name, genres, member info
- Contact information
- Social media links
- Compatibility scores
- Performance history

**Venue Information:**
- Venue name and capacity
- Location and stage size
- Contact info

**Sample Gigs:**
- Previous gigs with lineups
- Upcoming events
- Expected draw calculations

**Booking Records:**
- Email communication history
- Phone numbers and contact details
- Follow-up notes

### 4. Testing Checklist

Before submitting to App Review, test:

✅ App launches without crashes
✅ Demo login works with provided credentials  
✅ Band database loads completely (20+ bands visible)
✅ Clicking band shows full profile
✅ Clicking compatibility score explains rating
✅ Can create new gig/lineup
✅ Can add bands to lineup
✅ Lineup metrics calculate and display
✅ Can view booking contact info
✅ Calendar shows gig dates
✅ Photos upload from camera/library (if tested)
✅ App closes and reopens with session persisted
✅ All text is readable and UI is responsive

### 5. Record Screen Demonstration

Once verified, record a screen capture showing:

1. **App Launch** (0:00-0:05)
   - Show app icon in home screen
   - Tap to launch
   - Splash screen appears

2. **Login** (0:05-0:15)
   - Demo user email field
   - Password entry
   - Sign In button tap
   - Successful authentication

3. **Band Database** (0:15-0:35)
   - Scroll through band list (show at least 10 bands)
   - Show band cards with genres and ratings
   - Demonstrate search/filter if available

4. **Band Profile** (0:35-1:00)
   - Tap on a band
   - Show full profile:
     - Photos
     - Member information
     - Genres and links
     - Compatibility score explanation
   - Go back to list

5. **Lineup Builder** (1:00-1:30)
   - Create new gig
   - Select venue
   - Add 4-5 bands to lineup
   - Show final aggregated metrics:
     - Expected draw
     - Compatibility score
     - Genre diversity

6. **Booking Management** (1:30-1:50)
   - Show contact information
   - Demonstrate email history
   - Show follow-up reminders

7. **Calendar** (1:50-2:00)
   - Show gig dates
   - Show band availability

8. **End** (2:00+)
   - Show settings/account area
   - Demonstrate responsiveness

**Total Time:** 2-3 minutes

### 6. Secure Credential Handling

⚠️ **Important for App Review:**

1. Create the demo account with a **secure, random password**
   - Example: `SupportScout#Demo2024!X7`

2. **Do NOT commit the password** to version control or .env files

3. Provide password to Apple in a **separate secure note** in App Store Connect:
   - Use the "Notes for App Review" section
   - Use encrypted/secure message if available

4. After App Review completes:
   - You can reset the password
   - Or keep it active for user testing

### 7. Demo Account Limitations

The demo account:
- ✅ Has all production features enabled
- ✅ Shows realistic sample data
- ✅ Has pre-populated band/venue database
- ✅ Can create new gigs and lineups
- ✅ Can send booking communications
- ✅ Cannot delete entire database (demo data regenerates)

---

## Troubleshooting

**Q: Demo login fails**
A: Check that DEMO_USER_PASSWORD environment variable is set and matches what's in database. Re-run with `--reset-password` flag.

**Q: Band data not loading**
A: Verify database connection. Check server logs for errors. Run database migration if needed.

**Q: Can't upload photos**
A: Check camera/photo library permissions are enabled. Test on physical device (simulator may have permissions issues).

**Q: App crashes on specific feature**
A: Check console for errors. Test on latest iOS version. File a bug fix before resubmitting.

---

## Next Steps

1. ✅ Create/verify demo account
2. ✅ Test all major features on physical device
3. ✅ Record screen demonstration (2-3 min)
4. ✅ Prepare secure password for App Review
5. ✅ Submit build to Testflight for internal testing
6. ✅ Add documentation to App Store Connect
7. ✅ Resubmit for App Review

---

**Last Updated:** December 12, 2024
**Bundle ID:** au.supportscout.app
**Demo Email:** demo_user@supportscout.au
