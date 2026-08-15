import { View, Text, StyleSheet } from "react-native";

export default function PrayerCard({ name, time, isNext = false }) {
  return (
    <View style={[styles.card, isNext && styles.cardActive]}>
      <Text style={[styles.name, isNext && styles.textActive]}>{name}</Text>
      <Text style={[styles.time, isNext && styles.textActive]}>{time}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: "#F5F5F5",
    marginBottom: 8,
  },
  cardActive: {
    backgroundColor: "#0B6E4F",
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1A1A1A",
  },
  time: {
    fontSize: 16,
    color: "#1A1A1A",
  },
  textActive: {
    color: "#FFFFFF",
  },
});
