import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { GlobalFilterState, CityName, HeatLevel, PriorityLevel } from '../types/data';

interface FilterContextType {
  filters: GlobalFilterState;
  setCity: (city: CityName) => void;
  setYear: (year: number | 'All Years') => void;
  setSeverity: (severity: HeatLevel | 'All Severities') => void;
  setPriority: (priority: PriorityLevel | 'All Priorities') => void;
  resetFilters: () => void;
  activeFilterCount: number;
}

const defaultFilters: GlobalFilterState = {
  city: 'All Regions',
  year: 'All Years',
  severity: 'All Severities',
  priority: 'All Priorities',
};

const FilterContext = createContext<FilterContextType | undefined>(undefined);

export const FilterProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [filters, setFilters] = useState<GlobalFilterState>(defaultFilters);

  const setCity = (city: CityName) => setFilters(prev => ({ ...prev, city }));
  const setYear = (year: number | 'All Years') => setFilters(prev => ({ ...prev, year }));
  const setSeverity = (severity: HeatLevel | 'All Severities') => setFilters(prev => ({ ...prev, severity }));
  const setPriority = (priority: PriorityLevel | 'All Priorities') => setFilters(prev => ({ ...prev, priority }));
  const resetFilters = () => setFilters(defaultFilters);

  const activeFilterCount =
    (filters.city !== 'All Regions' ? 1 : 0) +
    (filters.year !== 'All Years' ? 1 : 0) +
    (filters.severity !== 'All Severities' ? 1 : 0) +
    (filters.priority !== 'All Priorities' ? 1 : 0);

  return (
    <FilterContext.Provider value={{ filters, setCity, setYear, setSeverity, setPriority, resetFilters, activeFilterCount }}>
      {children}
    </FilterContext.Provider>
  );
};

export const useFilters = (): FilterContextType => {
  const context = useContext(FilterContext);
  if (!context) throw new Error('useFilters must be used within a FilterProvider');
  return context;
};
