import { Pressable, Text } from 'react-native';
import styles from '@/styles/commonStyles';

type MenuButtonProps = {
  title: string;
  onPress: () => void;
};

export default function MenuButton({ title, onPress }: MenuButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && { opacity: 0.72 }]}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </Pressable>
  );
}
