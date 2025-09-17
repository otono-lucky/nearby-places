import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

// Mock data for now
const mockPlaces = [
  { id: '1', name: 'Starbucks', category: 'Coffee Shop', distance: '0.5 km', address: '123 Main St', rating: 4.2 },
  { id: '2', name: 'Pizza Palace', category: 'Restaurant', distance: '1.2 km', address: '45 Pizza Rd', rating: 4.5 },
  { id: '3', name: 'Green Tea House', category: 'Tea Shop', distance: '0.8 km', address: '88 Green Ave', rating: 4.0 },
];

export default function PlacesList() {
  const router = useRouter();

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push(`/places/${item.id}`)} // ✅ Navigate with id
    >
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.category}>{item.category}</Text>
      <Text style={styles.distance}>{item.distance} away</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nearby Places</Text>
      <FlatList
        data={mockPlaces}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 50,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'teal',
    marginBottom: 20,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#f9f9f9',
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    color: '#222',
  },
  category: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  distance: {
    fontSize: 12,
    color: 'teal',
    marginTop: 6,
  },
});
