import React, { useEffect } from 'react';
import { 
  CloudSun, 
  Sun, 
  SunDim, 
  Cloud, 
  CloudFog, 
  CloudDrizzle, 
  CloudRain, 
  CloudSnow, 
  CloudLightning, 
  RefreshCw, 
  Wind, 
  Droplets, 
  Thermometer, 
  AlertCircle, 
  Radio, 
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import { getWeatherInterpretation } from '../../services/weatherService';
import { useLiveWeather } from '../../context/WeatherContext';
import { GlassCard } from './GlassCard';

interface LiveWeatherCardProps {
  initialCity?: 'Mumbai' | 'Pune';
  compact?: boolean;
  className?: string;
  onCityChange?: (city: 'Mumbai' | 'Pune') => void;
}

export const LiveWeatherCard: React.FC<LiveWeatherCardProps> = ({
  initialCity,
  compact = false,
  className = '',
  onCityChange,
}) => {
  const {
    activeCity,
    setActiveCity,
    mumbaiWeather,
    puneWeather,
    loading,
    refreshing,
    error,
    connectionStatus,
    refreshWeather,
  } = useLiveWeather();

  // If initialCity was explicitly passed on mount and differs, sync it
  useEffect(() => {
    if (initialCity && initialCity !== activeCity) {
      setActiveCity(initialCity);
    }
  }, [initialCity]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleCitySelect = (newCity: 'Mumbai' | 'Pune') => {
    if (newCity === activeCity) return;
    setActiveCity(newCity);
    if (onCityChange) onCityChange(newCity);
  };

  const weather = activeCity === 'Pune' ? puneWeather : mumbaiWeather;

  const renderWeatherIcon = (iconKey?: string) => {
    const iconProps = { className: 'w-6 h-6 text-[#087F5B]' };
    switch (iconKey) {
      case 'sun':             return <Sun {...iconProps} className="w-6 h-6 text-amber-500 animate-spin-slow" />;
      case 'sun-dim':         return <SunDim {...iconProps} className="w-6 h-6 text-amber-500" />;
      case 'cloud':           return <Cloud {...iconProps} className="w-6 h-6 text-slate-500" />;
      case 'cloud-fog':       return <CloudFog {...iconProps} className="w-6 h-6 text-slate-400" />;
      case 'cloud-drizzle':   return <CloudDrizzle {...iconProps} className="w-6 h-6 text-sky-500" />;
      case 'cloud-rain':      return <CloudRain {...iconProps} className="w-6 h-6 text-sky-600" />;
      case 'cloud-snow':      return <CloudSnow {...iconProps} className="w-6 h-6 text-sky-300" />;
      case 'cloud-lightning': return <CloudLightning {...iconProps} className="w-6 h-6 text-purple-600" />;
      case 'cloud-sun':
      default:                return <CloudSun {...iconProps} className="w-6 h-6 text-[#087F5B]" />;
    }
  };

  return (
    <GlassCard elevated className={`space-y-3.5 border-[#087F5B]/20 relative overflow-hidden ${compact ? 'p-3 text-xs' : ''} ${className}`}>
      {/* Top Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-[#EEF5F1] pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-[#DDF5EA] text-[#087F5B] relative flex items-center justify-center">
            <Radio className="w-4 h-4 text-[#087F5B] animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-extrabold text-[#16352E] uppercase tracking-wide">Live Weather</h3>
              {connectionStatus === 'live' ? (
                <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-[#DDF5EA] text-[#087F5B] border border-[#087F5B]/30 uppercase flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#087F5B] animate-pulse"></span>
                  LIVE (Open-Meteo)
                </span>
              ) : connectionStatus === 'connecting' ? (
                <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-50 text-amber-700 border border-amber-300 uppercase flex items-center gap-1">
                  <RefreshCw className="w-2.5 h-2.5 animate-spin" />
                  CONNECTING...
                </span>
              ) : (
                <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-red-50 text-red-700 border border-red-300 uppercase">
                  UNAVAILABLE
                </span>
              )}
            </div>
            <p className="text-[11px] text-[#64756F]">
              2-meter atmospheric ambient observation · Distinct from satellite LST
            </p>
          </div>
        </div>

        {/* City Toggle & Refresh Button */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <div className="flex items-center bg-[#EEF5F1] rounded-lg p-0.5 border border-[#DCE8E3]">
            <button
              onClick={() => handleCitySelect('Mumbai')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                activeCity === 'Mumbai'
                  ? 'bg-white text-[#087F5B] shadow-xs'
                  : 'text-[#64756F] hover:text-[#16352E]'
              }`}
            >
              Mumbai
            </button>
            <button
              onClick={() => handleCitySelect('Pune')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                activeCity === 'Pune'
                  ? 'bg-white text-[#087F5B] shadow-xs'
                  : 'text-[#64756F] hover:text-[#16352E]'
              }`}
            >
              Pune
            </button>
          </div>

          <button
            onClick={() => refreshWeather(activeCity)}
            disabled={loading || refreshing}
            className="p-1.5 rounded-lg bg-[#EEF5F1] hover:bg-[#DDF5EA] text-[#64756F] hover:text-[#087F5B] border border-[#DCE8E3] transition-colors disabled:opacity-50 cursor-pointer"
            title="Refresh weather data now from Open-Meteo"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin text-[#087F5B]' : ''}`} />
          </button>
        </div>
      </div>

      {/* Content State Handling */}
      {loading && !weather ? (
        <div className="py-6 flex flex-col items-center justify-center gap-2 text-xs text-[#64756F]">
          <RefreshCw className="w-5 h-5 text-[#087F5B] animate-spin" />
          <span>Connecting to Open-Meteo meteorological feed for {activeCity}...</span>
        </div>
      ) : error && !weather ? (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-xs space-y-2">
          <div className="flex items-center gap-2 text-red-700 font-bold">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>Weather Feed Error</span>
          </div>
          <p className="text-red-600 text-[11px] leading-relaxed">{error}</p>
          <button
            onClick={() => refreshWeather(activeCity)}
            className="mt-1 px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer"
          >
            Retry Connection
          </button>
        </div>
      ) : weather ? (
        <div className="space-y-3">
          {/* Main Weather Metric Display */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {/* Air Temperature */}
            <div className="p-3 rounded-xl bg-[#F5F8F6] border border-[#DCE8E3] flex flex-col justify-between">
              <div className="flex items-center justify-between text-[#64756F]">
                <span className="text-[10px] font-bold uppercase tracking-wider">Air Temp</span>
                <Thermometer className="w-3.5 h-3.5 text-[#087F5B]" />
              </div>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-2xl font-extrabold text-[#16352E] font-mono">{weather.temperature}</span>
                <span className="text-xs font-bold text-[#64756F]">°C</span>
              </div>
              <span className="text-[10px] text-[#64756F] mt-0.5">2m ambient reading</span>
            </div>

            {/* Weather Condition */}
            <div className="p-3 rounded-xl bg-[#F5F8F6] border border-[#DCE8E3] flex flex-col justify-between">
              <div className="flex items-center justify-between text-[#64756F]">
                <span className="text-[10px] font-bold uppercase tracking-wider">Condition</span>
                {renderWeatherIcon(getWeatherInterpretation(weather.weatherCode).iconKey)}
              </div>
              <div className="mt-1">
                <span className="text-sm font-bold text-[#16352E] block truncate">{weather.condition}</span>
              </div>
              <span className="text-[10px] text-[#64756F] mt-0.5 font-mono">WMO code {weather.weatherCode}</span>
            </div>

            {/* Relative Humidity */}
            <div className="p-3 rounded-xl bg-[#F5F8F6] border border-[#DCE8E3] flex flex-col justify-between">
              <div className="flex items-center justify-between text-[#64756F]">
                <span className="text-[10px] font-bold uppercase tracking-wider">Humidity</span>
                <Droplets className="w-3.5 h-3.5 text-sky-600" />
              </div>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-2xl font-extrabold text-[#16352E] font-mono">{weather.humidity}</span>
                <span className="text-xs font-bold text-[#64756F]">%</span>
              </div>
              <span className="text-[10px] text-[#64756F] mt-0.5">Relative moisture</span>
            </div>

            {/* Wind Speed */}
            <div className="p-3 rounded-xl bg-[#F5F8F6] border border-[#DCE8E3] flex flex-col justify-between">
              <div className="flex items-center justify-between text-[#64756F]">
                <span className="text-[10px] font-bold uppercase tracking-wider">Wind Speed</span>
                <Wind className="w-3.5 h-3.5 text-teal-600" />
              </div>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-2xl font-extrabold text-[#16352E] font-mono">{weather.windSpeed}</span>
                <span className="text-xs font-bold text-[#64756F]">km/h</span>
              </div>
              <span className="text-[10px] text-[#64756F] mt-0.5">10m anemometer</span>
            </div>
          </div>

          {/* Scientific Separation & Attribution Footer */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-2.5 rounded-xl bg-[#EEF5F1]/80 border border-[#DCE8E3] text-[11px] text-[#64756F]">
            <div className="flex items-start sm:items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#087F5B] shrink-0 mt-0.5 sm:mt-0" />
              <span>
                <strong>Distinction:</strong> Atmospheric air temperature (meteorological) ≠ Land Surface Temperature (radiometric satellite skin LST).
              </span>
            </div>
            <div className="flex items-center gap-3 shrink-0 text-[10px]">
              <span>Observed: <strong className="font-mono text-[#16352E]">{weather.timestamp.replace('T', ' ')}</strong></span>
              <span>•</span>
              <a 
                href="https://open-meteo.com/" 
                target="_blank" 
                rel="noreferrer"
                className="text-[#087F5B] hover:underline font-semibold flex items-center gap-0.5"
              >
                <span>Open-Meteo</span>
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </GlassCard>
  );
};
