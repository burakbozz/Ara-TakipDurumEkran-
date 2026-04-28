import { router } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Vehicle } from '../types/vehicle';
import { StatusBadge } from './StatusBadge';

interface Props {
  vehicle: Vehicle;
}

export function VehicleCard({ vehicle }: Props) {
  const { id, brand, model, plate, year, mileage, lastServiceDate, status, imageColor } = vehicle;

  const formattedDate = new Date(lastServiceDate).toLocaleDateString('tr-TR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={() => router.push(`/vehicle/${id}` as never)}
      android_ripple={{ color: '#00000010', borderless: false }}
    >
      <View style={[styles.colorBlock, { backgroundColor: imageColor }]}>
        <Text style={styles.brandInitial}>{brand[0]}</Text>
      </View>
      <View style={styles.info}>
        <View style={styles.titleRow}>
          <Text style={styles.title} numberOfLines={1}>
            {brand} {model}
          </Text>
          <StatusBadge status={status} />
        </View>
        <Text style={styles.plate}>{plate}</Text>
        <View style={styles.metaRow}>
          <Text style={styles.meta}>{year} • {mileage.toLocaleString('tr-TR')} km</Text>
          <Text style={styles.meta}>Servis: {formattedDate}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    gap: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  cardPressed: {
    opacity: 0.85,
  },
  colorBlock: {
    width: 72,
    height: 72,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandInitial: {
    fontSize: 28,
    fontWeight: '800',
    color: 'rgba(255,255,255,0.9)',
  },
  info: {
    flex: 1,
    gap: 6,
    justifyContent: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E293B',
    flex: 1,
  },
  plate: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  meta: {
    fontSize: 11,
    color: '#94A3B8',
  },
});
