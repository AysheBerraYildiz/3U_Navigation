import { View, Text } from 'react-native';
import styles from '@/styles/commonStyles';

export default function About() {
  return (
    <View style={styles.centeredPage}>
      <Text style={styles.screenText}>GÖLGE DİYARI</Text>
      <Text style={styles.screenText}>DOT311 dersi için geliştirilmiştir.</Text>
      <Text style={styles.screenText}>React Navigation kavramları Expo Router ile uygulanmıştır.</Text>
    </View>
  );
}
