import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';

export default function MenuTabsLayout() {
  return (
    <Tabs screenOptions={{
      headerStyle: { backgroundColor: Colors.navy },
      headerTintColor: Colors.gold,
      tabBarStyle: { backgroundColor: Colors.navy },
      tabBarActiveTintColor: Colors.gold,
      tabBarInactiveTintColor: Colors.muted,
    }}>
      <Tabs.Screen name="index" options={{
        title: 'Menü',
        headerShown: false,
        tabBarIcon: ({ color, size }) => <Ionicons name="home" size={size} color={color} />,
      }} />
      <Tabs.Screen name="settings" options={{
        title: 'Ayarlar',
        tabBarIcon: ({ color, size }) => <Ionicons name="settings" size={size} color={color} />,
      }} />
      <Tabs.Screen name="about" options={{
        title: 'Hakkında',
        tabBarIcon: ({ color, size }) => <Ionicons name="information-circle" size={size} color={color} />,
      }} />
    </Tabs>
  );
}
