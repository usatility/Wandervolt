import { router } from 'expo-router';
import { useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import ChargerMap from '@/components/ChargerMap';
import { Chip, Icon, IconBox, Row, Screen, SquareButton, T, TabHeader } from '@/components/ui';
import { plugsFor } from '@/lib/chargers';
import { useChargers } from '@/lib/chargers-context';
import { I } from '@/lib/icons';
import { displayName, useStore } from '@/lib/store';
import { colors } from '@/lib/theme';

const clock = (t: number) => new Date(t).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

export default function MapTab() {
  const { name, model } = useStore();
  const { stations, source, status, refreshing, error, coords, located, updatedAt, refresh } = useChargers();
  const [fitsCar, setFitsCar] = useState(true);
  const [openOnly, setOpenOnly] = useState(false);
  const [selected, setSelected] = useState<string | undefined>();
  const list = useRef<any>(null); // ScrollView instance (RN 0.88 has no public ref type)
  const ys = useRef<Record<string, number>>({});

  const visible = useMemo(() => {
    const mine = plugsFor(model);
    return stations.filter((s) => {
      if (fitsCar && s.plugs?.length && !s.plugs.some((p) => mine.includes(p))) return false;
      if (openOnly && s.available === 0) return false;
      return true;
    });
  }, [stations, fitsCar, openOnly, model]);

  const openCount = visible.filter((s) => s.available == null || s.available > 0).length;
  const pick = (id: string) => {
    setSelected(id);
    const y = ys.current[id];
    if (y != null) list.current?.scrollTo({ y: Math.max(0, y - 8), animated: true });
  };

  const note =
    source === 'tomtom' ? `Live availability · updated ${updatedAt ? clock(updatedAt) : ''}`
    : source === 'ocm' ? 'Charger locations only · live availability needs a TomTom key'
    : 'Sample data · add a TomTom key for live chargers';

  return (
    <Screen edges={['top']}>
      <TabHeader
        title={`Hey, ${displayName(name)}`}
        sub={status === 'loading' ? 'Finding chargers near you' : `${openCount} chargers near you with room to plug in`}
        right={<SquareButton icon={I.route} label="Plan a trip" onPress={() => router.push('/trip')} />}
      />

      <View style={{ marginHorizontal: 24, marginBottom: 10, height: 270, borderRadius: 16, overflow: 'hidden', borderWidth: 1, borderColor: colors.line }}>
        <ChargerMap stations={visible} selectedId={selected} onSelect={pick} center={coords} located={located} />
      </View>

      <View style={{ paddingHorizontal: 24, marginBottom: 10, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <Chip label="Fits my car" on={fitsCar} onPress={() => setFitsCar(!fitsCar)} />
        <Chip label="Open now" on={openOnly} onPress={() => setOpenOnly(!openOnly)} />
        <View style={{ flex: 1 }} />
        <Pressable onPress={refresh} disabled={refreshing} accessibilityRole="button" accessibilityLabel="Refresh chargers" hitSlop={8}>
          <T size={12} color={colors.gold}>{refreshing ? 'Updating…' : 'Refresh'}</T>
        </Pressable>
      </View>
      <T size={11} color={colors.muted} style={{ paddingHorizontal: 24, marginBottom: 8 }}>
        {note}{!located ? ' · showing Lower Manhattan' : ''}{error ? ` · ${error}` : ''}
      </T>

      <ScrollView ref={list} contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 12, gap: 10 }} showsVerticalScrollIndicator={false}>
        {status === 'ready' && !visible.length && (
          <T size={13} color={colors.muted}>No chargers match these filters nearby. Try turning one off.</T>
        )}
        {visible.map((s) => (
          <View key={s.id} onLayout={(e) => { ys.current[s.id] = e.nativeEvent.layout.y; }}>
            <Row
              onPress={() => (selected === s.id ? router.push({ pathname: '/station/[id]', params: { id: s.id } }) : pick(s.id))}
              style={s.id === selected ? { borderWidth: 1, borderColor: colors.gold } : undefined}>
              <IconBox d={s.icon} />
              <View style={{ flex: 1, minWidth: 0 }}>
                <T size={14} weight="semibold" lines={1}>{s.name}</T>
                <T size={12} color={s.available === 0 ? colors.danger : colors.muted} style={{ marginTop: 2 }}>{s.dist} · {s.stalls}</T>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 }}>
                  <Icon d={I.sparkles} size={11} />
                  <T size={11} color={colors.gold}>{s.fit}</T>
                </View>
              </View>
              <Pressable hitSlop={10} accessibilityLabel={`Open ${s.name}`} onPress={() => router.push({ pathname: '/station/[id]', params: { id: s.id } })}>
                <Icon d={I.chevR} size={16} color={colors.muted} />
              </Pressable>
            </Row>
          </View>
        ))}
      </ScrollView>
    </Screen>
  );
}
