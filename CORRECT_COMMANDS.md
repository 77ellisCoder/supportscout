# ✅ Correct Commands for SupportScout App Review

## Demo Account Setup

```bash
# 1. Set password environment variable (use SINGLE QUOTES)
export DEMO_USER_PASSWORD='DemoPassword2024ABC'

# 2. Create or reset demo account
npm run create:demo-user

# To reset password if needed:
npm run create:demo-user -- --reset-password
```

## Testing on Physical Device

```bash
# Start the Expo development server
npm start

# Then:
# - Scan the QR code with your iPhone camera
# - Or open the Expo app and scan the QR code
# - App will launch on your device
```

## Available NPM Scripts

| Command | Purpose |
|---------|---------|
| `npm start` | Start Expo dev server (for physical device testing) |
| `npm run ios` | Build and run on iOS simulator |
| `npm run android` | Build and run on Android |
| `npm run web` | Run web version |
| `npm run create:demo-user` | Create demo account |
| `npm run api` | Start backend API server |
| `npm test` | Run tests |

## Demo Account Credentials

**Email:** `demo_user@supportscout.au`  
**Password:** `DemoPassword2024ABC`

## Quick Test Flow

```bash
# Terminal 1: Start the app
export DEMO_USER_PASSWORD='DemoPassword2024ABC'
npm start

# iPhone: Scan QR code from terminal with camera app
# When app loads, tap "Sign In"
# Enter: demo_user@supportscout.au / DemoPassword2024ABC
# ✓ Verify band database loads
# ✓ Verify no crashes
```

## Important Notes

⚠️ **Password Handling:**
- Use SINGLE QUOTES when exporting: `export DEMO_USER_PASSWORD='...'`
- Do NOT use double quotes with `!` character (triggers bash history)
- Password is NOT in git - only set via env var

📱 **Physical Device Testing:**
- Use `npm start` (NOT `npm run dev`)
- Scan QR code with iPhone camera
- Requires iPhone with Expo app installed (or use camera to open QR)
- Test on latest iOS version recommended

---

**You're ready!** Follow the commands above and reference [START_HERE.md](/home/ellis/supportscout/START_HERE.md) for next steps.
