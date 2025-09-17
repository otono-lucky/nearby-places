import { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useSelector } from 'react-redux';
import { useRouter } from 'expo-router';
import { fetchMultiplePlaces } from '../services/placesApi';
import { useTheme } from '../store/themeContext';

export default function Favorites() {
  const favoriteIds = useSelector((state) => state.favorites); // array of queries
  const router = useRouter();
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);

  const bg = isDark ? '#121212' : '#fff';
  const textColor = isDark ? '#fff' : '#222';
  const secondaryText = isDark ? '#aaa' : '#666';
  const cardColor = isDark ? '#1e1e1e' : '#f9f9f9';
  const accentColor = 'teal';

  useEffect(() => {
    async function loadFavorites() {
      setLoading(true);
      const results = await fetchMultiplePlaces(favoriteIds);
      setPlaces(results);
      setLoading(false);
    }

    if (favoriteIds.length > 0) loadFavorites();
    else setLoading(false);
  }, [favoriteIds]);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: cardColor }]}
      onPress={() => router.push(`/places/${encodeURIComponent(item.displayName.text)}`)}
    >
      <Text style={{ color: textColor, fontSize: 18, fontWeight: '600' }}>
        {item.displayName?.text}
      </Text>
      <Text style={{ color: secondaryText, fontSize: 14, marginTop: 4 }}>
        {item.formattedAddress}
      </Text>
      {item.rating && (
        <Text style={{ color: accentColor, fontSize: 12, marginTop: 6 }}>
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

  if (loading) return <ActivityIndicator size="large" color={accentColor} style={{ flex: 1, justifyContent: 'center' }} />;

  if (places.length === 0)
    return (
      <View style={[styles.container, { backgroundColor: bg }]}>
        <Text style={{ color: secondaryText, fontSize: 16, textAlign: 'center', marginTop: 20 }}>
          No favorites yet.
        </Text>
      </View>
    );

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <Text style={{ color: accentColor, fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 }}>
        My Favorites
      </Text>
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
  card: { padding: 16, marginBottom: 12, borderRadius: 8, elevation: 2 },
});
