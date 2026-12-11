import { router } from 'expo-router';
import { KeyboardAvoidingView, Platform, View } from 'react-native';
import { Display, Field, Icon, Label, PrimaryButton, Screen, Surface, T } from '@/components/ui';
import { I } from '@/lib/icons';
import { useStore } from '@/lib/store';
import { colors, glow } from '@/lib/theme';

export default function PhoneScreen() {
  const { phone, set } = useStore();
  const ok = phone.replace(/\D/g, '').length >= 10;

  return (
    <Screen>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, paddingHorizontal: 28, paddingTop: 56, paddingBottom: 16 }}>
        <Surface kind="gold" style={{ width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 24, boxShadow: glow }}>
          <Icon d={I.zap} size={24} color={colors.black} strokeWidth={2.5} />
        </Surface>
        <Display size={36}>Your car charges.{'\n'}Your life doesn't wait.</Display>
        <T size={14} color={colors.muted} style={{ marginTop: 12, marginBottom: 36, lineHeight: 21 }}>
          Enter your number — we'll text a code, no password to remember.
        </T>
        <Label>Phone number</Label>
        <Field value={phone} onChangeText={(v) => set({ phone: v })} placeholder="(555) 123-4567"
          keyboardType="phone-pad" textContentType="telephoneNumber" autoComplete="tel" accessibilityLabel="Phone number" />
        <View style={{ flex: 1 }} />
        <PrimaryButton label="Continue" icon={I.chevR} disabled={!ok} onPress={() => router.push('/onboarding/otp')} />
        <T size={11} color={colors.muted} style={{ textAlign: 'center', marginTop: 14, lineHeight: 16 }}>
          By continuing you agree to get a one-time text to verify it's you.
        </T>
      </KeyboardAvoidingView>
    </Screen>
  );
}
