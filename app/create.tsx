import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, SafeAreaView, Platform, ScrollView, Image, ActivityIndicator, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import axiosClient from '../api/axiosClient';

export default function CreatePostScreen() {
  const router = useRouter();
  
  // State Form
  const [caption, setCaption] = useState('');
  const [vibe, setVibe] = useState('Senang'); // Disesuaikan dengan DB Laravel
  const [category, setCategory] = useState('#Belajar'); // Disesuaikan dengan DB Laravel
  const [location, setLocation] = useState('');
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Pilihan sesuai DB Laravel
  const VIBES = ['Senang', 'Sedih', 'Marah', 'Biasa'];
  const CATEGORIES = ['#Belajar', '#Curhat', '#Prestasi', '#Lainnya'];

  // Fungsi Buka Galeri
  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  // Fungsi Kirim Data ke Laravel
  const handlePost = async () => {
    if (!caption) {
      Alert.alert('Peringatan', 'Caption tidak boleh kosong!');
      return;
    }

    setLoading(true);

    try {
      // Karena kita mengirim file (gambar), kita WAJIB menggunakan FormData
      const formData = new FormData();
      formData.append('caption', caption);
      formData.append('tagline', vibe);
      formData.append('tag_kategori', category);
      if (location) formData.append('tag_location', location);

      // Memasukkan gambar ke FormData
      if (imageUri) {
        let filename = imageUri.split('/').pop() || 'photo.jpg';
        let match = /\.(\w+)$/.exec(filename);
        let type = match ? `image/${match[1]}` : `image`;

        formData.append('photo', {
          uri: imageUri,
          name: filename,
          type,
        } as any);
      }

      // Tembak API
      await axiosClient.post('/posts', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      Alert.alert('Sukses', 'Postingan berhasil diunggah!');
      router.back(); // Kembali ke beranda
    } catch (error: any) {
      console.error("Posting Error: ", error.response?.data || error.message);
      Alert.alert('Gagal', 'Terjadi kesalahan saat memposting. Cek terminal.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} disabled={loading}>
          <Ionicons name="arrow-back" size={26} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Create Post</Text>
        <TouchableOpacity style={styles.postBtn} onPress={handlePost} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" size="small" /> : <Text style={styles.postBtnText}>Post</Text>}
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Input Text & Media */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            placeholder="Apa yang Anda pikirkan?"
            multiline
            value={caption}
            onChangeText={setCaption}
          />
          
          {/* Tombol Upload atau Preview Gambar */}
          {imageUri ? (
            <View style={styles.previewContainer}>
              <Image source={{ uri: imageUri }} style={styles.previewImage} />
              <TouchableOpacity style={styles.removeImageBtn} onPress={() => setImageUri(null)}>
                <Ionicons name="close-circle" size={30} color="#FF3B30" />
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity style={styles.mediaUploadBox} onPress={pickImage}>
              <Ionicons name="images-outline" size={32} color="#888" />
              <Text style={styles.mediaUploadTitle}>Tambahkan Media</Text>
              <Text style={styles.mediaUploadSub}>Pilih Foto dari Galeri</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* VIBE CHECK */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="happy-outline" size={20} color="#B8860B" />
            <Text style={styles.sectionTitle}>PERASAAN (VIBE)</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.pillScroll}>
            {VIBES.map((item) => (
              <TouchableOpacity 
                key={item} onPress={() => setVibe(item)}
                style={[styles.pill, vibe === item ? styles.vibePillActive : styles.pillInactive]}
              >
                <Text style={[styles.pillText, vibe === item ? styles.vibeTextActive : styles.textInactive]}>{item}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* CATEGORIES */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="pricetag-outline" size={20} color="#5B58F5" />
            <Text style={styles.sectionTitle}>KATEGORI</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.pillScroll}>
            {CATEGORIES.map((item) => (
              <TouchableOpacity 
                key={item} onPress={() => setCategory(item)}
                style={[styles.pill, category === item ? styles.catPillActive : styles.pillInactive]}
              >
                <Text style={[styles.pillText, category === item ? styles.catTextActive : styles.textInactive]}>{item}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* LOCATION */}
        <View style={styles.locationBox}>
          <Ionicons name="location-outline" size={22} color="#888" style={{marginRight: 10}} />
          <TextInput
            style={styles.locationInput}
            placeholder="Tambah lokasi (opsional)"
            value={location}
            onChangeText={setLocation}
          />
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FAFBFF' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: Platform.OS === 'android' ? 30 : 10, paddingBottom: 20 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#1A1A1A' },
  postBtn: { backgroundColor: '#5B58F5', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 20, minWidth: 70, alignItems: 'center' },
  postBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 50 },
  inputContainer: { backgroundColor: '#fff', borderRadius: 25, padding: 20, elevation: 2, marginBottom: 30 },
  textInput: { fontSize: 18, color: '#333', minHeight: 80, textAlignVertical: 'top', marginBottom: 20 },
  mediaUploadBox: { borderWidth: 2, borderColor: '#E0E0E0', borderStyle: 'dashed', borderRadius: 20, paddingVertical: 30, alignItems: 'center', backgroundColor: '#FAFBFF' },
  mediaUploadTitle: { fontSize: 16, fontWeight: 'bold', color: '#444', marginTop: 10 },
  mediaUploadSub: { fontSize: 12, color: '#888', marginTop: 5 },
  previewContainer: { position: 'relative' },
  previewImage: { width: '100%', height: 200, borderRadius: 20 },
  removeImageBtn: { position: 'absolute', top: -10, right: -10, backgroundColor: '#fff', borderRadius: 15 },
  section: { marginBottom: 30 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  sectionTitle: { fontSize: 14, fontWeight: 'bold', color: '#444', marginLeft: 8, letterSpacing: 1 },
  pillScroll: { paddingBottom: 5 },
  pillText: { fontSize: 14, textAlign: 'center' },
  pill: { paddingHorizontal: 20, paddingVertical: 10, borderRadius: 20, marginRight: 10, borderWidth: 1, borderColor: 'transparent' },
  pillInactive: { backgroundColor: '#F0F2F5', borderColor: '#E5E5E5' },
  textInactive: { color: '#666', fontWeight: '600' },
  vibePillActive: { backgroundColor: '#FFE4D6' },
  vibeTextActive: { color: '#D96B40', fontWeight: 'bold' },
  catPillActive: { backgroundColor: '#EAEBFF' },
  catTextActive: { color: '#5B58F5', fontWeight: 'bold' },
  locationBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F0F2F5', borderRadius: 20, paddingHorizontal: 20, height: 60, marginBottom: 20 },
  locationInput: { flex: 1, fontSize: 16, color: '#333' }
});