import React, { useState, useEffect } from 'react';
import { GitCompare, Info, Radio, RefreshCw, Thermometer, Droplets, Wind, ShieldCheck } from 'lucide-react';
import type { CityStats, RecommendationSummaryRow } from '../types/data';
import {
  loadPredictions,
  loadRecommendations,
  loadRecommendationSummary,
  computeCityStats,
} from '../services/csvDataService';
import { useLiveWeather } from '../context/WeatherContext';
import { GlassCard } from '../components/common/GlassCard';
import { InterCityChart } from '../charts/InterCityChart';
import { SkeletonChart } from '../components/common/SkeletonLoader';

export const CompareCitiesPage: React.FC = () => {
  const [cityStats, setCityStats] = useState<CityStats[]>([]);
  const [recSummary, setRecSummary] = useState<RecommendationSummaryRow[]>([]);
  const [loading, setLoading] = useState(true);

  // Live Weather from shared context
  const {
    mumbaiWeather,
    puneWeather,
    loading: weatherLoading,
    refreshing: weatherRefreshing,
    refreshWeather,
  } = useLiveWeather();

  useEffect(() => {
    const load = async () => {
      const [preds, recs, recSum] = await Promise.all([
        loadPredictions(),
        loadRecommendations(),
        loadRecommendationSummary(),
      ]);
      const stats = computeCityStats(preds, recs);
      setCityStats(stats);
      setRecSummary(recSum);
      setLoading(false);
    };
    load();
  }, []);

  const pune   = cityStats.find(s => s.city === 'Pune');
  const mumbai = cityStats.find(s => s.city === 'Mumbai');

  const diffSign = (a: number, b: number, decimals = 1) => {
    const d = parseFloat((a - b).toFixed(decimals));
    return d >= 0 ? `+${d}` : `${d}`;
  };

  const puneRecs   = recSummary.filter(r => r.city === 'Pune').sort((a, b) => Number(b.locations) - Number(a.locations)).slice(0, 5);
  const mumbaiRecs = recSummary.filter(r => r.city === 'Mumbai').sort((a, b) => Number(b.locations) - Number(a.locations)).slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Header */}
      <GlassCard className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-bold text-[#16352E]">
          <GitCompare className="w-4 h-4 text-[#087F5B]" />
          <span>Mumbai vs Pune — Comparative Analysis</span>
        </div>
        <div className="text-xs text-[#64756F]">Based on Week 6–8 ML outputs</div>
      </GlassCard>

      {/* Real-Time Live Weather Observations (Open-Meteo) */}
      <GlassCard elevated className="space-y-3.5 border-[#087F5B]/20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#EEF5F1] pb-2.5">
          <div className="flex items-center gap-2">
            <Radio className="w-4 h-4 text-[#087F5B] animate-pulse" />
            <div>
              <h3 className="text-sm font-extrabold text-[#16352E] uppercase tracking-wide">
                Live Atmospheric Weather Comparison
              </h3>
              <p className="text-[11px] text-[#64756F]">
                Current 2-meter meteorological observations (Open-Meteo API) · Distinct from satellite LST
              </p>
            </div>
          </div>

          <button
            onClick={() => refreshWeather()}
            disabled={weatherLoading || weatherRefreshing}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#EEF5F1] hover:bg-[#DDF5EA] text-xs font-semibold text-[#087F5B] transition-colors border border-[#DCE8E3] self-start sm:self-auto disabled:opacity-50"
            title="Refresh current weather"
          >
            <RefreshCw className={`w-3 h-3 ${weatherRefreshing ? 'animate-spin' : ''}`} />
            <span>Refresh Feed</span>
          </button>
        </div>

        {weatherLoading && !mumbaiWeather && !puneWeather ? (
          <div className="py-4 text-center text-xs text-[#64756F] flex items-center justify-center gap-2">
            <RefreshCw className="w-4 h-4 text-[#087F5B] animate-spin" />
            <span>Fetching live weather for Mumbai &amp; Pune...</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Mumbai Live */}
            <div className="p-3.5 rounded-xl bg-[#EEF5F1]/60 border border-[#DCE8E3] space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-[#0F9F92] uppercase tracking-wide">Mumbai Live Weather</span>
                <span className="text-[10px] text-[#64756F] font-mono">{mumbaiWeather?.condition ?? 'Available'}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2 bg-white rounded-lg border border-[#DCE8E3]">
                  <span className="text-[9px] uppercase font-bold text-[#64756F] flex items-center justify-center gap-0.5 mb-0.5">
                    <Thermometer className="w-3 h-3 text-[#0F9F92]" />
                    <span>Air Temp</span>
                  </span>
                  <span className="text-lg font-mono font-extrabold text-[#16352E]">{mumbaiWeather?.temperature ?? '—'}°C</span>
                </div>
                <div className="p-2 bg-white rounded-lg border border-[#DCE8E3]">
                  <span className="text-[9px] uppercase font-bold text-[#64756F] flex items-center justify-center gap-0.5 mb-0.5">
                    <Droplets className="w-3 h-3 text-sky-600" />
                    <span>Humidity</span>
                  </span>
                  <span className="text-lg font-mono font-extrabold text-[#16352E]">{mumbaiWeather?.humidity ?? '—'}%</span>
                </div>
                <div className="p-2 bg-white rounded-lg border border-[#DCE8E3]">
                  <span className="text-[9px] uppercase font-bold text-[#64756F] flex items-center justify-center gap-0.5 mb-0.5">
                    <Wind className="w-3 h-3 text-teal-600" />
                    <span>Wind</span>
                  </span>
                  <span className="text-lg font-mono font-extrabold text-[#16352E]">{mumbaiWeather?.windSpeed ?? '—'}<span className="text-[10px]"> km/h</span></span>
                </div>
              </div>
              <div className="text-[10px] text-[#64756F] flex items-center justify-between">
                <span>Elevation: ~6m (Coastal)</span>
                <span>Observed: {mumbaiWeather?.timestamp.slice(11, 16) ?? 'Recent'}</span>
              </div>
            </div>

            {/* Pune Live */}
            <div className="p-3.5 rounded-xl bg-[#EEF5F1]/60 border border-[#DCE8E3] space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-[#087F5B] uppercase tracking-wide">Pune Live Weather</span>
                <span className="text-[10px] text-[#64756F] font-mono">{puneWeather?.condition ?? 'Available'}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2 bg-white rounded-lg border border-[#DCE8E3]">
                  <span className="text-[9px] uppercase font-bold text-[#64756F] flex items-center justify-center gap-0.5 mb-0.5">
                    <Thermometer className="w-3 h-3 text-[#087F5B]" />
                    <span>Air Temp</span>
                  </span>
                  <span className="text-lg font-mono font-extrabold text-[#16352E]">{puneWeather?.temperature ?? '—'}°C</span>
                </div>
                <div className="p-2 bg-white rounded-lg border border-[#DCE8E3]">
                  <span className="text-[9px] uppercase font-bold text-[#64756F] flex items-center justify-center gap-0.5 mb-0.5">
                    <Droplets className="w-3 h-3 text-sky-600" />
                    <span>Humidity</span>
                  </span>
                  <span className="text-lg font-mono font-extrabold text-[#16352E]">{puneWeather?.humidity ?? '—'}%</span>
                </div>
                <div className="p-2 bg-white rounded-lg border border-[#DCE8E3]">
                  <span className="text-[9px] uppercase font-bold text-[#64756F] flex items-center justify-center gap-0.5 mb-0.5">
                    <Wind className="w-3 h-3 text-teal-600" />
                    <span>Wind</span>
                  </span>
                  <span className="text-lg font-mono font-extrabold text-[#16352E]">{puneWeather?.windSpeed ?? '—'}<span className="text-[10px]"> km/h</span></span>
                </div>
              </div>
              <div className="text-[10px] text-[#64756F] flex items-center justify-between">
                <span>Elevation: ~560m (Plateau)</span>
                <span>Observed: {puneWeather?.timestamp.slice(11, 16) ?? 'Recent'}</span>
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center gap-1.5 p-2 rounded-lg bg-[#EEF5F1] text-[10px] text-[#64756F]">
          <ShieldCheck className="w-3.5 h-3.5 text-[#087F5B] shrink-0" />
          <span>
            <strong>Distinction:</strong> These live readings reflect current atmospheric weather. They should not be conflated with the Landsat satellite radiometric skin LST predictions below.
          </span>
        </div>
      </GlassCard>

      {/* Key Metrics Comparison */}
      <GlassCard elevated className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#EEF5F1] pb-3">
          <h3 className="text-base font-bold text-[#16352E]">Comparative Microclimate Metrics</h3>
          <span className="text-xs text-[#64756F]">Computed from {(pune?.recordCount ?? 0) + (mumbai?.recordCount ?? 0)} sample points</span>
        </div>

        {loading ? <SkeletonChart /> : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-[#16352E]">
              <thead className="bg-[#EEF5F1] text-[#64756F] font-semibold text-[10px] uppercase border-b border-[#DCE8E3]">
                <tr>
                  <th className="py-3 px-4">Metric</th>
                  <th className="py-3 px-4 text-[#0F9F92]">Mumbai</th>
                  <th className="py-3 px-4 text-[#087F5B]">Pune</th>
                  <th className="py-3 px-4">Difference</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF5F1] font-mono text-[11px]">
                <tr>
                  <td className="py-3 px-4 font-sans font-semibold text-[#16352E]">Sample Locations</td>
                  <td className="py-3 px-4 text-[#0F9F92] font-bold">{mumbai?.recordCount.toLocaleString() ?? '—'}</td>
                  <td className="py-3 px-4 text-[#087F5B] font-bold">{pune?.recordCount.toLocaleString() ?? '—'}</td>
                  <td className="py-3 px-4 text-[#64756F]">—</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-sans font-semibold text-[#16352E]">Average LST (°C)</td>
                  <td className="py-3 px-4 text-[#0F9F92] font-bold">{mumbai?.meanTemp ?? '—'}°C</td>
                  <td className="py-3 px-4 text-[#087F5B] font-bold">{pune?.meanTemp ?? '—'}°C</td>
                  <td className="py-3 px-4 text-[#64756F]">
                    {mumbai && pune ? `Mumbai ${diffSign(mumbai.meanTemp, pune.meanTemp)}°C` : '—'}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-sans font-semibold text-[#16352E]">Peak LST (°C)</td>
                  <td className="py-3 px-4 text-[#EF4444] font-bold">{mumbai?.peakTemp ?? '—'}°C</td>
                  <td className="py-3 px-4 text-[#EF4444] font-bold">{pune?.peakTemp ?? '—'}°C</td>
                  <td className="py-3 px-4 text-[#64756F]">
                    {mumbai && pune ? `Mumbai ${diffSign(mumbai.peakTemp, pune.peakTemp)}°C` : '—'}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-sans font-semibold text-[#16352E]">High Heat Locations</td>
                  <td className="py-3 px-4 text-[#D97706] font-bold">{mumbai?.highHeatCount.toLocaleString() ?? '—'} ({mumbai?.highHeatPct ?? '—'}%)</td>
                  <td className="py-3 px-4 text-[#D97706] font-bold">{pune?.highHeatCount.toLocaleString() ?? '—'} ({pune?.highHeatPct ?? '—'}%)</td>
                  <td className="py-3 px-4 text-[#64756F]">—</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-sans font-semibold text-[#16352E]">High/Very High Priority</td>
                  <td className="py-3 px-4 font-bold text-[#16352E]">{((mumbai?.veryHighPriority ?? 0) + (mumbai?.highPriority ?? 0)).toLocaleString()}</td>
                  <td className="py-3 px-4 font-bold text-[#16352E]">{((pune?.veryHighPriority ?? 0) + (pune?.highPriority ?? 0)).toLocaleString()}</td>
                  <td className="py-3 px-4 text-[#64756F]">—</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-sans font-semibold text-[#16352E]">Average NDVI</td>
                  <td className="py-3 px-4 text-[#087F5B]">{mumbai?.avgNdvi.toFixed(4) ?? '—'}</td>
                  <td className="py-3 px-4 text-[#087F5B]">{pune?.avgNdvi.toFixed(4) ?? '—'}</td>
                  <td className="py-3 px-4 text-[#64756F]">
                    {mumbai && pune ? `Pune ${diffSign(pune.avgNdvi, mumbai.avgNdvi, 4)}` : '—'}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-sans font-semibold text-[#16352E]">Average NDBI</td>
                  <td className="py-3 px-4 text-[#D97706]">{mumbai?.avgNdbi.toFixed(4) ?? '—'}</td>
                  <td className="py-3 px-4 text-[#D97706]">{pune?.avgNdbi.toFixed(4) ?? '—'}</td>
                  <td className="py-3 px-4 text-[#64756F]">
                    {mumbai && pune ? `Mumbai ${diffSign(mumbai.avgNdbi, pune.avgNdbi, 4)}` : '—'}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-sans font-semibold text-[#16352E]">Average NDWI</td>
                  <td className="py-3 px-4 text-[#0284C7]">{mumbai?.avgNdwi.toFixed(4) ?? '—'}</td>
                  <td className="py-3 px-4 text-[#0284C7]">{pune?.avgNdwi.toFixed(4) ?? '—'}</td>
                  <td className="py-3 px-4 text-[#64756F]">—</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </GlassCard>

      {/* Chart */}
      <GlassCard className="space-y-3">
        <div className="flex items-center justify-between border-b border-[#EEF5F1] pb-2.5">
          <h3 className="text-sm font-bold text-[#16352E]">Side-by-Side Metric Comparison</h3>
          <span className="text-xs text-[#64756F]">Mumbai vs Pune</span>
        </div>
        {loading ? <SkeletonChart height="h-72" /> : <InterCityChart stats={cityStats} />}
      </GlassCard>

      {/* Recommendation distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard className="space-y-3">
          <div className="border-b border-[#EEF5F1] pb-2.5">
            <h3 className="text-sm font-bold text-[#16352E]">Mumbai — Top Recommendations</h3>
            <p className="text-xs text-[#64756F] mt-0.5">By number of locations</p>
          </div>
          {loading ? <SkeletonChart height="h-40" /> : (
            <div className="space-y-2">
              {mumbaiRecs.map(r => (
                <div key={r.recommendation} className="flex items-center justify-between gap-2 text-xs p-2 rounded-lg bg-[#EEF5F1]/60 border border-[#DCE8E3]">
                  <span className="text-[#16352E] text-[11px] leading-snug">{r.recommendation}</span>
                  <span className="text-[#087F5B] font-bold font-mono shrink-0 bg-white px-2 py-0.5 rounded border border-[#DCE8E3]">
                    {Number(r.locations).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </GlassCard>

        <GlassCard className="space-y-3">
          <div className="border-b border-[#EEF5F1] pb-2.5">
            <h3 className="text-sm font-bold text-[#16352E]">Pune — Top Recommendations</h3>
            <p className="text-xs text-[#64756F] mt-0.5">By number of locations</p>
          </div>
          {loading ? <SkeletonChart height="h-40" /> : (
            <div className="space-y-2">
              {puneRecs.map(r => (
                <div key={r.recommendation} className="flex items-center justify-between gap-2 text-xs p-2 rounded-lg bg-[#EEF5F1]/60 border border-[#DCE8E3]">
                  <span className="text-[#16352E] text-[11px] leading-snug">{r.recommendation}</span>
                  <span className="text-[#087F5B] font-bold font-mono shrink-0 bg-white px-2 py-0.5 rounded border border-[#DCE8E3]">
                    {Number(r.locations).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </GlassCard>
      </div>

      {/* Scientific note */}
      <div className="p-4 rounded-2xl bg-[#EEF5F1] border border-[#DCE8E3] text-xs text-[#64756F] flex items-start gap-2.5">
        <Info className="w-4 h-4 text-[#087F5B] shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>Geographic Context:</strong> Coastal Mumbai and inland plateau Pune feature distinct humidity, sea breeze, and topography dynamics. Observed differences reflect the study dataset and do not assert universal causation. LST refers to land surface temperature derived from Landsat 8/9 satellite imagery — not air temperature. Comparison is limited to the defined study regions.
        </p>
      </div>
    </div>
  );
};
