import { useLocalSearchParams } from 'expo-router';
import { Linking, Platform, View } from 'react-native';
import { Body, Card, DetailHeader, Display, Footer, Icon, IconBox, PrimaryButton, Screen, SectionTitle, T, TintCard } from '@/components/ui';
import { STATIONS } from '@/lib/data';
import { useChargers } from '@/lib/chargers-context';
import { I } from '@/lib/icons';
import { goTab } from '@/lib/nav';
import { useStore } from '@/lib/store';
import { colors } from '@/lib/theme';

export default function StationScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { flash } = useStore();
  const { stations } = useChargers();
  const st = stations.find((x) => x.id === id) ?? STATIONS[0];
  const live = st.source === 'tomtom';

  const navigate = () => {
    if (st.lat == null) return;
    const q = `${st.lat},${st.lon}`;
    const url = Platform.OS === 'ios' ? `http://maps.apple.com/?daddr=${q}&dirflg=d` : `google.navigation:q=${q}`;
    Linking.openURL(url).catch(() => Linking.openURL(`https://www.google.com/maps/dir/?api=1&destination=${q}`));
  };

  // TODO: "Start charging" needs a charging-network partnership. Until then, consider "Navigate to charger".
  const start = () => {
    goTab('/charging');
    flash('Charging started at ' + st.name.split(' —')[0]);
  };

  return (
    <Screen>
      <DetailHeader title="Station" />
      <Body>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <IconBox d={st.icon} size={52} iconSize={24} radius={12} />
          <View style={{ flex: 1 }}>
            <Display size={22} color={colors.platinum}>{st.name}</Display>
            <T size={12} color={colors.muted} style={{ marginTop: 2 }}>{st.dist} · {st.type}</T>
          </View>
        </View>

        <TintCard style={{ padding: 14, marginBottom: 14, flexDirection: 'row', gap: 10, alignItems: 'flex-start' }}>
          <View style={{ marginTop: 2 }}><Icon d={I.sparkles} size={16} /></View>
          <T size={13} style={{ flex: 1, lineHeight: 18 }}>{st.fit}. {st.blurb}</T>
        </TintCard>

        <View style={{ flexDirection: 'row', gap: 10, marginBottom: 20 }}>
          {[['Availability', st.stalls], ['Price', st.price]].map(([k, v]) => (
            <Card key={k} style={{ flex: 1, padding: 14 }}>
              <T size={11} color={colors.muted}>{k}</T>
              <T size={15} weight="semibold" style={{ marginTop: 4 }}>{v}</T>
            </Card>
          ))}
        </View>

        <Card style={{ padding: 14, marginBottom: 20, gap: 4 }}>
          <T size={11} color={colors.muted}>Plugs</T>
          <T size={14} weight="semibold">{st.plugs?.length ? st.plugs.join(' · ') : 'Not listed'}</T>
          {st.address ? <T size={12} color={colors.muted} style={{ marginTop: 6 }}>{st.address}</T> : null}
          <T size={11} color={colors.muted} style={{ marginTop: 6 }}>
            {live && st.updatedAt ? `Availability updated ${new Date(st.updatedAt).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}` : st.source === 'sample' ? 'Sample station' : 'Availability not reported for this station'}
          </T>
        </Card>

        {st.tips.length > 0 && <SectionTitle>From the community</SectionTitle>}
        {st.tips.map((t) => (
          <Card key={t.user} style={{ padding: 12, marginBottom: 10, flexDirection: 'row', gap: 10 }}>
            <View style={{ marginTop: 2 }}><Icon d={I.msg} size={15} /></View>
            <View style={{ flex: 1 }}>
              <T size={12} weight="semibold">{t.user}</T>
              <T size={12} color={colors.muted} style={{ marginTop: 2, lineHeight: 17 }}>{t.text}</T>
            </View>
          </Card>
        ))}
      </Body>
      <Footer>
        <View style={{ gap: 10 }}>
          <PrimaryButton label="Navigate here" iconLeft={I.nav} onPress={navigate} disabled={st.lat == null} />
          <PrimaryButton label="Start charging here" iconLeft={I.zap} onPress={start} />
        </View>
      </Footer>
    </Screen>
  );
}
