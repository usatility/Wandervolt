import { router } from 'expo-router';
import { ScrollView, View } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';
import { Card, Display, Icon, PrimaryButton, Screen, T, TabHeader, TintCard } from '@/components/ui';
import { I } from '@/lib/icons';
import { colors } from '@/lib/theme';

// TODO: drive these numbers from a real charging session.
const PCT = 0.68;
const R = 86;
const CIRC = 2 * Math.PI * R;

export default function ChargingTab() {
  return (
    <Screen edges={['top']}>
      <TabHeader title="Charging" sub="Whole Foods — Bowery, Stall 4" />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 8 }} showsVerticalScrollIndicator={false}>
        <View style={{ alignItems: 'center', paddingHorizontal: 24, paddingTop: 4, paddingBottom: 18 }}>
          <View style={{ width: 200, height: 200 }}>
            <Svg width={200} height={200} viewBox="0 0 200 200">
              <Defs>
                <LinearGradient id="arc" x1="0" y1="0" x2="1" y2="1">
                  <Stop offset="0" stopColor="#FFFAF1" />
                  <Stop offset="1" stopColor={colors.muted} />
                </LinearGradient>
              </Defs>
              <Circle cx={100} cy={100} r={R} fill="none" stroke={colors.line} strokeWidth={12} />
              <Circle cx={100} cy={100} r={R} fill="none" stroke="url(#arc)" strokeWidth={12}
                strokeDasharray={`${CIRC}`} strokeDashoffset={CIRC * (1 - PCT)} strokeLinecap="round" transform="rotate(-90 100 100)" />
            </Svg>
            <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' }}>
              <Icon d={I.battery} size={20} />
              <Display size={42} style={{ marginTop: 4 }}>{Math.round(PCT * 100)}%</Display>
              <T size={12} color={colors.muted}>Ready in 12 min</T>
            </View>
          </View>
        </View>

        <TintCard style={{ marginHorizontal: 24, marginBottom: 12, padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <View>
            <T size={12} color={colors.muted}>This session saved you</T>
            <Display size={26}>$11.40</Display>
          </View>
          <Icon d={I.dollar} size={28} />
        </TintCard>

        <View style={{ paddingHorizontal: 24, flexDirection: 'row', gap: 10 }}>
          <Card style={{ flex: 1, padding: 14 }}>
            <Icon d={I.clock} size={16} />
            <T size={12} color={colors.muted} style={{ marginTop: 8 }}>Time left</T>
            <T size={16} weight="semibold">12 min</T>
          </Card>
          <Card style={{ flex: 1, padding: 14 }}>
            <Icon d={I.cart} size={16} />
            <T size={12} color={colors.muted} style={{ marginTop: 8 }}>Errand</T>
            <T size={16} weight="semibold">Grocery run</T>
          </Card>
        </View>
      </ScrollView>
      <View style={{ paddingHorizontal: 24, paddingTop: 8, paddingBottom: 16, gap: 6 }}>
        <PrimaryButton label="Finish charging" onPress={() => router.push('/receipt')} />
        <T size={11} color={colors.muted} style={{ textAlign: 'center', marginTop: 4 }}>We'll notify you 5 minutes before it's done</T>
      </View>
    </Screen>
  );
}
