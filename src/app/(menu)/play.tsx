
import { View, Text } from 'react-native';
import { router } from 'expo-router';
import MenuButton from '@/components/MenuButton';
import styles from '@/styles/commonStyles';

export default function Play() {
    return (
        <View style={styles.centeredPage}>
            <Text style={styles.screenText}>
                Oyun burada başlayacak...
            </Text>

            <Text style={styles.screenText}>
                Bu ekran Stack ile açıldı. Alt sekmelerin yerine geri oku kullanılır.
            </Text>

            <MenuButton
                title="Ana Menüye Dön"
                onPress={() => router.replace('/(menu)/menu/')}
            />
        </View>
    );
}
