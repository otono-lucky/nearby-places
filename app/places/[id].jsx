import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useDispatch, useSelector } from 'react-redux';
import { addFavorite, removeFavorite } from '../../store/favoritesSlice';
import { useTheme } from '../../store/themeContext';
import { GOOGLE_PLACES_API_KEY } from '@env';

export default function PlaceDetails() {
  const { id } = useLocalSearchParams();
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites);
  const isFavorite = favorites.includes(id);

  const [place, setPlace] = useState(null);
  const [loading, setLoading] = useState(true);

  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const bg = isDark ? '#121212' : '#fff';
  const cardBg = isDark ? '#1e1e1e' : '#f9f9f9';
  const titleColor = 'teal';
  const textColor = isDark ? '#aaa' : '#333';
  const buttonBg = 'teal';

  useEffect(() => {
    async function fetchPlaceDetails() {
      try {
        setLoading(true);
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
        setPlace(data.places?.[0] || null);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchPlaceDetails();
  }, [id]);

  const toggleFavorite = () => {
    if (isFavorite) dispatch(removeFavorite(id));
    else dispatch(addFavorite(id));
  };

  if (loading) return <View style={[styles.container, { backgroundColor: bg }]}><ActivityIndicator size="large" color={buttonBg} /></View>;
  if (!place) return <View style={[styles.container, { backgroundColor: bg }]}><Text style={{ color: 'red', textAlign: 'center', fontSize: 18 }}>Place not found</Text></View>;

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <View style={[styles.card, { backgroundColor: cardBg }]}>
        <Text style={[styles.name, { color: titleColor }]}>{place.displayName?.text}</Text>
        <Text style={[styles.category, { color: textColor }]}>{place.formattedAddress}</Text>
        {place.priceLevel && <Text style={[styles.info, { color: textColor }]}>💰 Price Level: {place.priceLevel}</Text>}
        {place.rating && <Text style={[styles.info, { color: textColor }]}>⭐ Rating: {place.rating}</Text>}

        <TouchableOpacity style={[styles.button, { backgroundColor: buttonBg }]} onPress={toggleFavorite}>
          <Text style={[styles.buttonText, { color: '#fff' }]}>{isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  card: { padding: 20, borderRadius: 12, shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 6, elevation: 3 },
  name: { fontSize: 26, fontWeight: 'bold', marginBottom: 10 },
  category: { fontSize: 18, marginBottom: 10 },
  info: { fontSize: 16, marginBottom: 8 },
  button: { marginTop: 20, paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  buttonText: { fontSize: 16, fontWeight: '600' },
});
