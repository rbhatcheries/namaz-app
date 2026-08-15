const OVERPASS_URL = "https://overpass-api.de/api/interpreter";

// Queries OpenStreetMap for mosques within radiusMeters of the given point.
export async function getNearbyMasjids(latitude, longitude, radiusMeters = 5000) {
  const query = `
    [out:json][timeout:25];
    (
      node["amenity"="place_of_worship"]["religion"="muslim"](around:${radiusMeters},${latitude},${longitude});
      way["amenity"="place_of_worship"]["religion"="muslim"](around:${radiusMeters},${latitude},${longitude});
    );
    out center;
  `;

  const response = await fetch(OVERPASS_URL, {
    method: "POST",
    body: query,
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch masjids: ${response.status}`);
  }

  const { elements } = await response.json();

  return elements.map((el) => ({
    id: String(el.id),
    name: el.tags?.name || "Unnamed Masjid",
    latitude: el.lat ?? el.center?.lat,
    longitude: el.lon ?? el.center?.lon,
    address: el.tags?.["addr:full"] || el.tags?.["addr:street"] || null,
  }));
}

export async function getMasjidById(id, latitude, longitude, radiusMeters = 20000) {
  const masjids = await getNearbyMasjids(latitude, longitude, radiusMeters);
  return masjids.find((m) => m.id === id) ?? null;
}
