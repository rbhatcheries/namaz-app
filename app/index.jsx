import { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, StyleSheet, Pressable, ScrollView, RefreshControl } from "react-native";
import { useRouter, useFocusEffect } from "expo-router";
import { getCurrentLocation } from "../services/location";
import { getPrayerTimesByCoords, getNextPrayer, getAllPrayers } from "../services/prayerTimes";
import NextPrayer from "../components/NextPrayer";

export default function Home() {
  const router = useRouter();
  const [status, setStatus] = useState("loading");
  const [location, setLocation] = useState(null);
  const [next, setNext] = useState(null);
  const [allPrayers, setAllPrayers] = useState(null);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async () => {
    try {
      setError(null);
      const loc = await getCurrentLocation();
      setLocation(loc);
      const timings = await getPrayerTimesByCoords(loc.latitude, loc.longitude);
      setAllPrayers(timings);
      setNext(getNextPrayer(timings));
      setStatus("ready");
    } catch (err) {
      console.error("Error loading prayer times:", err);
      setError(err.message || "Failed to load prayer times. Please check your location settings.");
      setStatus("error");
    }
  };

  useFocusEffect(() => {
    loadData();
  });

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const QuickActionButton = ({ label, icon, onPress }) => (
    <Pressable style={styles.quickAction} onPress={onPress}>
      <Text style={styles.quickActionIcon}>{icon}</Text>
      <Text style={styles.quickActionLabel}>{label}</Text>
    </Pressable>
  );

  return (
    <ScrollView 
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      {status === "loading" && (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#0f766e" />
          <Text style={styles.loadingText}>Loading prayer times...</Text>
        </View>
      )}

      {status === "error" && (
        <View style={styles.centerContainer}>
          <Text style={styles.error}>⚠️ {error}</Text>
          <Pressable style={styles.retryButton} onPress={loadData}>
            <Text style={styles.retryText}>Retry</Text>
          </Pressable>
        </View>
      )}

      {status === "ready" && (
        <>
          {/* Location Info */}
          <View style={styles.locationCard}>
            <Text style={styles.locationIcon}>📍</Text>
            <View style={styles.locationInfo}>
              <Text style={styles.locationCity}>{location?.city || "Current Location"}</Text>
              <Text style={styles.locationCountry}>{location?.country}</Text>
            </View>
          </View>

          {/* Next Prayer */}
          {next && (
            <View style={styles.nextPrayerCard}>
              <Text style={styles.nextLabel}>Next Prayer</Text>
              <Text style={styles.prayerName}>{next.name.toUpperCase()}</Text>
              <Text style={styles.prayerTime}>{next.time}</Text>
              <Text style={styles.timeRemaining}>
                {Math.floor((next.at - new Date()) / 60000)} minutes remaining
              </Text>
            </View>
          )}

          {/* Today's Prayer Times */}
          {allPrayers && (
            <View style={styles.prayersCard}>
              <Text style={styles.cardTitle}>Today's Prayer Times</Text>
              <View style={styles.prayersGrid}>
                {['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'].map((prayer) => (
                  <View key={prayer} style={styles.prayerItem}>
                    <Text style={styles.prayerLabel}>{prayer}</Text>
                    <Text style={styles.prayerTimeSmall}>{allPrayers[prayer.toLowerCase()] || '--'}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Quick Actions */}
          <View style={styles.quickActionsContainer}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.actionGrid}>
              <QuickActionButton 
                label="Masjids" 
                icon="🕌" 
                onPress={() => router.push("/masjids")}
              />
              <QuickActionButton 
                label="Qibla" 
                icon="🧭" 
                onPress={() => router.push("/qibla")}
              />
              <QuickActionButton 
                label="Quran" 
                icon="📖" 
                onPress={() => router.push("/quran")}
              />
              <QuickActionButton 
                label="Settings" 
                icon="⚙️" 
                onPress={() => router.push("/settings")}
              />
            </View>
          </View>

          {/* Hijri Date */}
          {allPrayers?.hijriDate && (
            <View style={styles.hijriCard}>
              <Text style={styles.hijriLabel}>Islamic Date</Text>
              <Text style={styles.hijriDate}>{allPrayers.hijriDate}</Text>
            </View>
          )}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f8f6",
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    minHeight: 300,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: "#666",
  },
  error: {
    fontSize: 16,
    color: "#d32f2f",
    textAlign: "center",
    marginBottom: 16,
  },
  retryButton: {
    backgroundColor: "#0f766e",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  retryText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  locationCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ecfdf5",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: "#0f766e",
  },
  locationIcon: {
    fontSize: 28,
    marginRight: 12,
  },
  locationInfo: {
    flex: 1,
  },
  locationCity: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0f766e",
  },
  locationCountry: {
    fontSize: 14,
    color: "#666",
    marginTop: 4,
  },
  nextPrayerCard: {
    backgroundColor: "#0f766e",
    borderRadius: 16,
    padding: 24,
    marginBottom: 16,
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  nextLabel: {
    color: "#bfdbfe",
    fontSize: 12,
    fontWeight: "600",
    letterSpacing: 1,
  },
  prayerName: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "800",
    marginTop: 8,
  },
  prayerTime: {
    color: "#ecfdf5",
    fontSize: 28,
    fontWeight: "700",
    marginTop: 8,
  },
  timeRemaining: {
    color: "#a7f3d0",
    fontSize: 14,
    marginTop: 8,
  },
  prayersCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0f766e",
    marginBottom: 16,
  },
  prayersGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  prayerItem: {
    width: "32%",
    backgroundColor: "#f4f8f6",
    borderRadius: 10,
    padding: 12,
    alignItems: "center",
    marginBottom: 8,
  },
  prayerLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#666",
  },
  prayerTimeSmall: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0f766e",
    marginTop: 6,
  },
  quickActionsContainer: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 12,
  },
  actionGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  quickAction: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  quickActionIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  quickActionLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },
  hijriCard: {
    backgroundColor: "#fff3cd",
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: "#d4a72c",
  },
  hijriLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#856404",
  },
  hijriDate: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0c5460",
    marginTop: 6,
  },
});
