# Namaz Nearby - Google Play Store Setup & Submission Guide

## 📋 Complete Checklist for Google Play Store Release

### Step 1: Prepare Your App (Already Done! ✅)
- ✅ Updated `app.json` with production configuration
- ✅ Updated `package.json` with necessary dependencies
- ✅ Created production setup documentation
- ✅ Built all core features (Home, Prayer Times, Masjids, Qibla, Quran, Settings)

### Step 2: Create App Icons & Assets

You need to create these images and place them in `namaz-app/assets/`:

#### 1. **App Icon** (512x512 or 1024x1024 PNG)
- Save as: `icon.png`
- Recommended: Create a teal/green Islamic theme icon
- Tools: Figma, Adobe Illustrator, or Canva

#### 2. **Splash Screen** (1242x2436 PNG)
- Save as: `splash.png`
- Should show: App name, logo, or loading screen
- Tools: Figma, Adobe Illustrator

**Quick Icon Creation (Free):**
1. Visit https://www.figma.com
2. Create a 1024x1024 canvas
3. Add Islamic elements (mosque, prayer time, map pin)
4. Export as PNG
5. Resize to 512x512 and 1024x1024 as needed

---

### Step 3: Set Up EAS Build Account

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to your Expo account
eas login

# Create a new project
eas project:create

# Follow the prompts and save your PROJECT_ID
```

Update `app.json` with your PROJECT_ID:
```json
{
  "extra": {
    "eas": {
      "projectId": "YOUR_PROJECT_ID_HERE"
    }
  }
}
```

Also update the `updates.url`:
```json
{
  "updates": {
    "url": "https://u.expo.dev/YOUR_PROJECT_ID_HERE"
  }
}
```

---

### Step 4: Generate Android Signing Key

```bash
eas build --platform android --type app-signing
```

This will:
- Generate a secure signing key
- Store it on EAS servers
- You can now build production APKs

**Note:** This key is stored securely. You don't need to manage it locally.

---

### Step 5: Build Production APK/AAB

```bash
# Build for production
npm run build

# This creates an optimized AAB (Android App Bundle) for Google Play Store
```

The build takes 10-20 minutes. You'll get:
- Download link to the AAB file
- Stored on EAS servers for 30 days

**Download and keep safe!**

---

### Step 6: Create Google Play Developer Account

1. Visit https://play.google.com/console
2. Sign in with your Google account
3. Pay $25 one-time registration fee
4. Complete your developer profile
5. Accept terms and conditions

**Time needed:** 15-30 minutes

---

### Step 7: Create App Listing

1. Click "Create app"
2. Fill in app details:

| Field | Value |
|-------|-------|
| App name | Namaz Nearby |
| Default language | English |
| App category | Lifestyle |
| Content rating | Everyone / PG-13 |

---

### Step 8: Prepare Store Listing Content

#### Required Content:

**App Title** (50 characters max):
```
Namaz Nearby - Prayer Times & Masjids
```

**Short Description** (80 characters max):
```
Find prayer times, nearby mosques, Qibla direction & Islamic resources
```

**Full Description** (4000 characters max):
```
Namaz Nearby - Your Complete Islamic Companion

Find accurate prayer times, locate nearby masjids, determine Qibla 
direction, and access Islamic resources all in one app.

FEATURES:
✓ Accurate Prayer Times - Real-time Salah timings for your location
✓ Nearby Masjids - Find mosques near you with directions
✓ Qibla Direction - Compass-based Qibla finder for accurate prayer
✓ Holy Quran - Browse and read the Quran with translations
✓ Notifications - Get alerts 5 minutes before prayer times
✓ Prayer Time Tables - View daily prayer schedules
✓ Offline Support - Access prayer times without internet
✓ Multiple Calculation Methods - Choose your preferred method
✓ Islamic Calendar - Hijri date tracking

CALCULATION METHODS:
- University of Islamic Sciences, Karachi (Default for South Asia)
- Support for multiple Islamic calculation methods
- Accurate for India, Pakistan, and worldwide

PERMISSIONS:
- Location: To calculate accurate prayer times for your area
- Calendar: To help you remember prayer times

All prayer times are calculated using the renowned Aladhan API 
with support for multiple fiqh schools and calculation methods.

Made with ❤️ for the Muslim community worldwide.

Download Namaz Nearby today and never miss a prayer!
```

---

### Step 9: Add Screenshots

You need **2-8 screenshots** (1080x1920 pixels minimum).

Screenshots to include:
1. **Home Screen** - Shows next prayer & prayer times
2. **Prayer Times** - Full day prayer schedule
3. **Nearby Masjids** - Masjid finder with directions
4. **Qibla Direction** - Compass for Qibla
5. **Quran** - Quran browsing feature
6. **Settings** - App settings

**How to create:**
1. Run the app on emulator
2. Take screenshots (device or emulator)
3. Add captions using Figma or any image editor
4. Resize to 1080x1920 pixels

---

### Step 10: Add Graphics

**Feature Graphic** (1024x500 PNG, required):
- Shows main app concept
- Your app icon + app name
- Brief tagline or feature highlight

Tools: Figma, Canva, Adobe Illustrator

---

### Step 11: Content Rating Form

Complete the IARC questionnaire:
1. Go to "Content rating" section
2. Answer questions about your app
3. Get rating: Recommended "3+" or "PEG-13"

Typical answers:
- Violence: None
- Sexual content: None
- Profanity: None
- Alcohol/tobacco: None
- Gambling: None

---

### Step 12: Privacy Policy & Permissions

**Privacy Policy** (required):

Create at https://privacypolicygenerator.info/ or similar, addressing:

```markdown
# Privacy Policy for Namaz Nearby

## Data Collection
- Location data: Used only to calculate prayer times
- No personal data stored
- No analytics or tracking
- No ads or third-party tracking

## Permissions
- Location: Required for accurate prayer times
- Calendar: Optional, for prayer reminders

## Third-party Services
- Prayer times: Aladhan API
- Masjids: OpenStreetMap
- Maps: Google Maps

## Data Storage
- All data stored locally on device
- No data sent to external servers except for API calls

We respect your privacy and do not sell or share any data.
```

Host this on your website or use a free hosting service.

---

### Step 13: Upload APK/AAB to Console

1. Go to "Release" → "Production"
2. Click "Create new release"
3. Upload your AAB file
4. Add release notes:
   ```
   v1.0.0 - Initial Release
   
   ✨ Features:
   - Accurate prayer times using Aladhan API
   - Find nearby masjids with directions
   - Qibla direction detection
   - Holy Quran with translations
   - Prayer time notifications
   - Beautiful, user-friendly interface
   
   Thank you for using Namaz Nearby!
   ```

---

### Step 14: Review & Submit for Review

1. Fill all remaining sections in Play Console:
   - Advertising
   - Content rating
   - Target audience
   - Restricted content
   - Permissions

2. Review the checklist (should be green ✅)
3. Click "Submit for review"
4. Wait for Google's review (24-48 hours typically)

---

### Step 15: Monitor Review Status

Check your app status in Play Console:
- ✅ **Approved** - Your app is live! Celebrate! 🎉
- ❌ **Rejected** - Review rejection reasons and resubmit
- ⏳ **In Review** - Wait for Google's team

---

## 🚀 After Launch

### Post-Launch Checklist

- [ ] Share launch announcement on social media
- [ ] Gather user feedback and reviews
- [ ] Monitor crash reports in Play Console
- [ ] Plan v1.1.0 with user-requested features
- [ ] Maintain regular updates

### Update Process for Future Versions

```bash
# For v1.0.1, v1.1.0, etc:

# 1. Update version in app.json
# "version": "1.0.1"
# "runtimeVersion": "1.0.1"
# android.versionCode: 2 (increment by 1 each update)

# 2. Build new version
npm run build

# 3. Upload new AAB to Play Console

# 4. Submit for review
```

---

## 📊 Analytics & Growth

### User Analytics to Track

- Daily active users
- Session duration
- Feature usage
- Crash rates
- User retention

### Optimization Tips

1. **Improve App Rating** - Fix bugs quickly, respond to reviews
2. **Add Features** - Based on user feedback
3. **Optimize Performance** - Reduce app size, improve speed
4. **Marketing** - Share on Islamic forums, social media
5. **Localization** - Add Urdu, Arabic, Indonesian translations

---

## 🆘 Troubleshooting

### Build Fails
```bash
eas build --platform android --clear
```

### APK Too Large
- Remove unused dependencies
- Enable code splitting
- Compress assets

### App Crashes After Upload
- Test thoroughly on physical devices
- Check logs in Play Console
- Run offline tests
- Use Firebase Crashlytics

### Rejected by Google
- Common reasons: Misleading content, inappropriate permissions
- Check Google's policy on location apps
- Review rejection email for specific issues
- Resubmit with fixes

---

## 📞 Resources & Support

- **Expo Docs**: https://docs.expo.dev
- **EAS Build**: https://docs.expo.dev/build/introduction/
- **Google Play Console**: https://play.google.com/console
- **Aladhan API**: https://aladhan.com/api
- **OpenStreetMap**: https://www.openstreetmap.org

---

## 🎯 Timeline Estimate

| Task | Time |
|------|------|
| Prepare assets | 2-4 hours |
| Set up accounts | 1 hour |
| Build APK | 20 minutes |
| Prepare store listing | 3-4 hours |
| Screenshots & graphics | 2-3 hours |
| Upload & submit | 1 hour |
| Review by Google | 24-48 hours |
| **Total** | **8-15 hours** |

---

## ✨ Success! 

Once approved, your app will be live on Google Play Store! 

Celebrate, share with the community, and keep improving based on user feedback.

**Alhamdulillah!** 🙏

---

*Last updated: August 2024*
*For support: Contact Namaz Nearby team*
