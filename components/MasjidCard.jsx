import { Pressable, View, Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function MasjidCard({ masjid }) {
  const router = useRouter();

  return (
    <Pressable style={styles.card} onPress={() => router.push(`/masjid/${masjid.id}`)}>
      <Text style={styles.name}>{masjid.name}</Text>
      {masjid.address ? <Text style={styles.address}>{masjid.address}</Text> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: "#F5F5F5",
    marginBottom: 8,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1A1A1A",
  },
  address: {
    fontSize: 14,
    color: "#666666",
    marginTop: 2,
  },
});
