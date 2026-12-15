import { Pressable, View } from 'react-native';
import { Body, Card, DetailHeader, IconBox, Screen, Surface, T } from '@/components/ui';
import { PERKS } from '@/lib/data';
import { useStore } from '@/lib/store';
import { colors } from '@/lib/theme';

export default function PerksScreen() {
  const { redeemed, set, flash } = useStore();

  // TODO: partner discounts need agreements with each partner before launch.
  return (
    <Screen>
      <DetailHeader title="Partner perks" />
      <Body style={{ paddingBottom: 16 }}>
        <T size={12} color={colors.muted} style={{ marginBottom: 16, lineHeight: 18 }}>
          Deals near chargers you actually use, unlocked with Wandervolt.
        </T>
        {PERKS.map((p) => {
          const done = !!redeemed[p.id];
          return (
            <Card key={p.id} style={{ padding: 14, marginBottom: 10, flexDirection: 'row', gap: 12, alignItems: 'center' }}>
              <IconBox d={p.icon} size={44} iconSize={20} />
              <View style={{ flex: 1, minWidth: 0 }}>
                <T size={13} weight="semibold">{p.name}</T>
                <T size={11} color={colors.gold} style={{ marginTop: 2 }}>{p.offer}</T>
              </View>
              <Pressable accessibilityRole="button" disabled={done}
                onPress={() => { set({ redeemed: { ...redeemed, [p.id]: true } }); flash(`${p.name} perk added to your wallet`); }}>
                {done ? (
                  <View style={{ minHeight: 44, borderRadius: 10, borderWidth: 1, borderColor: colors.line, paddingHorizontal: 12, justifyContent: 'center' }}>
                    <T size={11} weight="semibold" color={colors.muted}>Redeemed</T>
                  </View>
                ) : (
                  <Surface kind="card2" style={{ minHeight: 44, borderRadius: 10, borderWidth: 1, borderColor: colors.line, paddingHorizontal: 12, justifyContent: 'center' }}>
                    <T size={11} weight="semibold" color={colors.gold}>Redeem</T>
                  </Surface>
                )}
              </Pressable>
            </Card>
          );
        })}
      </Body>
    </Screen>
  );
}
