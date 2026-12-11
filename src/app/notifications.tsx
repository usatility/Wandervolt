import { View } from 'react-native';
import { Body, DetailHeader, Icon, IconBox, Row, Screen, T } from '@/components/ui';
import { I } from '@/lib/icons';
import { goTab } from '@/lib/nav';
import { colors } from '@/lib/theme';

const NOTIFS = [
  { icon: I.zap, title: 'Charge complete', sub: 'Whole Foods — Bowery · 12 min ago', go: () => goTab('/charging', '/receipt') },
  { icon: I.sparkles, title: 'New smart suggestion', sub: 'Auto-schedule Wednesday charges? · 1h ago', go: () => goTab('/calendar', '/routine') },
  { icon: I.gift, title: 'New perk unlocked', sub: '15% off at Corner Coffee · yesterday', go: () => goTab('/profile', '/perks') },
  { icon: I.trophy, title: 'Badge earned', sub: 'Road warrior — 500 electric miles · 2 days ago', go: () => goTab('/profile', '/badges') },
];

export default function NotificationsScreen() {
  return (
    <Screen>
      <DetailHeader title="Notifications" />
      <Body style={{ paddingBottom: 16, gap: 10 }}>
        {NOTIFS.map((n) => (
          <Row key={n.title} onPress={n.go}>
            <IconBox d={n.icon} />
            <View style={{ flex: 1 }}>
              <T size={13} weight="semibold">{n.title}</T>
              <T size={11} color={colors.muted} style={{ marginTop: 2 }}>{n.sub}</T>
            </View>
            <Icon d={I.chevR} size={15} color={colors.muted} />
          </Row>
        ))}
      </Body>
    </Screen>
  );
}
