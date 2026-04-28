import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { fetchVehicleById } from '../../src/api/vehicleApi';
import { StatusBadge } from '../../src/components/StatusBadge';
import type { Vehicle } from '../../src/types/vehicle';

type InfoRowProps = { label: string; value: string };
function InfoRow({ label, value }: InfoRowProps) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

export default function VehicleDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    fetchVehicleById(id)
      .then(setVehicle)
      .catch((err) => setError(err instanceof Error ? err.message : 'Hata oluştu.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <SafeAreaView style={[styles.safe, styles.centered]}>
        <ActivityIndicator size="large" color="#6366F1" />
      </SafeAreaView>
    );
  }

  if (error || !vehicle) {
    return (
      <SafeAreaView style={[styles.safe, styles.centered]}>
        <Text style={styles.errorTitle}>Araç yüklenemedi</Text>
        <Text style={styles.errorMsg}>{error}</Text>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Geri Dön</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  const formattedDate = new Date(vehicle.lastServiceDate).toLocaleDateString('tr-TR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.topBar}>
          <Pressable style={styles.backBtn} onPress={() => router.back()}>
            <Text style={styles.backIcon}>‹</Text>
          </Pressable>
          <Text style={styles.topTitle}>Araç Detayı</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Hero block with entrance animation */}
        <Animated.View
          entering={FadeInDown.duration(400).springify()}
          style={[styles.heroBlock, { backgroundColor: vehicle.imageColor }]}
        >
          <Text style={styles.heroBrand}>{vehicle.brand}</Text>
          <Text style={styles.heroModel}>{vehicle.model}</Text>
        </Animated.View>

        <Animated.View entering={FadeInUp.delay(100).duration(400)} style={styles.content}>
          {/* Status */}
          <View style={styles.statusRow}>
            <StatusBadge status={vehicle.status} size="md" />
          </View>

          {/* Main info card */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Araç Bilgileri</Text>
            <InfoRow label="Plaka" value={vehicle.plate} />
            <InfoRow label="Marka / Model" value={`${vehicle.brand} ${vehicle.model}`} />
            <InfoRow label="Yıl" value={String(vehicle.year)} />
            <InfoRow label="Kilometre" value={`${vehicle.mileage.toLocaleString('tr-TR')} km`} />
            <InfoRow label="Son Servis" value={formattedDate} />
          </View>

          {/* Driver & location */}
          {(vehicle.driver || vehicle.location) && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Operasyonel Bilgiler</Text>
              {vehicle.driver && <InfoRow label="Sürücü" value={vehicle.driver} />}
              {vehicle.location && <InfoRow label="Konum" value={vehicle.location} />}
            </View>
          )}
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  centered: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  backIcon: {
    fontSize: 24,
    color: '#1E293B',
    lineHeight: 28,
    fontWeight: '600',
  },
  topTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1E293B',
  },
  heroBlock: {
    marginHorizontal: 16,
    borderRadius: 24,
    paddingVertical: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroBrand: {
    fontSize: 32,
    fontWeight: '800',
    color: 'rgba(255,255,255,0.95)',
    letterSpacing: -0.5,
  },
  heroModel: {
    fontSize: 18,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
  content: {
    padding: 16,
    gap: 16,
  },
  statusRow: {
    flexDirection: 'row',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    gap: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#94A3B8',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 8,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#F1F5F9',
  },
  infoLabel: {
    fontSize: 14,
    color: '#64748B',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1E293B',
  },
  errorMsg: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
  },
  backButton: {
    backgroundColor: '#6366F1',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 8,
  },
  backButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
});
