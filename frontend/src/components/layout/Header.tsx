import React from 'react';
import { Menu, Globe } from 'lucide-react';
import type { PageId } from './Sidebar';

interface HeaderProps {
  activePage: PageId;
  onOpenMobileSidebar: () => void;
}

const PAGE_TITLES: Record<PageId, { title: string; subtitle: string }> = {
  overview: {
    title: 'Urban Heat Dashboard',
    subtitle: 'AI-powered urban heat intelligence for Mumbai & Pune'
  },
  heatmap: {
    title: 'Spatial Heat Map',
    subtitle: 'Explore thermal geographic patterns and inspect municipal locations'
  },
  analysis: {
    title: 'Microclimate Analysis',
    subtitle: 'Spectral indices correlation and thermal frequency distributions'
  },
  'ai-insights': {
    title: 'AI Model Insights & SHAP',
    subtitle: 'Machine learning model performance and feature contribution explanations'
  },
  recommendations: {
    title: 'Green City Recommendations',
    subtitle: 'Actionable microclimate interventions, site conditions, and environmental benefits'
  },
  planning: {
    title: 'Planning & Action Prioritization',
    subtitle: 'Green urban planning priority actions and microclimate scenario simulation'
  },
  comparison: {
    title: 'City Comparison',
    subtitle: 'Side-by-side thermal distribution for Mumbai and Pune'
  },
  methodology: {
    title: 'Data & Methodology',
    subtitle: 'Satellite data processing pipeline, feature schema, and system integrity'
  }
};

export const Header: React.FC<HeaderProps> = ({
  activePage,
  onOpenMobileSidebar
}) => {
  const pageInfo = PAGE_TITLES[activePage] || {
    title: 'Urban Heat Dashboard',
    subtitle: 'AI-powered urban heat intelligence for Mumbai & Pune'
  };

  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-[#DCE8E3] px-4 sm:px-6 py-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Left: Mobile Menu Trigger + Page Title */}
        <div className="flex items-start gap-3">
          <button
            onClick={onOpenMobileSidebar}
            className="p-2 rounded-xl bg-[#EEF5F1] border border-[#DCE8E3] text-[#16352E] hover:bg-[#DDF5EA] lg:hidden mt-0.5"
            title="Toggle Menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#16352E]">
              {pageInfo.title}
            </h1>
            <p className="text-xs sm:text-sm text-[#64756F] mt-0.5">
              {pageInfo.subtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0 self-end md:self-auto">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEF5F1] border border-[#DCE8E3] text-xs text-[#16352E]">
            <Globe className="w-3.5 h-3.5 text-[#087F5B]" />
            <span>Region: <strong className="font-semibold text-[#14532D]">Mumbai & Pune</strong></span>
          </div>
        </div>
      </div>
    </header>
  );
};
