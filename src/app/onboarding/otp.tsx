import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, TextInput, View, type TextInputInstance } from 'react-native';
import { BackLink, Display, PrimaryButton, Screen, Surface, T } from '@/components/ui';
import { I } from '@/lib/icons';
import { useStore } from '@/lib/store';
import { colors } from '@/lib/theme';

export default function OtpScreen() {
  const { phone } = useStore();
  const [otp, setOtp] = useState('');
  const input = useRef<TextInputInstance>(null);

  return (
    <Screen>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, paddingHorizontal: 28, paddingTop: 32, paddingBottom: 16 }}>
        <BackLink />
        <Display size={30} style={{ marginBottom: 8 }}>Enter your code</Display>
        <T size={14} color={colors.muted} style={{ marginBottom: 28 }}>Sent to {phone}</T>

        <Pressable onPress={() => input.current?.focus()} accessibilityLabel="4-digit code" style={{ flexDirection: 'row', gap: 10, marginBottom: 14 }}>
          {[0, 1, 2, 3].map((i) => {
            const active = !!otp[i] || i === otp.length;
            return (
              <Surface key={i} kind="card" style={{ width: 56, height: 60, borderRadius: 12, borderWidth: 1, borderColor: active ? colors.gold : colors.line, alignItems: 'center', justifyContent: 'center' }}>
                <T size={22} weight="semibold">{otp[i] ?? ''}</T>
              </Surface>
            );
          })}
        </Pressable>
        <TextInput
          ref={input} value={otp} autoFocus maxLength={4}
          onChangeText={(v) => setOtp(v.replace(/\D/g, '').slice(0, 4))}
          keyboardType="number-pad" textContentType="oneTimeCode" autoComplete="sms-otp"
          style={{ position: 'absolute', opacity: 0, width: 1, height: 1 }}
        />
        {/* TODO: replace with Firebase phone-number verification. */}
        <T size={12} color={colors.muted}>Tap the boxes to type. Any 4 digits work for now.</T>
        <View style={{ flex: 1 }} />
        <PrimaryButton label="Verify" icon={I.check} disabled={otp.length !== 4} onPress={() => router.push('/onboarding/name')} />
      </KeyboardAvoidingView>
    </Screen>
  );
}
