import { useEffect, useRef, useState } from 'react';
import { fetchVehicles } from '../api/vehicleApi';
import type { Vehicle } from '../types/vehicle';
import { loadVehicles, saveVehicles } from '../utils/storage';

interface VehiclesState {
  data: Vehicle[] | null;
  loading: boolean;
  refreshing: boolean;
  error: string | null;
  isFromCache: boolean;
}

export function useVehicles() {
  const [state, setState] = useState<VehiclesState>({
    data: null,
    loading: true,
    refreshing: false,
    error: null,
    isFromCache: false,
  });
  const isMounted = useRef(true);

  useEffect(() => {
    return () => {
      isMounted.current = false;
    };
  }, []);

  async function load(isRefresh = false) {
    if (!isMounted.current) return;

    if (isRefresh) {
      setState((prev) => ({ ...prev, refreshing: true, error: null }));
    } else {
      // Load cache immediately for instant display
      const cached = await loadVehicles();
      if (cached && isMounted.current) {
        setState({
          data: cached,
          loading: true,
          refreshing: false,
          error: null,
          isFromCache: true,
        });
      }
    }

    try {
      const fresh = await fetchVehicles();
      if (!isMounted.current) return;
      await saveVehicles(fresh);
      setState({
        data: fresh,
        loading: false,
        refreshing: false,
        error: null,
        isFromCache: false,
      });
    } catch (err) {
      if (!isMounted.current) return;
      const message = err instanceof Error ? err.message : 'Bilinmeyen bir hata oluştu.';
      setState((prev) => ({
        ...prev,
        loading: false,
        refreshing: false,
        // Keep cached data visible if available
        error: prev.data ? null : message,
      }));
    }
  }

  useEffect(() => {
    load(false);
  }, []);

  return {
    ...state,
    refresh: () => load(true),
    retry: () => {
      setState((prev) => ({ ...prev, loading: true, error: null }));
      load(false);
    },
  };
}
