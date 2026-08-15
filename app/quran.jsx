import { View, Text, StyleSheet, ScrollView, Pressable } from "react-native";
import { useState } from "react";

const QURAN_SURAH_LIST = [
  { number: 1, name: "Al-Fatiha", nameAr: "الفاتحة", verses: 7 },
  { number: 2, name: "Al-Baqarah", nameAr: "البقرة", verses: 286 },
  { number: 3, name: "Ali Imran", nameAr: "آل عمران", verses: 200 },
  { number: 4, name: "An-Nisa", nameAr: "النساء", verses: 176 },
  { number: 5, name: "Al-Maidah", nameAr: "المائدة", verses: 120 },
  { number: 6, name: "Al-Anam", nameAr: "الأنعام", verses: 165 },
  { number: 7, name: "Al-Araf", nameAr: "الأعراف", verses: 206 },
  { number: 8, name: "Al-Anfal", nameAr: "الأنفال", verses: 75 },
  { number: 9, name: "At-Tawbah", nameAr: "التوبة", verses: 129 },
  { number: 10, name: "Yunus", nameAr: "يونس", verses: 109 },
];

export default function Quran() {
  const [selectedSurah, setSelectedSurah] = useState(null);

  const SurahCard = ({ surah }) => (
    <Pressable 
      style={styles.surahCard}
      onPress={() => setSelectedSurah(surah)}
    >
      <View style={styles.surahNumber}>
        <Text style={styles.numberText}>{surah.number}</Text>
      </View>
      <View style={styles.surahInfo}>
        <Text style={styles.surahName}>{surah.name}</Text>
        <Text style={styles.surahAr}>{surah.nameAr}</Text>
        <Text style={styles.surahVerse}>{surah.verses} verses</Text>
      </View>
      <Text style={styles.arrow}>›</Text>
    </Pressable>
  );

  if (selectedSurah) {
    return (
      <ScrollView style={styles.container}>
        <Pressable 
          style={styles.backButton}
          onPress={() => setSelectedSurah(null)}
        >
          <Text style={styles.backText}>‹ Back</Text>
        </Pressable>

        <View style={styles.surahDetailHeader}>
          <Text style={styles.detailArabic}>{selectedSurah.nameAr}</Text>
          <Text style={styles.detailName}>{selectedSurah.name}</Text>
          <Text style={styles.detailVerse}>Surah {selectedSurah.number} • {selectedSurah.verses} Verses</Text>
        </View>

        <View style={styles.comingSoon}>
          <Text style={styles.comingSoonIcon}>📖</Text>
          <Text style={styles.comingSoonText}>Surah Content</Text>
          <Text style={styles.comingSoonDesc}>
            Full Quran text with translations coming soon. For now, visit:
          </Text>
          <Text style={styles.website}>quran.com or islamicfinder.org</Text>
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>📖 Holy Quran</Text>
        <Text style={styles.headerDesc}>114 Surahs (Chapters)</Text>
      </View>

      <View style={styles.surahList}>
        {QURAN_SURAH_LIST.map((surah) => (
          <SurahCard key={surah.number} surah={surah} />
        ))}
        <View style={styles.moreText}>
          <Text style={styles.moreDesc}>...and 104 more Surahs</Text>
        </View>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>💡 Quran Features</Text>
        <Text style={styles.infoBullet}>✓ Arabic text with transliteration</Text>
        <Text style={styles.infoBullet}>✓ English & Urdu translations</Text>
        <Text style={styles.infoBullet}>✓ Audio recitation</Text>
        <Text style={styles.infoBullet}>✓ Bookmark your favorite verses</Text>
        <Text style={styles.infoBullet}>✓ Search functionality</Text>
      </View>

      <View style={styles.externalLink}>
        <Text style={styles.externalText}>For complete Quran access:</Text>
        <Text style={styles.externalSite}>quran.com  •  quranflash.com</Text>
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
  backButton: {
    paddingVertical: 8,
    marginBottom: 16,
  },
  backText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0f766e",
  },
  header: {
    backgroundColor: "#ecfdf5",
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: "#0f766e",
  },
  headerText: {
    fontSize: 24,
    fontWeight: "700",
    color: "#0f766e",
  },
  headerDesc: {
    fontSize: 14,
    color: "#666",
    marginTop: 8,
  },
  surahList: {
    marginBottom: 20,
  },
  surahCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  surahNumber: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#0f766e",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  numberText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  surahInfo: {
    flex: 1,
  },
  surahName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  surahAr: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0f766e",
    marginTop: 4,
  },
  surahVerse: {
    fontSize: 12,
    color: "#999",
    marginTop: 4,
  },
  arrow: {
    fontSize: 24,
    color: "#ccc",
  },
  surahDetailHeader: {
    backgroundColor: "#0f766e",
    borderRadius: 12,
    padding: 24,
    marginBottom: 20,
    alignItems: "center",
  },
  detailArabic: {
    fontSize: 32,
    fontWeight: "700",
    color: "#ecfdf5",
    marginBottom: 8,
  },
  detailName: {
    fontSize: 22,
    fontWeight: "700",
    color: "#fff",
  },
  detailVerse: {
    fontSize: 13,
    color: "#a7f3d0",
    marginTop: 8,
  },
  comingSoon: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    alignItems: "center",
  },
  comingSoonIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  comingSoonText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#333",
    marginBottom: 8,
  },
  comingSoonDesc: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginBottom: 8,
  },
  website: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0f766e",
  },
  moreText: {
    alignItems: "center",
    paddingVertical: 12,
  },
  moreDesc: {
    fontSize: 13,
    color: "#999",
    fontStyle: "italic",
  },
  infoCard: {
    backgroundColor: "#fff3cd",
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: "#d4a72c",
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#856404",
    marginBottom: 8,
  },
  infoBullet: {
    fontSize: 13,
    color: "#555",
    marginBottom: 6,
    lineHeight: 20,
  },
  externalLink: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    alignItems: "center",
  },
  externalText: {
    fontSize: 13,
    color: "#666",
    marginBottom: 8,
  },
  externalSite: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0f766e",
  },
});
