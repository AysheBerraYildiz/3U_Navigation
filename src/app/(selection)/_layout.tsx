import { Stack } from 'expo-router';
import { Colors } from '@/constants/Colors';

export default function SelectionLayout() {
  return (
    <Stack screenOptions={{
      headerStyle: { backgroundColor: Colors.navy },
      headerTintColor: Colors.gold,
      contentStyle: { backgroundColor: Colors.background },
    }}>
      <Stack.Screen name="secim/index" options={{ title: 'Bölüm Seçimi' }} />
      <Stack.Screen name="secim/bolum/[id]" options={{ title: 'Bölüm Detayı' }} />
    </Stack>
  );
}
