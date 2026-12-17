import { FlatList, View, Text } from 'react-native';
import basarimlar from '@/data/basarimlar';
import styles from '@/styles/commonStyles';

export default function Basarimlar() {
  return (
    <View style={styles.page}>
      <Text style={styles.sectionTitle}>Başarımlar</Text>
      <Text style={styles.sectionSubtitle}>Oyunda tamamlanan ve henüz kazanılmayan görevler.</Text>
      <FlatList
        data={basarimlar}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={[styles.card, !item.kazanildi && styles.lockedCard]}>
            <Text style={styles.cardTitle}>{item.kazanildi ? '🏆 ' : '🔒 '}{item.ad}</Text>
            <Text style={styles.cardSubtitle}>{item.aciklama}</Text>
            <Text style={[styles.cardSubtitle, item.kazanildi && styles.achievementWon]}>
              {item.kazanildi ? 'Kazanıldı' : 'Henüz kazanılmadı'}
            </Text>
          </View>
        )}
      />
    </View>
  );
}
