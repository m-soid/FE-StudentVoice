import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, ImageBackground, SafeAreaView, Image, TouchableOpacity, Platform, StatusBar, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from 'expo-router';

const NEWS_API_KEY = 'pub_72ba3caa7128498da6ac5c6d359b62c0';

// Helper: hitung berapa lama dari sekarang
const timeAgo = (dateString: string) => {
  const now = new Date();
  const past = new Date(dateString);
  const diffMs = now.getTime() - past.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 60) return `${diffMins} menit yang lalu`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours} jam yang lalu`;
  return `${Math.floor(diffHours / 24)} hari yang lalu`;
};

// Helper: mapping kategori dari newsdata.io (field "category" berupa array)
const getCategory = (categories: string[] | null) => {
  if (!categories || categories.length === 0) return 'BERITA';
  const cat = categories[0].toLowerCase();
  if (cat.includes('tech') || cat.includes('science')) return 'TEKNOLOGI';
  if (cat.includes('busi') || cat.includes('econ')) return 'EKONOMI';
  if (cat.includes('sport')) return 'OLAHRAGA';
  if (cat.includes('health')) return 'KESEHATAN';
  if (cat.includes('entertain')) return 'HIBURAN';
  return categories[0].toUpperCase();
};

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=500';

export default function ExploreScreen() {
  const [trendingArticle, setTrendingArticle] = useState<any>(null);
  const [latestNews, setLatestNews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);

  const fetchNews = async (pageNum = 1, query = '') => {
    if (pageNum === 1) {
      setLoading(true);
      setError(false);
    }

    try {
      // newsdata.io pakai cursor-based pagination lewat "page" token (string), bukan nomor
      const url = query.trim()
        ? `https://newsdata.io/api/1/news?apikey=${NEWS_API_KEY}&q=${encodeURIComponent(query)}&language=id`
        : `https://newsdata.io/api/1/news?apikey=${NEWS_API_KEY}&country=id&language=id`;

      const res = await fetch(url);
      const data = await res.json();

      if (data.status !== 'success') throw new Error(data.message);

      // newsdata.io: field "results" bukan "articles"
      // field gambar: "image_url", kategori: "category" (array), source: "source_id", waktu: "pubDate"
      const articles = (data.results || []).filter(
        (a: any) => a.title && a.title !== '[Removed]'
      );

      if (pageNum === 1) {
        setTrendingArticle(articles[0] || null);
        setLatestNews(articles.slice(1));
      } else {
        setLatestNews(prev => [...prev, ...articles]);
      }
    } catch (e) {
      console.error('Gagal fetch berita:', e);
      setError(true);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      setPage(1);
      fetchNews(1, '');
    }, [])
  );

  const handleSearch = () => {
    setPage(1);
    fetchNews(1, searchQuery);
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setPage(1);
    fetchNews(1, '');
  };

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    setLoadingMore(true);
    fetchNews(nextPage, searchQuery);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.topHeader}>
          <Ionicons name="menu-outline" size={32} color="#333" />
          <Text style={styles.logoText}>VibePulse</Text>
          <View style={styles.profilePicSmall} />
        </View>

        <Text style={styles.pageTitle}>Jelajahi Berita</Text>

        {/* Search Bar */}
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={20} color="#A0A0A0" style={styles.searchIcon} />
          <TextInput
            placeholder="Cari topik, berita, atau tren..."
            placeholderTextColor="#A0A0A0"
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={handleSearch}
            returnKeyType="search"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={handleClearSearch}>
              <Ionicons name="close-circle" size={20} color="#A0A0A0" />
            </TouchableOpacity>
          )}
        </View>

        {/* ===== LOADING STATE ===== */}
        {loading ? (
          <View style={styles.centerContainer}>
            <ActivityIndicator size="large" color="#5B58F5" />
            <Text style={styles.loadingText}>Memuat berita terkini...</Text>
          </View>

        ) : error ? (
          /* ===== ERROR STATE ===== */
          <View style={styles.centerContainer}>
            <Ionicons name="cloud-offline-outline" size={70} color="#FFDADA" />
            <Text style={styles.errorTitle}>Gagal Memuat Berita</Text>
            <Text style={styles.errorSub}>Cek API key atau koneksi internet kamu.</Text>
            <TouchableOpacity style={styles.retryBtn} onPress={() => fetchNews(1, searchQuery)}>
              <Text style={styles.retryText}>Coba Lagi</Text>
            </TouchableOpacity>
          </View>

        ) : (
          <>
            {/* ===== TRENDING SECTION ===== */}
            {trendingArticle && (
              <>
                <View style={styles.sectionHeader}>
                  <View style={styles.trendingHeaderLeft}>
                    <Ionicons name="trending-up" size={22} color="#B8860B" style={{ marginRight: 8 }} />
                    <Text style={styles.sectionTitle}>Trending</Text>
                  </View>
                  <TouchableOpacity>
                    <Text style={styles.linkText}>Lihat Semua</Text>
                  </TouchableOpacity>
                </View>

                <ImageBackground
                  source={{ uri: trendingArticle.image_url || FALLBACK_IMAGE }}
                  style={styles.trendingCard}
                  imageStyle={{ borderRadius: 25 }}
                >
                  <View style={styles.trendingOverlay}>
                    <View style={styles.categoryBadge}>
                      <Text style={styles.categoryBadgeText}>
                        {getCategory(trendingArticle.category)}
                      </Text>
                    </View>
                    <Text style={styles.trendingTitle} numberOfLines={3}>
                      {trendingArticle.title}
                    </Text>
                    <View style={styles.timeRow}>
                      <Ionicons name="time-outline" size={14} color="#ddd" />
                      <Text style={styles.trendingTime}>{timeAgo(trendingArticle.pubDate)}</Text>
                    </View>
                  </View>
                </ImageBackground>
              </>
            )}

            {/* ===== BERITA TERBARU SECTION ===== */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Berita Terbaru</Text>
              <TouchableOpacity style={styles.filterIconBtn}>
                <Ionicons name="filter" size={16} color="#666" />
              </TouchableOpacity>
            </View>

            {latestNews.length === 0 ? (
              <View style={styles.centerContainer}>
                <Ionicons name="newspaper-outline" size={60} color="#DDD" />
                <Text style={styles.errorTitle}>Tidak ada berita ditemukan</Text>
              </View>
            ) : (
              latestNews.map((item: any, index: number) => (
                <TouchableOpacity key={`${item.link}-${index}`} style={styles.newsItem}>
                  <View style={styles.newsTextContainer}>
                    <View style={styles.newsMetaRow}>
                      <Text style={styles.newsCategory}>
                        {getCategory(item.category)}
                      </Text>
                      <Text style={styles.newsSource}> • {item.source_id || 'Unknown'}</Text>
                    </View>
                    <Text style={styles.newsTitle} numberOfLines={3}>{item.title}</Text>
                    <Text style={styles.newsTime}>{timeAgo(item.pubDate)}</Text>
                  </View>
                  <Image
                    source={{ uri: item.image_url || FALLBACK_IMAGE }}
                    style={styles.newsImage}
                  />
                </TouchableOpacity>
              ))
            )}

            {/* Tombol Load More */}
            <TouchableOpacity
              style={styles.loadMoreBtn}
              onPress={handleLoadMore}
              disabled={loadingMore}
            >
              {loadingMore
                ? <ActivityIndicator size="small" color="#5B58F5" />
                : <Text style={styles.loadMoreText}>Muat Berita Lainnya</Text>
              }
            </TouchableOpacity>
          </>
        )}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FAFBFF' },
  scrollContainer: { paddingHorizontal: 25, paddingBottom: 130 },

  topHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: Platform.OS === 'android' ? 30 : 15, paddingBottom: 25 },
  logoText: { fontSize: 20, fontWeight: 'bold', color: '#5B58F5', marginLeft: -10 },
  profilePicSmall: { width: 35, height: 35, borderRadius: 17.5, backgroundColor: '#2C3E50' },

  pageTitle: { fontSize: 32, fontWeight: '900', color: '#1A1A1A', marginBottom: 25, letterSpacing: -0.5 },
  searchBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F0F2F5', borderRadius: 25, paddingHorizontal: 20, height: 55, marginBottom: 35 },
  searchIcon: { marginRight: 12 },
  searchInput: { flex: 1, fontSize: 15, color: '#333' },

  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#1A1A1A' },

  trendingHeaderLeft: { flexDirection: 'row', alignItems: 'center' },
  linkText: { color: '#5B58F5', fontSize: 13, fontWeight: 'bold' },
  trendingCard: { height: 350, justifyContent: 'flex-end', marginBottom: 40 },
  trendingOverlay: { padding: 25, backgroundColor: 'rgba(20, 20, 25, 0.72)', borderBottomLeftRadius: 25, borderBottomRightRadius: 25, height: '65%', justifyContent: 'flex-end' },
  categoryBadge: { backgroundColor: '#FFE4D6', alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, marginBottom: 12 },
  categoryBadgeText: { fontSize: 11, fontWeight: '900', color: '#D96B40', letterSpacing: 0.5 },
  trendingTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginBottom: 12, lineHeight: 28 },
  timeRow: { flexDirection: 'row', alignItems: 'center' },
  trendingTime: { color: '#ddd', fontSize: 13, marginLeft: 5 },

  filterIconBtn: { backgroundColor: '#F0F2F5', width: 32, height: 32, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  newsItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 25 },
  newsTextContainer: { flex: 1, paddingRight: 15 },
  newsMetaRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  newsCategory: { fontSize: 10, fontWeight: 'bold', letterSpacing: 0.5, color: '#5B58F5' },
  newsSource: { color: '#888', fontSize: 11, fontWeight: '500' },
  newsTitle: { fontSize: 15, fontWeight: 'bold', color: '#222', lineHeight: 22 },
  newsTime: { fontSize: 11, color: '#AAA', marginTop: 5 },
  newsImage: { width: 85, height: 85, borderRadius: 42.5, backgroundColor: '#E0E0E0' },

  loadMoreBtn: { backgroundColor: '#F0F2F5', paddingVertical: 16, borderRadius: 25, alignItems: 'center', marginTop: 10 },
  loadMoreText: { color: '#333', fontSize: 14, fontWeight: 'bold' },

  centerContainer: { alignItems: 'center', paddingVertical: 60 },
  loadingText: { marginTop: 12, color: '#888', fontSize: 14 },
  errorTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginTop: 16 },
  errorSub: { fontSize: 13, color: '#888', textAlign: 'center', marginTop: 8, lineHeight: 20 },
  retryBtn: { marginTop: 20, backgroundColor: '#5B58F5', paddingHorizontal: 25, paddingVertical: 12, borderRadius: 20 },
  retryText: { color: '#fff', fontWeight: 'bold' },
});