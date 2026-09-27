import React, { useState } from 'react';
import { FilterProvider } from './context/FilterContext';
import { AppLayout } from './components/layout/AppLayout';
import type { PageId } from './components/layout/Sidebar';
import { Overview } from './pages/Overview';
import { HeatMapPage } from './pages/HeatMapPage';
import { AnalysisPage } from './pages/AnalysisPage';
import { AIInsightsPage } from './pages/AIInsightsPage';
import { PlanningPage } from './pages/PlanningPage';
import { CompareCitiesPage } from './pages/CompareCitiesPage';
import { MethodologyPage } from './pages/MethodologyPage';

export const App: React.FC = () => {
  const [activePage, setActivePage] = useState<PageId>('overview');

  const renderActivePage = () => {
    switch (activePage) {
      case 'overview':
        return <Overview onNavigateToPage={setActivePage} />;
      case 'heatmap':
        return <HeatMapPage onNavigateToPage={setActivePage} />;
      case 'analysis':
        return <AnalysisPage />;
      case 'ai-insights':
        return <AIInsightsPage />;
      case 'planning':
        return <PlanningPage />;
      case 'comparison':
        return <CompareCitiesPage />;
      case 'methodology':
        return <MethodologyPage />;
      default:
        return <Overview onNavigateToPage={setActivePage} />;
    }
  };

  return (
    <FilterProvider>
      <AppLayout activePage={activePage} onSelectPage={setActivePage}>
        {renderActivePage()}
      </AppLayout>
    </FilterProvider>
  );
};

export default App;
