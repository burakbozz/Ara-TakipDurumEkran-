import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import type { Vehicle, VehicleStatus } from '../types/vehicle';

const COUNTERS: { status: VehicleStatus; label: string; color: string; bg: string; icon: string }[] = [
  { status: 'active', label: 'Aktif', color: '#15803D', bg: '#DCFCE7', icon: '✓' },
  { status: 'maintenance', label: 'Bakımda', color: '#A16207', bg: '#FEF9C3', icon: '⚙' },
  { status: 'broken', label: 'Arızalı', color: '#B91C1C', bg: '#FEE2E2', icon: '!' },
];

function SkeletonCounter() {
  const opacity = useSharedValue(1);
  React.useEffect(() => {
    opacity.value = withRepeat(
      withSequence(withTiming(0.35, { duration: 750 }), withTiming(1, { duration: 750 })),
      -1,
      false,
    );
  }, [opacity]);
  const style = useAnimatedStyle(() => ({ opacity: opacity.value }));

  return (
    <Animated.View style={[styles.counterCard, { backgroundColor: '#F1F5F9' }, style]}>
      <View style={[styles.counterIcon, { backgroundColor: '#E2E8F0' }]} />
      <View style={[styles.skeletonNum, { backgroundColor: '#E2E8F0' }]} />
      <View style={[styles.skeletonLabel, { backgroundColor: '#E2E8F0' }]} />
    </Animated.View>
  );
}

interface Props {
  vehicles: Vehicle[] | null;
  loading: boolean;
}

export function SummaryCounters({ vehicles, loading }: Props) {
  if (loading || !vehicles) {
    return (
      <View style={styles.row}>
        {COUNTERS.map((c) => (
          <SkeletonCounter key={c.status} />
        ))}
      </View>
    );
  }

  const counts = vehicles.reduce<Record<VehicleStatus, number>>(
    (acc, v) => {
      acc[v.status] = (acc[v.status] || 0) + 1;
      return acc;
    },
    { active: 0, maintenance: 0, broken: 0 },
  );

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
    >
      {COUNTERS.map(({ status, label, color, bg, icon }) => (
        <View key={status} style={[styles.counterCard, { backgroundColor: bg }]}>
          <View style={[styles.counterIcon, { backgroundColor: color }]}>
            <Text style={styles.iconText}>{icon}</Text>
          </View>
          <Text style={[styles.counterNum, { color }]}>{counts[status]}</Text>
          <Text style={[styles.counterLabel, { color }]}>{label}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 12,
    marginBottom: 16,
  },
  scrollContent: {
    paddingHorizontal: 16,
    gap: 12,
    marginBottom: 16,
  },
  counterCard: {
    flex: 1,
    minWidth: 100,
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
    gap: 6,
  },
  counterIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '800',
  },
  counterNum: {
    fontSize: 26,
    fontWeight: '800',
  },
  counterLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  skeletonNum: {
    width: 30,
    height: 26,
    borderRadius: 6,
  },
  skeletonLabel: {
    width: 50,
    height: 12,
    borderRadius: 4,
  },
});
