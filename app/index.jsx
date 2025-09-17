import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

export default function Index() {
  const router = useRouter(); // ✅ get router object

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nearby Places</Text>
      <Text style={styles.subtitle}>Welcome to the app 👋</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push('/places')} // ✅ navigate to places screen
      >
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'teal',
  },
  subtitle: {
    marginTop: 10,
    fontSize: 16,
    color: '#555',
  },
  button: {
    backgroundColor: 'teal',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginTop: 30,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
