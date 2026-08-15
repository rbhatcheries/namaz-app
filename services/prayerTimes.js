const BASE_URL = "https://api.aladhan.com/v1";

// Method 1 = University of Islamic Sciences, Karachi — the common default
// used for India/Pakistan (matches IslamicFinder's regional default).
const DEFAULT_METHOD = 1;

export async function getPrayerTimesByCoords(latitude, longitude, date = new Date(), method = DEFAULT_METHOD) {
  const timestamp = Math.floor(date.getTime() / 1000);
  const url = `${BASE_URL}/timings/${timestamp}?latitude=${latitude}&longitude=${longitude}&method=${method}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch prayer times: ${response.status}`);
  }

  const { data } = await response.json();

  return {
    fajr: data.timings.Fajr,
    sunrise: data.timings.Sunrise,
    dhuhr: data.timings.Dhuhr,
    asr: data.timings.Asr,
    maghrib: data.timings.Maghrib,
    isha: data.timings.Isha,
    date: data.date.readable,
    hijriDate: `${data.date.hijri.day} ${data.date.hijri.month.en} ${data.date.hijri.year}`,
  };
}

export function getNextPrayer(timings) {
  const order = ["fajr", "sunrise", "dhuhr", "asr", "maghrib", "isha"];
  const now = new Date();

  for (const name of order) {
    const time = timings[name];
    if (!time) continue;
    const [hours, minutes] = time.split(":").map(Number);
    const prayerDate = new Date(now);
    prayerDate.setHours(hours, minutes, 0, 0);

    if (prayerDate > now) {
      return { name, time, at: prayerDate };
    }
  }

  return null;
}

export function getAllPrayers(timings) {
  return {
    fajr: timings.fajr,
    dhuhr: timings.dhuhr,
    asr: timings.asr,
    maghrib: timings.maghrib,
    isha: timings.isha,
  };
}

export function getPrayerNotificationTime(prayerTime) {
  const [hours, minutes] = prayerTime.split(":").map(Number);
  const notificationDate = new Date();
  notificationDate.setHours(hours, minutes - 5, 0, 0); // 5 minutes before prayer
  return notificationDate;
}
