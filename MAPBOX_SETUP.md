# Configuration Mapbox

## Installation

Pour utiliser la géolocalisation avec Mapbox, vous devez installer la bibliothèque mapbox-gl :

```bash
npm install mapbox-gl
```

## Configuration du token

1. Créez un compte sur [Mapbox](https://www.mapbox.com/)
2. Obtenez votre token d'accès depuis votre [compte Mapbox](https://account.mapbox.com/access-tokens/)
3. Créez un fichier `.env` à la racine du projet `frontend/` :

```env
VITE_MAPBOX_TOKEN=votre_token_mapbox_ici
```

## Utilisation

Le composant `MapboxMap` est disponible dans `src/components/MapboxMap/MapboxMap.jsx`.

### Exemple d'utilisation :

```jsx
import MapboxMap from './components/MapboxMap/MapboxMap';

// Carte éditable avec marqueur déplaçable
<MapboxMap
  initialLat={5.3600}
  initialLng={-4.0083}
  editable={true}
  onLocationChange={(location) => {
    console.log('Nouvelle localisation:', location);
  }}
/>

// Carte en lecture seule avec marqueur fixe
<MapboxMap
  initialLat={5.3600}
  initialLng={-4.0083}
  markerPosition={{ lat: 5.3600, lng: -4.0083 }}
/>
```

## Ajout du CSS Mapbox

Ajoutez cette ligne dans votre fichier `index.html` ou dans votre CSS principal :

```html
<link href='https://api.mapbox.com/mapbox-gl-js/v2.15.0/mapbox-gl.css' rel='stylesheet' />
```

Ou dans `index.css` :

```css
@import 'mapbox-gl/dist/mapbox-gl.css';
```

## Notes

- Le token Mapbox est nécessaire pour afficher les cartes
- Sans token, un message d'avertissement s'affichera
- Les cartes sont optimisées pour l'Afrique de l'Ouest (Côte d'Ivoire par défaut)
