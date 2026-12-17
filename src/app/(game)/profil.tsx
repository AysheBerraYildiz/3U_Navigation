import { View, Text, Pressable } from 'react-native';
import { router } from 'expo-router';
import basarimlar from '@/data/basarimlar';
import styles from '@/styles/commonStyles';

export default function Profil() {
  const kazanilan = basarimlar.filter((item) => item.kazanildi).length;

  return (
    <View style={styles.detail}>
      <Text style={styles.profileName}>Gölge Avcısı</Text>
      <Text style={styles.detailInfo}>Seviye: 7</Text>
      <Text style={styles.detailInfo}>Başarımlar: {kazanilan} / {basarimlar.length}</Text>
      <Pressable style={styles.detailButton} onPress={() => router.navigate('/oyun-bolumler')}>
        <Text style={styles.detailButtonText}>Bölümlere Git</Text>
      </Pressable>
    </View>
  );
}
