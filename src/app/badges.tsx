import { View } from 'react-native';
import { Body, Card, DetailHeader, Icon, Screen, Surface, T, TintCard } from '@/components/ui';
import { I } from '@/lib/icons';
import { useStore } from '@/lib/store';
import { colors, glowSoft } from '@/lib/theme';

export default function BadgesScreen() {
  const { redeemed } = useStore();
  const badges: [string, string, boolean][] = [
    ['First charge', I.zap, true], ['Road warrior', I.trophy, true], ['Errand pro', I.cart, true], ['Green streak', I.leaf, true],
    ['Early bird', I.sparkles, true], ['Trip master', I.route, true], ['1000 mi club', I.nav, false],
    ['Perk hunter', I.gift, Object.keys(redeemed).length >= 3],
  ];

  return (
    <Screen>
      <DetailHeader title="Badges" />
      <Body style={{ paddingBottom: 16 }}>
        <TintCard style={{ padding: 16, marginBottom: 18, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Icon d={I.flame} size={22} />
          <View style={{ flex: 1 }}>
            <T size={13} weight="semibold" color={colors.gold}>4-week streak</T>
            <T size={11} color={colors.muted} style={{ marginTop: 2 }}>Charge with an errand every week to keep it going</T>
          </View>
        </TintCard>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
          {badges.map(([name, icon, earned]) => (
            <Card key={name} style={{ width: '48.4%', padding: 16, alignItems: 'center', opacity: earned ? 1 : 0.5 }}>
              <Surface kind={earned ? 'gold' : 'card2'} style={{ width: 44, height: 44, borderRadius: 22, marginBottom: 10, alignItems: 'center', justifyContent: 'center', boxShadow: earned ? glowSoft : undefined }}>
                <Icon d={earned ? icon : I.lock} size={18} color={earned ? colors.black : colors.muted} />
              </Surface>
              <T size={12} weight="semibold" color={earned ? colors.platinum : colors.muted}>{name}</T>
              <T size={11} color={colors.muted} style={{ marginTop: 2 }}>{earned ? 'Earned' : 'Locked'}</T>
            </Card>
          ))}
        </View>
      </Body>
    </Screen>
  );
}
