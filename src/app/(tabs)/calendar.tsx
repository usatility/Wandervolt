import { router } from 'expo-router';
import { Pressable, ScrollView, View } from 'react-native';
import { Card, Icon, IconBox, Screen, SquareButton, Surface, T, TabHeader, TintCard } from '@/components/ui';
import { DAYS } from '@/lib/data';
import { I } from '@/lib/icons';
import { useStore } from '@/lib/store';
import { colors } from '@/lib/theme';

export default function CalendarTab() {
  const { routines } = useStore();
  const events = [
    { time: '9:30 AM', title: 'Grocery run — Whole Foods', sub: 'Charging 30 min while you shop', icon: I.cart, subColor: colors.gold },
    { time: '12:00 PM', title: 'Lunch — Corner Bistro', sub: 'Manual entry', icon: I.coffee, subColor: colors.muted },
    { time: '5:00 PM', title: 'Park with the kids', sub: 'Charge complete by 5:40', icon: I.tree, subColor: colors.gold },
    ...routines.map((r) => ({ time: r.time, title: r.title, sub: 'Weekly routine · ' + r.days, icon: r.icon, subColor: colors.gold })),
  ];

  return (
    <Screen edges={['top']}>
      <TabHeader
        title="This week"
        sub="Charging synced to your errands"
        right={<SquareButton icon={I.plus} label="New routine" onPress={() => router.push('/routine')} />}
      />
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 24, paddingBottom: 16 }}>
        {DAYS.map((d, i) => {
          const today = i === 3;
          const cell = (
            <>
              <T size={11} weight="medium" color={today ? colors.black : colors.muted}>{d}</T>
              <T size={14} weight="semibold" color={today ? colors.black : colors.platinum}>{12 + i}</T>
            </>
          );
          const style = { width: 40, height: 54, borderRadius: 12, alignItems: 'center' as const, justifyContent: 'center' as const, gap: 4 };
          return today ? <Surface key={i} kind="gold" style={style}>{cell}</Surface> : <View key={i} style={style}>{cell}</View>;
        })}
      </View>

      {routines.length === 0 && (
        <Pressable onPress={() => router.push('/routine')} accessibilityRole="button" style={{ marginHorizontal: 24, marginBottom: 16 }}>
          <TintCard style={{ padding: 14, flexDirection: 'row', gap: 10, alignItems: 'flex-start' }}>
            <View style={{ marginTop: 2 }}><Icon d={I.sparkles} size={16} /></View>
            <View style={{ flex: 1 }}>
              <T size={13} weight="semibold" color={colors.gold}>Smart suggestion</T>
              <T size={12} style={{ marginTop: 2, lineHeight: 17 }}>
                You usually grocery shop Wednesdays. Want to auto-schedule a charge at Whole Foods every week?
              </T>
            </View>
          </TintCard>
        </Pressable>
      )}

      <ScrollView contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 12 }} showsVerticalScrollIndicator={false}>
        {events.map((e, i) => (
          <View key={i} style={{ flexDirection: 'row', gap: 12, marginBottom: 14 }}>
            <T size={11} color={colors.muted} style={{ width: 58, paddingTop: 14 }}>{e.time}</T>
            <Card style={{ flex: 1, padding: 12, flexDirection: 'row', gap: 10, alignItems: 'center' }}>
              <IconBox d={e.icon} size={34} iconSize={15} radius={9} />
              <View style={{ flex: 1 }}>
                <T size={13} weight="semibold">{e.title}</T>
                <T size={11} color={e.subColor} style={{ marginTop: 2 }}>{e.sub}</T>
              </View>
            </Card>
          </View>
        ))}
      </ScrollView>
    </Screen>
  );
}
