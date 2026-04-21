import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { View, Platform, StyleSheet } from 'react-native';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: styles.tabBar,
        // Tambahan: Memastikan item di dalam tab benar-benar di tengah
        tabBarItemStyle: {
          justifyContent: 'center',
          alignItems: 'center',
          height: 70, // Sesuaikan dengan tinggi tabBarStyle
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={[styles.iconContainer, focused && styles.activeBackground]}>
              <Ionicons name="home" size={24} color={focused ? '#5B58F5' : '#A0A0A0'} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={[styles.iconContainer, focused && styles.activeBackground]}>
              <Ionicons name="compass" size={26} color={focused ? '#5B58F5' : '#A0A0A0'} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={[styles.iconContainer, focused && styles.activeBackground]}>
              <Ionicons name="search" size={26} color={focused ? '#5B58F5' : '#A0A0A0'} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={[styles.iconContainer, focused && styles.activeBackground]}>
              <Ionicons name="person" size={24} color={focused ? '#5B58F5' : '#A0A0A0'} />
            </View>
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    bottom: 25,
    left: 20,
    right: 20,
    backgroundColor: '#ffffff',
    borderRadius: 35,
    height: 80, // Tinggi Bar
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 10 },
    borderTopWidth: 20,
    borderTopColor: '#ffffff',
  },
  iconContainer: {
  
    width: 50, 
    height: 50, 
    borderRadius: 25, 
    justifyContent: 'center',
    alignItems: 'center',
    
    marginTop: Platform.OS === 'ios' ? 10 : 0, 
  },
  activeBackground: {
    backgroundColor: '#EAEBFF', // Warna ungu muda transparan
  },
});