import { useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';
import { Body, Card, DetailHeader, Display, Footer, Icon, IconBox, PrimaryButton, Screen, SectionTitle, T, TintCard } from '@/components/ui';
import { STATIONS } from '@/lib/data';
import { I } from '@/lib/icons';
import { goTab } from '@/lib/nav';
import { useStore } from '@/lib/store';
import { colors } from '@/lib/theme';

export default function StationScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { flash } = useStore();
  const st = STATIONS.find((x) => x.id === id) ?? STATIONS[0];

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

        <SectionTitle>From the community</SectionTitle>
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
      <Footer><PrimaryButton label="Start charging here" iconLeft={I.zap} onPress={start} /></Footer>
    </Screen>
  );
}
