import { View, Text, Pressable } from 'react-native';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import bolumler from '@/data/bolumler';
import styles from '@/styles/commonStyles';

export default function GameBolumDetay() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const bolum = bolumler.find((item) => item.id === Number(id));

  if (!bolum) {
    return <View style={styles.detail}><Text style={styles.detailInfo}>Bölüm bulunamadı.</Text></View>;
  }

  return (
    <View style={styles.detail}>
      <Stack.Screen options={{ title: bolum.ad }} />
      <Text style={styles.detailTitle}>{bolum.ad}</Text>
      <Text style={styles.detailInfo}>Bölge: {bolum.bolge}</Text>
      <Text style={styles.detailInfo}>Zorluk: {'⭐'.repeat(bolum.zorluk)}</Text>
      <Text style={styles.detailInfo}>Düşman sayısı: {bolum.dusman}</Text>
      <Text style={styles.description}>{bolum.aciklama}</Text>
      <Pressable style={styles.detailButton} onPress={() => router.back()}>
        <Text style={styles.detailButtonText}>Bölümlere Dön</Text>
      </Pressable>
    </View>
  );
}
