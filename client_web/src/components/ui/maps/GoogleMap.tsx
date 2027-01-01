"use client";

import {
  APIProvider,
  Map,
  AdvancedMarker,
  Pin,
  MapMouseEvent,
} from "@vis.gl/react-google-maps";

import { useState } from "react";
import styles from "./GoogleMap.module.css";

const center = {
  lat: 19.4326,
  lng: -99.1332,
};

export default function GoogleMap() {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_CLOUD_KEY!;

  const [position, setPosition] = useState(center);

  const handleMapClick = (event: MapMouseEvent) => {
    const coordinates = event.detail.latLng;

    if (!coordinates) return;

    const { lat, lng } = coordinates;

    console.log("Latitud:", lat);
    console.log("Longitud:", lng);

    setPosition({ lat, lng });
  };

  return (
    <APIProvider apiKey={apiKey}>
      <div className={styles.container}>
        <Map className={styles.map}
          defaultCenter={center}
          defaultZoom={12}
          mapId="DEMO_MAP_ID"
          gestureHandling="greedy"
          disableDefaultUI={false}
          onClick={handleMapClick}
        >
          <AdvancedMarker position={position}>
            <Pin
              background="#2563eb"
              borderColor="#1e40af"
              glyphColor="#ffffff"
            />
          </AdvancedMarker>
        </Map>
      </div>
    </APIProvider>
  );
}
