import { Pressable, View } from 'react-native';
import { Body, Card, DetailHeader, Display, Footer, Icon, PrimaryButton, Screen, Surface, T, s } from '@/components/ui';
import { FEATURES } from '@/lib/data';
import { I } from '@/lib/icons';
import { useStore } from '@/lib/store';
import { colors, glow } from '@/lib/theme';

const PLANS = [
  { id: 'monthly', label: 'Monthly', price: '$6.99/mo', save: false },
  { id: 'annual', label: 'Annual', price: '$62.99/yr', save: true },
] as const;

export default function MembershipScreen() {
  const { plan, member, set, flash } = useStore();

  // TODO: wire to Apple / Google in-app purchases (required for subscriptions).
  const onCta = () => member
    ? flash('Membership settings would open here')
    : (set({ member: true }), flash('Welcome to Wandervolt membership'));

  return (
    <Screen>
      <DetailHeader title="Membership" />
      <Body>
        <View style={{ alignItems: 'center', paddingTop: 4, paddingBottom: 22 }}>
          <Surface kind="gold" style={{ width: 56, height: 56, borderRadius: 16, alignItems: 'center', justifyContent: 'center', boxShadow: glow, marginBottom: 14 }}>
            <Icon d={I.zap} size={26} color={colors.black} />
          </Surface>
          <Display size={24}>Wandervolt</Display>
          <T size={12} color={colors.muted} style={{ marginTop: 4 }}>Never think about charging again</T>
        </View>

        <View style={{ flexDirection: 'row', gap: 8, marginBottom: 20, paddingTop: 8 }}>
          {PLANS.map((p) => {
            const on = plan === p.id;
            return (
              <Pressable key={p.id} style={{ flex: 1 }} onPress={() => set({ plan: p.id })} accessibilityRole="button" accessibilityState={{ selected: on }}>
                <Surface kind={on ? 'tint' : 'card'} style={{ paddingVertical: 16, paddingHorizontal: 14, borderRadius: 12, borderWidth: 1, borderColor: on ? colors.gold : colors.line, alignItems: 'center', overflow: 'visible' }}>
                  <T size={13} weight="semibold" color={on ? colors.gold : colors.platinum}>{p.label}</T>
                  <T size={11} color={colors.muted} style={{ marginTop: 2 }}>{p.price}</T>
                </Surface>
                {p.save && (
                  <View style={{ position: 'absolute', top: -9, left: 0, right: 0, alignItems: 'center' }}>
                    <Surface kind="gold" style={{ borderRadius: 20, paddingHorizontal: 8, paddingVertical: 3 }}>
                      <T size={9} weight="bold" color={colors.black}>SAVE 25%</T>
                    </Surface>
                  </View>
                )}
              </Pressable>
            );
          })}
        </View>

        <Card style={{ paddingHorizontal: 16, paddingVertical: 4 }}>
          {FEATURES.map((f, i) => (
            <View key={f} style={[{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10 }, i < FEATURES.length - 1 && s.divider]}>
              <Icon d={I.check} size={15} />
              <T size={13}>{f}</T>
            </View>
          ))}
        </Card>
      </Body>
      <Footer>
        <PrimaryButton label={member ? 'Manage membership' : 'Start 7-day free trial'} onPress={onCta} />
        <T size={11} color={colors.muted} style={{ textAlign: 'center', marginTop: 10 }}>
          {member ? "You're all set. Cancel anytime in Settings." : plan === 'annual' ? 'Then $62.99/yr. Cancel anytime.' : 'Then $6.99/mo. Cancel anytime.'}
        </T>
      </Footer>
    </Screen>
  );
}
