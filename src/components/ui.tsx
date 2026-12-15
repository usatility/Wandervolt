import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import type { ReactNode } from 'react';
import {
  Pressable, ScrollView, StyleSheet, Text, TextInput, View,
  type PressableProps, type StyleProp, type TextInputProps, type TextStyle, type ViewStyle,
} from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import Svg, { Path, Rect } from 'react-native-svg';
import { I } from '@/lib/icons';
import { colors, diag, fonts, glow, gradients } from '@/lib/theme';

/* ---------- Text ---------- */

type Weight = keyof typeof fonts;

export function T({
  children, size = 14, color = colors.platinum, weight = 'regular', style, lines,
}: {
  children: ReactNode; size?: number; color?: string; weight?: Weight; style?: StyleProp<TextStyle>; lines?: number;
}) {
  return (
    <Text numberOfLines={lines} style={[{ fontFamily: fonts[weight], fontSize: size, color }, style]}>
      {children}
    </Text>
  );
}

export const Display = ({ children, size = 28, color = colors.gold, style }: {
  children: ReactNode; size?: number; color?: string; style?: StyleProp<TextStyle>;
}) => <T size={size} color={color} weight="display" style={[{ lineHeight: size * 1.08 }, style]}>{children}</T>;

/* ---------- Icon ---------- */

export function Icon({
  d, size = 18, color = colors.gold, strokeWidth = 2, fill = 'none', stroke,
}: { d: string; size?: number; color?: string; strokeWidth?: number; fill?: string; stroke?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={fill}>
      <Path d={d} stroke={stroke ?? color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" fill={fill} />
    </Svg>
  );
}

/** Wandervolt cell-stack W mark (replaces the old lightning bolt). */
export function Mark({ size = 24, color = colors.gold }: { size?: number; color?: string }) {
  const dim = [[4, 6], [68, 42], [132, 6]];
  const lit = [[12, 24], [20, 42], [28, 60], [36, 78], [44, 96], [52, 78], [60, 60], [76, 60], [84, 78], [92, 96], [100, 78], [108, 60], [116, 42], [124, 24]];
  return (
    <Svg width={size * (150 / 114)} height={size} viewBox="0 0 150 114">
      {dim.map(([x, y]) => <Rect key={`d${x}-${y}`} x={x} y={y} width={14} height={12} rx={3} fill={color} fillOpacity={0.4} />)}
      {lit.map(([x, y]) => <Rect key={`l${x}-${y}`} x={x} y={y} width={14} height={12} rx={3} fill={color} />)}
    </Svg>
  );
}

/* ---------- Surfaces ---------- */


type Kind = 'gold' | 'card' | 'card2' | 'tint';

export function Surface({ kind = 'card', style, children }: { kind?: Kind; style?: StyleProp<ViewStyle>; children?: ReactNode }) {
  const g =
    kind === 'gold' ? { colors: gradients.gold, locations: gradients.goldStops }
    : kind === 'tint' ? { colors: gradients.tint, locations: undefined }
    : { colors: kind === 'card' ? gradients.card : gradients.card2, locations: gradients.cardStops };
  return (
    <LinearGradient colors={g.colors} locations={g.locations} start={diag.start} end={diag.end} style={[{ overflow: 'hidden' }, style]}>
      {kind === 'gold' && (
        <LinearGradient
          pointerEvents="none"
          colors={['transparent', 'rgba(255,255,255,0.45)', 'transparent']}
          locations={[0.28, 0.48, 0.64]}
          start={{ x: 0, y: 0.3 }} end={{ x: 1, y: 0.7 }}
          style={StyleSheet.absoluteFill}
        />
      )}
      {children}
    </LinearGradient>
  );
}

export const Card = ({ style, children }: { style?: StyleProp<ViewStyle>; children?: ReactNode }) => (
  <Surface kind="card" style={[s.card, style]}>{children}</Surface>
);

export const TintCard = ({ style, children }: { style?: StyleProp<ViewStyle>; children?: ReactNode }) => (
  <Surface kind="tint" style={[s.tint, style]}>{children}</Surface>
);

export const IconBox = ({ d, size = 40, iconSize = 18, radius = 10 }: { d: string; size?: number; iconSize?: number; radius?: number }) => (
  <Surface kind="card2" style={{ width: size, height: size, borderRadius: radius, alignItems: 'center', justifyContent: 'center' }}>
    <Icon d={d} size={iconSize} />
  </Surface>
);

/* ---------- Buttons ---------- */

export function PrimaryButton({ label, icon, iconLeft, onPress, disabled }: {
  label: string; icon?: string; iconLeft?: string; onPress: () => void; disabled?: boolean;
}) {
  const fg = disabled ? colors.muted : colors.black;
  return (
    <Pressable onPress={onPress} disabled={disabled} accessibilityRole="button" accessibilityState={{ disabled }}
      style={({ pressed }) => [{ borderRadius: 14, opacity: pressed ? 0.85 : 1, boxShadow: disabled ? undefined : glow }]}>
      <Surface kind={disabled ? 'card' : 'gold'} style={s.primary}>
        {iconLeft ? <Icon d={iconLeft} size={16} color={fg} /> : null}
        <T size={15} weight="semibold" color={fg}>{label}</T>
        {icon ? <Icon d={icon} size={18} color={fg} /> : null}
      </Surface>
    </Pressable>
  );
}

export const Footer = ({ children }: { children: ReactNode }) => (
  <View style={{ paddingHorizontal: 20, paddingTop: 12, paddingBottom: 16 }}>{children}</View>
);

export function SquareButton({ icon, onPress, label, children }: { icon: string; onPress: () => void; label: string; children?: ReactNode }) {
  return (
    <Pressable onPress={onPress} accessibilityLabel={label} accessibilityRole="button" hitSlop={4}>
      <Surface kind="card2" style={s.square}>
        <Icon d={icon} size={18} />
        {children}
      </Surface>
    </Pressable>
  );
}

export function Chip({ label, on, onPress, icon, style }: { label: string; on: boolean; onPress: () => void; icon?: string; style?: StyleProp<ViewStyle> }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityState={{ selected: on }} style={style}>
      <Surface kind={on ? 'tint' : 'card'} style={[s.chip, { borderColor: on ? colors.gold : colors.line }]}>
        {icon ? <Icon d={icon} size={16} color={on ? colors.gold : colors.muted} /> : null}
        <T size={13} weight="medium" color={on ? colors.gold : icon ? colors.platinum : colors.muted}>{label}</T>
      </Surface>
    </Pressable>
  );
}

export function Row({ onPress, children, style }: PressableProps & { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" style={({ pressed }) => ({ opacity: pressed ? 0.85 : 1 })}>
      <Card style={[{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 }, style]}>{children}</Card>
    </Pressable>
  );
}

/* ---------- Inputs ---------- */

export const Label = ({ children }: { children: ReactNode }) => (
  <T size={12} weight="medium" color={colors.muted} style={{ marginBottom: 8 }}>{children}</T>
);

export function Field(props: TextInputProps) {
  return (
    <Surface kind="card" style={[s.field, props.style]}>
      <TextInput placeholderTextColor="rgba(186,165,137,0.6)" selectionColor={colors.gold} {...props}
        style={{ color: colors.platinum, fontSize: 16, fontFamily: fonts.regular, paddingHorizontal: 16, paddingVertical: 14 }} />
    </Surface>
  );
}

/* ---------- Layout ---------- */

export function Screen({ children, edges = ['top', 'bottom'] }: { children: ReactNode; edges?: Edge[] }) {
  return (
    <LinearGradient colors={gradients.screen} locations={gradients.screenStops} start={diag.start} end={diag.end} style={{ flex: 1 }}>
      <SafeAreaView edges={edges} style={{ flex: 1 }}>{children}</SafeAreaView>
    </LinearGradient>
  );
}

/** Header for pushed screens: back chevron, centered title. */
export function DetailHeader({ title }: { title: string }) {
  return (
    <View style={s.detailHeader}>
      <Pressable onPress={() => router.back()} accessibilityLabel="Back" accessibilityRole="button" style={s.backBtn}>
        <Icon d={I.chevL} size={22} color={colors.platinum} />
      </Pressable>
      <Display size={20}>{title}</Display>
      <View style={{ width: 44 }} />
    </View>
  );
}

/** Header for tab screens: big title, subtitle, optional action. */
export function TabHeader({ title, sub, right }: { title: string; sub?: string; right?: ReactNode }) {
  return (
    <View style={{ paddingHorizontal: 24, paddingTop: 20, paddingBottom: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
      <View style={{ flex: 1 }}>
        <Display size={28}>{title}</Display>
        {sub ? <T size={13} color={colors.muted} style={{ marginTop: 2 }}>{sub}</T> : null}
      </View>
      {right}
    </View>
  );
}

export const Body = ({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) => (
  <ScrollView style={{ flex: 1 }} contentContainerStyle={[{ paddingHorizontal: 24, paddingTop: 4, paddingBottom: 12 }, style]} showsVerticalScrollIndicator={false}>
    {children}
  </ScrollView>
);

export const SectionTitle = ({ children }: { children: ReactNode }) => (
  <T size={13} weight="semibold" style={{ marginBottom: 10 }}>{children}</T>
);

export const BackLink = () => (
  <Pressable onPress={() => router.back()} accessibilityRole="button" style={{ alignSelf: 'flex-start', minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 12 }}>
    <Icon d={I.chevL} size={18} color={colors.muted} />
    <T size={14} color={colors.muted}>Back</T>
  </Pressable>
);

export const s = StyleSheet.create({
  card: { borderRadius: 14, borderWidth: 1, borderColor: colors.line },
  tint: { borderRadius: 14, borderWidth: 1, borderColor: colors.muted, boxShadow: 'inset 0 1px 0 rgba(255,243,226,0.4)' },
  primary: { minHeight: 52, padding: 16, borderRadius: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  square: { width: 44, height: 44, borderRadius: 12, borderWidth: 1, borderColor: colors.line, alignItems: 'center', justifyContent: 'center' },
  chip: { minHeight: 44, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 10, borderWidth: 1, flexDirection: 'row', alignItems: 'center', gap: 8 },
  field: { borderRadius: 12, borderWidth: 1, borderColor: colors.line },
  detailHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 12, paddingTop: 12, paddingBottom: 8 },
  backBtn: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  divider: { borderBottomWidth: 1, borderBottomColor: colors.line },
});
