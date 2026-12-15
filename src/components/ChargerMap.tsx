import { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import MapView, { Marker, PROVIDER_DEFAULT } from 'react-native-maps';
import { T } from '@/components/ui';
import type { Coords } from '@/lib/chargers';
import type { Station } from '@/lib/data';
import { colors, fonts } from '@/lib/theme';
import { MAP_STYLE } from './mapStyle';

type Props = { stations: Station[]; selectedId?: string; onSelect: (id: string) => void; center: Coords; located: boolean };

/** Gold when stalls are open or unknown, dim when every stall is taken. */
function Pin({ s, selected }: { s: Station; selected: boolean }) {
  const full = s.available === 0;
  const size = selected ? 38 : 32;
  return (
    <View style={{
      width: size, height: size, borderRadius: size / 2, alignItems: 'center', justifyContent: 'center',
      backgroundColor: full ? '#3A3A3A' : colors.gold, borderWidth: 2, borderColor: selected ? colors.platinum : colors.black,
    }}>
      <T size={selected ? 15 : 13} weight="bold" color={full ? colors.muted : colors.black} style={{ fontFamily: fonts.bold }}>
        {s.available == null ? '?' : s.available}
      </T>
    </View>
  );
}

// Custom markers only draw reliably on Android if they are allowed to re-render briefly.
function TrackedMarker({ s, selected, onSelect }: { s: Station; selected: boolean; onSelect: (id: string) => void }) {
  const [track, setTrack] = useState(true);
  useEffect(() => {
    setTrack(true);
    const t = setTimeout(() => setTrack(false), 400);
    return () => clearTimeout(t);
  }, [selected, s.available]);
  return (
    <Marker coordinate={{ latitude: s.lat!, longitude: s.lon! }} onPress={() => onSelect(s.id)} tracksViewChanges={track} anchor={{ x: 0.5, y: 0.5 }}
      accessibilityLabel={`${s.name}, ${s.stalls}`}>
      <Pin s={s} selected={selected} />
    </Marker>
  );
}

export default function ChargerMap({ stations, selectedId, onSelect, center, located }: Props) {
  const ref = useRef<MapView>(null);

  // Fit the nearest chargers on first load.
  useEffect(() => {
    if (!stations.length) return;
    const pts = stations.slice(0, 8).filter((s) => s.lat != null).map((s) => ({ latitude: s.lat!, longitude: s.lon! }));
    pts.push({ latitude: center.lat, longitude: center.lon });
    const t = setTimeout(() => ref.current?.fitToCoordinates(pts, { edgePadding: { top: 50, right: 40, bottom: 50, left: 40 }, animated: true }), 300);
    return () => clearTimeout(t);
  }, [stations.length, center.lat, center.lon]); // eslint-disable-line react-hooks/exhaustive-deps

  // Move to a charger when it is selected.
  useEffect(() => {
    const s = stations.find((x) => x.id === selectedId);
    if (s?.lat != null) ref.current?.animateToRegion({ latitude: s.lat, longitude: s.lon!, latitudeDelta: 0.012, longitudeDelta: 0.012 }, 350);
  }, [selectedId]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <MapView
      ref={ref}
      style={{ flex: 1 }}
      provider={PROVIDER_DEFAULT}
      userInterfaceStyle="dark"
      customMapStyle={MAP_STYLE}
      initialRegion={{ latitude: center.lat, longitude: center.lon, latitudeDelta: 0.05, longitudeDelta: 0.05 }}
      showsUserLocation={located}
      showsCompass={false}
      toolbarEnabled={false}
      rotateEnabled={false}>
      {stations.filter((s) => s.lat != null).map((s) => (
        <TrackedMarker key={s.id} s={s} selected={s.id === selectedId} onSelect={onSelect} />
      ))}
    </MapView>
  );
}
