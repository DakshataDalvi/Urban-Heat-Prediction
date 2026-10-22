import React from 'react';
import { 
  RefreshCw, 
  Thermometer, 
  Droplets, 
  Wind, 
  Sun, 
  CloudSun, 
  Cloud, 
  CloudFog, 
  CloudDrizzle, 
  CloudRain, 
  CloudSnow, 
  CloudLightning, 
  AlertCircle,
  ExternalLink
} from 'lucide-react';
import { useLiveWeather } from '../../context/WeatherContext';
import { getWeatherInterpretation } from '../../services/weatherService';

export const LiveWeatherHeaderBar: React.FC = () => {
  const {
    activeCity,
    setActiveCity,
    activeWeather,
    refreshing,
    connectionStatus,
    lastUpdated,
    refreshWeather,
    error,
  } = useLiveWeather();

  const renderWeatherIcon = (iconKey?: string) => {
    const iconClass = "w-3.5 h-3.5 shrink-0";
    switch (iconKey) {
      case 'sun':             return <Sun className={`${iconClass} text-amber-500`} />;
      case 'sun-dim':         return <Sun className={`${iconClass} text-amber-500`} />;
      case 'cloud':           return <Cloud className={`${iconClass} text-slate-500`} />;
      case 'cloud-fog':       return <CloudFog className={`${iconClass} text-slate-400`} />;
      case 'cloud-drizzle':   return <CloudDrizzle className={`${iconClass} text-sky-500`} />;
      case 'cloud-rain':      return <CloudRain className={`${iconClass} text-sky-600`} />;
      case 'cloud-snow':      return <CloudSnow className={`${iconClass} text-sky-300`} />;
      case 'cloud-lightning': return <CloudLightning className={`${iconClass} text-purple-600`} />;
      case 'cloud-sun':
      default:                return <CloudSun className={`${iconClass} text-[#087F5B]`} />;
    }
  };

  const formattedTime = lastUpdated
    ? lastUpdated.includes('T')
      ? lastUpdated.split('T')[1].slice(0, 5)
      : lastUpdated.slice(0, 5)
    : '—';

  return (
    <div className="bg-[#EEF5F1] border-b border-[#DCE8E3] px-4 sm:px-6 py-2 transition-all">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
        {/* Left: Feed Status & City Switcher */}
        <div className="flex items-center gap-3 flex-wrap">
          {/* Live Status Badge */}
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#DCE8E3] text-[11px] font-bold shadow-2xs">
            {connectionStatus === 'live' ? (
              <>
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#087F5B] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#087F5B]"></span>
                </span>
                <span className="text-[#087F5B] uppercase tracking-wide">Live Weather</span>
              </>
            ) : connectionStatus === 'connecting' ? (
              <>
                <RefreshCw className="w-2.5 h-2.5 text-amber-600 animate-spin" />
                <span className="text-amber-700 uppercase tracking-wide">Connecting...</span>
              </>
            ) : (
              <>
                <span className="h-2 w-2 rounded-full bg-red-500"></span>
                <span className="text-red-700 uppercase tracking-wide">Feed Unavailable</span>
              </>
            )}
          </div>

          {/* City Toggle Buttons */}
          <div className="inline-flex rounded-lg bg-white p-0.5 border border-[#DCE8E3] shadow-2xs">
            <button
              onClick={() => setActiveCity('Mumbai')}
              className={`px-2.5 py-0.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                activeCity === 'Mumbai'
                  ? 'bg-[#087F5B] text-white shadow-xs'
                  : 'text-[#64756F] hover:text-[#16352E]'
              }`}
            >
              Mumbai
            </button>
            <button
              onClick={() => setActiveCity('Pune')}
              className={`px-2.5 py-0.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                activeCity === 'Pune'
                  ? 'bg-[#087F5B] text-white shadow-xs'
                  : 'text-[#64756F] hover:text-[#16352E]'
              }`}
            >
              Pune
            </button>
          </div>

          {/* Source Attribution */}
          <div className="hidden sm:flex items-center gap-1 text-[11px] text-[#64756F]">
            <span>Source:</span>
            <a 
              href="https://open-meteo.com/" 
              target="_blank" 
              rel="noreferrer"
              className="text-[#087F5B] hover:underline font-semibold flex items-center gap-0.5"
            >
              <span>Open-Meteo REST API</span>
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
          </div>
        </div>

        {/* Right: Live Meteorological Metrics Ticker */}
        {activeWeather ? (
          <div className="flex items-center gap-3 sm:gap-4 flex-wrap text-xs text-[#16352E]">
            {/* Air Temperature */}
            <div className="flex items-center gap-1 bg-white px-2.5 py-1 rounded-lg border border-[#DCE8E3] shadow-2xs">
              <Thermometer className="w-3.5 h-3.5 text-[#087F5B]" />
              <span className="text-[11px] text-[#64756F]">Air Temp:</span>
              <span className="font-extrabold font-mono text-[#16352E]">{activeWeather.temperature}°C</span>
            </div>

            {/* Condition */}
            <div className="flex items-center gap-1 bg-white px-2.5 py-1 rounded-lg border border-[#DCE8E3] shadow-2xs">
              {renderWeatherIcon(getWeatherInterpretation(activeWeather.weatherCode).iconKey)}
              <span className="font-semibold text-[#16352E]">{activeWeather.condition}</span>
            </div>

            {/* Relative Humidity */}
            <div className="flex items-center gap-1 bg-white px-2.5 py-1 rounded-lg border border-[#DCE8E3] shadow-2xs">
              <Droplets className="w-3.5 h-3.5 text-sky-600" />
              <span className="text-[11px] text-[#64756F]">Humidity:</span>
              <span className="font-bold font-mono text-[#16352E]">{activeWeather.humidity}%</span>
            </div>

            {/* Wind Speed */}
            <div className="flex items-center gap-1 bg-white px-2.5 py-1 rounded-lg border border-[#DCE8E3] shadow-2xs">
              <Wind className="w-3.5 h-3.5 text-teal-600" />
              <span className="text-[11px] text-[#64756F]">Wind:</span>
              <span className="font-bold font-mono text-[#16352E]">{activeWeather.windSpeed} km/h</span>
            </div>

            {/* Observed Time */}
            <div className="hidden md:flex items-center gap-1 text-[11px] text-[#64756F]">
              <span>Observed:</span>
              <span className="font-mono font-bold text-[#16352E]">{formattedTime}</span>
            </div>

            {/* Manual Refresh Button */}
            <button
              onClick={() => refreshWeather()}
              disabled={refreshing}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white hover:bg-[#DDF5EA] text-[#087F5B] border border-[#DCE8E3] text-xs font-semibold transition-colors disabled:opacity-50 cursor-pointer shadow-2xs"
              title="Fetch latest meteorological observations from Open-Meteo"
            >
              <RefreshCw className={`w-3 h-3 ${refreshing ? 'animate-spin text-[#087F5B]' : ''}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
          </div>
        ) : error ? (
          <div className="flex items-center gap-2 text-xs text-red-600">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate max-w-xs">{error}</span>
            <button
              onClick={() => refreshWeather()}
              className="underline font-semibold hover:text-red-800"
            >
              Retry
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-xs text-[#64756F]">
            <RefreshCw className="w-3 h-3 text-[#087F5B] animate-spin" />
            <span>Fetching live observations...</span>
          </div>
        )}
      </div>
    </div>
  );
};
