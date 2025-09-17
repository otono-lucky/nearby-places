import { useEffect, useState } from 'react';
import {
  View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator, TextInput
} from 'react-native';
import { useRouter } from 'expo-router';
import { searchPlaces } from '../services/placesApi';
import { useTheme } from '../store/themeContext';
import { useSelector } from 'react-redux';

export default function PlacesList() {
  const router = useRouter();
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const favoriteIds = useSelector((state) => state.favorites); // to show number of favorites

  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState('');

  const bg = isDark ? '#121212' : '#fff';
  const textColor = isDark ? '#fff' : '#222';
  const secondaryText = isDark ? '#aaa' : '#666';
  const cardColor = isDark ? '#1e1e1e' : '#f9f9f9';
  const buttonBg = 'teal';

  async function loadPlaces(searchQuery) {
    if (!searchQuery) return;
    setLoading(true);
    const results = await searchPlaces(searchQuery);
    setPlaces(results);
    setLoading(false);
  }

  const handleSearch = () => loadPlaces(query);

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
        <Text style={{ color: buttonBg, fontSize: 12, marginTop: 6 }}>
          ⭐ {item.rating}
        </Text>
      )}
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      {/* Favorites button */}
      <View style={styles.favoritesContainer}>
        <TouchableOpacity
          style={[styles.favoritesButton, { backgroundColor: buttonBg }]}
          onPress={() => router.push('/favorites')}
        >
          <Text style={styles.favoritesText}>
            Favorites ({favoriteIds.length})
          </Text>
        </TouchableOpacity>
      </View>

      {/* Search bar */}
      <View style={styles.searchContainer}>
        <TextInput
          style={[styles.searchInput, { color: textColor, borderColor: secondaryText }]}
          placeholder="Search places..."
          placeholderTextColor={secondaryText}
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
        />
        <TouchableOpacity
          style={[styles.searchButton, { backgroundColor: buttonBg }]}
          onPress={handleSearch}
        >
          <Text style={{ color: '#fff', fontWeight: '600' }}>Search</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color={buttonBg} style={{ marginTop: 20 }} />
      ) : (
        <FlatList
          data={places}
          keyExtractor={(item, index) => index.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 50, paddingHorizontal: 16 },
  favoritesContainer: { marginBottom: 20, alignItems: 'flex-end' },
  favoritesButton: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 6 },
  favoritesText: { color: '#fff', fontWeight: '600' },
  searchContainer: { flexDirection: 'row', marginBottom: 20 },
  searchInput: { flex: 1, borderWidth: 1, borderRadius: 6, paddingHorizontal: 12, paddingVertical: 8 },
  searchButton: { marginLeft: 8, paddingVertical: 8, paddingHorizontal: 12, borderRadius: 6, justifyContent: 'center', alignItems: 'center' },
  card: { padding: 16, marginBottom: 12, borderRadius: 8, elevation: 2 },
});
