import { View } from 'react-native';
import { Body, Card, DetailHeader, Display, Footer, Icon, PrimaryButton, Screen, Surface, T, TintCard, s } from '@/components/ui';
import { RECEIPT } from '@/lib/data';
import { I } from '@/lib/icons';
import { goTab } from '@/lib/nav';
import { colors, glow } from '@/lib/theme';

export default function ReceiptScreen() {
  return (
    <Screen>
      <DetailHeader title="Charge complete" />
      <Body>
        <View style={{ alignItems: 'center', paddingTop: 12, paddingBottom: 24 }}>
          <Surface kind="gold" style={{ width: 64, height: 64, borderRadius: 32, alignItems: 'center', justifyContent: 'center', boxShadow: glow, marginBottom: 14 }}>
            <Icon d={I.check} size={28} color={colors.black} strokeWidth={3} />
          </Surface>
          <Display size={24}>Fully charged</Display>
          <T size={12} color={colors.muted} style={{ marginTop: 4 }}>Whole Foods — Bowery · Sep 6</T>
        </View>

        <Card style={{ paddingHorizontal: 16, paddingVertical: 4, marginBottom: 14 }}>
          {RECEIPT.map(([label, value], i) => {
            const total = i === RECEIPT.length - 1;
            return (
              <View key={label} style={[{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 13 }, !total && s.divider]}>
                <T size={13} weight="medium">{label}</T>
                <T size={13} weight={total ? 'bold' : 'regular'} color={total ? colors.gold : colors.muted}>{value}</T>
              </View>
            );
          })}
        </Card>

        <TintCard style={{ padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <View>
            <T size={12} color={colors.muted}>Saved vs. gas</T>
            <Display size={24}>$11.40</Display>
          </View>
          <Icon d={I.leaf} size={24} />
        </TintCard>
      </Body>
      <Footer><PrimaryButton label="Done" onPress={() => goTab('/profile')} /></Footer>
    </Screen>
  );
}
