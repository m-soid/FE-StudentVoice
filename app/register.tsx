import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, Alert, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

// 1. PASTIKAN AXIOS CLIENT DI-IMPORT
import axiosClient from '../api/axiosClient'; 

export default function RegisterScreen() {
  const router = useRouter();
  
  // State untuk form
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [loading, setLoading] = useState(false);

  // State untuk menyembunyikan/menampilkan password
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleRegister = async () => {
    // Validasi Dasar di Frontend
    if (!name || !email || !password || !passwordConfirmation) {
      Alert.alert('Peringatan', 'Semua kolom wajib diisi!');
      return;
    }

    if (password !== passwordConfirmation) {
      Alert.alert('Peringatan', 'Kata sandi dan konfirmasi tidak cocok!');
      return;
    }

    setLoading(true);
    
    // 2. PROSES PENDAFTARAN KE LARAVEL
    try {
      const response = await axiosClient.post('/register', {
        name: name,
        email: email,
        password: password,
        password_confirmation: passwordConfirmation // Harus persis format Laravel
      });
      
      // Jika sukses
      Alert.alert('Sukses', 'Akun berhasil dibuat! Silakan masuk.');
      
      // Kembali ke halaman Login
      router.back(); 

    } catch (error: any) {
      // 3. MENANGKAP ERROR DARI LARAVEL (Misal: Email sudah terdaftar)
      console.error("Register Error:", error.response?.data || error.message);
      
      let errorMsg = 'Gagal mendaftar. Cek koneksi server Anda.';
      
      // Mengambil pesan error spesifik dari Laravel (Validation Error)
      if (error.response?.data?.errors) {
        // Ambil pesan error pertama dari list error Laravel
        const firstErrorKey = Object.keys(error.response.data.errors)[0];
        errorMsg = error.response.data.errors[firstErrorKey][0];
      } else if (error.response?.data?.message) {
        errorMsg = error.response.data.message;
      }

      Alert.alert('Pendaftaran Gagal', errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      
      {/* Header dengan tombol kembali */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerLogo}>Lumina</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Judul */}
      <View style={styles.titleContainer}>
        <Text style={styles.title}>Bergabung</Text>
        <Text style={styles.title}>dengan <Text style={styles.titleHighlight}>VibePulse.</Text></Text>
        <Text style={styles.subtitle}>
          Mulailah perjalanan kurasi digital Anda dengan estetika yang tak tertandingi.
        </Text>
      </View>

      {/* Form Input */}
      <View style={styles.formContainer}>
        
        {/* NAMA LENGKAP */}
        <Text style={styles.label}>NAMA LENGKAP</Text>
        <View style={styles.inputBox}>
          <TextInput
            style={styles.input}
            placeholder="Masukkan nama Anda"
            value={name}
            onChangeText={setName}
            placeholderTextColor="#A0A0A0"
          />
          <Ionicons name="person-outline" size={20} color="#A0A0A0" />
        </View>

        {/* EMAIL */}
        <Text style={styles.label}>EMAIL</Text>
        <View style={styles.inputBox}>
          <TextInput
            style={styles.input}
            placeholder="contoh@surel.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            placeholderTextColor="#A0A0A0"
          />
          <Text style={styles.atIcon}>@</Text>
        </View>

        {/* KATA SANDI */}
        <Text style={styles.label}>KATA SANDI</Text>
        <View style={styles.inputBox}>
          <TextInput
            style={styles.input}
            placeholder="••••••••"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            placeholderTextColor="#A0A0A0"
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Ionicons name={showPassword ? "lock-open-outline" : "lock-closed-outline"} size={20} color="#A0A0A0" />
          </TouchableOpacity>
        </View>

        {/* KONFIRMASI KATA SANDI */}
        <Text style={styles.label}>KONFIRMASI KATA SANDI</Text>
        <View style={styles.inputBox}>
          <TextInput
            style={styles.input}
            placeholder="••••••••"
            value={passwordConfirmation}
            onChangeText={setPasswordConfirmation}
            secureTextEntry={!showConfirmPassword}
            placeholderTextColor="#A0A0A0"
          />
          <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
            <Ionicons name="shield-checkmark-outline" size={20} color="#A0A0A0" />
          </TouchableOpacity>
        </View>

        {/* Syarat & Ketentuan */}
        <Text style={styles.termsText}>
          Dengan mendaftar, Anda menyetujui <Text style={styles.linkText}>Ketentuan Layanan</Text> dan <Text style={styles.linkText}>Kebijakan Privasi</Text> kami.
        </Text>

        {/* Tombol Daftar */}
        <TouchableOpacity style={styles.registerBtn} onPress={handleRegister} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Text style={styles.registerBtnText}>Daftar Sekarang</Text>
              <Ionicons name="arrow-forward" size={20} color="#fff" style={{ marginLeft: 10 }} />
            </>
          )}
        </TouchableOpacity>

        {/* Link Login */}
        <View style={styles.loginContainer}>
          <Text style={styles.loginText}>Sudah memiliki akun? </Text>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.loginLink}>Masuk</Text>
          </TouchableOpacity>
        </View>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#FAFBFF', paddingHorizontal: 30, paddingBottom: 50 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 50, marginBottom: 30 },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#F0F2F5', justifyContent: 'center', alignItems: 'center' },
  headerLogo: { fontSize: 18, fontWeight: 'bold', color: '#5B58F5' },
  titleContainer: { marginBottom: 40 },
  title: { fontSize: 36, fontWeight: 'bold', color: '#1A1A1A', lineHeight: 45 },
  titleHighlight: { color: '#5B58F5', fontStyle: 'italic' },
  subtitle: { fontSize: 14, color: '#666', marginTop: 15, lineHeight: 22 },
  formContainer: { width: '100%' },
  label: { fontSize: 12, color: '#666', marginBottom: 8, fontWeight: 'bold', letterSpacing: 1 },
  inputBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F0F2F5', borderRadius: 20, paddingHorizontal: 20, height: 55, marginBottom: 25 },
  input: { flex: 1, fontSize: 16, color: '#333' },
  atIcon: { fontSize: 20, color: '#A0A0A0', fontWeight: 'bold' },
  termsText: { fontSize: 12, color: '#666', lineHeight: 20, marginBottom: 30 },
  linkText: { color: '#5B58F5', fontWeight: 'bold' },
  registerBtn: { flexDirection: 'row', backgroundColor: '#5B58F5', height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', shadowColor: '#5B58F5', shadowOpacity: 0.4, shadowRadius: 10, shadowOffset: { width: 0, height: 5 }, elevation: 5, marginBottom: 30 },
  registerBtnText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  loginContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  loginText: { color: '#666', fontSize: 14 },
  loginLink: { color: '#5B58F5', fontSize: 14, fontWeight: 'bold' }
});