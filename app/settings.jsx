import { View, Text, StyleSheet, ScrollView, Pressable, Switch } from "react-native";
import { useState } from "react";
import { Linking } from "react-native";

export default function Settings() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [vibrationEnabled, setVibrationEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const openLink = (url) => {
    Linking.openURL(url);
  };

  const SettingRow = ({ label, value, onToggle }) => (
    <View style={styles.settingRow}>
      <Text style={styles.settingLabel}>{label}</Text>
      {onToggle ? (
        <Switch value={value} onValueChange={onToggle} />
      ) : (
        <Text style={styles.settingValue}>{value}</Text>
      )}
    </View>
  );

  const LinkButton = ({ icon, label, onPress }) => (
    <Pressable style={styles.linkButton} onPress={onPress}>
      <Text style={styles.linkIcon}>{icon}</Text>
      <Text style={styles.linkLabel}>{label}</Text>
      <Text style={styles.linkArrow}>›</Text>
    </Pressable>
  );

  return (
    <ScrollView style={styles.container}>
      {/* Notifications Settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🔔 Notifications</Text>
        <SettingRow 
          label="Prayer Time Alerts" 
          value={notificationsEnabled}
          onToggle={setNotificationsEnabled}
        />
        <SettingRow 
          label="Vibration" 
          value={vibrationEnabled}
          onToggle={setVibrationEnabled}
        />
        <Text style={styles.sectionDescription}>
          Receive notifications 5 minutes before each prayer time
        </Text>
      </View>

      {/* Prayer Settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🕌 Prayer Settings</Text>
        <SettingRow 
          label="Calculation Method"
          value="University of Islamic Sciences, Karachi"
        />
        <SettingRow 
          label="Prayer Time Format"
          value="24-hour"
        />
        <Text style={styles.sectionDescription}>
          Shows prayer times using Karachi calculation method, suitable for South Asia
        </Text>
      </View>

      {/* Display Settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🎨 Display</Text>
        <SettingRow 
          label="Dark Mode" 
          value={darkMode}
          onToggle={setDarkMode}
        />
        <SettingRow 
          label="Language"
          value="English"
        />
      </View>

      {/* About Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>ℹ️ About</Text>
        <SettingRow 
          label="App Version"
          value="1.0.0"
        />
        <SettingRow 
          label="Build Number"
          value="1"
        />
        <Text style={styles.sectionDescription}>
          Prayer times powered by Aladhan API | Masjid data powered by OpenStreetMap
        </Text>
      </View>

      {/* Links Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🔗 Resources</Text>
        <LinkButton 
          icon="🌐"
          label="Visit Website" 
          onPress={() => openLink("https://namaznearby.com")}
        />
        <LinkButton 
          icon="📧"
          label="Contact Us" 
          onPress={() => openLink("mailto:support@namaznearby.com")}
        />
        <LinkButton 
          icon="📋"
          label="Privacy Policy" 
          onPress={() => openLink("https://namaznearby.com/privacy")}
        />
        <LinkButton 
          icon="⚖️"
          label="Terms of Service" 
          onPress={() => openLink("https://namaznearby.com/terms")}
        />
      </View>

      {/* Data Attribution */}
      <View style={styles.attributionSection}>
        <Text style={styles.attributionTitle}>Data Sources</Text>
        <Text style={styles.attributionText}>
          🙏 Prayer times calculated using Aladhan API
        </Text>
        <Text style={styles.attributionText}>
          🗺️ Masjid locations from OpenStreetMap database
        </Text>
        <Text style={styles.attributionText}>
          🧭 Qibla direction calculated using geographic coordinates
        </Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Made with ❤️ for the Muslim community</Text>
        <Text style={styles.footerVersion}>© 2024 Namaz Nearby. All rights reserved.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f8f6",
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  section: {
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
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0f766e",
    marginBottom: 12,
  },
  sectionDescription: {
    fontSize: 12,
    color: "#999",
    marginTop: 12,
    fontStyle: "italic",
  },
  settingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  settingLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },
  settingValue: {
    fontSize: 14,
    color: "#0f766e",
    fontWeight: "500",
  },
  linkButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  linkIcon: {
    fontSize: 18,
    marginRight: 12,
  },
  linkLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: "#0f766e",
    flex: 1,
  },
  linkArrow: {
    fontSize: 18,
    color: "#ccc",
  },
  attributionSection: {
    backgroundColor: "#ecfdf5",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: "#0f766e",
  },
  attributionTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0f766e",
    marginBottom: 8,
  },
  attributionText: {
    fontSize: 12,
    color: "#555",
    marginBottom: 6,
    lineHeight: 18,
  },
  footer: {
    alignItems: "center",
    paddingVertical: 24,
    marginBottom: 20,
  },
  footerText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0f766e",
    marginBottom: 4,
  },
  footerVersion: {
    fontSize: 12,
    color: "#999",
  },
});
