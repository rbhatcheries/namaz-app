import { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, StyleSheet, ScrollView } from "react-native";
import { getCurrentLocation } from "../services/location";
import { getPrayerTimesByCoords, getNextPrayer } from "../services/prayerTimes";
import PrayerCard from "../components/PrayerCard";

const LABELS = {
  fajr: "Fajr",
  sunrise: "Sunrise",
  dhuhr: "Dhuhr",
  asr: "Asr",
  maghrib: "Maghrib",
  isha: "Isha",
};

export default function PrayerTimes() {
  const [status, setStatus] = useState("loading");
  const [timings, setTimings] = useState(null);
  const [nextName, setNextName] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const location = await getCurrentLocation();
        const data = await getPrayerTimesByCoords(location.latitude, location.longitude);
        setTimings(data);
        setNextName(getNextPrayer(data)?.name ?? null);
        setStatus("ready");
      } catch (err) {
        setError(err.message);
        setStatus("error");
      }
    })();
  }, []);

  if (status === "loading") {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0B6E4F" />
      </View>
    );
  }

  if (status === "error") {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.date}>{timings.date} · {timings.hijriDate}</Text>
      {Object.entries(LABELS).map(([key, label]) => (
        <PrayerCard key={key} name={label} time={timings[key]} isNext={key === nextName} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  error: {
    color: "#C0392B",
  },
  date: {
    textAlign: "center",
    color: "#666666",
    marginBottom: 16,
  },
});
