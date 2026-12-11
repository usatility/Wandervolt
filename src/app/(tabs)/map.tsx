import { router } from 'expo-router';
import { ScrollView, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Card, Icon, IconBox, Row, Screen, SquareButton, Surface, T, TabHeader } from '@/components/ui';
import { STATIONS } from '@/lib/data';
import { I } from '@/lib/icons';
import { displayName, useStore } from '@/lib/store';
import { colors } from '@/lib/theme';

// TODO: replace this sketch with a real map (react-native-maps) and live chargers.
function MapSketch() {
  const pins = [{ top: 22, left: 99 }, { top: 104, left: 232 }, { top: 16, left: 262 }];
  return (
    <Card style={{ marginHorizontal: 24, marginBottom: 16, height: 168, borderRadius: 16 }}>
      <Svg width="100%" height="100%" viewBox="0 0 340 168" preserveAspectRatio="none" style={{ position: 'absolute' }}>
        <Path d="M0 42H340M0 96H340M0 140H340M80 0V168M200 0V168M290 0V168M60 0L150 168M240 0L330 120" stroke={colors.line} strokeWidth={1} fill="none" />
        <Path d="M157 76 L157 40 L110 40" stroke="rgba(255,243,226,0.35)" strokeWidth={2} strokeDasharray="4 4" fill="none" />
      </Svg>
      <Surface kind="gold" style={{ position: 'absolute', top: 66, left: 150, width: 14, height: 14, borderRadius: 7, boxShadow: '0 0 0 6px rgba(255,243,226,0.14), 0 0 14px rgba(255,243,226,0.6)' }} />
      {pins.map((p, i) => (
        <View key={i} style={{ position: 'absolute', top: p.top, left: p.left }}>
          <Icon d={I.mapPin} size={22} fill={colors.gold} stroke={colors.black} strokeWidth={1.5} />
        </View>
      ))}
      <View style={{ position: 'absolute', bottom: 10, right: 10, backgroundColor: colors.black, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 }}>
        <T size={10} color={colors.muted}>Live map</T>
      </View>
    </Card>
  );
}

export default function MapTab() {
  const { name } = useStore();
  return (
    <Screen edges={['top']}>
      <TabHeader
        title={`Hey, ${displayName(name)}`}
        sub="3 chargers near you fit today's plans"
        right={<SquareButton icon={I.route} label="Plan a trip" onPress={() => router.push('/trip')} />}
      />
      <MapSketch />
      <ScrollView contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 12, gap: 10 }} showsVerticalScrollIndicator={false}>
        {STATIONS.map((s) => (
          <Row key={s.id} onPress={() => router.push({ pathname: '/station/[id]', params: { id: s.id } })}>
            <IconBox d={s.icon} />
            <View style={{ flex: 1, minWidth: 0 }}>
              <T size={14} weight="semibold">{s.name}</T>
              <T size={12} color={colors.muted} style={{ marginTop: 2 }}>{s.dist} · {s.stalls}</T>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 }}>
                <Icon d={I.sparkles} size={11} />
                <T size={11} color={colors.gold}>{s.fit}</T>
              </View>
            </View>
            <Icon d={I.chevR} size={16} color={colors.muted} />
          </Row>
        ))}
      </ScrollView>
    </Screen>
  );
}
