import { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, StyleSheet, FlatList } from "react-native";
import { getCurrentLocation } from "../services/location";
import { getNearbyMasjids } from "../services/masjidService";
import MasjidCard from "../components/MasjidCard";

export default function Masjids() {
  const [status, setStatus] = useState("loading");
  const [masjids, setMasjids] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const location = await getCurrentLocation();
        const results = await getNearbyMasjids(location.latitude, location.longitude);
        setMasjids(results);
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
    <FlatList
      contentContainerStyle={styles.container}
      data={masjids}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <MasjidCard masjid={item} />}
      ListEmptyComponent={<Text style={styles.empty}>No masjids found nearby.</Text>}
    />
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
  empty: {
    textAlign: "center",
    color: "#666666",
    marginTop: 40,
  },
});
