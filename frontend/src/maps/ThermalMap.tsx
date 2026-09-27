import React, { useEffect } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
import type { ThermalPoint } from '../types/data';

interface ThermalMapProps {
  points: ThermalPoint[];
  selectedPoint: ThermalPoint | null;
  onSelectPoint: (point: ThermalPoint) => void;
  center?: [number, number];
  zoom?: number;
}

const MapRecenter: React.FC<{ center: [number, number]; zoom: number }> = ({ center, zoom }) => {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom, { animate: true });
  }, [center, zoom, map]);
  return null;
};

export const ThermalMap: React.FC<ThermalMapProps> = ({
  points,
  selectedPoint,
  onSelectPoint,
  center = [18.8, 73.3], // Center between Pune and Mumbai
  zoom = 9
}) => {

  const getColor = (severity: string) => {
    switch (severity) {
      case 'High': return '#EF4444';     // Red
      case 'Moderate': return '#F59E0B'; // Amber
      case 'Low': return '#087F5B';      // Forest Green
      default: return '#0F9F92';
    }
  };

  return (
    <div className="relative w-full h-full min-h-[450px] rounded-2xl overflow-hidden border border-[#DCE8E3] shadow-xs">
      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom={true}
        className="w-full h-full z-10"
      >
        <MapRecenter center={center} zoom={zoom} />
        
        {/* Light Map Tiles Provider: CartoDB Positron */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
          maxZoom={19}
        />

        {/* Heat-colored Point Markers */}
        {points.map((point) => {
          const isSelected = selectedPoint?.id === point.id;
          const color = getColor(point.heatSeverity);

          return (
            <CircleMarker
              key={point.id}
              center={[point.lat, point.lng]}
              radius={isSelected ? 12 : 8}
              pathOptions={{
                color: isSelected ? '#14532D' : color,
                fillColor: color,
                fillOpacity: isSelected ? 0.95 : 0.8,
                weight: isSelected ? 3 : 1.5
              }}
              eventHandlers={{
                click: () => onSelectPoint(point)
              }}
            >
              <Popup className="custom-leaflet-popup">
                <div className="p-2 space-y-2 text-xs font-sans text-[#16352E]">
                  <div className="flex items-center justify-between border-b border-[#EEF5F1] pb-1 gap-2">
                    <span className="font-bold text-[#16352E]">{point.zoneName}</span>
                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                      point.heatSeverity === 'High' ? 'bg-[#FEF2F2] text-[#DC2626]' :
                      point.heatSeverity === 'Moderate' ? 'bg-[#FEF3C7] text-[#D97706]' :
                      'bg-[#EEF5F1] text-[#087F5B]'
                    }`}>
                      {point.heatSeverity}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-[11px]">
                    <div><span className="text-[#64756F]">City:</span> <strong className="text-[#16352E]">{point.city}</strong></div>
                    <div><span className="text-[#64756F]">Predicted LST:</span> <strong className="text-[#087F5B]">{point.lst}°C</strong></div>
                    <div><span className="text-[#64756F]">NDVI:</span> <span className="font-mono text-[#087F5B] font-semibold">{point.ndvi}</span></div>
                    <div><span className="text-[#64756F]">NDBI:</span> <span className="font-mono text-[#D97706] font-semibold">{point.ndbi}</span></div>
                    <div><span className="text-[#64756F]">NDWI:</span> <span className="font-mono text-[#0284C7] font-semibold">{point.ndwi}</span></div>
                    <div><span className="text-[#64756F]">Year:</span> <span className="font-mono text-[#16352E]">{point.year}</span></div>
                  </div>

                  <div className="pt-1 text-[9px] text-[#64756F] italic text-right border-t border-[#EEF5F1]">
                    Click to inspect in panel
                  </div>
                </div>
              </Popup>
            </CircleMarker>
          );
        })}
      </MapContainer>

      {/* Floating Light Map Legend Overlay */}
      <div className="absolute bottom-4 left-4 z-20 p-3 rounded-xl bg-white/95 border border-[#DCE8E3] backdrop-blur-md shadow-md text-xs space-y-1.5">
        <div className="text-[10px] font-bold text-[#64756F] uppercase tracking-wider">Heat Level Legend (°C)</div>
        <div className="flex items-center gap-4 text-[11px]">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
            <span className="text-[#16352E]">High (&gt;38°C)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
            <span className="text-[#16352E]">Moderate (35-38°C)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#087F5B]" />
            <span className="text-[#16352E]">Low (&lt;35°C)</span>
          </div>
        </div>
      </div>
    </div>
  );
};
