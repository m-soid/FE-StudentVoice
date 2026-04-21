import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, SafeAreaView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  const [activeTab, setActiveTab] = useState('Postingan');

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        {/* Header */}
        <View style={styles.topHeader}>
          <Ionicons name="menu-outline" size={32} color="#333" />
          <Text style={styles.logoText}>VibePulse</Text>
          <View style={styles.profilePicSmall} />
        </View>

        {/* Profile Info */}
        <View style={styles.profileSection}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500' }} 
            style={styles.avatarLarge} 
          />
          <Text style={styles.name}>Elena Vibe</Text>
          <Text style={styles.username}>@elenavibe_</Text>
          
          <TouchableOpacity style={styles.editBtn}>
            <Text style={styles.editBtnText}>Edit Profil</Text>
          </TouchableOpacity>

          <Text style={styles.bio}>
            Digital Curator & Visual Storyteller.{'\n'}
            Exploring the intersection of fashion, tech, and editorial design. Living for the aesthetic moments. ✨
          </Text>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>128</Text>
            <Text style={styles.statLabel}>POSTINGAN</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>14.2k</Text>
            <Text style={styles.statLabel}>FOLLOWERS</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>842</Text>
            <Text style={styles.statLabel}>FOLLOWING</Text>
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabsRow}>
          {['Postingan', 'Media', 'Suka'].map((tab) => (
            <TouchableOpacity key={tab} onPress={() => setActiveTab(tab)} style={styles.tabItem}>
              <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
              {activeTab === tab && <View style={styles.activeIndicator} />}
            </TouchableOpacity>
          ))}
        </View>

        {/* Masonry Grid Sesuai Foto */}
        <View style={styles.gridContainer}>
          {/* Gambar Besar Atas */}
          <Image source={{ uri: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800' }} style={styles.gridFull} />
          
          {/* Baris 2 Gambar */}
          <View style={styles.gridRow}>
            <Image source={{ uri: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=500' }} style={styles.gridHalf} />
            <Image source={{ uri: 'https://images.unsplash.com/photo-1503387762-592dea58ef21?w=500' }} style={styles.gridHalf} />
          </View>

          {/* Baris 2 Gambar */}
          <View style={styles.gridRow}>
            <Image source={{ uri: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500' }} style={styles.gridHalf} />
            <Image source={{ uri: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500' }} style={styles.gridHalf} />
          </View>

          {/* Gambar Bawah */}
          <Image source={{ uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800' }} style={styles.gridFull} />
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FAFBFF' },
  scrollContainer: { paddingBottom: 130 },
  topHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 25, paddingTop: Platform.OS === 'android' ? 30 : 15, paddingBottom: 15 },
  logoText: { fontSize: 20, fontWeight: 'bold', color: '#5B58F5', marginLeft: -10 },
  profilePicSmall: { width: 35, height: 35, borderRadius: 17.5, backgroundColor: '#2C3E50' },
  profileSection: { alignItems: 'center', paddingHorizontal: 30, marginTop: 10 },
  avatarLarge: { width: 90, height: 90, borderRadius: 45, marginBottom: 15 },
  name: { fontSize: 22, fontWeight: 'bold', color: '#1A1A1A' },
  username: { fontSize: 14, color: '#666', marginBottom: 15 },
  editBtn: { backgroundColor: '#4A5568', paddingHorizontal: 20, paddingVertical: 8, borderRadius: 20, marginBottom: 20 },
  editBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 12 },
  bio: { textAlign: 'center', color: '#444', lineHeight: 22, fontSize: 13 },
  statsRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 30, paddingHorizontal: 20 },
  statItem: { alignItems: 'center', marginHorizontal: 20 },
  statNumber: { fontSize: 20, fontWeight: 'bold', color: '#1A1A1A' },
  statLabel: { fontSize: 10, color: '#888', letterSpacing: 1, marginTop: 5 },
  tabsRow: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 30, borderBottomWidth: 1, borderBottomColor: '#F0F0F0', paddingHorizontal: 20 },
  tabItem: { alignItems: 'center', paddingBottom: 10, flex: 1 },
  tabText: { fontSize: 14, color: '#A0A0A0', fontWeight: '600' },
  tabTextActive: { color: '#5B58F5', fontWeight: 'bold' },
  activeIndicator: { position: 'absolute', bottom: -1, width: '40%', height: 3, backgroundColor: '#5B58F5', borderRadius: 3 },
  gridContainer: { padding: 20 },
  gridFull: { width: '100%', height: 250, borderRadius: 25, marginBottom: 15 },
  gridRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  gridHalf: { width: '48%', height: 180, borderRadius: 25 },
});