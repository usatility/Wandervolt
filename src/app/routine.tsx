import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, View } from 'react-native';
import { Body, Card, Chip, DetailHeader, Field, Footer, Icon, Label, PrimaryButton, Screen, Surface, T } from '@/components/ui';
import { useChargers } from '@/lib/chargers-context';
import { DAY_NAMES, DAYS, ERRANDS } from '@/lib/data';
import { I } from '@/lib/icons';
import { goTab } from '@/lib/nav';
import { useStore } from '@/lib/store';
import { colors } from '@/lib/theme';

export default function RoutineScreen() {
  const { routines, set, flash } = useStore();
  const [days, setDays] = useState<number[]>([3]);
  const [errand, setErrand] = useState('grocery');
  const [stationIdx, setStationIdx] = useState(0);
  const [time, setTime] = useState('9:30 AM');
  const { stations } = useChargers();
  const station = stations[stationIdx % Math.max(stations.length, 1)] ?? { name: 'No chargers nearby' };

  const save = () => {
    const e = ERRANDS.find((x) => x.id === errand)!;
    const dayList = [...days].sort().map((i) => DAY_NAMES[i].slice(0, 3)).join(', ') || 'No days';
    set({ routines: [...routines, { time, title: `${e.label} — ${station.name.split(' —')[0]}`, days: dayList, icon: e.icon }] });
    goTab('/calendar');
    flash('Routine saved');
  };

  return (
    <Screen>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <DetailHeader title="New routine" />
        <Body>
          <Label>Repeats on</Label>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 22 }}>
            {DAYS.map((d, i) => {
              const on = days.includes(i);
              return (
                <Pressable key={i} accessibilityLabel={DAY_NAMES[i]} accessibilityRole="button" accessibilityState={{ selected: on }}
                  onPress={() => setDays(on ? days.filter((x) => x !== i) : [...days, i])}>
                  <Surface kind={on ? 'tint' : 'card'} style={{ width: 44, height: 44, borderRadius: 22, borderWidth: 1, borderColor: on ? colors.gold : colors.line, alignItems: 'center', justifyContent: 'center' }}>
                    <T size={12} weight="semibold" color={on ? colors.gold : colors.muted}>{d}</T>
                  </Surface>
                </Pressable>
              );
            })}
          </View>

          <Label>Errand type</Label>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 22 }}>
            {ERRANDS.map((e) => (
              <Chip key={e.id} label={e.label} icon={e.icon} on={errand === e.id} onPress={() => setErrand(e.id)} style={{ width: '48.5%' }} />
            ))}
          </View>

          <Label>Preferred charger</Label>
          <Pressable onPress={() => setStationIdx(stationIdx + 1)} accessibilityRole="button" accessibilityHint="Switches to the next charger" style={{ marginBottom: 22 }}>
            <Card style={{ minHeight: 48, padding: 14, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <T size={13}>{station.name}</T>
              <Icon d={I.chevD} size={16} color={colors.muted} />
            </Card>
          </Pressable>

          <Label>Start time</Label>
          <Field value={time} onChangeText={setTime} accessibilityLabel="Start time" />
        </Body>
        <Footer><PrimaryButton label="Save routine" iconLeft={I.check} onPress={save} /></Footer>
      </KeyboardAvoidingView>
    </Screen>
  );
}
