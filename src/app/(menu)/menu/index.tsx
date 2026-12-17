import { View, Text } from 'react-native';
import { router } from 'expo-router';
import MenuButton from '@/components/MenuButton';
import styles from '@/styles/commonStyles';

export default function MainMenu() {
  return (
    <View style={styles.mainMenu}>
      <Text style={styles.gameTitle}>GÖLGE DİYARI</Text>
      <Text style={styles.subtitle}>Macera başlamak üzere...</Text>
      <MenuButton title="Oyna" onPress={() => router.push('/play')} />
      <MenuButton title="Ayarlar" onPress={() => router.navigate('/menu/settings')} />
      <MenuButton title="Hakkında" onPress={() => router.navigate('/menu/about')} />
    </View>
  );
}
