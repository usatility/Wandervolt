import { BigShouldersDisplay_700Bold, useFonts } from '@expo-google-fonts/big-shoulders-display';
import {
  SpaceGrotesk_400Regular, SpaceGrotesk_500Medium, SpaceGrotesk_600SemiBold, SpaceGrotesk_700Bold,
} from '@expo-google-fonts/space-grotesk';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Icon, T } from '@/components/ui';
import { ChargersProvider } from '@/lib/chargers-context';
import { I } from '@/lib/icons';
import { StoreProvider, useStore } from '@/lib/store';
import { colors } from '@/lib/theme';

function Toast() {
  const { toast } = useStore();
  if (!toast) return null;
  return (
    <View
      accessibilityRole="alert"
      pointerEvents="none"
      style={{
        position: 'absolute', left: 20, right: 20, bottom: 110, backgroundColor: colors.toast,
        borderWidth: 1, borderColor: colors.muted, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12,
        flexDirection: 'row', alignItems: 'center', gap: 10, boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
      }}>
      <Icon d={I.check} size={16} />
      <T size={13} style={{ flex: 1 }}>{toast}</T>
    </View>
  );
}

export default function RootLayout() {
  const [loaded] = useFonts({
    BigShouldersDisplay_700Bold,
    SpaceGrotesk_400Regular, SpaceGrotesk_500Medium, SpaceGrotesk_600SemiBold, SpaceGrotesk_700Bold,
  });
  if (!loaded) return <View style={{ flex: 1, backgroundColor: colors.bg }} />;

  return (
    <SafeAreaProvider>
      <StoreProvider>
        <ChargersProvider>
          <StatusBar style="light" />
          <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg }, animation: 'slide_from_right' }} />
          <Toast />
        </ChargersProvider>
      </StoreProvider>
    </SafeAreaProvider>
  );
}
