const API_KEY = process.env.NODE_PUBLIC_GOOGLE_CLOUD_KEY;

async function geocodeAddress(address) {
  if (!address) return null;

  const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
    address,
  )}&key=${API_KEY}&language=es`;

  try {
    const res = await fetch(url);
    if (!res.ok) return null;

    const data = await res.json();
    if (data.status !== "OK" || !data.results?.length) {
      console.error("Google geocodeAddress status:", data.status);
      return null;
    }

    const result = data.results[0];
    return {
      latitude: result.geometry.location.lat,
      longitude: result.geometry.location.lng,
      displayName: result.formatted_address,
    };
  } catch (error) {
    console.error("geocodeAddress error:", error);
    return null;
  }
}

async function reverseGeocode(lat, lon) {
  if (lat == null || lon == null) return null;

  const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lon}&key=${API_KEY}&language=es`;

  try {
    const res = await fetch(url);
    if (!res.ok) return null;

    const data = await res.json();
    if (data.status !== "OK" || !data.results?.length) {
      console.error("Google reverseGeocode status:", data.status);
      return null;
    }

    return data.results[0].formatted_address;
  } catch (error) {
    console.error("reverseGeocode error:", error);
    return null;
  }
}

const geoCode = {
  geocodeAddress,
  reverseGeocode,
};

export default geoCode;
