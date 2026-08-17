"use client";

import { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  useMap,
  useMapEvents,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

interface MapPickerProps {
  latitude: string;
  longitude: string;
  setLatitude: (value: string) => void;
  setLongitude: (value: string) => void;
}

function MapController({
  latitude,
  longitude,
}: {
  latitude: string;
  longitude: string;
}) {
  const map = useMap();

  useEffect(() => {
    if (latitude && longitude) {
      map.setView(
        [Number(latitude), Number(longitude)],
        15
      );
    }
  }, [latitude, longitude, map]);

  return null;
}

function LocationMarker({
  setLatitude,
  setLongitude,
}: {
  setLatitude: (value: string) => void;
  setLongitude: (value: string) => void;
}) {
  useMapEvents({
    click(event) {
      setLatitude(event.latlng.lat.toString());
      setLongitude(event.latlng.lng.toString());
    },
  });

  return null;
}

export default function MapPicker({
  latitude,
  longitude,
  setLatitude,
  setLongitude,
}: MapPickerProps) {
  const position: [number, number] = [
    latitude ? Number(latitude) : 20.5937,
    longitude ? Number(longitude) : 78.9629,
  ];

  const markerIcon = L.icon({
    iconUrl:
      "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    iconRetinaUrl:
      "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
    shadowUrl:
      "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
  });

  return (
    <div className="w-full h-[450px] rounded-2xl overflow-hidden border-2 border-green-200">
      <MapContainer
        center={position}
        zoom={latitude && longitude ? 15 : 5}
        scrollWheelZoom={true}
        className="w-full h-full"
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {latitude && longitude && (
          <Marker
            position={[Number(latitude), Number(longitude)]}
            icon={markerIcon}
          />
        )}

        <MapController
          latitude={latitude}
          longitude={longitude}
        />

        <LocationMarker
          setLatitude={setLatitude}
          setLongitude={setLongitude}
        />
      </MapContainer>
    </div>
  );
}