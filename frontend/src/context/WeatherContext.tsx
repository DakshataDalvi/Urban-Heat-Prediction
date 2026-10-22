import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import type { ReactNode } from 'react';
import { fetchLiveWeather, type LiveWeatherData } from '../services/weatherService';
import { useFilters } from './FilterContext';

export type ConnectionStatus = 'live' | 'connecting' | 'error';

interface WeatherContextType {
  activeCity: 'Mumbai' | 'Pune';
  setActiveCity: (city: 'Mumbai' | 'Pune') => void;
  activeWeather: LiveWeatherData | null;
  mumbaiWeather: LiveWeatherData | null;
  puneWeather: LiveWeatherData | null;
  loading: boolean;
  refreshing: boolean;
  error: string | null;
  connectionStatus: ConnectionStatus;
  lastUpdated: string | null;
  refreshWeather: (targetCity?: 'Mumbai' | 'Pune') => Promise<void>;
}

const WeatherContext = createContext<WeatherContextType | undefined>(undefined);

export const WeatherProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { filters } = useFilters();
  const [activeCity, setActiveCity] = useState<'Mumbai' | 'Pune'>('Mumbai');
  const [mumbaiWeather, setMumbaiWeather] = useState<LiveWeatherData | null>(null);
  const [puneWeather, setPuneWeather] = useState<LiveWeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  // Sync activeCity with global filter when user selects Mumbai or Pune
  useEffect(() => {
    if (filters.city === 'Mumbai' && activeCity !== 'Mumbai') {
      setActiveCity('Mumbai');
    } else if (filters.city === 'Pune' && activeCity !== 'Pune') {
      setActiveCity('Pune');
    }
  }, [filters.city, activeCity]);

  // Core fetch function
  const fetchCityData = useCallback(async (city: 'Mumbai' | 'Pune', isManualRefresh = false) => {
    if (isManualRefresh) setRefreshing(true);
    else setLoading(true);
    setError(null);

    try {
      const data = await fetchLiveWeather(city);
      if (city === 'Mumbai') setMumbaiWeather(data);
      else setPuneWeather(data);
      setLastUpdated(data.timestamp);
    } catch (err: any) {
      console.warn(`Weather fetch failed for ${city}:`, err);
      setError(err.message || `Failed to fetch live weather for ${city}`);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  // Fetch both cities on mount
  useEffect(() => {
    let isMounted = true;
    const init = async () => {
      setLoading(true);
      setError(null);
      try {
        const [m, p] = await Promise.allSettled([
          fetchLiveWeather('Mumbai'),
          fetchLiveWeather('Pune'),
        ]);

        if (!isMounted) return;

        if (m.status === 'fulfilled') {
          setMumbaiWeather(m.value);
          setLastUpdated(m.value.timestamp);
        }
        if (p.status === 'fulfilled') {
          setPuneWeather(p.value);
          if (m.status !== 'fulfilled') setLastUpdated(p.value.timestamp);
        }

        if (m.status === 'rejected' && p.status === 'rejected') {
          setError('Unable to connect to Open-Meteo meteorological API.');
        }
      } catch (err: any) {
        if (isMounted) setError(err.message || 'Weather service unavailable');
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    init();
    return () => { isMounted = false; };
  }, []);

  // Auto-refresh active city weather every 5 minutes (300,000 ms)
  useEffect(() => {
    const timer = setInterval(() => {
      fetchCityData(activeCity, true);
    }, 5 * 60 * 1000);
    return () => clearInterval(timer);
  }, [activeCity, fetchCityData]);

  const refreshWeather = useCallback(async (targetCity?: 'Mumbai' | 'Pune') => {
    const cityToFetch = targetCity || activeCity;
    await fetchCityData(cityToFetch, true);
  }, [activeCity, fetchCityData]);

  const activeWeather = useMemo(() => {
    return activeCity === 'Pune' ? puneWeather : mumbaiWeather;
  }, [activeCity, puneWeather, mumbaiWeather]);

  const connectionStatus: ConnectionStatus = useMemo(() => {
    if (loading && !activeWeather) return 'connecting';
    if (error && !activeWeather) return 'error';
    if (activeWeather) return 'live';
    return 'error';
  }, [loading, error, activeWeather]);

  return (
    <WeatherContext.Provider
      value={{
        activeCity,
        setActiveCity,
        activeWeather,
        mumbaiWeather,
        puneWeather,
        loading,
        refreshing,
        error,
        connectionStatus,
        lastUpdated,
        refreshWeather,
      }}
    >
      {children}
    </WeatherContext.Provider>
  );
};

export const useLiveWeather = (): WeatherContextType => {
  const context = useContext(WeatherContext);
  if (!context) throw new Error('useLiveWeather must be used within a WeatherProvider');
  return context;
};
