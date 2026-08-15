import { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { getCurrentLocation } from "../../services/location";
import { getMasjidById } from "../../services/masjidService";
import MapView from "../../components/MapView";

export default function MasjidDetails() {
  const { id } = useLocalSearchParams();
  const [status, setStatus] = useState("loading");
  const [masjid, setMasjid] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const location = await getCurrentLocation();
        const result = await getMasjidById(id, location.latitude, location.longitude);
        if (!result) {
          throw new Error("Masjid not found");
        }
        setMasjid(result);
        setStatus("ready");
      } catch (err) {
        setError(err.message);
        setStatus("error");
      }
    })();
  }, [id]);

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
    <View style={styles.container}>
      <Text style={styles.name}>{masjid.name}</Text>
      {masjid.address ? <Text style={styles.address}>{masjid.address}</Text> : null}
      <MapView
        latitude={masjid.latitude}
        longitude={masjid.longitude}
        markers={[masjid]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  name: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1A1A1A",
    marginBottom: 4,
  },
  address: {
    fontSize: 15,
    color: "#666666",
    marginBottom: 16,
  },
});
