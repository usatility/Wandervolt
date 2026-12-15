// Wandervolt design tokens, carried over from the prototype.

export const colors = {
  gold: '#FFF3E2',
  muted: '#BAA589',
  black: '#1B1B1B',
  platinum: '#EDEAE3',
  line: 'rgba(186,165,137,0.18)',
  danger: '#E39A8A',
  toast: '#3A3A3A',
  bg: '#1B1B1B',
};

// Gradient stops for expo-linear-gradient (CSS 155deg ≈ top-left → bottom-right).
export const gradients = {
  gold: ['#FFFAF1', '#FFF3E2', '#EEDCBC'] as const,
  goldStops: [0, 0.45, 1] as const,
  card: ['#383838', '#2F2F2F', '#2A2A2A'] as const,
  card2: ['#454545', '#3A3A3A', '#333333'] as const,
  cardStops: [0, 0.55, 1] as const,
  tint: ['rgba(255,243,226,0.16)', 'rgba(255,243,226,0.06)'] as const,
  screen: ['#1F1F1F', '#1B1B1B', '#202020'] as const,
  screenStops: [0, 0.45, 1] as const,
};

export const diag = { start: { x: 0.15, y: 0 }, end: { x: 0.85, y: 1 } };

export const glow = '0 0 14px rgba(255,243,226,0.28)';
export const glowSoft = '0 0 8px rgba(255,243,226,0.18)';

export const fonts = {
  display: 'BigShouldersDisplay_700Bold',
  regular: 'SpaceGrotesk_400Regular',
  medium: 'SpaceGrotesk_500Medium',
  semibold: 'SpaceGrotesk_600SemiBold',
  bold: 'SpaceGrotesk_700Bold',
};
