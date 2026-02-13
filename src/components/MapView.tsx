import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

const icon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

interface MapViewProps {
  location: {
    lat: number;
    lng: number;
  };
  name: string;
}

const MapView: React.FC<MapViewProps> = ({ location, name }) => {
  return (
    <div className="h-64 rounded-lg overflow-hidden shadow-md mb-6">
      <MapContainer
        center={[location.lat, location.lng]}
        zoom={13}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        <Marker position={[location.lat, location.lng]} icon={icon}>
  <Popup>
    <div className="flex flex-col gap-1">
      <span className="font-semibold">{name}</span>

      <a
        href={`https://www.google.com/maps?q=${location.lat},${location.lng}`}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 text-sm underline"
      >
        Open in Google Maps
      </a>
    </div>
  </Popup>
</Marker>

      </MapContainer>
    </div>
  );
};

export default MapView;