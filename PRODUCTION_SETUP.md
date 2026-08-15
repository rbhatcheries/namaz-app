# Namaz Nearby - Production Setup Guide

## 📱 App Overview
A comprehensive Islamic app providing:
- Real-time prayer times (Salah timings)
- Nearby mosque/masjid finder
- Qibla direction detection
- Quran and Duas
- Prayer notifications

## 🚀 Quick Start for Production

### Prerequisites
- Node.js 18+
- npm or yarn
- Expo account (create at https://expo.dev)
- Google Play Developer account ($25 one-time)
- EAS CLI

### Setup Steps

#### 1. Install Dependencies
```bash
npm install
# or
yarn install
```

#### 2. Install EAS CLI
```bash
npm install -g eas-cli
```

#### 3. Login to Expo
```bash
eas login
```

#### 4. Create Expo Project
```bash
eas project:create
```
Copy the project ID from the output and update it in `app.json` and `eas.json`

#### 5. Generate Google Play Keystore (First time only)
```bash
eas build --platform android --type app-signing
```

This will generate and securely store your signing key.

#### 6. Build for Production
```bash
npm run build
```

This creates a production APK that can be submitted to Google Play Store.

#### 7. Submit to Google Play Store
```bash
npm run submit
```

---

## 📦 Project Structure

```
namaz-app/
├── app/                 # Pages (expo-router)
│   ├── _layout.jsx      # Main layout
│   ├── index.jsx        # Home page
│   ├── prayer-times.jsx # Prayer times
│   ├── masjids.jsx      # Nearby masjids
│   ├── qibla.jsx        # Qibla direction
│   ├── quran.jsx        # Quran reader
│   ├── duas.jsx         # Islamic duas
│   └── settings.jsx     # Settings
├── components/          # Reusable UI components
├── services/            # API calls & utilities
├── assets/              # Icons, images, splash screen
├── app.json            # Expo configuration
├── eas.json            # EAS Build configuration
└── package.json        # Dependencies
```

---

## 🔑 Environment Variables

Create `.env` file:
```
ALADHAN_API_BASE=https://api.aladhan.com/v1
GOOGLE_MAPS_API_KEY=your_api_key_here
```

---

## 🎨 App Icons & Splash Screen

Place images in `assets/`:
- `icon.png` (1024x1024) - App icon
- `splash.png` (1242x2436) - Splash screen

Use online tools like https://www.figma.com or Adobe Illustrator to create them.

---

## 🔔 Push Notifications Setup

1. Generate Firebase credentials
2. Add to `app.json`:
```json
{
  "plugins": [
    [
      "expo-notifications",
      {
        "icon": "./assets/icon.png",
        "color": "#0f766e"
      }
    ]
  ]
}
```

---

## 📝 Google Play Store Submission

### Prepare Metadata:
1. **App Title**: Namaz Nearby
2. **Short Description** (80 chars): Find prayer times, nearby masjids, Qibla & Islamic content
3. **Full Description**: Complete feature list
4. **Screenshots**: 2-8 screenshots of app in action
5. **Feature Graphic**: 1024x500 PNG
6. **Icon**: 512x512 PNG
7. **Privacy Policy URL**: https://yoursite.com/privacy
8. **Content Rating**: Complete questionnaire
9. **Target Audience**: Ages 12+

### Release Process:
1. Build signed APK
2. Upload to Google Play Console
3. Fill in store listing details
4. Add screenshots and graphics
5. Submit for review (takes 2-24 hours)

---

## 🧪 Testing Checklist

- [ ] All prayer times display correctly for multiple locations
- [ ] Location permissions work on both Android & iOS
- [ ] Masjid finder integrates with maps
- [ ] Qibla compass works properly
- [ ] Push notifications trigger at prayer times
- [ ] Offline mode functions
- [ ] Settings persist after app closes
- [ ] No crashes on any screen
- [ ] All links are functional
- [ ] Performance is smooth on older devices

---

## 📊 Analytics & Monitoring

Consider adding:
- Firebase Analytics
- Sentry (error tracking)
- Google Analytics

---

## 🆘 Troubleshooting

### Build fails
```bash
eas build --platform android --clear
```

### Login issues
```bash
eas logout
eas login
```

### Slow builds
- Increase EAS build timeout
- Clear Expo cache: `expo r -c`

---

## 📞 Support & Resources

- Expo Docs: https://docs.expo.dev
- EAS Documentation: https://docs.expo.dev/build/introduction/
- Google Play Console: https://play.google.com/console
- Aladhan API: https://aladhan.com/api

---

## 📄 License

MIT License - Feel free to modify and distribute

---

## 🎯 Next Steps

1. ✅ Create app icons and splash screen
2. ✅ Set up Expo & EAS accounts
3. ✅ Install dependencies: `npm install`
4. ✅ Test locally: `npm start`
5. ✅ Build for production: `npm run build`
6. ✅ Submit to Play Store: `npm run submit`

Good luck! 🙏
