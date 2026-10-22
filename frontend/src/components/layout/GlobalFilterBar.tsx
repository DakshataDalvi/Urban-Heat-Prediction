import React from 'react';
import { Filter, RotateCcw, MapPin, Calendar, Flame, X, Star } from 'lucide-react';
import { useFilters } from '../../context/FilterContext';
import type { CityName, HeatLevel, PriorityLevel } from '../../types/data';

export const GlobalFilterBar: React.FC = () => {
  const { filters, setCity, setYear, setSeverity, setPriority, resetFilters, activeFilterCount } = useFilters();

  return (
    <div className="bg-white/80 backdrop-blur-md border-b border-[#DCE8E3] px-4 sm:px-6 py-2.5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Left: Filter label */}
        <div className="flex items-center gap-2 text-xs font-semibold text-[#16352E]">
          <Filter className="w-3.5 h-3.5 text-[#087F5B]" />
          <span>Filters</span>
          {activeFilterCount > 0 && (
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#DDF5EA] text-[#087F5B] border border-[#087F5B]/30">
              {activeFilterCount} active
            </span>
          )}
        </div>

        {/* Center: Select Dropdowns */}
        <div className="flex items-center gap-2.5 flex-wrap">
          {/* City Filter */}
          <div className="relative flex items-center">
            <MapPin className="w-3.5 h-3.5 text-[#64756F] absolute left-2.5 pointer-events-none" />
            <select
              value={filters.city}
              onChange={(e) => setCity(e.target.value as CityName)}
              className="pl-8 pr-7 py-1 bg-[#EEF5F1] hover:bg-white border border-[#DCE8E3] rounded-lg text-xs font-medium text-[#16352E] focus:outline-none focus:border-[#087F5B] transition-colors appearance-none cursor-pointer shadow-xs"
            >
              <option value="All Regions">Both Cities</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Pune">Pune</option>
            </select>
          </div>

          {/* Year Filter */}
          <div className="relative flex items-center">
            <Calendar className="w-3.5 h-3.5 text-[#64756F] absolute left-2.5 pointer-events-none" />
            <select
              value={filters.year}
              onChange={(e) => setYear(e.target.value === 'All Years' ? 'All Years' : Number(e.target.value))}
              className="pl-8 pr-7 py-1 bg-[#EEF5F1] hover:bg-white border border-[#DCE8E3] rounded-lg text-xs font-medium text-[#16352E] focus:outline-none focus:border-[#087F5B] transition-colors appearance-none cursor-pointer shadow-xs"
            >
              <option value="All Years">All Years</option>
              <option value="2025">2025</option>
              <option value="2024">2024</option>
              <option value="2023">2023</option>
              <option value="2022">2022</option>
              <option value="2021">2021</option>
              <option value="2020">2020</option>
            </select>
          </div>

          {/* Heat Level Filter */}
          <div className="relative flex items-center">
            <Flame className="w-3.5 h-3.5 text-[#64756F] absolute left-2.5 pointer-events-none" />
            <select
              value={filters.severity}
              onChange={(e) => setSeverity(e.target.value as HeatLevel | 'All Severities')}
              className="pl-8 pr-7 py-1 bg-[#EEF5F1] hover:bg-white border border-[#DCE8E3] rounded-lg text-xs font-medium text-[#16352E] focus:outline-none focus:border-[#087F5B] transition-colors appearance-none cursor-pointer shadow-xs"
            >
              <option value="All Severities">All Heat Levels</option>
              <option value="High">High (&gt;41.1°C)</option>
              <option value="Moderate">Moderate (35.8–41.1°C)</option>
              <option value="Low">Low (≤35.8°C)</option>
            </select>
          </div>

          {/* Priority Filter */}
          <div className="relative flex items-center">
            <Star className="w-3.5 h-3.5 text-[#64756F] absolute left-2.5 pointer-events-none" />
            <select
              value={filters.priority}
              onChange={(e) => setPriority(e.target.value as PriorityLevel | 'All Priorities')}
              className="pl-8 pr-7 py-1 bg-[#EEF5F1] hover:bg-white border border-[#DCE8E3] rounded-lg text-xs font-medium text-[#16352E] focus:outline-none focus:border-[#087F5B] transition-colors appearance-none cursor-pointer shadow-xs"
            >
              <option value="All Priorities">All Priorities</option>
              <option value="Very High">Very High Priority</option>
              <option value="High">High Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="Low">Low Priority</option>
            </select>
          </div>

          {/* Reset Button */}
          {activeFilterCount > 0 && (
            <button
              onClick={resetFilters}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#EEF5F1] hover:bg-[#DDF5EA] text-[#087F5B] text-xs font-medium transition-colors border border-[#DCE8E3]"
              title="Reset all filters"
            >
              <RotateCcw className="w-3 h-3 text-[#087F5B]" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Active Filter Chips */}
      {activeFilterCount > 0 && (
        <div className="mt-2 pt-2 border-t border-[#EEF5F1] flex items-center gap-2 flex-wrap text-xs">
          <span className="text-[#64756F] text-[11px]">Active:</span>
          {filters.city !== 'All Regions' && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#DDF5EA] text-[#087F5B] border border-[#087F5B]/20 text-[11px]">
              City: {filters.city}
              <button onClick={() => setCity('All Regions')} className="hover:text-[#16352E]">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {filters.year !== 'All Years' && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#DDF5EA] text-[#087F5B] border border-[#087F5B]/20 text-[11px]">
              Year: {filters.year}
              <button onClick={() => setYear('All Years')} className="hover:text-[#16352E]">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {filters.severity !== 'All Severities' && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#DDF5EA] text-[#087F5B] border border-[#087F5B]/20 text-[11px]">
              Heat: {filters.severity}
              <button onClick={() => setSeverity('All Severities')} className="hover:text-[#16352E]">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {filters.priority !== 'All Priorities' && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#DDF5EA] text-[#087F5B] border border-[#087F5B]/20 text-[11px]">
              Priority: {filters.priority}
              <button onClick={() => setPriority('All Priorities')} className="hover:text-[#16352E]">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
        </div>
      )}
    </div>
  );
};
