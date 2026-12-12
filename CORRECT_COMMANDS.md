# ✅ Correct Commands for SupportScout App Review

## Demo Account Setup

```bash
# 1. Set DEMO_USER_PASSWORD in the local, ignored .env file.
# Unset any shell override so the script reads .env.
unset DEMO_USER_PASSWORD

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
**Password:** See `DEMO_USER_PASSWORD` in the local `.env` file.

## Quick Test Flow

```bash
# Terminal 1: Start the app
npm start

# iPhone: Scan QR code from terminal with camera app
# When app loads, tap "Sign In"
# Enter the demo email and the password from the local .env file.
# ✓ Verify band database loads
# ✓ Verify no crashes
```

## Important Notes

⚠️ **Password Handling:**
- Use SINGLE QUOTES when exporting: `export DEMO_USER_PASSWORD='...'`
- Do NOT use double quotes with `!` character (triggers bash history)
- Keep the current password in the ignored `.env` file, not tracked documentation.

📱 **Physical Device Testing:**
- Use `npm start` (NOT `npm run dev`)
- Scan QR code with iPhone camera
- Requires iPhone with Expo app installed (or use camera to open QR)
- Test on latest iOS version recommended

---

**You're ready!** Follow the commands above and reference [START_HERE.md](/home/ellis/supportscout/START_HERE.md) for next steps.
