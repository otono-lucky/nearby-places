import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '../store/themeContext';

export default function Home() {
  const router = useRouter();
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const bg = isDark ? '#121212' : '#fff';
  const textColor = isDark ? '#fff' : '#222';
  const subtitleColor = isDark ? '#aaa' : '#555';
  const buttonBg = 'teal';

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <Text style={[styles.title, { color: textColor }]}>Nearby Places</Text>
      <Text style={[styles.subtitle, { color: subtitleColor }]}>Welcome to the app 👋</Text>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: buttonBg }]}
        onPress={() => router.push('/places')}
      >
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 10 },
  subtitle: { fontSize: 16, marginBottom: 30 },
  button: { paddingVertical: 12, paddingHorizontal: 24, borderRadius: 8 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
