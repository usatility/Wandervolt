import { router } from 'expo-router';
import { Pressable, ScrollView, View } from 'react-native';
import { Card, Display, Icon, Row, Screen, SquareButton, Surface, T, TintCard, s } from '@/components/ui';
import { SAVINGS } from '@/lib/data';
import { I } from '@/lib/icons';
import { displayName, useStore } from '@/lib/store';
import { colors, glowSoft } from '@/lib/theme';

const MAX = Math.max(...SAVINGS.map(([, v]) => v));

export default function ProfileTab() {
  const { name, model, year, redeemed, readNotifs, member, plan, set } = useStore();
  const shown = displayName(name);
  const redeemedCount = Object.keys(redeemed).length;

  return (
    <Screen edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 20, paddingBottom: 12 }} showsVerticalScrollIndicator={false}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, flex: 1 }}>
            <Surface kind="gold" style={{ width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', boxShadow: glowSoft }}>
              <Display size={24} color={colors.black}>{shown[0].toUpperCase()}</Display>
            </Surface>
            <View style={{ flex: 1 }}>
              <Display size={24}>{shown}</Display>
              <T size={12} color={colors.muted}>{model || 'Model Y'} · {year || '2025'}</T>
            </View>
          </View>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <SquareButton icon={I.bell} label="Notifications" onPress={() => { set({ readNotifs: true }); router.push('/notifications'); }}>
              {!readNotifs && <View style={{ position: 'absolute', top: 9, right: 10, width: 7, height: 7, borderRadius: 4, backgroundColor: colors.gold }} />}
            </SquareButton>
            <SquareButton icon={I.settings} label="Settings" onPress={() => router.push('/settings')} />
          </View>
        </View>

        <Card style={{ padding: 18, marginBottom: 12, boxShadow: 'inset 0 1px 0 rgba(255,243,226,0.4)' }}>
          <T size={12} color={colors.muted} style={{ marginBottom: 2 }}>Total saved vs. gas</T>
          <Display size={40}>$1,247</Display>
          <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 10, height: 116, marginTop: 10 }}>
            {SAVINGS.map(([m, v], i) => (
              <View key={m} style={{ flex: 1, height: '100%', alignItems: 'center', justifyContent: 'flex-end', gap: 5 }}>
                <T size={10}>${v}</T>
                <View style={{ width: '100%', height: Math.round((v / MAX) * 70), borderTopLeftRadius: 4, borderTopRightRadius: 4, backgroundColor: i === SAVINGS.length - 1 ? colors.gold : 'rgba(255,243,226,0.55)' }} />
                <T size={10} color={colors.muted}>{m}</T>
              </View>
            ))}
          </View>
        </Card>

        <View style={{ flexDirection: 'row', gap: 10, marginBottom: 12 }}>
          {[[I.leaf, '412 lb', 'CO2 avoided'], [I.zap, '891 kWh', 'Charged'], [I.nav, '3,340', 'Electric miles']].map(([icon, v, l]) => (
            <Card key={l} style={{ flex: 1, padding: 12 }}>
              <Icon d={icon} size={15} />
              <T size={15} weight="semibold" style={{ marginTop: 6 }}>{v}</T>
              <T size={11} color={colors.muted}>{l}</T>
            </Card>
          ))}
        </View>

        <Row onPress={() => router.push('/badges')} style={{ padding: 16, marginBottom: 12 }}>
          <Icon d={I.trophy} size={18} />
          <View style={{ flex: 1 }}>
            <T size={13} weight="semibold">Badges</T>
            <T size={11} color={colors.muted} style={{ marginTop: 2 }}>6 earned · 4-week streak</T>
          </View>
          <Icon d={I.chevR} size={15} color={colors.muted} />
        </Row>
        <Row onPress={() => router.push('/perks')} style={{ padding: 16, marginBottom: 12 }}>
          <Icon d={I.gift} size={18} />
          <View style={{ flex: 1 }}>
            <T size={13} weight="semibold">Partner perks</T>
            <T size={11} color={colors.muted} style={{ marginTop: 2 }}>{redeemedCount ? `${redeemedCount} of 3 redeemed` : '3 offers near you'}</T>
          </View>
          <Icon d={I.chevR} size={15} color={colors.muted} />
        </Row>

        <Card style={{ paddingHorizontal: 16, paddingVertical: 6, marginBottom: 12 }}>
          <T size={13} weight="semibold" style={{ paddingTop: 10, paddingBottom: 4 }}>Your car</T>
          {[['Model', model || 'Model Y'], ['Year', year || '2025'], ['Home charging', 'Level 2']].map(([k, v], i) => (
            <View key={k} style={[{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 11 }, i < 2 && s.divider]}>
              <T size={13}>{k}</T>
              <T size={12} color={colors.muted}>{v}</T>
            </View>
          ))}
        </Card>

        <Pressable onPress={() => router.push('/membership')} accessibilityRole="button">
          <TintCard style={{ padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <View style={{ flex: 1 }}>
              <T size={13} weight="semibold" color={colors.gold}>{member ? 'Wandervolt member' : 'Wandervolt membership'}</T>
              <T size={11} color={colors.muted} style={{ marginTop: 2 }}>
                {member ? (plan === 'annual' ? 'Annual plan' : 'Monthly plan') : 'Smart suggestions, routines and more'}
              </T>
            </View>
            <Icon d={I.chevR} size={16} />
          </TintCard>
        </Pressable>
      </ScrollView>
    </Screen>
  );
}
