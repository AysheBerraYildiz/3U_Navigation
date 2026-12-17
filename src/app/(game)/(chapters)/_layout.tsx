import { Stack } from 'expo-router';
import { Colors } from '@/constants/Colors';

export default function ChaptersStackLayout() {
  return (
    <Stack screenOptions={{
      headerStyle: { backgroundColor: Colors.navy },
      headerTintColor: Colors.gold,
      contentStyle: { backgroundColor: Colors.background },
    }}>
      <Stack.Screen name="oyun-bolumler/index" options={{ title: 'Bölümler' }} />
      <Stack.Screen name="oyun-bolumler/bolum/[id]" options={{ title: 'Bölüm Detayı' }} />
    </Stack>
  );
}
