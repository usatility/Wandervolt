import { View } from 'react-native';
import { T } from '@/components/ui';
import type { Coords } from '@/lib/chargers';
import type { Station } from '@/lib/data';
import { colors } from '@/lib/theme';

type Props = { stations: Station[]; selectedId?: string; onSelect: (id: string) => void; center: Coords; located: boolean };

// The native map does not run in the browser preview. Open the app in Expo Go to see it.
export default function ChargerMap({ stations }: Props) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#232323' }}>
      <T size={13} color={colors.muted}>Map shows in Expo Go on your phone · {stations.length} chargers loaded</T>
    </View>
  );
}
