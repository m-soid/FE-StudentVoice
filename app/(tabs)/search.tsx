import React, { useState } from "react";
import {
  Text,
  View,
  TextInput,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Platform,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const TRENDING_TAGS = [
  "AI & Teknologi", "Olahraga", "Hiburan", "Politik", "Kesehatan",
  "Ekonomi", "Sains", "Gaya Hidup", "Otomotif", "Pendidikan",
];

const RECENT_SEARCHES = [
  "Startup Indonesia 2025",
  "Piala Dunia",
  "Resep sehat",
];

export default function SearchScreen() {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>VibePulse</Text>
        <View style={styles.profileDot} />
      </View>

      {/* Search Bar */}
      <View style={[styles.searchWrap, focused && styles.searchWrapFocused]}>
        <Ionicons name="search-outline" size={20} color={focused ? "#5B58F5" : "#A0A0A0"} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Cari berita, topik, atau tren..."
          placeholderTextColor="#B0B0B0"
          value={query}
          onChangeText={setQuery}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          returnKeyType="search"
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={() => setQuery("")}>
            <Ionicons name="close-circle" size={20} color="#C0C0C0" />
          </TouchableOpacity>
        )}
      </View>

      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>

        {/* Pencarian Terakhir */}
        {RECENT_SEARCHES.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionRow}>
              <Text style={styles.sectionTitle}>Terakhir Dicari</Text>
              <TouchableOpacity>
                <Text style={styles.clearText}>Hapus Semua</Text>
              </TouchableOpacity>
            </View>
            {RECENT_SEARCHES.map((item, i) => (
              <TouchableOpacity key={i} style={styles.recentItem}>
                <Ionicons name="time-outline" size={17} color="#BBBBBB" style={{ marginRight: 12 }} />
                <Text style={styles.recentText}>{item}</Text>
                <Ionicons name="arrow-forward-outline" size={15} color="#CCCCCC" style={{ marginLeft: "auto" }} />
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Trending Topik */}
        <View style={styles.section}>
          <View style={styles.sectionRow}>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Ionicons name="trending-up" size={18} color="#B8860B" style={{ marginRight: 6 }} />
              <Text style={styles.sectionTitle}>Topik Trending</Text>
            </View>
          </View>
          <View style={styles.tagsWrap}>
            {TRENDING_TAGS.map((tag, i) => (
              <TouchableOpacity key={i} style={[styles.tag, i % 3 === 0 && styles.tagHighlight]}>
                <Text style={[styles.tagText, i % 3 === 0 && styles.tagTextHighlight]}>{tag}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Explore by Kategori */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Jelajahi Kategori</Text>
          <View style={styles.categoryGrid}>
            {[
              { icon: "laptop-outline", label: "Teknologi", color: "#EEF0FF" },
              { icon: "football-outline", label: "Olahraga", color: "#FFF4E6" },
              { icon: "heart-outline", label: "Kesehatan", color: "#FFF0F0" },
              { icon: "cash-outline", label: "Ekonomi", color: "#F0FFF4" },
              { icon: "film-outline", label: "Hiburan", color: "#FDF0FF" },
              { icon: "flask-outline", label: "Sains", color: "#F0F8FF" },
            ].map((cat, i) => (
              <TouchableOpacity key={i} style={[styles.categoryCard, { backgroundColor: cat.color }]}>
                <Ionicons name={cat.icon as any} size={26} color="#5B58F5" />
                <Text style={styles.categoryLabel}>{cat.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#FAFBFF" },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 25,
    paddingTop: Platform.OS === "android" ? 35 : 15,
    paddingBottom: 20,
  },
  logo: { fontSize: 22, fontWeight: "bold", color: "#5B58F5" },
  profileDot: { width: 35, height: 35, borderRadius: 18, backgroundColor: "#2C3E50" },

  searchWrap: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F0F2F5",
    borderRadius: 25,
    marginHorizontal: 25,
    paddingHorizontal: 18,
    height: 52,
    borderWidth: 1.5,
    borderColor: "transparent",
    marginBottom: 28,
  },
  searchWrapFocused: {
    borderColor: "#5B58F5",
    backgroundColor: "#fff",
  },
  searchIcon: { marginRight: 10 },
  searchInput: { flex: 1, fontSize: 15, color: "#222" },

  body: { paddingHorizontal: 25, paddingBottom: 130 },

  section: { marginBottom: 32 },
  sectionRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
  sectionTitle: { fontSize: 17, fontWeight: "800", color: "#1A1A1A" },
  clearText: { fontSize: 13, color: "#5B58F5", fontWeight: "600" },

  recentItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F3F3",
  },
  recentText: { fontSize: 14, color: "#444" },

  tagsWrap: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  tag: {
    backgroundColor: "#F0F2F5",
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20,
  },
  tagHighlight: { backgroundColor: "#EAEBFF" },
  tagText: { fontSize: 13, color: "#555", fontWeight: "600" },
  tagTextHighlight: { color: "#5B58F5" },

  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginTop: 4,
  },
  categoryCard: {
    width: "47%",
    borderRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 18,
    alignItems: "flex-start",
    gap: 10,
  },
  categoryLabel: { fontSize: 14, fontWeight: "700", color: "#333" },
});