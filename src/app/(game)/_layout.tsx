import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';

export default function GameTabsLayout() {
  return (
    <Tabs screenOptions={{
      headerStyle: { backgroundColor: Colors.navy },
      headerTintColor: Colors.gold,
      tabBarStyle: { backgroundColor: Colors.navy },
      tabBarActiveTintColor: Colors.gold,
      tabBarInactiveTintColor: Colors.muted,
    }}>
      <Tabs.Screen name="(chapters)" options={{
        title: 'Bölümler',
        headerShown: false,
        tabBarIcon: ({ color, size }) => <Ionicons name="map" size={size} color={color} />,
      }} />
      <Tabs.Screen name="basarimlar" options={{
        title: 'Başarımlar',
        tabBarBadge: 2,
        tabBarIcon: ({ color, size }) => <Ionicons name="trophy" size={size} color={color} />,
      }} />
      <Tabs.Screen name="profil" options={{
        title: 'Profil',
        tabBarIcon: ({ color, size }) => <Ionicons name="person" size={size} color={color} />,
      }} />
    </Tabs>
  );
}
