import React, { useState, useMemo } from 'react';
import { 
  Sparkles, 
  Search, 
  MapPin, 
  Layers, 
  CheckCircle2, 
  AlertTriangle, 
  Info, 
  RotateCcw,
  Leaf,
  Building2,
  Droplets,
  ShieldCheck,
  TrendingDown
} from 'lucide-react';
import { RECOMMENDATION_LIBRARY } from '../data/recommendationLibrary';
import { GlassCard } from '../components/common/GlassCard';
import { LiveWeatherCard } from '../components/common/LiveWeatherCard';

const CATEGORY_ICONS: Record<string, React.FC<{ className?: string }>> = {
  'Urban Greenery': Leaf,
  'Cooler Built Environments': Building2,
  'Blue-Green Infrastructure': Droplets,
  'Urban Planning & Conservation': ShieldCheck,
};

const HEAT_STYLES: Record<string, string> = {
  'High':     'bg-red-100 text-red-700 border-red-200',
  'Moderate': 'bg-amber-100 text-amber-700 border-amber-200',
  'Low':      'bg-green-100 text-green-700 border-green-200',
};

const PRIORITY_STYLES: Record<string, string> = {
  'Very High': 'bg-red-500 text-white',
  'High':      'bg-orange-500 text-white',
  'Medium':    'bg-amber-500 text-white',
  'Low':       'bg-emerald-600 text-white',
};

export const RecommendationsPage: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState<'All' | 'Mumbai' | 'Pune'>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedHeat, setSelectedHeat] = useState<string>('All');
  const [selectedPriority, setSelectedPriority] = useState<string>('All');
  const [search, setSearch] = useState('');

  // Filter recommendations from the 20-item curated library
  const filteredItems = useMemo(() => {
    return RECOMMENDATION_LIBRARY.filter(item => {
      if (selectedCity !== 'All' && item.city !== selectedCity) return false;
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (selectedHeat !== 'All' && item.heat_level !== selectedHeat) return false;
      if (selectedPriority !== 'All' && item.priority !== selectedPriority) return false;

      if (search.trim()) {
        const q = search.toLowerCase();
        const matchesTitle = item.title.toLowerCase().includes(q);
        const matchesCategory = item.category.toLowerCase().includes(q);
        const matchesCity = item.city.toLowerCase().includes(q);
        const matchesContext = item.localContext.toLowerCase().includes(q);
        const matchesRationale = item.rationale.toLowerCase().includes(q);
        const matchesActions = item.actions.some(a => a.toLowerCase().includes(q));
        if (!matchesTitle && !matchesCategory && !matchesCity && !matchesContext && !matchesRationale && !matchesActions) {
          return false;
        }
      }
      return true;
    });
  }, [selectedCity, selectedCategory, selectedHeat, selectedPriority, search]);

  const resetFilters = () => {
    setSelectedCity('All');
    setSelectedCategory('All');
    setSelectedHeat('All');
    setSelectedPriority('All');
    setSearch('');
  };

  const activeFilterCount = (selectedCity !== 'All' ? 1 : 0) +
    (selectedCategory !== 'All' ? 1 : 0) +
    (selectedHeat !== 'All' ? 1 : 0) +
    (selectedPriority !== 'All' ? 1 : 0) +
    (search.trim() ? 1 : 0);

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    RECOMMENDATION_LIBRARY.forEach(r => {
      counts[r.category] = (counts[r.category] || 0) + 1;
    });
    return counts;
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <GlassCard className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-[#DDF5EA] text-[#087F5B]">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-base font-extrabold text-[#16352E]">
              Smart Green City Planning Recommendations Library
            </h1>
            <p className="text-xs text-[#64756F] mt-0.5">
              20 distinct, evidence-based urban climate interventions tailored to real Mumbai &amp; Pune satellite observations
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-2 text-xs font-mono text-[#087F5B] bg-[#DDF5EA] px-3 py-1.5 rounded-xl border border-[#087F5B]/20">
            <span>20 Distinct Planning Actions (10 Mumbai · 10 Pune)</span>
          </div>
          <span className="px-2 py-1 rounded-xl text-[10px] font-semibold bg-[#EEF5F1] text-[#64756F] border border-[#DCE8E3]">
            Paired with Precomputed Landsat 8/9 Sample Points
          </span>
        </div>
      </GlassCard>

      {/* Live Meteorological Context */}
      <LiveWeatherCard initialCity="Mumbai" />

      {/* Category Pills Overview */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {(Object.entries(CATEGORY_ICONS) as [string, React.FC<{ className?: string }>][]).map(([catName, IconComponent]) => {
          const isSelected = selectedCategory === catName;
          return (
            <button
              key={catName}
              onClick={() => setSelectedCategory(isSelected ? 'All' : catName)}
              className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'bg-[#087F5B] text-white border-[#087F5B] shadow-sm'
                  : 'bg-white hover:bg-[#EEF5F1] text-[#16352E] border-[#DCE8E3]'
              }`}
            >
              <div className="flex items-center justify-between">
                <IconComponent className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-[#087F5B]'}`} />
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full font-bold ${
                  isSelected ? 'bg-white/20 text-white' : 'bg-[#EEF5F1] text-[#087F5B]'
                }`}>
                  {categoryCounts[catName] ?? 5} actions
                </span>
              </div>
              <span className="text-xs font-bold mt-2 leading-tight block">
                {catName}
              </span>
            </button>
          );
        })}
      </div>

      {/* Filter and Search Controls */}
      <GlassCard elevated className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-[#EEF5F1] pb-3">
          <div className="flex items-center gap-2 text-xs font-bold text-[#16352E]">
            <Layers className="w-4 h-4 text-[#087F5B]" />
            <span>Intervention Catalog Filters</span>
            {activeFilterCount > 0 && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#DDF5EA] text-[#087F5B] border border-[#087F5B]/30">
                {activeFilterCount} Active
              </span>
            )}
          </div>

          {/* Search Box */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#64756F] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search by action, category, context..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-8 pr-3 py-1.5 bg-[#EEF5F1] border border-[#DCE8E3] rounded-lg text-xs focus:outline-none focus:border-[#087F5B] w-full sm:w-72"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          {/* City Filter */}
          <div>
            <label className="text-[10px] font-bold text-[#64756F] uppercase block mb-1">City Region</label>
            <select
              value={selectedCity}
              onChange={e => setSelectedCity(e.target.value as any)}
              className="w-full p-2 bg-[#EEF5F1] border border-[#DCE8E3] rounded-lg font-medium text-[#16352E] focus:outline-none focus:border-[#087F5B]"
            >
              <option value="All">All Cities (20 Interventions)</option>
              <option value="Mumbai">Mumbai (10 Interventions)</option>
              <option value="Pune">Pune (10 Interventions)</option>
            </select>
          </div>

          {/* Category Filter */}
          <div>
            <label className="text-[10px] font-bold text-[#64756F] uppercase block mb-1">Intervention Category</label>
            <select
              value={selectedCategory}
              onChange={e => setSelectedCategory(e.target.value)}
              className="w-full p-2 bg-[#EEF5F1] border border-[#DCE8E3] rounded-lg font-medium text-[#16352E] focus:outline-none focus:border-[#087F5B]"
            >
              <option value="All">All Categories</option>
              <option value="Urban Greenery">Urban Greenery</option>
              <option value="Cooler Built Environments">Cooler Built Environments</option>
              <option value="Blue-Green Infrastructure">Blue-Green Infrastructure</option>
              <option value="Urban Planning & Conservation">Urban Planning &amp; Conservation</option>
            </select>
          </div>

          {/* Heat Level Filter */}
          <div>
            <label className="text-[10px] font-bold text-[#64756F] uppercase block mb-1">Heat Severity</label>
            <select
              value={selectedHeat}
              onChange={e => setSelectedHeat(e.target.value)}
              className="w-full p-2 bg-[#EEF5F1] border border-[#DCE8E3] rounded-lg font-medium text-[#16352E] focus:outline-none focus:border-[#087F5B]"
            >
              <option value="All">All Heat Levels</option>
              <option value="High">High (&gt;41.1°C)</option>
              <option value="Moderate">Moderate (35.8–41.1°C)</option>
              <option value="Low">Low (≤35.8°C)</option>
            </select>
          </div>

          {/* Priority Level Filter */}
          <div>
            <label className="text-[10px] font-bold text-[#64756F] uppercase block mb-1">Planning Priority</label>
            <select
              value={selectedPriority}
              onChange={e => setSelectedPriority(e.target.value)}
              className="w-full p-2 bg-[#EEF5F1] border border-[#DCE8E3] rounded-lg font-medium text-[#16352E] focus:outline-none focus:border-[#087F5B]"
            >
              <option value="All">All Priorities</option>
              <option value="Very High">Very High Priority (≥75)</option>
              <option value="High">High Priority (60–75)</option>
              <option value="Medium">Medium Priority (40–60)</option>
              <option value="Low">Low Priority (&lt;40)</option>
            </select>
          </div>
        </div>

        {activeFilterCount > 0 && (
          <div className="flex items-center justify-between pt-1">
            <span className="text-xs text-[#64756F]">
              Showing <strong className="text-[#16352E]">{filteredItems.length}</strong> of 20 distinct interventions
            </span>
            <button
              onClick={resetFilters}
              className="flex items-center gap-1 text-xs text-[#087F5B] hover:underline font-semibold"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset All Filters</span>
            </button>
          </div>
        )}
      </GlassCard>

      {/* Grid of Distinct 20 Recommendations */}
      {filteredItems.length === 0 ? (
        <GlassCard className="py-12 text-center flex flex-col items-center justify-center gap-3">
          <AlertTriangle className="w-8 h-8 text-amber-500" />
          <h3 className="text-sm font-bold text-[#16352E]">No Recommendations Match Current Criteria</h3>
          <p className="text-xs text-[#64756F] max-w-md">
            Try adjusting your heat level or priority filters to view other interventions in the library.
          </p>
          <button
            onClick={resetFilters}
            className="mt-2 px-4 py-2 bg-[#087F5B] text-white text-xs font-semibold rounded-xl hover:bg-[#076b4d] transition-colors"
          >
            Clear Filters
          </button>
        </GlassCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item) => {
            const Icon = CATEGORY_ICONS[item.category] || Leaf;

            return (
              <GlassCard 
                key={item.id} 
                elevated 
                className="flex flex-col justify-between overflow-hidden p-0 transition-all hover:shadow-md hover:border-[#087F5B]/40 group"
              >
                <div>
                  {/* Card Header Image with Floating Badges */}
                  <div className="relative h-48 w-full bg-[#16352E] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        e.currentTarget.nextElementSibling?.classList.remove('hidden');
                      }}
                    />
                    {/* SVG Gradient Fallback */}
                    <div className={`hidden absolute inset-0 bg-gradient-to-br ${item.fallbackGradient} flex flex-col items-center justify-center p-4 text-white text-center`}>
                      <Icon className="w-10 h-10 opacity-80 mb-2" />
                      <span className="font-bold text-xs tracking-wide uppercase">{item.title}</span>
                    </div>

                    {/* Gradient overlay for readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

                    {/* Floating Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-1.5">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-white/95 backdrop-blur-md text-[#16352E] shadow-xs flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#087F5B]" />
                        <span>{item.city}</span>
                      </span>

                      <div className="flex items-center gap-1.5">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border backdrop-blur-md ${HEAT_STYLES[item.heat_level]}`}>
                          {item.heat_level} Heat
                        </span>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold shadow-xs ${PRIORITY_STYLES[item.priority]}`}>
                          {item.priority}
                        </span>
                      </div>
                    </div>

                    {/* Bottom overlay: Category & Coordinates */}
                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white text-xs">
                      <div className="flex items-center gap-1.5">
                        <Icon className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                        <span className="text-[11px] font-semibold truncate">{item.category}</span>
                      </div>
                      <span className="text-[10px] font-mono opacity-85">
                        {item.lat.toFixed(4)}°N, {item.lng.toFixed(4)}°E
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-4 space-y-3.5">
                    {/* Title & Local Context */}
                    <div>
                      <h3 className="text-sm font-extrabold text-[#16352E] leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-[11px] text-[#087F5B] font-semibold mt-0.5 flex items-center gap-1">
                        <span>📍</span>
                        <span>{item.localContext}</span>
                      </p>
                    </div>

                    {/* Detected Surface Conditions */}
                    <div className="p-2.5 rounded-xl bg-[#F5F8F6] border border-[#DCE8E3] text-[11px] space-y-1.5">
                      <div className="flex justify-between items-center text-[#64756F] font-bold text-[10px] uppercase border-b border-[#DCE8E3]/60 pb-1">
                        <span>Measured Surface Conditions</span>
                        <span className="font-mono text-[#087F5B]">Score: {item.priority_score} / 100</span>
                      </div>
                      <div className="grid grid-cols-2 gap-x-2 gap-y-1 font-mono text-[10px]">
                        <div className="flex justify-between">
                          <span className="text-[#64756F]">🔥 Pred LST:</span>
                          <span className="font-bold text-[#16352E]">{item.predicted_lst}°C</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#64756F]">🌿 NDVI:</span>
                          <span className="font-bold text-[#087F5B]">{item.ndvi.toFixed(3)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#64756F]">🏙️ NDBI:</span>
                          <span className="font-bold text-[#D97706]">{item.ndbi.toFixed(3)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#64756F]">💧 NDWI:</span>
                          <span className="font-bold text-[#0284C7]">{item.ndwi.toFixed(3)}</span>
                        </div>
                      </div>
                    </div>

                    {/* Scientific Justification */}
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#64756F] block">
                        Scientific Rationale
                      </span>
                      <p className="text-xs text-[#16352E] leading-relaxed">
                        {item.rationale}
                      </p>
                    </div>

                    {/* Practical Actions */}
                    <div className="space-y-1.5 pt-2 border-t border-[#EEF5F1]">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#087F5B] block">
                        Practical Implementation Actions
                      </span>
                      <ul className="space-y-1 text-[11px] text-[#64756F]">
                        {item.actions.map((act, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#087F5B] shrink-0 mt-0.5" />
                            <span>{act}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Card Footer: Expected Environmental Benefits */}
                <div className="p-3 bg-[#EEF5F1]/70 border-t border-[#DCE8E3] rounded-b-2xl text-[11px] text-[#16352E] space-y-1">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase text-[#087F5B]">
                    <TrendingDown className="w-3 h-3 text-[#087F5B]" />
                    <span>Expected Environmental Benefits</span>
                  </div>
                  <ul className="space-y-0.5 text-[11px] text-[#64756F]">
                    {item.expectedBenefits.slice(0, 2).map((b, i) => (
                      <li key={i} className="flex items-start gap-1">
                        <span className="text-[#087F5B] font-bold">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </GlassCard>
            );
          })}
        </div>
      )}

      {/* Advisory Note */}
      <div className="p-4 rounded-2xl bg-[#EEF5F1] border border-[#DCE8E3] text-xs text-[#64756F] flex items-start gap-2.5">
        <Info className="w-4 h-4 text-[#087F5B] shrink-0 mt-0.5" />
        <p className="leading-relaxed text-[11px]">
          <strong className="text-[#16352E]">Planning Guidance:</strong> This library provides 20 distinct, targeted green-city actions (10 for Mumbai, 10 for Pune) matched to actual satellite surface indicators (NDVI, NDBI, NDWI) and machine-learning predicted Land Surface Temperature (LST). They represent strategic decision-support suggestions for urban foresters and municipal engineers, rather than guaranteed fixed temperature reductions.
        </p>
      </div>
    </div>
  );
};
