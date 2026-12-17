import { FlatList, Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import bolumler from '@/data/bolumler';
import styles from '@/styles/commonStyles';

export default function BolumListesi() {
  return (
    <View style={styles.page}>
      <Text style={styles.sectionTitle}>Bölümler</Text>
      <Text style={styles.sectionSubtitle}>Bir bölüm seçerek ayrıntılarını görüntüle. Kilitli bölümler açılamaz.</Text>
      <FlatList
        data={bolumler}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <Pressable
            disabled={item.kilitli}
            onPress={() => router.push(`/secim/bolum/${item.id}`)}
            style={[styles.card, item.kilitli && styles.lockedCard]}
          >
            <Text style={styles.cardTitle}>{item.kilitli ? '🔒 ' : '🗺️ '}{item.ad}</Text>
            <Text style={styles.cardSubtitle}>{item.bolge} · Zorluk: {'⭐'.repeat(item.zorluk)}</Text>
            <Text style={styles.cardSubtitle}>{item.kilitli ? 'Bu bölüm kilitli' : 'Detayları görmek için dokun'}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}
