import { View, Text } from 'react-native';
import styles from '@/styles/commonStyles';

export default function Settings() {
  return (
    <View style={styles.centeredPage}>
      <Text style={styles.screenText}>Ses: Açık</Text>
      <Text style={styles.screenText}>Zorluk: Orta</Text>
      <Text style={styles.screenText}>Bu ekran oyun ayarlarını temsil eder.</Text>
    </View>
  );
}
