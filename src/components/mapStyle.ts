// Dark map style in the Wandervolt palette (Google Maps on Android; Apple Maps uses the dark interface style).
export const MAP_STYLE = [
  { elementType: 'geometry', stylers: [{ color: '#1B1B1B' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#BAA589' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#1B1B1B' }] },
  { featureType: 'poi', stylers: [{ visibility: 'off' }] },
  { featureType: 'transit', stylers: [{ visibility: 'off' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#2F2F2F' }] },
  { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#3A3A3A' }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#151515' }] },
  { featureType: 'administrative', elementType: 'geometry.stroke', stylers: [{ color: '#3A3A3A' }] },
];
