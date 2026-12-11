import { router } from 'expo-router';
import { Pressable, View } from 'react-native';
import { Body, Card, DetailHeader, Icon, Screen, Surface, T, s } from '@/components/ui';
import { I } from '@/lib/icons';
import { displayName, useStore } from '@/lib/store';
import { colors, glowSoft } from '@/lib/theme';

const Heading = ({ children }: { children: string }) => (
  <T size={11} weight="semibold" color={colors.muted} style={{ marginTop: 8, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.66 }}>{children}</T>
);

function Toggle({ label, on, onPress }: { label: string; on: boolean; onPress: () => void }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 6 }}>
      <T size={13}>{label}</T>
      <Pressable accessibilityRole="switch" accessibilityState={{ checked: on }} accessibilityLabel={label} onPress={onPress}
        style={{ width: 52, height: 44, alignItems: 'flex-end', justifyContent: 'center' }}>
        <Surface kind={on ? 'gold' : 'card'} style={{ width: 44, height: 26, borderRadius: 13, padding: 2, flexDirection: 'row', justifyContent: on ? 'flex-end' : 'flex-start', boxShadow: on ? glowSoft : undefined }}>
          <View style={{ width: 22, height: 22, borderRadius: 11, backgroundColor: on ? colors.black : colors.muted }} />
        </Surface>
      </Pressable>
    </View>
  );
}

export default function SettingsScreen() {
  const { name, phone, model, year, toggles, set, logout } = useStore();
  const rows = (items: [string, string, string?][]) =>
    items.map(([k, v, icon], i) => (
      <View key={k} style={[{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 13 }, i < items.length - 1 && s.divider]}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          {icon ? <Icon d={icon} size={16} color={colors.muted} /> : null}
          <T size={13}>{k}</T>
        </View>
        <T size={12} color={colors.muted}>{v}</T>
      </View>
    ));

  return (
    <Screen>
      <DetailHeader title="Settings" />
      <Body style={{ paddingBottom: 16 }}>
        <Heading>Account</Heading>
        <Card style={{ paddingHorizontal: 16, paddingVertical: 2, marginBottom: 20 }}>
          {rows([['Name', displayName(name), I.user], ['Phone', phone, I.phone]])}
        </Card>

        <Heading>Vehicle</Heading>
        <Card style={{ paddingHorizontal: 16, paddingVertical: 2, marginBottom: 20 }}>
          {rows([['Model', `${model || 'Model Y'} · ${year || '2025'}`], ['Home charging', 'Level 2']])}
        </Card>

        <Heading>Notifications</Heading>
        <Card style={{ paddingHorizontal: 16, paddingVertical: 6, marginBottom: 20 }}>
          {([['push', 'Charge alerts'], ['tips', 'Smart errand tips'], ['offers', 'Offers and news']] as const).map(([k, label]) => (
            <Toggle key={k} label={label} on={toggles[k]} onPress={() => set({ toggles: { ...toggles, [k]: !toggles[k] } })} />
          ))}
        </Card>

        <Card style={{ paddingHorizontal: 16, paddingVertical: 2 }}>
          <Pressable accessibilityRole="button" onPress={() => { logout(); router.dismissAll(); router.replace('/onboarding/phone'); }}
            style={{ minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Icon d={I.logout} size={16} color={colors.danger} />
            <T size={13} weight="medium" color={colors.danger}>Log out</T>
          </Pressable>
        </Card>
      </Body>
    </Screen>
  );
}
