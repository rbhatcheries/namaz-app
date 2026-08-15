import { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, StyleSheet, Animated } from "react-native";
import { Magnetometer } from "expo-sensors";
import { getCurrentLocation } from "../services/location";

const KAABA = { latitude: 21.4225, longitude: 39.8262 };

function toRadians(deg) {
  return (deg * Math.PI) / 180;
}

function toDegrees(rad) {
  return (rad * 180) / Math.PI;
}

function getQiblaBearing(lat, lon) {
  const phi1 = toRadians(lat);
  const phi2 = toRadians(KAABA.latitude);
  const deltaLambda = toRadians(KAABA.longitude - lon);

  const y = Math.sin(deltaLambda) * Math.cos(phi2);
  const x = Math.cos(phi1) * Math.sin(phi2) - Math.sin(phi1) * Math.cos(phi2) * Math.cos(deltaLambda);

  return (toDegrees(Math.atan2(y, x)) + 360) % 360;
}

function getHeadingFromMagnetometer({ x, y }) {
  let angle = Math.atan2(y, x) * (180 / Math.PI);
  angle = angle >= 0 ? angle : angle + 360;
  return angle;
}

export default function Qibla() {
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState(null);
  const [qiblaBearing, setQiblaBearing] = useState(0);
  const [heading, setHeading] = useState(0);

  useEffect(() => {
    let subscription;

    (async () => {
      try {
        const location = await getCurrentLocation();
        setQiblaBearing(getQiblaBearing(location.latitude, location.longitude));

        Magnetometer.setUpdateInterval(200);
        subscription = Magnetometer.addListener((data) => {
          setHeading(getHeadingFromMagnetometer(data));
        });

        setStatus("ready");
      } catch (err) {
        setError(err.message);
        setStatus("error");
      }
    })();

    return () => subscription?.remove();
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

  const rotation = (qiblaBearing - heading + 360) % 360;

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.arrow, { transform: [{ rotate: `${rotation}deg` }] }]}>
        <Text style={styles.arrowText}>↑</Text>
      </Animated.View>
      <Text style={styles.hint}>Point the top of your phone toward the arrow direction</Text>
      <Text style={styles.bearing}>Qibla bearing: {qiblaBearing.toFixed(1)}°</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  error: {
    color: "#C0392B",
  },
  arrow: {
    width: 120,
    height: 120,
    justifyContent: "center",
    alignItems: "center",
  },
  arrowText: {
    fontSize: 96,
    color: "#0B6E4F",
  },
  hint: {
    marginTop: 24,
    color: "#666666",
    textAlign: "center",
    paddingHorizontal: 40,
  },
  bearing: {
    marginTop: 12,
    fontSize: 16,
    fontWeight: "600",
    color: "#1A1A1A",
  },
});
