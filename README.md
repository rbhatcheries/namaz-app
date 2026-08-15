# Namaz App

Expo Router prayer-times app: prayer timings, Qibla direction, and nearby masjid finder.

## Data sources

- Prayer times: [Aladhan API](https://aladhan.com/prayer-times-api), method 1 (University of Islamic Sciences, Karachi — the common default for India/Pakistan, matching IslamicFinder's regional default).
- Masjid locations: OpenStreetMap via the Overpass API.

## Setup

Node.js/npm were not available in this environment, so dependencies are declared in `package.json` but not installed. To run the app:

```bash
npm install
npx expo start
```

Requires location permission (used for prayer time calculation, Qibla bearing, and nearby masjid search).
