import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, SafeAreaView, Platform, StatusBar, ActivityIndicator, RefreshControl, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useFocusEffect } from 'expo-router';
import axiosClient from '../../api/axiosClient';

export default function HomeScreen() {
  const router = useRouter();
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(false);

  // 🔥 STATE BUAT MODAL KONFIRMASI DELETE
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [postToDelete, setPostToDelete] = useState<number | null>(null);

  const BASE_URL = axiosClient.defaults.baseURL?.replace('/api', '');

  const fetchPosts = async () => {
    setError(false);
    try {
      const response = await axiosClient.get('/posts');
      const dataWithLocalState = response.data.data.map((post: any) => ({
        ...post,
        isLiked: false,
        isReposted: false,
      }));
      setPosts(dataWithLocalState);
    } catch (err) {
      console.error("Gagal load post", err);
      setError(true);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchPosts();
    }, [])
  );

  const onRefresh = () => {
    setRefreshing(true);
    fetchPosts();
  };

  // 🔥 BUKA MODAL KONFIRMASI DELETE
  const confirmDelete = (id: number) => {
    setPostToDelete(id);
    setDeleteModalVisible(true);
  };

  // 🔥 FUNGSI DELETE (Optimistic Update)
  const handleDelete = async () => {
    if (postToDelete === null) return;

    const id = postToDelete;
    setDeleteModalVisible(false);
    setPostToDelete(null);

    // 1. Hapus dari UI langsung (optimistic)
    setPosts(currentPosts => currentPosts.filter(post => post.id !== id));

    // 2. Hit API DELETE ke Laravel
    try {
      await axiosClient.delete(`/posts/${id}`);
    } catch (e) {
      console.log("Gagal menghapus postingan, rollback...");
      // Kalau gagal, fetch ulang biar data sinkron lagi
      fetchPosts();
    }
  };

  // 🔥 FUNGSI LIKE (Optimistic Update)
  const handleLike = async (id: number) => {
    setPosts(currentPosts =>
      currentPosts.map(post =>
        post.id === id && !post.isLiked
          ? { ...post, likes_count: post.likes_count + 1, isLiked: true }
          : post
      )
    );
    try {
      await axiosClient.post(`/posts/${id}/like`);
    } catch (e) {
      console.log("Gagal menyukai postingan");
    }
  };

  // 🔥 FUNGSI REPOST (Optimistic Update)
  const handleRepost = async (id: number) => {
    setPosts(currentPosts =>
      currentPosts.map(post =>
        post.id === id && !post.isReposted
          ? { ...post, repost_count: post.repost_count + 1, isReposted: true }
          : post
      )
    );
    try {
      await axiosClient.post(`/posts/${id}/repost`);
    } catch (e) {
      console.log("Gagal merepost postingan");
    }
  };

  const renderEmpty = () => (
    <View style={styles.centerContainer}>
      <Ionicons name="documents-outline" size={80} color="#DDD" />
      <Text style={styles.emptyTitle}>Belum ada postingan</Text>
      <Text style={styles.emptySub}>Jadilah yang pertama berbagi momen hari ini!</Text>
      <TouchableOpacity style={styles.retryBtn} onPress={() => router.push('/create')}>
        <Text style={styles.retryText}>Buat Postingan</Text>
      </TouchableOpacity>
    </View>
  );

  const renderError = () => (
    <View style={styles.centerContainer}>
      <Ionicons name="cloud-offline-outline" size={80} color="#FFDADA" />
      <Text style={styles.emptyTitle}>Koneksi Terputus</Text>
      <Text style={styles.emptySub}>Gagal mengambil data dari server. Cek internet atau IP Laravel kamu.</Text>
      <TouchableOpacity style={styles.retryBtn} onPress={fetchPosts}>
        <Text style={styles.retryText}>Coba Lagi</Text>
      </TouchableOpacity>
    </View>
  );

  const renderItem = ({ item }: { item: any }) => {
    const imageUrl = item.photo ? `${BASE_URL}/storage/${item.photo}` : null;
    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={styles.userInfo}>
            <View style={styles.avatar} />
            <View>
              <Text style={styles.userName}>Siswa Aktif</Text>
              <Text style={styles.userLocation}>
                <Ionicons name="location-outline" size={10} color="#888" /> {item.tag_location || 'Tanpa Lokasi'}
              </Text>
            </View>
          </View>

          <View style={styles.taglinePill}>
            <Text style={styles.taglineText}>{item.tagline}</Text>
          </View>
        </View>

        {imageUrl && <Image source={{ uri: imageUrl }} style={styles.postImage} />}

        <Text style={styles.caption}>{item.caption}</Text>
        <Text style={styles.tags}>{item.tag_kategori}</Text>

        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.actionItem} onPress={() => handleLike(item.id)}>
            <Ionicons
              name={item.isLiked ? "heart" : "heart-outline"}
              size={22}
              color={item.isLiked ? "#FF3B30" : "#666"}
            />
            <Text style={[styles.actionText, item.isLiked && { color: '#FF3B30', fontWeight: 'bold' }]}>
              {item.likes_count}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionItem}>
            <Ionicons name="chatbubble-outline" size={20} color="#666" />
            <Text style={styles.actionText}>{item.comments_count || 0}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionItem} onPress={() => handleRepost(item.id)}>
            <Ionicons
              name="repeat"
              size={24}
              color={item.isReposted ? "#34C759" : "#666"}
            />
            <Text style={[styles.actionText, item.isReposted && { color: '#34C759', fontWeight: 'bold' }]}>
              {item.repost_count}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionItem}>
            <Ionicons name="share-social-outline" size={20} color="#666" />
          </TouchableOpacity>

          {/* 🔥 TOMBOL DELETE - tong sampah merah */}
          <TouchableOpacity style={[styles.actionItem, styles.actionItemRight]} onPress={() => confirmDelete(item.id)}>
            <Ionicons name="trash-outline" size={20} color="#FF3B30" />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.topHeader}>
        <Ionicons name="menu-outline" size={28} color="#333" />
        <Text style={styles.logoText}>VibePulse</Text>
        <View style={styles.profilePlaceholder} />
      </View>

      {loading && !refreshing ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#5B58F5" />
          <Text style={{ marginTop: 10, color: '#666' }}>Memuat postingan...</Text>
        </View>
      ) : error ? (
        renderError()
      ) : (
        <FlatList
          data={posts}
          renderItem={renderItem}
          keyExtractor={item => item.id.toString()}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={renderEmpty}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#5B58F5']} />
          }
        />
      )}

      <TouchableOpacity style={styles.fab} onPress={() => router.push('/create')}>
        <Ionicons name="pencil" size={24} color="#fff" />
      </TouchableOpacity>

      {/* 🔥 MODAL KONFIRMASI DELETE */}
      <Modal
        visible={deleteModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setDeleteModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalIconWrap}>
              <Ionicons name="trash-outline" size={32} color="#FF3B30" />
            </View>
            <Text style={styles.modalTitle}>Hapus Postingan?</Text>
            <Text style={styles.modalSubtitle}>Postingan ini akan dihapus permanen dan tidak bisa dikembalikan.</Text>
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => setDeleteModalVisible(false)}
              >
                <Text style={styles.cancelText}>Batal</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.confirmDeleteBtn}
                onPress={handleDelete}
              >
                <Text style={styles.confirmDeleteText}>Hapus</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FAFBFF' },
  topHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 15, marginTop: Platform.OS === 'android' ? 30 : 0 },
  logoText: { fontSize: 22, fontWeight: 'bold', color: '#5B58F5' },
  profilePlaceholder: { width: 35, height: 35, borderRadius: 18, backgroundColor: '#333' },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 110, flexGrow: 1 },

  centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 40 },
  emptyTitle: { fontSize: 20, fontWeight: 'bold', color: '#333', marginTop: 20 },
  emptySub: { fontSize: 14, color: '#888', textAlign: 'center', marginTop: 10, lineHeight: 20 },
  retryBtn: { marginTop: 25, backgroundColor: '#5B58F5', paddingHorizontal: 25, paddingVertical: 12, borderRadius: 20 },
  retryText: { color: '#fff', fontWeight: 'bold' },

  card: { backgroundColor: '#fff', borderRadius: 25, padding: 15, marginBottom: 20, elevation: 2 },

  // Header card diubah biar deleteBtn muat
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  cardHeaderRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },

  userInfo: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#E0E0E0', marginRight: 10 },
  userName: { fontSize: 15, fontWeight: 'bold' },
  userLocation: { fontSize: 11, color: '#888' },
  taglinePill: { backgroundColor: '#EAEBFF', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  taglineText: { fontSize: 9, fontWeight: 'bold', color: '#5B58F5' },

  // 🔥 Tombol titik tiga
  deleteBtn: { padding: 4 },

  postImage: { width: '100%', height: 250, borderRadius: 20, marginBottom: 12 },
  caption: { fontSize: 14, color: '#444', lineHeight: 20 },
  tags: { fontSize: 13, color: '#5B58F5', fontWeight: 'bold', marginVertical: 10 },

  actionRow: { flexDirection: 'row', alignItems: 'center', borderTopWidth: 1, borderTopColor: '#F5F5F5', paddingTop: 10 },
  actionItem: { flexDirection: 'row', alignItems: 'center', marginRight: 25, paddingVertical: 5 },
  actionItemRight: { marginLeft: 'auto', marginRight: 0 },
  actionText: { marginLeft: 6, fontSize: 13, color: '#666' },

  fab: { position: 'absolute', bottom: 120, right: 25, backgroundColor: '#5B58F5', width: 56, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center', elevation: 8 },

  // 🔥 Modal Styles
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', alignItems: 'center', paddingHorizontal: 30 },
  modalCard: { backgroundColor: '#fff', borderRadius: 24, padding: 28, alignItems: 'center', width: '100%', elevation: 10 },
  modalIconWrap: { width: 64, height: 64, borderRadius: 32, backgroundColor: '#FFF0EF', justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 8 },
  modalSubtitle: { fontSize: 13, color: '#888', textAlign: 'center', lineHeight: 20, marginBottom: 24 },
  modalActions: { flexDirection: 'row', gap: 12, width: '100%' },
  cancelBtn: { flex: 1, paddingVertical: 13, borderRadius: 14, backgroundColor: '#F2F2F7', alignItems: 'center' },
  cancelText: { fontSize: 15, fontWeight: '600', color: '#333' },
  confirmDeleteBtn: { flex: 1, paddingVertical: 13, borderRadius: 14, backgroundColor: '#FF3B30', alignItems: 'center' },
  confirmDeleteText: { fontSize: 15, fontWeight: '700', color: '#fff' },
});