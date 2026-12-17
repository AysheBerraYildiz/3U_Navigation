import { FlatList, Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import bolumler from '@/data/bolumler';
import styles from '@/styles/commonStyles';

export default function GameBolumListesi() {
  return (
    <View style={styles.page}>
      <Text style={styles.sectionTitle}>Oyun Bölümleri</Text>
      <Text style={styles.sectionSubtitle}>Bu ekran Uygulama 2'deki bölüm listesiyle aynı veriyi kullanır.</Text>
      <FlatList
        data={bolumler}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <Pressable
            disabled={item.kilitli}
            onPress={() => router.push(`/oyun-bolumler/bolum/${item.id}`)}
            style={[styles.card, item.kilitli && styles.lockedCard]}
          >
            <Text style={styles.cardTitle}>{item.kilitli ? '🔒 ' : '🗺️ '}{item.ad}</Text>
            <Text style={styles.cardSubtitle}>{item.bolge} · Zorluk: {'⭐'.repeat(item.zorluk)}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}
