import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Vehicle } from '../types/vehicle';

const CACHE_KEY = '@vehicle_cache';

export async function saveVehicles(vehicles: Vehicle[]): Promise<void> {
  try {
    await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(vehicles));
  } catch {
    // Cache write failure is non-critical
  }
}

export async function loadVehicles(): Promise<Vehicle[] | null> {
  try {
    const raw = await AsyncStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Vehicle[];
  } catch {
    return null;
  }
}
