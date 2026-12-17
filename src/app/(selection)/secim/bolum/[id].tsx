import { View, Text, Pressable } from 'react-native';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import bolumler from '@/data/bolumler';
import styles from '@/styles/commonStyles';

export default function BolumDetay() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const bolum = bolumler.find((item) => item.id === Number(id));

  if (!bolum) {
    return <View style={styles.detail}><Text style={styles.detailInfo}>Bölüm bulunamadı.</Text></View>;
  }

  const sonrakiBolum = bolumler.find((item) => item.id === bolum.id + 1);
  const sonrakiAcik = sonrakiBolum && !sonrakiBolum.kilitli;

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
      {sonrakiAcik && (
        <Pressable style={styles.detailButton} onPress={() => router.push(`/secim/bolum/${sonrakiBolum.id}`)}>
          <Text style={styles.detailButtonText}>Sonraki Bölüm: {sonrakiBolum.ad}</Text>
        </Pressable>
      )}
    </View>
  );
}
