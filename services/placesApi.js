import { GOOGLE_PLACES_API_KEY } from '@env';

const BASE_URL = 'https://places.googleapis.com/v1/places:searchText';

/**
 * Search Google Places using a dynamic text query
 * @param {string} textQuery - The search term to query places
 * @returns {Promise<Array>} - Array of place objects
 */
export async function searchPlaces(textQuery) {
  if (!textQuery) return [];

  try {
    const response = await fetch(BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': GOOGLE_PLACES_API_KEY,
        'X-Goog-FieldMask': 'places.displayName,places.formattedAddress,places.priceLevel,places.rating',
      },
      body: JSON.stringify({ textQuery }),
    });

    if (!response.ok) {
      console.error('Google Places API error:', response.status, await response.text());
      return [];
    }

    const data = await response.json();

    // Ensure we always return an array
    return Array.isArray(data.places) ? data.places : [];
  } catch (error) {
    console.error('searchPlaces network error:', error);
    return [];
  }
}

/**
 * Fetch multiple places by an array of queries (e.g., for favorites)
 * @param {string[]} queries - Array of text queries
 * @returns {Promise<Array>} - Array of place objects
 */
export async function fetchMultiplePlaces(queries = []) {
  const results = [];

  for (const query of queries) {
    const places = await searchPlaces(query);
    if (places.length > 0) results.push(places[0]); // just take the first result
  }

  return results;
}
