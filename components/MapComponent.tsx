
import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import L from 'leaflet';
import type { Business } from '../types';
import { STADIUM_COORDS, MAP_ZOOM_LEVEL, ONE_KM_RADIUS, BUSINESS_TYPE_COLORS } from '../constants';

interface MapComponentProps {
  businesses: Business[];
  selectedBusiness: Business | null;
  onSelectBusiness: (business: Business | null) => void;
}

// Custom icon function
const createCustomIcon = (color: string) => {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="${color}" width="32px" height="32px" style="filter: drop-shadow(0 2px 2px rgba(0,0,0,0.5));">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
    </svg>`;
  return L.divIcon({
    html: svg,
    className: '',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32]
  });
};

const stadiumIcon = createCustomIcon('#FFFFFF'); // White for the stadium

const MapComponent: React.FC<MapComponentProps> = ({ businesses, selectedBusiness, onSelectBusiness }) => {
  return (
    <MapContainer center={STADIUM_COORDS} zoom={MAP_ZOOM_LEVEL} scrollWheelZoom={false}>
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
      />
      <Circle center={STADIUM_COORDS} radius={ONE_KM_RADIUS} pathOptions={{ color: '#10b981', fillColor: '#10b981', fillOpacity: 0.1 }} />
      <Marker position={STADIUM_COORDS} icon={stadiumIcon}>
        <Popup>Estadio Akron</Popup>
      </Marker>
      {businesses.map(business => {
        const color = BUSINESS_TYPE_COLORS[business.type] || '#6b7280';
        const icon = createCustomIcon(color);
        const isSelected = selectedBusiness?.id === business.id;
        
        return (
          <Marker 
            key={business.id} 
            position={[business.location.lat, business.location.lng]} 
            icon={icon}
            eventHandlers={{ click: () => onSelectBusiness(business) }}
            opacity={isSelected ? 1 : 0.7}
          >
            <Popup>{business.name}</Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
};

export default MapComponent;
