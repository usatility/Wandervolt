import { router } from 'expo-router';
import { KeyboardAvoidingView, Platform, View } from 'react-native';
import { BackLink, Display, Field, Label, PrimaryButton, Screen, T } from '@/components/ui';
import { I } from '@/lib/icons';
import { useStore } from '@/lib/store';
import { colors } from '@/lib/theme';

export default function NameScreen() {
  const { name, set } = useStore();

  return (
    <Screen>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, paddingHorizontal: 28, paddingTop: 32, paddingBottom: 16 }}>
        <BackLink />
        <Display size={30} style={{ marginBottom: 8 }}>What should we call you?</Display>
        <T size={14} color={colors.muted} style={{ marginBottom: 28 }}>First name is enough.</T>
        <Label>First name</Label>
        <Field value={name} onChangeText={(v) => set({ name: v })} placeholder="Jordan"
          autoComplete="given-name" textContentType="givenName" autoCapitalize="words" accessibilityLabel="First name" />
        <View style={{ flex: 1 }} />
        <PrimaryButton label="Continue" icon={I.chevR} disabled={!name.trim()} onPress={() => router.push('/onboarding/car')} />
      </KeyboardAvoidingView>
    </Screen>
  );
}
