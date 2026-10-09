import React, { useState, useEffect } from 'react';
import { Trees, Search, AlertTriangle, Info, Star, ChevronDown, ChevronUp } from 'lucide-react';
import type { RecommendationPoint } from '../types/data';
import { useFilters } from '../context/FilterContext';
import { loadRecommendations, getTopPriorityAreas } from '../services/csvDataService';
import { GlassCard } from '../components/common/GlassCard';
import { SkeletonChart } from '../components/common/SkeletonLoader';

const PRIORITY_STYLES: Record<string, string> = {
  'Very High': 'bg-red-100 text-red-700 border-red-200',
  'High':      'bg-orange-100 text-orange-700 border-orange-200',
  'Medium':    'bg-amber-100 text-amber-700 border-amber-200',
  'Low':       'bg-green-100 text-green-700 border-green-200',
};

const HEAT_STYLES: Record<string, string> = {
  'High':     'bg-red-100 text-red-700',
  'Moderate': 'bg-amber-100 text-amber-700',
  'Low':      'bg-green-100 text-green-700',
};

export const PlanningPage: React.FC = () => {
  const { filters } = useFilters();
  const [allRecs, setAllRecs] = useState<RecommendationPoint[]>([]);
  const [filtered, setFiltered] = useState<RecommendationPoint[]>([]);
  const [displayRecs, setDisplayRecs] = useState<RecommendationPoint[]>([]);
  const [topAreas, setTopAreas] = useState<RecommendationPoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [sortField, setSortField] = useState<'priority_score' | 'predicted_lst'>('priority_score');
  const [sortAsc, setSortAsc] = useState(false);
  const [page, setPage] = useState(0);
  const PAGE_SIZE = 20;

  useEffect(() => {
    loadRecommendations().then(recs => {
      setAllRecs(recs);
      setTopAreas(getTopPriorityAreas(recs, 10));
      setLoading(false);
    });
  }, []);

  useEffect(() => {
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
        r.priority.toLowerCase().includes(q)
      );
    }
    const sorted = [...data].sort((a, b) => {
      const diff = sortField === 'priority_score'
        ? a.priority_score - b.priority_score
        : a.predicted_lst - b.predicted_lst;
      return sortAsc ? diff : -diff;
    });
    setFiltered(sorted);
    setPage(0);
    setDisplayRecs(sorted.slice(0, PAGE_SIZE));
  }, [allRecs, filters, search, sortField, sortAsc]);

  const loadMore = () => {
    const next = page + 1;
    setPage(next);
    setDisplayRecs(filtered.slice(0, (next + 1) * PAGE_SIZE));
  };

  const toggleSort = (field: 'priority_score' | 'predicted_lst') => {
    if (sortField === field) setSortAsc(a => !a);
    else { setSortField(field); setSortAsc(false); }
  };

  const SortIcon = ({ field }: { field: typeof sortField }) =>
    sortField !== field ? null :
    sortAsc ? <ChevronUp className="w-3 h-3 inline ml-0.5" /> : <ChevronDown className="w-3 h-3 inline ml-0.5" />;

  // Recommendation type summary
  const recTypeCounts: Record<string, number> = {};
  filtered.forEach(r => { recTypeCounts[r.recommendation] = (recTypeCounts[r.recommendation] || 0) + 1; });
  const topRecTypes = Object.entries(recTypeCounts).sort((a, b) => b[1] - a[1]).slice(0, 6);

  return (
    <div className="space-y-6">
      {/* Header */}
      <GlassCard className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-bold text-[#16352E]">
          <Trees className="w-4 h-4 text-[#087F5B]" />
          <span>Smart Green-City Recommendations (Week 8)</span>
        </div>
        <div className="text-xs text-[#64756F]">
          Showing <strong className="text-[#16352E]">{filtered.length.toLocaleString()}</strong> of{' '}
          <strong className="text-[#16352E]">{allRecs.length.toLocaleString()}</strong> recommendation locations
        </div>
      </GlassCard>

      {/* Top Priority Areas */}
      <GlassCard elevated className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#EEF5F1] pb-3">
          <div>
            <h3 className="text-base font-bold text-[#16352E] flex items-center gap-2">
              <Star className="w-4 h-4 text-[#087F5B]" />
              <span>Top Priority Areas for Intervention</span>
            </h3>
            <p className="text-xs text-[#64756F]">Sorted by priority score (highest = most urgent)</p>
          </div>
        </div>

        {loading ? <SkeletonChart /> : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-[#16352E]">
              <thead className="bg-[#EEF5F1] text-[#64756F] font-semibold text-[10px] uppercase border-b border-[#DCE8E3]">
                <tr>
                  <th className="py-2.5 px-3">#</th>
                  <th className="py-2.5 px-3">City</th>
                  <th className="py-2.5 px-3">Predicted LST</th>
                  <th className="py-2.5 px-3">Heat Level</th>
                  <th className="py-2.5 px-3">Priority Score</th>
                  <th className="py-2.5 px-3">Priority</th>
                  <th className="py-2.5 px-3">Recommendation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF5F1]">
                {topAreas.map((r, i) => (
                  <tr key={i} className="hover:bg-[#EEF5F1]/50 transition-colors">
                    <td className="py-2.5 px-3 text-[#64756F] font-mono">#{i + 1}</td>
                    <td className="py-2.5 px-3 font-semibold text-[#16352E]">{r.city}</td>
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
                    <td className="py-2.5 px-3 text-[#64756F] text-[11px] max-w-[200px]">{r.recommendation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </GlassCard>

      {/* Recommendation Type Summary */}
      {!loading && topRecTypes.length > 0 && (
        <GlassCard className="space-y-3">
          <div className="border-b border-[#EEF5F1] pb-2.5">
            <h3 className="text-sm font-bold text-[#16352E]">Recommendation Distribution (Filtered)</h3>
            <p className="text-xs text-[#64756F] mt-0.5">Most common recommendations in current filter set</p>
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

      {/* Searchable Recommendations Table */}
      <GlassCard className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#EEF5F1] pb-3">
          <h3 className="text-sm font-bold text-[#16352E]">All Recommendations</h3>
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#64756F] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search by recommendation, city..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-8 pr-3 py-1 bg-[#EEF5F1] border border-[#DCE8E3] rounded-lg text-xs focus:outline-none focus:border-[#087F5B] w-64"
            />
          </div>
        </div>

        {loading ? <SkeletonChart /> : displayRecs.length === 0 ? (
          <div className="py-8 text-center text-xs text-[#64756F] flex flex-col items-center gap-2">
            <AlertTriangle className="w-6 h-6 text-amber-400" />
            <p>No recommendations match current filters. Try adjusting the filters above.</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-[#16352E]">
                <thead className="bg-[#EEF5F1] text-[#64756F] font-semibold text-[10px] uppercase border-b border-[#DCE8E3]">
                  <tr>
                    <th className="py-2.5 px-3">City</th>
                    <th
                      className="py-2.5 px-3 cursor-pointer hover:text-[#16352E] select-none"
                      onClick={() => toggleSort('predicted_lst')}
                    >
                      Predicted LST <SortIcon field="predicted_lst" />
                    </th>
                    <th className="py-2.5 px-3">Heat Level</th>
                    <th
                      className="py-2.5 px-3 cursor-pointer hover:text-[#16352E] select-none"
                      onClick={() => toggleSort('priority_score')}
                    >
                      Priority Score <SortIcon field="priority_score" />
                    </th>
                    <th className="py-2.5 px-3">Priority</th>
                    <th className="py-2.5 px-3">Recommendation</th>
                    <th className="py-2.5 px-3">NDVI</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EEF5F1]">
                  {displayRecs.map((r, i) => (
                    <tr key={i} className="hover:bg-[#EEF5F1]/50 transition-colors">
                      <td className="py-2 px-3 font-semibold text-[#16352E]">{r.city}</td>
                      <td className="py-2 px-3 font-bold text-[#087F5B] font-mono">{r.predicted_lst}°C</td>
                      <td className="py-2 px-3">
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${HEAT_STYLES[r.heat_level] ?? ''}`}>
                          {r.heat_level}
                        </span>
                      </td>
                      <td className="py-2 px-3 font-mono text-[#16352E]">{r.priority_score}</td>
                      <td className="py-2 px-3">
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold border ${PRIORITY_STYLES[r.priority] ?? ''}`}>
                          {r.priority}
                        </span>
                      </td>
                      <td className="py-2 px-3 text-[#64756F] text-[11px]">{r.recommendation}</td>
                      <td className="py-2 px-3 font-mono text-[#087F5B]">{r.ndvi.toFixed(3)}</td>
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

      {/* Disclaimer */}
      <div className="p-4 rounded-2xl bg-[#EEF5F1] border border-[#DCE8E3] text-xs text-[#64756F] flex items-start gap-2.5">
        <Info className="w-4 h-4 text-[#087F5B] shrink-0 mt-0.5" />
        <p className="leading-relaxed text-[11px]">
          <strong className="text-[#16352E]">Disclaimer:</strong> The recommendations are rule-based decision-support suggestions derived from satellite indicators (NDVI, NDBI, NDWI) and predicted land surface temperature. They are intended to support urban planning analysis and are not a substitute for detailed field surveys or engineering assessment. LST refers to land surface temperature (not air temperature). Recommendations are planning suggestions, not guaranteed intervention outcomes.
        </p>
      </div>
    </div>
  );
};
