import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';

// Composant Mapbox réutilisable
// Note: Pour utiliser ce composant, vous devez installer mapbox-gl:
// npm install mapbox-gl
// Et ajouter votre token Mapbox dans les variables d'environnement

const MapboxMap = ({ 
  initialLat = 5.3600, 
  initialLng = -4.0083, 
  onLocationChange,
  editable = false,
  markerPosition = null,
  markers = [],
  showUserLocation = false,
  userLocation = null,
  selectedMarkerId = null
}) => {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const marker = useRef(null);
  const markersRef = useRef([]);
  const userMarkerRef = useRef(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  useEffect(() => {
    const token = import.meta.env.VITE_MAPBOX_TOKEN;
    if (!token || String(token).includes('.example')) {
      console.warn('Mapbox GL n\'est pas configuré. Ajoutez VITE_MAPBOX_TOKEN.');
      return;
    }

    mapboxgl.accessToken = token;

    let onLoad = null;

    // Initialiser la carte
    if (!map.current && mapContainer.current) {
      const m = new mapboxgl.Map({
        container: mapContainer.current,
        style: 'mapbox://styles/mapbox/streets-v12',
        center: [initialLng, initialLat],
        zoom: 13,
      });

      map.current = m;

      onLoad = () => {
        setMapLoaded(true);
        
        // Ajouter un marqueur si editable
        if (editable) {
          marker.current = new mapboxgl.Marker({
            draggable: true,
            color: '#FF6B35'
          })
            .setLngLat([initialLng, initialLat])
            .addTo(m);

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
          marker.current = new mapboxgl.Marker({
            color: '#FF6B35'
          })
            .setLngLat([markerPosition.lng, markerPosition.lat])
            .addTo(m);
        }
      };

      m.on('load', onLoad);
    }

    return () => {
      const m = map.current;
      map.current = null;
      setMapLoaded(false);

      if (marker.current) {
        try {
          marker.current.remove();
        } catch (e) {
        }
        marker.current = null;
      }

      if (Array.isArray(markersRef.current) && markersRef.current.length > 0) {
        markersRef.current.forEach((m) => {
          if (m.marker) {
            try {
              m.marker.remove();
            } catch (e) {}
          }
          if (m.popup) {
            try {
              m.popup.remove();
            } catch (e) {}
          }
        });
        markersRef.current = [];
      }

      if (userMarkerRef.current) {
        try {
          userMarkerRef.current.remove();
        } catch (e) {
        }
        userMarkerRef.current = null;
      }

      if (m) {
        if (onLoad) {
          try {
            m.off('load', onLoad);
          } catch (e) {
          }
        }

        try {
          m.remove();
        } catch (e) {
        }
      }
    };
  }, []);

  // Mettre à jour la position du marqueur si elle change
  useEffect(() => {
    if (mapLoaded && marker.current && markerPosition) {
      marker.current.setLngLat([markerPosition.lng, markerPosition.lat]);
      map.current?.flyTo({ center: [markerPosition.lng, markerPosition.lat], zoom: 13 });
    }
  }, [markerPosition, mapLoaded]);

  useEffect(() => {
    if (!mapLoaded || !map.current) return;

    markersRef.current.forEach((m) => {
      if (m.marker) {
        try {
          m.marker.remove();
        } catch (e) {}
      }
      if (m.popup) {
        try {
          m.popup.remove();
        } catch (e) {}
      }
    });
    markersRef.current = [];

    if (!Array.isArray(markers)) return;

    markers.forEach((m) => {
      if (!m || typeof m.lng !== 'number' || typeof m.lat !== 'number') return;
      
      // Créer le popup avec les informations du garage
      const popupContent = m.popupContent || `<div class="p-2"><strong>${m.nom || 'Garage'}</strong></div>`;
      const popup = new mapboxgl.Popup({ 
        offset: 25,
        closeOnClick: true,
        closeButton: true
      }).setHTML(popupContent);
      
      const mk = new mapboxgl.Marker({ color: '#FF6B35' })
        .setLngLat([m.lng, m.lat])
        .setPopup(popup)
        .addTo(map.current);
      
      // Ajouter un événement click pour ouvrir le popup
      mk.getElement().addEventListener('click', () => {
        mk.togglePopup();
      });
      
      markersRef.current.push({ marker: mk, popup, id: m.id });
    });
  }, [markers, mapLoaded]);

  // Ouvrir le popup du marker sélectionné
  useEffect(() => {
    if (!mapLoaded || !map.current) return;
    
    // Attendre un peu pour s'assurer que les markers sont créés
    const timeoutId = setTimeout(() => {
      if (!selectedMarkerId) {
        // Fermer tous les popups si aucun marker n'est sélectionné
        markersRef.current.forEach((m) => {
          if (m.marker) {
            const popup = m.marker.getPopup();
            if (popup && popup.isOpen()) {
              popup.remove();
            }
          }
        });
        return;
      }
      
      const selectedMarker = markersRef.current.find((m) => m.id === selectedMarkerId);
      if (selectedMarker && selectedMarker.marker) {
        // Fermer tous les autres popups d'abord
        markersRef.current.forEach((m) => {
          if (m.marker && m.id !== selectedMarkerId) {
            const popup = m.marker.getPopup();
            if (popup && popup.isOpen()) {
              popup.remove();
            }
          }
        });
        
        // Ouvrir le popup du marker sélectionné
        const popup = selectedMarker.marker.getPopup();
        if (popup) {
          // Fermer d'abord si déjà ouvert, puis rouvrir
          if (popup.isOpen()) {
            popup.remove();
          }
          // Ouvrir le popup
          selectedMarker.marker.togglePopup();
        }
        
        // Centrer la carte sur le marker sélectionné
        const markerPos = selectedMarker.marker.getLngLat();
        map.current.flyTo({
          center: [markerPos.lng, markerPos.lat],
          zoom: 15,
          duration: 1000
        });
      }
    }, 100);
    
    return () => clearTimeout(timeoutId);
  }, [selectedMarkerId, mapLoaded, markers]);

  useEffect(() => {
    if (!mapLoaded || !map.current) return;

    if (!showUserLocation || !userLocation || typeof userLocation.lng !== 'number' || typeof userLocation.lat !== 'number') {
      if (userMarkerRef.current) {
        userMarkerRef.current.remove();
        userMarkerRef.current = null;
      }
      return;
    }

    if (!userMarkerRef.current) {
      userMarkerRef.current = new mapboxgl.Marker({ color: '#2563EB' })
        .setLngLat([userLocation.lng, userLocation.lat])
        .addTo(map.current);
    } else {
      userMarkerRef.current.setLngLat([userLocation.lng, userLocation.lat]);
    }
  }, [userLocation, showUserLocation, mapLoaded]);

  return (
    <div className="w-full h-full rounded-lg overflow-hidden relative">
      <div ref={mapContainer} className="w-full h-full" />
      {(!import.meta.env.VITE_MAPBOX_TOKEN || String(import.meta.env.VITE_MAPBOX_TOKEN).includes('.example')) && (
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
