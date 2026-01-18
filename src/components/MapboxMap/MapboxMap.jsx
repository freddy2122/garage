import React, { useEffect, useRef, useState } from 'react';

// Composant Mapbox réutilisable
// Note: Pour utiliser ce composant, vous devez installer mapbox-gl:
// npm install mapbox-gl
// Et ajouter votre token Mapbox dans les variables d'environnement

const MapboxMap = ({ 
  initialLat = 5.3600, 
  initialLng = -4.0083, 
  onLocationChange,
  editable = false,
  markerPosition = null
}) => {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const marker = useRef(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  useEffect(() => {
    // Vérifier si mapbox-gl est disponible
    if (typeof window === 'undefined' || !window.mapboxgl) {
      console.warn('Mapbox GL n\'est pas chargé. Installez mapbox-gl et ajoutez votre token.');
      return;
    }

    // Initialiser la carte
    if (!map.current) {
      map.current = new window.mapboxgl.Map({
        container: mapContainer.current,
        style: 'mapbox://styles/mapbox/streets-v12',
        center: [initialLng, initialLat],
        zoom: 13,
        accessToken: import.meta.env.VITE_MAPBOX_TOKEN || 'YOUR_MAPBOX_TOKEN'
      });

      map.current.on('load', () => {
        setMapLoaded(true);
        
        // Ajouter un marqueur si editable
        if (editable) {
          marker.current = new window.mapboxgl.Marker({
            draggable: true,
            color: '#FF6B35'
          })
            .setLngLat([initialLng, initialLat])
            .addTo(map.current);

          // Écouter les changements de position du marqueur
          marker.current.on('dragend', () => {
            const lngLat = marker.current.getLngLat();
            if (onLocationChange) {
              onLocationChange({
                lat: lngLat.lat,
                lng: lngLat.lng
              });
            }
          });
        } else if (markerPosition) {
          // Ajouter un marqueur fixe
          marker.current = new window.mapboxgl.Marker({
            color: '#FF6B35'
          })
            .setLngLat([markerPosition.lng, markerPosition.lat])
            .addTo(map.current);
        }
      });
    }

    return () => {
      if (map.current) {
        map.current.remove();
      }
    };
  }, []);

  // Mettre à jour la position du marqueur si elle change
  useEffect(() => {
    if (mapLoaded && marker.current && markerPosition) {
      marker.current.setLngLat([markerPosition.lng, markerPosition.lat]);
    }
  }, [markerPosition, mapLoaded]);

  return (
    <div className="w-full h-full rounded-lg overflow-hidden">
      <div ref={mapContainer} className="w-full h-full" />
      {!window.mapboxgl && (
        <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
          <div className="text-center p-4">
            <p className="text-gray-500 mb-2">Mapbox n'est pas configuré</p>
            <p className="text-sm text-gray-400">
              Installez mapbox-gl et configurez votre token
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default MapboxMap;
