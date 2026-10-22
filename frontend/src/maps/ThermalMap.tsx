import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
import type { LatLngBounds } from 'leaflet';
import L from 'leaflet';
import { AlertTriangle } from 'lucide-react';
import type { ThermalPoint } from '../types/data';

interface ThermalMapProps {
  points: ThermalPoint[];
  selectedPoint: ThermalPoint | null;
  onSelectPoint: (point: ThermalPoint) => void;
  center?: [number, number];
  zoom?: number;
}

/** Ensures Leaflet correctly measures its container dimensions and reloads tiles */
const MapResizeHandler: React.FC = () => {
  const map = useMap();

  useEffect(() => {
    map.invalidateSize();
    const raf = requestAnimationFrame(() => map.invalidateSize());
    const t1 = setTimeout(() => map.invalidateSize(), 150);
    const t2 = setTimeout(() => map.invalidateSize(), 500);

    const onWindowResize = () => map.invalidateSize();
    window.addEventListener('resize', onWindowResize);

    const container = map.getContainer();
    let resizeObserver: ResizeObserver | null = null;
    if (container && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        map.invalidateSize();
      });
      resizeObserver.observe(container);
    }

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener('resize', onWindowResize);
      if (resizeObserver) resizeObserver.disconnect();
    };
  }, [map]);

  return null;
};

/** Tracks tile loading events and triggers error/fallback states */
const TileLifecycleTracker: React.FC<{
  onLoading: (isLoading: boolean) => void;
  onTileError: () => void;
}> = ({ onLoading, onTileError }) => {
  const map = useMap();

  useEffect(() => {
    let errorCount = 0;
    const handleTileStart = () => onLoading(true);
    const handleTileEnd = () => onLoading(false);
    const handleTileError = () => {
      errorCount++;
      if (errorCount >= 3) {
        onTileError();
      }
    };

    map.on('tileloadstart', handleTileStart);
    map.on('load', handleTileEnd);
    map.on('tileerror', handleTileError);

    const timer = setTimeout(() => {
      onLoading(false);
    }, 1500);

    return () => {
      clearTimeout(timer);
      map.off('tileloadstart', handleTileStart);
      map.off('load', handleTileEnd);
      map.off('tileerror', handleTileError);
    };
  }, [map, onLoading, onTileError]);

  return null;
};

/** Automatically fits the map to all visible points with safe dimension validation */
const MapFitBounds: React.FC<{ points: ThermalPoint[]; center: [number, number]; zoom: number }> = ({
  points,
  center,
  zoom,
}) => {
  const map = useMap();

  useEffect(() => {
    map.invalidateSize();
    if (points.length === 0) {
      map.setView(center, zoom, { animate: false });
      return;
    }
    const lats = points.map(p => p.lat);
    const lngs = points.map(p => p.lng);
    const bounds: LatLngBounds = L.latLngBounds(
      [Math.min(...lats), Math.min(...lngs)],
      [Math.max(...lats), Math.max(...lngs)]
    );
    map.fitBounds(bounds, { padding: [30, 30], maxZoom: 12, animate: false });
  }, [points, center, zoom, map]);

  return null;
};

const getColor = (severity: string) => {
  switch (severity) {
    case 'High':     return '#EF4444'; // red
    case 'Moderate': return '#F59E0B'; // amber
    case 'Low':      return '#087F5B'; // forest green
    default:         return '#0F9F92';
  }
};

const getPriorityBadgeStyle = (priority?: string) => {
  switch (priority) {
    case 'Very High': return 'bg-red-100 text-red-700';
    case 'High':      return 'bg-orange-100 text-orange-700';
    case 'Medium':    return 'bg-amber-100 text-amber-700';
    case 'Low':       return 'bg-green-100 text-green-700';
    default:          return 'bg-gray-100 text-gray-600';
  }
};

export const ThermalMap: React.FC<ThermalMapProps> = ({
  points,
  selectedPoint,
  onSelectPoint,
  center = [18.8, 73.3],
  zoom = 9,
}) => {
  const [isLoadingTiles, setIsLoadingTiles] = useState(true);
  const [hasTileError, setHasTileError] = useState(false);
  const [useOsmFallback, setUseOsmFallback] = useState(false);

  // Safely check CARTO API key (omit query param completely if empty/undefined)
  const rawKey = import.meta.env.VITE_CARTO_API_KEY;
  const cartoKey = typeof rawKey === 'string' ? rawKey.trim() : '';

  const primaryTileUrl = cartoKey
    ? `https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png?key=${cartoKey}`
    : 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';

  const osmFallbackUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

  const activeTileUrl = useOsmFallback ? osmFallbackUrl : primaryTileUrl;
  const activeAttribution = useOsmFallback
    ? '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    : '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/">CARTO</a>';

  const handleTileError = () => {
    setHasTileError(true);
    setUseOsmFallback(true);
  };

  const handleRetryPrimary = () => {
    setHasTileError(false);
    setUseOsmFallback(false);
    setIsLoadingTiles(true);
  };

  return (
    <div className="relative w-full h-full rounded-2xl overflow-hidden border border-[#DCE8E3] shadow-xs bg-[#EBF2EE]">
      {/* Subtle tile loading state */}
      {isLoadingTiles && (
        <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-xs border border-[#DCE8E3] shadow-xs text-[10px] font-medium text-[#16352E] pointer-events-none transition-opacity duration-300">
          <span className="w-1.5 h-1.5 rounded-full bg-[#087F5B] animate-pulse" />
          <span>Loading map tiles...</span>
        </div>
      )}

      {/* Basemap tile error fallback banner */}
      {hasTileError && (
        <div className="absolute top-3 right-3 z-20 flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-50/95 backdrop-blur-xs border border-amber-300 text-[11px] text-amber-900 shadow-md">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
          <span>Basemap fallback active (OSM)</span>
          <button
            onClick={handleRetryPrimary}
            className="px-2 py-0.5 rounded bg-white text-[10px] font-bold text-amber-900 border border-amber-300 hover:bg-amber-100 transition-colors cursor-pointer shadow-2xs"
          >
            Retry Carto
          </button>
        </div>
      )}

      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom={true}
        className="w-full h-full z-10"
      >
        <MapResizeHandler />
        <TileLifecycleTracker
          onLoading={setIsLoadingTiles}
          onTileError={handleTileError}
        />
        <MapFitBounds points={points} center={center} zoom={zoom} />

        {/* TileLayer with clean URL, proper subdomains, and dynamic key */}
        <TileLayer
          key={activeTileUrl}
          attribution={activeAttribution}
          url={activeTileUrl}
          subdomains={useOsmFallback ? 'abc' : 'abcd'}
          maxZoom={19}
        />

        {points.map((point) => {
          const isSelected = selectedPoint?.id === point.id;
          const color = getColor(point.heatSeverity);

          return (
            <CircleMarker
              key={point.id}
              center={[point.lat, point.lng]}
              radius={isSelected ? 12 : 7}
              pathOptions={{
                color: isSelected ? '#14532D' : color,
                fillColor: color,
                fillOpacity: isSelected ? 0.95 : 0.75,
                weight: isSelected ? 3 : 1.2,
              }}
              eventHandlers={{ click: () => onSelectPoint(point) }}
            >
              <Popup className="custom-leaflet-popup">
                <div className="p-2 space-y-2 text-xs font-sans text-[#16352E] min-w-[200px]">
                  <div className="flex items-center justify-between border-b border-[#EEF5F1] pb-1.5 gap-2">
                    <span className="font-bold text-[#16352E]">{point.city}</span>
                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                      point.heatSeverity === 'High'     ? 'bg-red-100 text-red-700' :
                      point.heatSeverity === 'Moderate' ? 'bg-amber-100 text-amber-700' :
                                                           'bg-green-100 text-green-700'
                    }`}>
                      {point.heatSeverity}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-[11px]">
                    <div><span className="text-[#64756F]">Predicted LST:</span> <strong className="text-[#087F5B]">{point.predictedLst}°C</strong></div>
                    <div><span className="text-[#64756F]">Actual LST:</span> <strong className="text-[#16352E]">{point.lst}°C</strong></div>
                    <div><span className="text-[#64756F]">NDVI:</span> <span className="font-mono text-[#087F5B] font-semibold">{point.ndvi}</span></div>
                    <div><span className="text-[#64756F]">NDBI:</span> <span className="font-mono text-[#D97706] font-semibold">{point.ndbi}</span></div>
                    <div><span className="text-[#64756F]">NDWI:</span> <span className="font-mono text-[#0284C7] font-semibold">{point.ndwi}</span></div>
                    <div><span className="text-[#64756F]">Year:</span> <span className="font-mono text-[#16352E]">{point.year}</span></div>
                  </div>

                  {point.priority && (
                    <div className="pt-1 border-t border-[#EEF5F1] space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] text-[#64756F]">Planning Priority:</span>
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${getPriorityBadgeStyle(point.priority)}`}>
                          {point.priority}
                        </span>
                      </div>
                      {point.recommendation && (
                        <p className="text-[10px] text-[#64756F] italic leading-relaxed">{point.recommendation}</p>
                      )}
                    </div>
                  )}

                  <div className="pt-0.5 text-[9px] text-[#64756F] text-right">
                    Click marker to inspect
                  </div>
                </div>
              </Popup>
            </CircleMarker>
          );
        })}
      </MapContainer>

      {/* Legend overlay */}
      <div className="absolute bottom-4 left-4 z-20 p-3 rounded-xl bg-white/95 border border-[#DCE8E3] backdrop-blur-md shadow-md text-xs space-y-1.5">
        <div className="text-[10px] font-bold text-[#64756F] uppercase tracking-wider">Heat Level</div>
        <div className="flex items-center gap-4 text-[11px]">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
            <span className="text-[#16352E]">High (&gt;41.1°C)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
            <span className="text-[#16352E]">Moderate</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#087F5B]" />
            <span className="text-[#16352E]">Low</span>
          </div>
        </div>
        <div className="text-[9px] text-[#64756F]">Predicted LST (XGBoost model)</div>
      </div>
    </div>
  );
};
