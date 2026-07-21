import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Custom Default Icon config to prevent broken image links in Vite
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
  iconUrl,
  iconRetinaUrl,
  shadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

function MapView({ eateries, isDark }) {
  // Center map around VIT Bhopal gate
  const centerPosition = [23.0775, 76.8512];
  
  // Use CartoDB Dark Matter for dark theme and CartoDB Voyager for light theme
  const tileUrl = isDark 
    ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
    : 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';

  const attribution = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>';

  return (
    <div className="map-view-wrapper">
      <MapContainer 
        center={centerPosition} 
        zoom={14} 
        scrollWheelZoom={false} 
        style={{ height: '450px', width: '100%', borderRadius: '20px' }}
      >
        <TileLayer
          attribution={attribution}
          url={tileUrl}
        />
        {eateries.map((eatery) => {
          if (!eatery.coordinates) return null;
          return (
            <Marker key={eatery.id} position={eatery.coordinates}>
              <Popup>
                <div className="map-popup-content">
                  <h4 style={{ margin: '0 0 4px 0', fontSize: '1rem', fontWeight: '700' }}>{eatery.name}</h4>
                  <p style={{ margin: '0 0 6px 0', fontSize: '0.85rem', color: isDark ? '#94a3b8' : '#475569' }}>{eatery.specialty}</p>
                  <div style={{ display: 'flex', gap: '8px', fontSize: '0.8rem', fontWeight: '600' }}>
                    <span>📍 {eatery.distance} km</span>
                    <span>⭐ {eatery.rating}</span>
                    <span style={{ color: eatery.vegStatus === 'Pure Veg' ? '#10b981' : '#f59e0b' }}>
                      🟢 {eatery.vegStatus}
                    </span>
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}

export default MapView;
