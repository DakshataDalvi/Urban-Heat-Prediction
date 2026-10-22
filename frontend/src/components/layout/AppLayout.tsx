import React, { useState } from 'react';
import type { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import type { PageId } from './Sidebar';
import { Header } from './Header';
import { GlobalFilterBar } from './GlobalFilterBar';
import { LiveWeatherHeaderBar } from './LiveWeatherHeaderBar';
import { Leaf } from 'lucide-react';

interface AppLayoutProps {
  activePage: PageId;
  onSelectPage: (page: PageId) => void;
  children: ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({
  activePage,
  onSelectPage,
  children
}) => {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F5F8F6] text-[#16352E] flex flex-col font-sans selection:bg-[#DDF5EA] selection:text-[#087F5B]">
      {/* Sidebar Navigation */}
      <Sidebar
        activePage={activePage}
        onSelectPage={onSelectPage}
        isOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      {/* Main Content Area Offset for Desktop Sidebar (w-64) */}
      <div className="lg:pl-64 flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <Header
          activePage={activePage}
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
        />

        {/* Global Filter Bar */}
        <GlobalFilterBar />

        {/* Global Live Weather Atmospheric Bar */}
        <LiveWeatherHeaderBar />

        {/* Dynamic Page Container */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 overflow-x-hidden">
          {children}
        </main>

        {/* Clean Light Footer Bar */}
        <footer className="bg-white border-t border-[#DCE8E3] px-4 sm:px-6 py-3 text-xs text-[#64756F]">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Leaf className="w-4 h-4 text-[#087F5B] shrink-0" />
              <span>
                <strong>UrbanHeat AI</strong> — AI-Based Urban Heat Prediction & Smart Green City Planning (Mumbai & Pune)
              </span>
            </div>

            <div className="flex items-center gap-3 text-[11px] text-[#64756F]">
              <span>Study Period: <strong>2020–2025</strong></span>
              <span>·</span>
              <span>Features: <strong>NDVI, NDBI, NDWI, Lat, Long, Year</strong></span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};
