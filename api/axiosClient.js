import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

// Ganti baseURL sesuai dengan kondisimu:
// - Emulator Android: 'http://10.0.2.2:8000/api'
// - HP Fisik: 'http://IP_WIFI_KOMPUTERMU:8000/api' (contoh: http://192.168.1.5:8000/api)
const baseURL = 'http://172.16.0.74:8000/api'; 

const axiosClient = axios.create({
  baseURL: baseURL,
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
  },
});

// TAMBAHAN BARU: Interceptor untuk menyelipkan Token secara otomatis
axiosClient.interceptors.request.use(async (config) => {
  // Cek apakah ada token yang tersimpan di HP
  const token = await SecureStore.getItemAsync('userToken');
  
  // Jika ada tokennya, selipkan di header request
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosClient;