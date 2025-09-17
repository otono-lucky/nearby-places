import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

// Mock data (same as in places.jsx for now)
const mockPlaces = [
  { id: '1', name: 'Starbucks', category: 'Coffee Shop', distance: '0.5 km', address: '123 Main St', rating: 4.2 },
  { id: '2', name: 'Pizza Palace', category: 'Restaurant', distance: '1.2 km', address: '45 Pizza Rd', rating: 4.5 },
  { id: '3', name: 'Green Tea House', category: 'Tea Shop', distance: '0.8 km', address: '88 Green Ave', rating: 4.0 },
];

export default function PlaceDetails() {
  const { id } = useLocalSearchParams();
  const place = mockPlaces.find((p) => p.id === id);

  if (!place) {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>Place not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.name}>{place.name}</Text>
        <Text style={styles.category}>{place.category}</Text>
        <Text style={styles.info}>📍 Address: {place.address}</Text>
        <Text style={styles.info}>📏 Distance: {place.distance}</Text>
        <Text style={styles.info}>⭐ Rating: {place.rating}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  name: {
    fontSize: 26,
    fontWeight: 'bold',
    color: 'teal',
    marginBottom: 10,
  },
  category: {
    fontSize: 18,
    color: '#555',
    marginBottom: 10,
  },
  info: {
    fontSize: 16,
    color: '#333',
    marginBottom: 8,
  },
  error: {
    fontSize: 18,
    color: 'red',
    textAlign: 'center',
  },
});
