import { Stack } from 'expo-router';
import { Colors } from '@/constants/Colors';

export default function MenuRootLayout() {
  return (
    <Stack screenOptions={{
      headerStyle: { backgroundColor: Colors.navy },
      headerTintColor: Colors.gold,
      contentStyle: { backgroundColor: Colors.background },
    }}>
      <Stack.Screen name="menu" options={{ headerShown: false }} />
      <Stack.Screen name="play" options={{ title: 'Oyna' }} />
    </Stack>
  );
}
