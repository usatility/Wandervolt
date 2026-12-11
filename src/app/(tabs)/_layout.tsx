import { Redirect, Tabs } from 'expo-router';
import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon, T } from '@/components/ui';
import { I } from '@/lib/icons';
import { useStore } from '@/lib/store';
import { colors } from '@/lib/theme';

const TABS: Record<string, { label: string; icon: string }> = {
  map: { label: 'Map', icon: I.mapPin },
  calendar: { label: 'Calendar', icon: I.calendar },
  charging: { label: 'Charging', icon: I.zap },
  profile: { label: 'Profile', icon: I.user },
};

export default function TabsLayout() {
  const { signedIn } = useStore();
  const insets = useSafeAreaInsets();
  if (!signedIn) return <Redirect href="/onboarding/phone" />;

  return (
    <Tabs
      screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: colors.bg } }}
      tabBar={({ state, navigateToTab }) => (
        <View style={{ flexDirection: 'row', borderTopWidth: 1, borderTopColor: colors.line, backgroundColor: colors.black, paddingTop: 6, paddingBottom: Math.max(insets.bottom, 12) }}>
          {state.routes.map((route, i) => {
            const t = TABS[route.name];
            if (!t) return null;
            const on = state.index === i;
            const color = on ? colors.gold : colors.muted;
            return (
              <Pressable
                key={route.key}
                accessibilityRole="tab"
                accessibilityState={{ selected: on }}
                onPress={() => { if (!on) navigateToTab(route.key); }}
                style={{ flex: 1, minHeight: 52, alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                <View style={on ? { filter: 'drop-shadow(0 0 4px rgba(255,243,226,0.6))' } : undefined}>
                  <Icon d={t.icon} size={22} color={color} strokeWidth={on ? 2.4 : 2} />
                </View>
                <T size={11} color={color} weight={on ? 'semibold' : 'regular'}>{t.label}</T>
              </Pressable>
            );
          })}
        </View>
      )}>
      <Tabs.Screen name="map" />
      <Tabs.Screen name="calendar" />
      <Tabs.Screen name="charging" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}
