import { router } from 'expo-router';
import { View } from 'react-native';
import { BackLink, Chip, Display, Label, PrimaryButton, Screen, T } from '@/components/ui';
import { MODELS, YEARS } from '@/lib/data';
import { I } from '@/lib/icons';
import { useStore } from '@/lib/store';
import { colors } from '@/lib/theme';

export default function CarScreen() {
  const { model, year, set } = useStore();

  const finish = () => {
    set({ signedIn: true });
    router.dismissAll();
    router.replace('/map');
  };

  return (
    <Screen>
      <View style={{ flex: 1, paddingHorizontal: 28, paddingTop: 32, paddingBottom: 16 }}>
        <BackLink />
        <Display size={30} style={{ marginBottom: 8 }}>Tell us your ride</Display>
        <T size={14} color={colors.muted} style={{ marginBottom: 24, lineHeight: 21 }}>
          This is how we estimate charge time accurately. Two taps.
        </T>
        <Label>Model</Label>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 22 }}>
          {MODELS.map((m) => <Chip key={m} label={m} on={model === m} onPress={() => set({ model: m })} />)}
        </View>
        <Label>Model year</Label>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {YEARS.map((y) => <Chip key={y} label={y} on={year === y} onPress={() => set({ year: y })} />)}
        </View>
        <View style={{ flex: 1 }} />
        <PrimaryButton label="Start using Wandervolt" icon={I.chevR} disabled={!model || !year} onPress={finish} />
      </View>
    </Screen>
  );
}
