import RNMapView, { Marker } from "react-native-maps";
import { StyleSheet } from "react-native";

export default function MapView({ latitude, longitude, markers = [] }) {
  return (
    <RNMapView
      style={styles.map}
      initialRegion={{
        latitude,
        longitude,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      }}
    >
      {markers.map((marker) => (
        <Marker
          key={marker.id}
          coordinate={{ latitude: marker.latitude, longitude: marker.longitude }}
          title={marker.name}
        />
      ))}
    </RNMapView>
  );
}

const styles = StyleSheet.create({
  map: {
    width: "100%",
    height: 300,
    borderRadius: 12,
  },
});
