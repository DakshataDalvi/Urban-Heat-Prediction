import React, { useState, useEffect, useMemo } from 'react';
import { 
  Trees, 
  Search, 
  AlertTriangle, 
  Info, 
  Star, 
  ChevronDown, 
  ChevronUp, 
  Layers, 
  Flame, 
  SlidersHorizontal,
  CheckCircle2,
  Sparkles,
  BarChart2,
  PieChart as PieIcon
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Cell,
  PieChart,
  Pie,
  Legend
} from 'recharts';
import type { RecommendationPoint } from '../types/data';
import { useFilters } from '../context/FilterContext';
import { 
  loadRecommendations, 
  getTopPriorityAreas, 
  computeRecommendationMatrix, 
  HEAT_THRESHOLDS,
  type RecommendationMatrix 
} from '../services/csvDataService';
import { GlassCard } from '../components/common/GlassCard';
import { SkeletonChart } from '../components/common/SkeletonLoader';

const PRIORITY_STYLES: Record<string, string> = {
  'Very High': 'bg-red-100 text-red-700 border-red-200',
  'High':      'bg-orange-100 text-orange-700 border-orange-200',
  'Medium':    'bg-amber-100 text-amber-700 border-amber-200',
  'Low':       'bg-green-100 text-green-700 border-green-200',
};

const HEAT_STYLES: Record<string, string> = {
  'High':     'bg-red-100 text-red-700 border border-red-200',
  'Moderate': 'bg-amber-100 text-amber-700 border border-amber-200',
  'Low':      'bg-green-100 text-green-700 border border-green-200',
};

export const PlanningPage: React.FC = () => {
  const { filters } = useFilters();
  const [allRecs, setAllRecs] = useState<RecommendationPoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [sortField, setSortField] = useState<'priority_score' | 'predicted_lst' | 'ndvi' | 'ndbi'>('priority_score');
  const [sortAsc, setSortAsc] = useState(false);
  const [topHeatTab, setTopHeatTab] = useState<'All' | 'High' | 'Moderate' | 'Low'>('All');
  const [topCityTab, setTopCityTab] = useState<'All Regions' | 'Mumbai' | 'Pune'>('All Regions');
  const [page, setPage] = useState(0);
  const PAGE_SIZE = 25;

  useEffect(() => {
    loadRecommendations().then(recs => {
      setAllRecs(recs);
      setLoading(false);
    });
  }, []);

  // Compute full dataset matrix and distribution
  const matrix: RecommendationMatrix = useMemo(() => {
    return computeRecommendationMatrix(allRecs);
  }, [allRecs]);

  // Dynamic Top Priority Areas based on selected severity tab and city
  const topAreas = useMemo(() => {
    return getTopPriorityAreas(allRecs, 10, {
      heatLevel: topHeatTab === 'All' ? undefined : topHeatTab,
      city: topCityTab === 'All Regions' ? undefined : topCityTab,
    });
  }, [allRecs, topHeatTab, topCityTab]);

  // Chart data for Heat-Level Distribution
  const heatChartData = useMemo(() => [
    { name: `Low (≤${HEAT_THRESHOLDS.lowMax}°C)`, count: matrix.byHeat.Low, pct: matrix.heatPercentages.Low, color: '#087F5B' },
    { name: `Moderate (${HEAT_THRESHOLDS.lowMax}–${HEAT_THRESHOLDS.moderateMax}°C)`, count: matrix.byHeat.Moderate, pct: matrix.heatPercentages.Moderate, color: '#F59E0B' },
    { name: `High (>${HEAT_THRESHOLDS.moderateMax}°C)`, count: matrix.byHeat.High, pct: matrix.heatPercentages.High, color: '#EF4444' },
  ], [matrix]);

  // Chart data for Priority Distribution
  const priorityChartData = useMemo(() => [
    { name: 'Low (<40)', count: matrix.byPriority.Low, pct: matrix.priorityPercentages.Low, color: '#087F5B' },
    { name: 'Medium (40–60)', count: matrix.byPriority.Medium, pct: matrix.priorityPercentages.Medium, color: '#F59E0B' },
    { name: 'High (60–75)', count: matrix.byPriority.High, pct: matrix.priorityPercentages.High, color: '#EA580C' },
    { name: 'Very High (≥75)', count: matrix.byPriority['Very High'], pct: matrix.priorityPercentages['Very High'], color: '#DC2626' },
  ], [matrix]);

  // Filtered dataset for searchable table based on Global Filters + search
  const filtered = useMemo(() => {
    let data = allRecs;
    if (filters.city !== 'All Regions') {
      data = data.filter(r => r.city === filters.city);
    }
    if (filters.year !== 'All Years') {
      data = data.filter(r => r.year === Number(filters.year));
    }
    if (filters.severity !== 'All Severities') {
      data = data.filter(r => r.heat_level === filters.severity);
    }
    if (filters.priority !== 'All Priorities') {
      data = data.filter(r => r.priority === filters.priority);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      data = data.filter(r =>
        r.recommendation.toLowerCase().includes(q) ||
        r.city.toLowerCase().includes(q) ||
        r.priority.toLowerCase().includes(q) ||
        r.heat_level.toLowerCase().includes(q)
      );
    }
    return [...data].sort((a, b) => {
      let diff = 0;
      if (sortField === 'priority_score') diff = a.priority_score - b.priority_score;
      else if (sortField === 'predicted_lst') diff = a.predicted_lst - b.predicted_lst;
      else if (sortField === 'ndvi') diff = a.ndvi - b.ndvi;
      else if (sortField === 'ndbi') diff = a.ndbi - b.ndbi;
      return sortAsc ? diff : -diff;
    });
  }, [allRecs, filters, search, sortField, sortAsc]);

  const displayRecs = useMemo(() => {
    return filtered.slice(0, (page + 1) * PAGE_SIZE);
  }, [filtered, page]);

  const loadMore = () => {
    setPage(p => p + 1);
  };

  const toggleSort = (field: typeof sortField) => {
    if (sortField === field) setSortAsc(a => !a);
    else { setSortField(field); setSortAsc(false); }
  };

  const renderSortIcon = (field: typeof sortField) =>
    sortField !== field ? null :
    sortAsc ? <ChevronUp className="w-3 h-3 inline ml-0.5" /> : <ChevronDown className="w-3 h-3 inline ml-0.5" />;

  // Most common recommendations in current filtered set
  const topRecTypes = useMemo(() => {
    const counts: Record<string, number> = {};
    filtered.forEach(r => { counts[r.recommendation] = (counts[r.recommendation] || 0) + 1; });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6);
  }, [filtered]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <GlassCard className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#16352E]">
            <Trees className="w-4 h-4 text-[#087F5B]" />
            <span>Smart Green-City Action Planning</span>
          </div>
          <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-[#EEF5F1] text-[#64756F] border border-[#DCE8E3]">
            Precomputed Planning Records (2,727 Satellite Sampled Points)
          </span>
        </div>
        <div className="text-xs text-[#64756F]">
          Full Dataset: <strong className="text-[#16352E]">{allRecs.length.toLocaleString()}</strong> locations · Active Filter: <strong className="text-[#087F5B]">{filtered.length.toLocaleString()}</strong>
        </div>
      </GlassCard>

      {/* Dataset Heat Level & Planning Breakdown Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* High Heat Card */}
        <GlassCard elevated className="p-4 border-l-4 border-l-red-500 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-red-700 flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5" />
              <span>High Heat Hotspots</span>
            </span>
            <span className="text-xs font-mono font-extrabold px-2 py-0.5 rounded bg-red-100 text-red-800">
              {matrix.byHeat.High.toLocaleString()} ({matrix.heatPercentages.High}%)
            </span>
          </div>
          <p className="text-xs text-[#64756F]">
            LST &gt; {HEAT_THRESHOLDS.moderateMax}°C (Upper 33rd quantile) · Urgent cooling interventions required.
          </p>
          <div className="pt-2 border-t border-[#EEF5F1] flex justify-between text-[11px] text-[#16352E] font-medium">
            <span>Very High: <strong>{matrix.breakdown.find(b => b.heat_level === 'High' && b.priority === 'Very High')?.count.toLocaleString() ?? 0}</strong></span>
            <span>High: <strong>{matrix.breakdown.find(b => b.heat_level === 'High' && b.priority === 'High')?.count.toLocaleString() ?? 0}</strong></span>
            <span>Med: <strong>{matrix.breakdown.find(b => b.heat_level === 'High' && b.priority === 'Medium')?.count.toLocaleString() ?? 0}</strong></span>
          </div>
        </GlassCard>

        {/* Moderate Heat Card */}
        <GlassCard elevated className="p-4 border-l-4 border-l-amber-500 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700 flex items-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Moderate Heat Areas</span>
            </span>
            <span className="text-xs font-mono font-extrabold px-2 py-0.5 rounded bg-amber-100 text-amber-800">
              {matrix.byHeat.Moderate.toLocaleString()} ({matrix.heatPercentages.Moderate}%)
            </span>
          </div>
          <p className="text-xs text-[#64756F]">
            LST {HEAT_THRESHOLDS.lowMax}–{HEAT_THRESHOLDS.moderateMax}°C (Middle 33rd quantile) · Proactive microclimate resilience.
          </p>
          <div className="pt-2 border-t border-[#EEF5F1] flex justify-between text-[11px] text-[#16352E] font-medium">
            <span>High: <strong>{matrix.breakdown.find(b => b.heat_level === 'Moderate' && b.priority === 'High')?.count.toLocaleString() ?? 0}</strong></span>
            <span>Med: <strong>{matrix.breakdown.find(b => b.heat_level === 'Moderate' && b.priority === 'Medium')?.count.toLocaleString() ?? 0}</strong></span>
            <span>Low: <strong>{matrix.breakdown.find(b => b.heat_level === 'Moderate' && b.priority === 'Low')?.count.toLocaleString() ?? 0}</strong></span>
          </div>
        </GlassCard>

        {/* Low Heat Card */}
        <GlassCard elevated className="p-4 border-l-4 border-l-[#087F5B] space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#087F5B] flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Low Heat Buffer Zones</span>
            </span>
            <span className="text-xs font-mono font-extrabold px-2 py-0.5 rounded bg-green-100 text-green-800">
              {matrix.byHeat.Low.toLocaleString()} ({matrix.heatPercentages.Low}%)
            </span>
          </div>
          <p className="text-xs text-[#64756F]">
            LST ≤ {HEAT_THRESHOLDS.lowMax}°C (Lower 33rd quantile) · Mature vegetation &amp; coastal buffers to preserve.
          </p>
          <div className="pt-2 border-t border-[#EEF5F1] flex justify-between text-[11px] text-[#16352E] font-medium">
            <span>Med: <strong>{matrix.breakdown.find(b => b.heat_level === 'Low' && b.priority === 'Medium')?.count.toLocaleString() ?? 0}</strong></span>
            <span>Low: <strong>{matrix.breakdown.find(b => b.heat_level === 'Low' && b.priority === 'Low')?.count.toLocaleString() ?? 0}</strong></span>
          </div>
        </GlassCard>
      </div>

      {/* Visual Distribution Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Heat-Level Distribution Chart */}
        <GlassCard elevated className="space-y-3">
          <div className="flex items-center justify-between border-b border-[#EEF5F1] pb-2.5">
            <div className="flex items-center gap-2">
              <PieIcon className="w-4 h-4 text-[#087F5B]" />
              <h3 className="text-sm font-bold text-[#16352E]">Heat-Level Distribution (33rd / 66th Quantiles)</h3>
            </div>
            <span className="text-[10px] font-mono font-bold text-[#64756F]">Quantile Split</span>
          </div>

          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={heatChartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={48}
                  outerRadius={74}
                  paddingAngle={3}
                  dataKey="count"
                >
                  {heatChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="#FFFFFF" strokeWidth={2} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    borderColor: '#DCE8E3',
                    borderRadius: '12px',
                    color: '#16352E',
                    fontSize: '11px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
                  }}
                  formatter={(val: any, _name: any, item: any) => [
                    `${val.toLocaleString()} locations (${item.payload.pct}%)`,
                    item.payload.name
                  ]}
                />
                <Legend
                  verticalAlign="bottom"
                  height={32}
                  iconType="circle"
                  formatter={(value) => <span className="text-[#16352E] text-[11px] font-medium">{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Priority-Level Distribution Chart */}
        <GlassCard elevated className="space-y-3">
          <div className="flex items-center justify-between border-b border-[#EEF5F1] pb-2.5">
            <div className="flex items-center gap-2">
              <BarChart2 className="w-4 h-4 text-[#087F5B]" />
              <h3 className="text-sm font-bold text-[#16352E]">Planning Priority Distribution (Continuous Scoring)</h3>
            </div>
            <span className="text-[10px] font-mono font-bold text-[#087F5B] bg-[#DDF5EA] px-2 py-0.5 rounded">
              Multi-Factor
            </span>
          </div>

          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={priorityChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#64756F' }} />
                <YAxis tick={{ fontSize: 10, fill: '#64756F' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    borderColor: '#DCE8E3',
                    borderRadius: '12px',
                    color: '#16352E',
                    fontSize: '11px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
                  }}
                  formatter={(val: any, _name: any, item: any) => [
                    `${val.toLocaleString()} locations (${item.payload.pct}%)`,
                    item.payload.name
                  ]}
                />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {priorityChartData.map((entry, index) => (
                    <Cell key={`bar-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      {/* Complete Heat × Priority Distribution Matrix */}
      <GlassCard className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#EEF5F1] pb-2.5">
          <div>
            <h3 className="text-sm font-bold text-[#16352E] flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-[#087F5B]" />
              <span>Comprehensive Planning Matrix (All 2,727 Locations)</span>
            </h3>
            <p className="text-xs text-[#64756F]">
              Cross-tabulation of empirical heat severity, indicator averages, and intervention priority
            </p>
          </div>
          <span className="text-[11px] text-[#087F5B] font-mono font-bold bg-[#DDF5EA] px-2.5 py-1 rounded-full border border-[#087F5B]/20">
            50/20/20/10 Priority Model
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-[#16352E]">
            <thead className="bg-[#EEF5F1] text-[#64756F] font-semibold text-[10px] uppercase border-b border-[#DCE8E3]">
              <tr>
                <th className="py-2.5 px-3">Heat Severity</th>
                <th className="py-2.5 px-3">Planning Priority</th>
                <th className="py-2.5 px-3">Location Count</th>
                <th className="py-2.5 px-3">Avg Predicted LST</th>
                <th className="py-2.5 px-3">Avg NDVI (Vegetation)</th>
                <th className="py-2.5 px-3">Avg Priority Score</th>
                <th className="py-2.5 px-3">Primary Action Strategy</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF5F1] text-[11px]">
              {matrix.breakdown.map((row) => (
                <tr key={`${row.heat_level}-${row.priority}`} className="hover:bg-[#EEF5F1]/50">
                  <td className="py-2.5 px-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${HEAT_STYLES[row.heat_level]}`}>
                      {row.heat_level}
                    </span>
                  </td>
                  <td className="py-2.5 px-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${PRIORITY_STYLES[row.priority]}`}>
                      {row.priority}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 font-mono font-bold text-[#16352E]">
                    {row.count.toLocaleString()}
                  </td>
                  <td className="py-2.5 px-3 font-mono font-bold text-[#087F5B]">
                    {row.avgLst}°C
                  </td>
                  <td className="py-2.5 px-3 font-mono text-[#64756F]">
                    {row.avgNdvi}
                  </td>
                  <td className="py-2.5 px-3 font-mono font-bold text-[#16352E]">
                    {row.avgScore}
                  </td>
                  <td className="py-2.5 px-3 text-[#64756F]">
                    {row.heat_level === 'High' && row.priority === 'Very High' ? 'Urgent canopy + cool roof retrofits' :
                     row.heat_level === 'High' ? 'Targeted street greening + albedo roofs' :
                     row.heat_level === 'Moderate' ? 'Proactive green buffers & bioswales' :
                     'Conservation of mature urban vegetation'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* Top Priority Areas with Heat Level & City Tabs */}
      <GlassCard elevated className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-[#EEF5F1] pb-3">
          <div>
            <h3 className="text-base font-bold text-[#16352E] flex items-center gap-2">
              <Star className="w-4 h-4 text-[#087F5B]" />
              <span>Top Priority Areas for Intervention</span>
            </h3>
            <p className="text-xs text-[#64756F]">
              Ranked by genuine continuous priority score derived from actual LST, NDVI, NDBI, and NDWI
            </p>
          </div>

          {/* Interactive Severity & City Toggles */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Heat Tab */}
            <div className="flex items-center bg-[#EEF5F1] rounded-lg p-0.5 border border-[#DCE8E3] text-xs">
              {(['All', 'High', 'Moderate', 'Low'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setTopHeatTab(tab)}
                  className={`px-2.5 py-1 font-semibold rounded-md transition-all ${
                    topHeatTab === tab
                      ? 'bg-white text-[#087F5B] shadow-xs'
                      : 'text-[#64756F] hover:text-[#16352E]'
                  }`}
                >
                  {tab === 'All' ? 'All Severities' : `${tab} Heat`}
                </button>
              ))}
            </div>

            {/* City Tab */}
            <div className="flex items-center bg-[#EEF5F1] rounded-lg p-0.5 border border-[#DCE8E3] text-xs">
              {(['All Regions', 'Mumbai', 'Pune'] as const).map(city => (
                <button
                  key={city}
                  onClick={() => setTopCityTab(city)}
                  className={`px-2.5 py-1 font-semibold rounded-md transition-all ${
                    topCityTab === city
                      ? 'bg-white text-[#087F5B] shadow-xs'
                      : 'text-[#64756F] hover:text-[#16352E]'
                  }`}
                >
                  {city === 'All Regions' ? 'Both' : city}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Methodology Callout */}
        <div className="p-3 rounded-xl bg-[#EEF5F1]/60 border border-[#DCE8E3] text-xs text-[#64756F] flex items-start gap-2">
          <Sparkles className="w-4 h-4 text-[#087F5B] shrink-0 mt-0.5" />
          <p className="leading-relaxed text-[11px]">
            <strong>Transparent Multi-Factor Scoring:</strong> Priority Score = 50% Heat Severity (aligned with empirical LST quantiles) + 20% Vegetation Deficit (inverse NDVI) + 20% Built-Up Density (NDBI) + 10% Moisture Deficit (inverse NDWI). Scores vary continuously from 14.9 to 82.7 based on empirical sensor measurements.
          </p>
        </div>

        {loading ? <SkeletonChart /> : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-[#16352E]">
              <thead className="bg-[#EEF5F1] text-[#64756F] font-semibold text-[10px] uppercase border-b border-[#DCE8E3]">
                <tr>
                  <th className="py-2.5 px-3">#</th>
                  <th className="py-2.5 px-3">City</th>
                  <th className="py-2.5 px-3">Coordinates</th>
                  <th className="py-2.5 px-3">Predicted LST</th>
                  <th className="py-2.5 px-3">Heat Level</th>
                  <th className="py-2.5 px-3">Priority Score</th>
                  <th className="py-2.5 px-3">Priority Category</th>
                  <th className="py-2.5 px-3">NDVI</th>
                  <th className="py-2.5 px-3">NDBI</th>
                  <th className="py-2.5 px-3">Recommended Intervention</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF5F1]">
                {topAreas.map((r, i) => (
                  <tr key={i} className="hover:bg-[#EEF5F1]/50 transition-colors">
                    <td className="py-2.5 px-3 text-[#64756F] font-mono">#{i + 1}</td>
                    <td className="py-2.5 px-3 font-semibold text-[#16352E]">{r.city}</td>
                    <td className="py-2.5 px-3 text-[#64756F] font-mono text-[10px]">{r.lat.toFixed(4)}°N, {r.lng.toFixed(4)}°E</td>
                    <td className="py-2.5 px-3 font-bold text-[#087F5B] font-mono">{r.predicted_lst}°C</td>
                    <td className="py-2.5 px-3">
                      <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${HEAT_STYLES[r.heat_level] ?? ''}`}>
                        {r.heat_level}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 font-mono font-bold text-[#16352E]">{r.priority_score}</td>
                    <td className="py-2.5 px-3">
                      <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold border ${PRIORITY_STYLES[r.priority] ?? ''}`}>
                        {r.priority}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 font-mono text-[#087F5B]">{r.ndvi.toFixed(3)}</td>
                    <td className="py-2.5 px-3 font-mono text-[#D97706]">{r.ndbi.toFixed(3)}</td>
                    <td className="py-2.5 px-3 text-[#16352E] text-[11px] font-medium max-w-[220px]">{r.recommendation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </GlassCard>

      {/* Recommendation Type Distribution */}
      {!loading && topRecTypes.length > 0 && (
        <GlassCard className="space-y-3">
          <div className="border-b border-[#EEF5F1] pb-2.5">
            <h3 className="text-sm font-bold text-[#16352E]">Intervention Distribution in Current Filter Selection</h3>
            <p className="text-xs text-[#64756F] mt-0.5">Most common actions among currently filtered records</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {topRecTypes.map(([rec, count]) => (
              <div key={rec} className="p-3 rounded-xl bg-[#EEF5F1]/60 border border-[#DCE8E3] flex items-center justify-between gap-2">
                <span className="text-xs text-[#16352E] font-medium leading-snug">{rec}</span>
                <span className="text-xs font-bold text-[#087F5B] font-mono shrink-0 bg-white px-2 py-0.5 rounded border border-[#DCE8E3]">
                  {count.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      {/* Full Searchable & Sortable Recommendations Table */}
      <GlassCard className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#EEF5F1] pb-3">
          <div>
            <h3 className="text-sm font-bold text-[#16352E]">Full Planning Recommendations Dataset</h3>
            <p className="text-xs text-[#64756F]">Displaying {displayRecs.length} of {filtered.length.toLocaleString()} locations matching active filters</p>
          </div>
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#64756F] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search by action, city, heat level..."
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(0); }}
              className="pl-8 pr-3 py-1 bg-[#EEF5F1] border border-[#DCE8E3] rounded-lg text-xs focus:outline-none focus:border-[#087F5B] w-64"
            />
          </div>
        </div>

        {loading ? <SkeletonChart /> : displayRecs.length === 0 ? (
          <div className="py-8 text-center text-xs text-[#64756F] flex flex-col items-center gap-2">
            <AlertTriangle className="w-6 h-6 text-amber-400" />
            <p>No recommendations match current filters. Try resetting the global filters above.</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-[#16352E]">
                <thead className="bg-[#EEF5F1] text-[#64756F] font-semibold text-[10px] uppercase border-b border-[#DCE8E3]">
                  <tr>
                    <th className="py-2.5 px-3">City</th>
                    <th className="py-2.5 px-3">Coordinates</th>
                    <th
                      className="py-2.5 px-3 cursor-pointer hover:text-[#16352E] select-none"
                      onClick={() => toggleSort('predicted_lst')}
                    >
                      Predicted LST {renderSortIcon('predicted_lst')}
                    </th>
                    <th className="py-2.5 px-3">Heat Level</th>
                    <th
                      className="py-2.5 px-3 cursor-pointer hover:text-[#16352E] select-none"
                      onClick={() => toggleSort('priority_score')}
                    >
                      Priority Score {renderSortIcon('priority_score')}
                    </th>
                    <th className="py-2.5 px-3">Priority Category</th>
                    <th className="py-2.5 px-3">Recommended Intervention</th>
                    <th 
                      className="py-2.5 px-3 cursor-pointer hover:text-[#16352E] select-none"
                      onClick={() => toggleSort('ndvi')}
                    >
                      NDVI {renderSortIcon('ndvi')}
                    </th>
                    <th 
                      className="py-2.5 px-3 cursor-pointer hover:text-[#16352E] select-none"
                      onClick={() => toggleSort('ndbi')}
                    >
                      NDBI {renderSortIcon('ndbi')}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EEF5F1]">
                  {displayRecs.map((r, i) => (
                    <tr key={i} className="hover:bg-[#EEF5F1]/50 transition-colors">
                      <td className="py-2 px-3 font-semibold text-[#16352E]">{r.city}</td>
                      <td className="py-2 px-3 text-[#64756F] font-mono text-[10px]">{r.lat.toFixed(4)}°N, {r.lng.toFixed(4)}°E</td>
                      <td className="py-2 px-3 font-bold text-[#087F5B] font-mono">{r.predicted_lst}°C</td>
                      <td className="py-2 px-3">
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${HEAT_STYLES[r.heat_level] ?? ''}`}>
                          {r.heat_level}
                        </span>
                      </td>
                      <td className="py-2 px-3 font-mono font-bold text-[#16352E]">{r.priority_score}</td>
                      <td className="py-2 px-3">
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold border ${PRIORITY_STYLES[r.priority] ?? ''}`}>
                          {r.priority}
                        </span>
                      </td>
                      <td className="py-2 px-3 text-[#16352E] text-[11px] font-medium">{r.recommendation}</td>
                      <td className="py-2 px-3 font-mono text-[#087F5B]">{r.ndvi.toFixed(3)}</td>
                      <td className="py-2 px-3 font-mono text-[#D97706]">{r.ndbi.toFixed(3)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {displayRecs.length < filtered.length && (
              <div className="flex items-center justify-center pt-2">
                <button
                  onClick={loadMore}
                  className="px-4 py-2 rounded-xl bg-[#EEF5F1] hover:bg-[#DDF5EA] border border-[#DCE8E3] text-xs font-semibold text-[#087F5B] transition-colors"
                >
                  Load More ({(filtered.length - displayRecs.length).toLocaleString()} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </GlassCard>

      {/* Planning Integrity Disclaimer */}
      <div className="p-4 rounded-2xl bg-[#EEF5F1] border border-[#DCE8E3] text-xs text-[#64756F] flex items-start gap-2.5">
        <Info className="w-4 h-4 text-[#087F5B] shrink-0 mt-0.5" />
        <p className="leading-relaxed text-[11px]">
          <strong className="text-[#16352E]">Decision Support Disclaimer:</strong> Planning recommendations are rule-based advisory guidelines calculated from multi-year satellite surface indicators (NDVI, NDBI, NDWI) and machine-learning predicted land surface temperature. They represent spatial prioritization suggestions to assist urban municipal planners, not guaranteed physical temperature reductions. Detailed engineering and hydrological site surveys should precede capital investments.
        </p>
      </div>
    </div>
  );
};
