import { StyleSheet } from 'react-native';
import { Colors } from '@/constants/Colors';

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: Colors.background, padding: 18 },
  centeredPage: { flex: 1, backgroundColor: Colors.navyLight, justifyContent: 'center', padding: 24 },
  mainMenu: { flex: 1, backgroundColor: Colors.navy, justifyContent: 'center', padding: 28 },
  gameTitle: { color: Colors.gold, fontSize: 34, fontWeight: 'bold', textAlign: 'center', marginBottom: 38 },
  subtitle: { color: Colors.white, fontSize: 15, textAlign: 'center', marginBottom: 24 },
  button: { backgroundColor: Colors.gold, padding: 15, borderRadius: 12, marginBottom: 12 },
  buttonText: { color: Colors.navy, fontSize: 17, fontWeight: 'bold', textAlign: 'center' },
  screenText: { color: Colors.white, fontSize: 18, textAlign: 'center', marginBottom: 20 },
  sectionTitle: { color: Colors.navy, fontSize: 25, fontWeight: 'bold', marginBottom: 8 },
  sectionSubtitle: { color: Colors.muted, fontSize: 14, marginBottom: 18 },
  card: { backgroundColor: Colors.white, padding: 17, borderRadius: 13, marginBottom: 11, borderWidth: 1, borderColor: '#e5e7eb' },
  lockedCard: { opacity: 0.42 },
  cardTitle: { color: Colors.navy, fontSize: 18, fontWeight: 'bold' },
  cardSubtitle: { color: Colors.muted, fontSize: 14, marginTop: 5 },
  detail: { flex: 1, backgroundColor: Colors.background, padding: 22 },
  detailTitle: { color: Colors.navy, fontSize: 28, fontWeight: 'bold', marginBottom: 15 },
  detailInfo: { color: Colors.navyLight, fontSize: 17, marginBottom: 9 },
  description: { color: Colors.mutedDark, fontSize: 16, fontStyle: 'italic', marginVertical: 18, lineHeight: 23 },
  detailButton: { backgroundColor: Colors.blue, padding: 14, borderRadius: 10, marginTop: 10 },
  detailButtonText: { color: Colors.white, textAlign: 'center', fontWeight: 'bold', fontSize: 16 },
  profileName: { color: Colors.navy, fontSize: 29, fontWeight: 'bold', marginBottom: 12 },
  achievementWon: { color: Colors.success },
});
export default styles;
