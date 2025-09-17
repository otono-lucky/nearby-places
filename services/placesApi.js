import { GOOGLE_PLACES_API_KEY } from '@env';

const BASE_URL = 'https://places.googleapis.com/v1/places:searchText';

export async function searchPlaces(query) {
  try {
    const response = await fetch(BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': GOOGLE_PLACES_API_KEY,
        'X-Goog-FieldMask': 'places.displayName,places.formattedAddress,places.priceLevel,places.rating',
      },
      body: JSON.stringify({
        textQuery: query,
      }),
    });

    if (!response.ok) {
      throw new Error(`Google Places API error: ${response.status}`);
    }

    const data = await response.json();
    return data.places || [];
  } catch (error) {
    console.error('searchPlaces error:', error);
    return [];
  }
}
