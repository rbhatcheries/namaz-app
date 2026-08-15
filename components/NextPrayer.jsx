import { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";

function formatCountdown(ms) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export default function NextPrayer({ name, at }) {
  const [remaining, setRemaining] = useState(() => at.getTime() - Date.now());

  useEffect(() => {
    const interval = setInterval(() => {
      setRemaining(at.getTime() - Date.now());
    }, 1000);
    return () => clearInterval(interval);
  }, [at]);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Next: {name}</Text>
      <Text style={styles.countdown}>{formatCountdown(remaining)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingVertical: 24,
  },
  label: {
    fontSize: 18,
    fontWeight: "600",
    color: "#0B6E4F",
    textTransform: "capitalize",
  },
  countdown: {
    fontSize: 36,
    fontWeight: "700",
    color: "#1A1A1A",
    marginTop: 4,
  },
});
