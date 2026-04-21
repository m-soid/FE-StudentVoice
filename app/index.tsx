import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import * as SecureStore from "expo-secure-store";
import axiosClient from "../api/axiosClient";

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Peringatan", "Email dan password harus diisi!");
      return;
    }

    setLoading(true);
    try {
      const response = await axiosClient.post("/login", {
        email: email,
        password: password,
      });

      const token = response.data.token;

      await SecureStore.setItemAsync("userToken", token);

      Alert.alert("Sukses", response.data.message);
      router.replace("/(tabs)");
    } catch (error: any) {
      console.error("Login Error:", error.response?.data || error.message);

      // Menampilkan pesan error dari Laravel jika ada
      const errorMsg =
        error.response?.data?.message ||
        "Gagal terhubung ke server. Cek koneksi atau IP Address.";
      Alert.alert("Gagal Masuk", errorMsg);
    } finally {
      setLoading(false);
    }
  };
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <Ionicons name="heart-half" size={40} color="#fff" />
        </View>
        <Text style={styles.title}>Student Voice</Text>
        <Text style={styles.subtitle}>Digital Curator Experience</Text>
      </View>

      <View style={styles.formContainer}>
        <Text style={styles.label}>Surel</Text>
        <View style={styles.inputBox}>
          <Ionicons
            name="mail-outline"
            size={20}
            color="#999"
            style={styles.inputIcon}
          />
          <TextInput
            style={styles.input}
            placeholder="nama@email.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <Text style={styles.label}>Kata Sandi</Text>
        <View style={styles.inputBox}>
          <Ionicons
            name="lock-closed-outline"
            size={20}
            color="#999"
            style={styles.inputIcon}
          />
          <TextInput
            style={styles.input}
            placeholder="••••••••"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Ionicons
              name={showPassword ? "eye-off-outline" : "eye-outline"}
              size={20}
              color="#999"
            />
          </TouchableOpacity>
        </View>

        <TouchableOpacity>
          <Text style={styles.forgotPassword}>Lupa sandi?</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.loginBtn}
          onPress={handleLogin}
          disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.loginBtnText}>Masuk</Text>
          )}
        </TouchableOpacity>

        <View style={styles.registerContainer}>
          <Text style={styles.registerText}>Belum punya akun?</Text>

          <TouchableOpacity
            style={styles.registerBtn}
            onPress={() => router.push("/register")}>
            <View style={styles.registerBtnContent}>
              <Text style={styles.registerBtnText}>Daftar Sekarang</Text>
              <Ionicons
                name="arrow-forward"
                size={14}
                color="#5B58F5"
                style={styles.registerBtnIcon}
              />
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAFBFF",
    justifyContent: "center",
    paddingHorizontal: 30,
  },
  header: { alignItems: "center", marginBottom: 40 },
  iconContainer: {
    backgroundColor: "#5B58F5",
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
    elevation: 5,
  },
  title: { fontSize: 28, fontWeight: "bold", color: "#333" },
  subtitle: { fontSize: 14, color: "#666", marginTop: 5 },
  formContainer: { width: "100%" },
  label: { fontSize: 14, color: "#333", marginBottom: 8, fontWeight: "600" },
  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F0F2F5",
    borderRadius: 25,
    paddingHorizontal: 15,
    height: 50,
    marginBottom: 20,
  },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, fontSize: 16, color: "#333" },
  forgotPassword: {
    alignSelf: "flex-end",
    color: "#666",
    fontSize: 14,
    marginBottom: 30,
  },
  loginBtn: {
    backgroundColor: "#5B58F5",
    height: 55,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#5B58F5",
    shadowOpacity: 0.4,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 5,
  },
  loginBtnText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  registerContainer: { alignItems: "center", marginTop: 40 },
  registerText: { color: "#666", marginBottom: 10 },
  registerBtn: {
    backgroundColor: "#EAEBFF",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  registerBtnContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  registerBtnText: { color: "#5B58F5", fontWeight: "bold" },
  registerBtnIcon: { marginLeft: 8 },
});
