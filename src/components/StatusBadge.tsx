import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { VehicleStatus } from '../types/vehicle';

const CONFIG: Record<VehicleStatus, { label: string; bg: string; text: string; dot: string }> = {
  active: { label: 'Aktif', bg: '#DCFCE7', text: '#15803D', dot: '#22C55E' },
  maintenance: { label: 'Bakımda', bg: '#FEF9C3', text: '#A16207', dot: '#F59E0B' },
  broken: { label: 'Arızalı', bg: '#FEE2E2', text: '#B91C1C', dot: '#EF4444' },
};

interface Props {
  status: VehicleStatus;
  size?: 'sm' | 'md';
}

export function StatusBadge({ status, size = 'sm' }: Props) {
  const { label, bg, text, dot } = CONFIG[status];
  const isLarge = size === 'md';

  return (
    <View style={[styles.badge, { backgroundColor: bg }, isLarge && styles.badgeLarge]}>
      <View style={[styles.dot, { backgroundColor: dot }, isLarge && styles.dotLarge]} />
      <Text style={[styles.label, { color: text }, isLarge && styles.labelLarge]}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 99,
    gap: 4,
  },
  badgeLarge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  dotLarge: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
  },
  labelLarge: {
    fontSize: 15,
  },
});
