import React from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, ImageBackground, SafeAreaView, Image, TouchableOpacity, Platform, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Data Dummy Berita Terbaru biar kodenya rapi
const LATEST_NEWS = [
  {
    id: '1',
    category: 'EKONOMI',
    source: 'Portal Bisnis',
    title: 'Pertumbuhan Startup di Asia Tenggara Mencapai Rekor Baru Tahun Ini',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=500', // Gambar ilustrasi layar hp/grafik
    catColor: '#5B58F5'
  },
  {
    id: '2',
    category: 'GAYA HIDUP',
    source: 'Urban Life',
    title: 'Tren Fashion Retro Kembali Mendominasi Runway Paris Fashion Week',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500', // Gambar orang jalan (fashion)
    catColor: '#5B58F5'
  },
  {
    id: '3',
    category: 'SAINS',
    source: 'Info Sains',
    title: 'Terobosan Baru dalam Teknologi Baterai Berbasis Air untuk Penyimpanan Energi',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=500', // Gambar tabung reaksi lab
    catColor: '#5B58F5'
  },
  {
    id: '4',
    category: 'KESEHATAN',
    source: 'Health Plus',
    title: 'Pola Makan Plant-Based Terbukti Kurangi Risiko Penyakit Kronis',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500', // Gambar mangkuk salad
    catColor: '#5B58F5'
  }
];

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        {/* Header VibePulse */}
        <View style={styles.topHeader}>
          <Ionicons name="menu-outline" size={32} color="#333" />
          <Text style={styles.logoText}>VibePulse</Text>
          <View style={styles.profilePicSmall} />
        </View>

        {/* Judul Halaman */}
        <Text style={styles.pageTitle}>Jelajahi Berita</Text>

        {/* Search Bar */}
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={20} color="#A0A0A0" style={styles.searchIcon} />
          <TextInput 
            placeholder="Cari topik, berita, atau tren..." 
            placeholderTextColor="#A0A0A0" 
            style={styles.searchInput} 
          />
        </View>

        {/* ================= TRENDING SECTION ================= */}
        <View style={styles.sectionHeader}>
          <View style={styles.trendingHeaderLeft}>
            <Ionicons name="trending-up" size={22} color="#B8860B" style={{marginRight: 8}} />
            <Text style={styles.sectionTitle}>Trending</Text>
          </View>
          <TouchableOpacity>
            <Text style={styles.linkText}>Lihat Semua</Text>
          </TouchableOpacity>
        </View>

        <ImageBackground 
          source={{ uri: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800' }} // Gambar setup gaming
          style={styles.trendingCard}
          imageStyle={{ borderRadius: 25 }}
        >
          <View style={styles.trendingOverlay}>
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryBadgeText}>TEKNOLOGI</Text>
            </View>
            <Text style={styles.trendingTitle}>Masa Depan Gaming: Integrasi AI di Dunia Terbuka</Text>
            <View style={styles.timeRow}>
              <Ionicons name="time-outline" size={14} color="#ddd" />
              <Text style={styles.trendingTime}>2 jam yang lalu</Text>
            </View>
          </View>
        </ImageBackground>

        {/* ================= BERITA TERBARU SECTION ================= */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Berita Terbaru</Text>
          <TouchableOpacity style={styles.filterIconBtn}>
            <Ionicons name="filter" size={16} color="#666" />
          </TouchableOpacity>
        </View>

        {/* Mapping List Berita Terbaru */}
        {LATEST_NEWS.map((item) => (
          <TouchableOpacity key={item.id} style={styles.newsItem}>
            <View style={styles.newsTextContainer}>
              <View style={styles.newsMetaRow}>
                <Text style={[styles.newsCategory, {color: item.catColor}]}>{item.category}</Text>
                <Text style={styles.newsSource}> • {item.source}</Text>
              </View>
              <Text style={styles.newsTitle}>{item.title}</Text>
            </View>
            <Image source={{ uri: item.image }} style={styles.newsImage} />
          </TouchableOpacity>
        ))}

        {/* Tombol Muat Lainnya */}
        <TouchableOpacity style={styles.loadMoreBtn}>
          <Text style={styles.loadMoreText}>Muat Berita Lainnya</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { 
    flex: 1, 
    backgroundColor: '#FAFBFF' 
  },
  scrollContainer: { 
    paddingHorizontal: 25, 
    paddingBottom: 130 // Sangat penting agar "Muat Lainnya" tidak tertutup Tab Bar bawah
  },
  
  // Header
  topHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingTop: Platform.OS === 'android' ? 30 : 15, 
    paddingBottom: 25 
  },
  logoText: { fontSize: 20, fontWeight: 'bold', color: '#5B58F5', marginLeft: -10 },
  profilePicSmall: { width: 35, height: 35, borderRadius: 17.5, backgroundColor: '#2C3E50' },
  
  // Judul & Pencarian
  pageTitle: { fontSize: 32, fontWeight: '900', color: '#1A1A1A', marginBottom: 25, letterSpacing: -0.5 },
  searchBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F0F2F5', borderRadius: 25, paddingHorizontal: 20, height: 55, marginBottom: 35 },
  searchIcon: { marginRight: 12 },
  searchInput: { flex: 1, fontSize: 15, color: '#333' },
  
  // Header Section Umum
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#1A1A1A' },
  
  // Trending Section
  trendingHeaderLeft: { flexDirection: 'row', alignItems: 'center' },
  linkText: { color: '#5B58F5', fontSize: 13, fontWeight: 'bold' },
  trendingCard: { height: 350, justifyContent: 'flex-end', marginBottom: 40 },
  trendingOverlay: { 
    padding: 25, 
    backgroundColor: 'rgba(20, 20, 25, 0.7)', // Overlay gelap agar teks putih terbaca
    borderBottomLeftRadius: 25, 
    borderBottomRightRadius: 25,
    height: '60%', // Overlay mengambil separuh bawah gambar
    justifyContent: 'flex-end'
  },
  categoryBadge: { backgroundColor: '#FFE4D6', alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, marginBottom: 12 },
  categoryBadgeText: { fontSize: 11, fontWeight: '900', color: '#D96B40', letterSpacing: 0.5 },
  trendingTitle: { fontSize: 22, fontWeight: 'bold', color: '#fff', marginBottom: 12, lineHeight: 30 },
  timeRow: { flexDirection: 'row', alignItems: 'center' },
  trendingTime: { color: '#ddd', fontSize: 13, marginLeft: 5 },
  
  // Berita Terbaru Section
  filterIconBtn: { backgroundColor: '#F0F2F5', width: 32, height: 32, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  newsItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 25 },
  newsTextContainer: { flex: 1, paddingRight: 20 },
  newsMetaRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  newsCategory: { fontSize: 10, fontWeight: 'bold', letterSpacing: 0.5 },
  newsSource: { color: '#888', fontSize: 11, fontWeight: '500' },
  newsTitle: { fontSize: 15, fontWeight: 'bold', color: '#222', lineHeight: 22 },
  newsImage: { width: 85, height: 85, borderRadius: 42.5, backgroundColor: '#E0E0E0' }, // Gambar bulat sempurna
  
  // Tombol Muat Berita Lainnya
  loadMoreBtn: { 
    backgroundColor: '#F0F2F5', 
    paddingVertical: 16, 
    borderRadius: 25, 
    alignItems: 'center', 
    marginTop: 10 
  },
  loadMoreText: { color: '#333', fontSize: 14, fontWeight: 'bold' }
});