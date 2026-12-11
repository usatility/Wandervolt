import { KeyboardAvoidingView, Platform, View } from 'react-native';
import { Body, DetailHeader, Field, Footer, Icon, Label, PrimaryButton, Screen, SectionTitle, Surface, T } from '@/components/ui';
import { I } from '@/lib/icons';
import { goTab } from '@/lib/nav';
import { useStore } from '@/lib/store';
import { colors, glowSoft } from '@/lib/theme';

export default function TripScreen() {
  const { from, to, set, flash } = useStore();
  // TODO: compute a real route and charge stops.
  const stops = [
    { label: 'Depart', name: from || 'Choose a start', icon: I.mapPin },
    { label: 'Charge stop', name: 'Fishkill Supercharger · 22 min', icon: I.zap },
    { label: 'Arrive', name: to || 'Choose a destination', icon: I.flag },
  ];

  return (
    <Screen>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <DetailHeader title="Plan a trip" />
        <Body>
          <Label>From</Label>
          <Field value={from} onChangeText={(v) => set({ from: v })} style={{ marginBottom: 16 }} accessibilityLabel="From" />
          <Label>To</Label>
          <Field value={to} onChangeText={(v) => set({ to: v })} style={{ marginBottom: 20 }} accessibilityLabel="To" />
          <SectionTitle>Suggested route · 2 h 10 min</SectionTitle>
          {stops.map((s, i) => {
            const charge = i === 1;
            return (
              <View key={s.label} style={{ flexDirection: 'row', gap: 12 }}>
                <View style={{ alignItems: 'center' }}>
                  <Surface kind={charge ? 'gold' : 'card2'} style={{ width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', boxShadow: charge ? glowSoft : undefined }}>
                    <Icon d={s.icon} size={14} color={charge ? colors.black : colors.gold} />
                  </Surface>
                  {i < 2 && <View style={{ width: 1, flex: 1, minHeight: 30, backgroundColor: colors.line }} />}
                </View>
                <View style={{ paddingBottom: 24, flex: 1 }}>
                  <T size={11} color={colors.muted}>{s.label}</T>
                  <T size={13} weight="semibold" style={{ marginTop: 2 }}>{s.name}</T>
                </View>
              </View>
            );
          })}
        </Body>
        <Footer>
          <PrimaryButton label="Start trip" iconLeft={I.nav} onPress={() => { goTab('/map'); flash('Trip started — next stop Fishkill in 1 h 05 min'); }} />
        </Footer>
      </KeyboardAvoidingView>
    </Screen>
  );
}
