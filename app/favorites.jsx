import { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useSelector } from 'react-redux';
import { useRouter } from 'expo-router';
import { useTheme } from '../store/themeContext';
import { GOOGLE_PLACES_API_KEY } from '@env';

export default function Favorites() {
  const favoriteIds = useSelector((state) => state.favorites); // array of place IDs or display names
  const router = useRouter();
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);

  const bgColor = isDark ? '#121212' : '#fff';
  const cardColor = isDark ? '#1e1e1e' : '#f9f9f9';
  const textColor = isDark ? '#fff' : '#222';
  const secondaryText = isDark ? '#aaa' : '#666';
  const buttonColor = 'teal';

  useEffect(() => {
    async function fetchFavorites() {
      setLoading(true);
      const results = [];

      for (const id of favoriteIds) {
        try {
          const response = await fetch('https://places.googleapis.com/v1/places:searchText', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'X-Goog-Api-Key': GOOGLE_PLACES_API_KEY,
              'X-Goog-FieldMask': 'places.displayName,places.formattedAddress,places.priceLevel,places.rating',
            },
            body: JSON.stringify({ textQuery: id }),
          });

          const data = await response.json();
          if (data.places && data.places.length > 0) {
            results.push(data.places[0]);
          }
        } catch (err) {
          console.error('Error fetching favorite place:', err);
        }
      }

      setPlaces(results);
      setLoading(false);
    }

    if (favoriteIds.length > 0) {
      fetchFavorites();
    } else {
      setPlaces([]);
      setLoading(false);
    }
  }, [favoriteIds]);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: cardColor }]}
      onPress={() => router.push(`/places/${item.displayName?.text}`)}
    >
      <Text style={{ color: textColor, fontSize: 18, fontWeight: '600' }}>
        {item.displayName?.text}
      </Text>
      <Text style={{ color: secondaryText, fontSize: 14, marginTop: 4 }}>
        {item.formattedAddress}
      </Text>
      {item.rating && (
        <Text style={{ color: buttonColor, fontSize: 12, marginTop: 6 }}>
          ⭐ {item.rating}
        </Text>
      )}
      {item.priceLevel && (
        <Text style={{ color: secondaryText, fontSize: 12, marginTop: 2 }}>
          💰 {item.priceLevel}
        </Text>
      )}
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor: bgColor }]}>
        <ActivityIndicator size="large" color={buttonColor} />
      </View>
    );
  }

  if (places.length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: bgColor }]}>
        <Text style={{ color: secondaryText, textAlign: 'center', fontSize: 16 }}>
          No favorites yet.
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <Text style={[styles.title, { color: textColor }]}>My Favorites</Text>
      <FlatList
        data={places}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 50, paddingHorizontal: 16 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  card: { padding: 16, marginBottom: 12, borderRadius: 8, elevation: 2 },
});
