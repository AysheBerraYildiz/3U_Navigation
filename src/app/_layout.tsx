import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';

export default function RootLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.gold,
        tabBarInactiveTintColor: Colors.muted,
        tabBarStyle: { backgroundColor: Colors.navy, borderTopColor: Colors.navyLight, height: 62, paddingBottom: 7, paddingTop: 5 },
      }}
    >
      <Tabs.Screen
        name="(menu)"
        options={{
          title: 'Uygulama 1',
          tabBarLabel: 'Uygulama 1',
          tabBarIcon: ({ color, size }) => <Ionicons name="game-controller" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="(selection)"
        options={{
          title: 'Uygulama 2',
          tabBarLabel: 'Uygulama 2',
          tabBarIcon: ({ color, size }) => <Ionicons name="map" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="(game)"
        options={{
          title: 'Uygulama 3',
          tabBarLabel: 'Uygulama 3',
          tabBarIcon: ({ color, size }) => <Ionicons name="grid" size={size} color={color} />,
        }}
      />
    </Tabs>
  );
}
