import React from 'react';
import { 
  LayoutDashboard, 
  Map, 
  BarChart3, 
  BrainCircuit, 
  Trees, 
  GitCompare, 
  Database, 
  Leaf, 
  ChevronRight,
  X,
  Sparkles
} from 'lucide-react';

export type PageId = 
  | 'overview'
  | 'heatmap'
  | 'analysis'
  | 'ai-insights'
  | 'recommendations'
  | 'planning'
  | 'comparison'
  | 'methodology';

interface NavItem {
  id: PageId;
  label: string;
  icon: React.FC<{ className?: string }>;
  isSecondary?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'heatmap', label: 'Heat Map', icon: Map },
  { id: 'analysis', label: 'Analysis', icon: BarChart3 },
  { id: 'ai-insights', label: 'AI Insights', icon: BrainCircuit },
  { id: 'recommendations', label: 'Recommendations', icon: Sparkles },
  { id: 'planning', label: 'Planning', icon: Trees },
  
  { id: 'comparison', label: 'Compare Cities', icon: GitCompare, isSecondary: true },
  { id: 'methodology', label: 'Data & Methodology', icon: Database, isSecondary: true },
];

interface SidebarProps {
  activePage: PageId;
  onSelectPage: (page: PageId) => void;
  isOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activePage,
  onSelectPage,
  isOpen,
  onCloseMobile
}) => {
  const primaryItems = NAV_ITEMS.filter(i => !i.isSecondary);
  const secondaryItems = NAV_ITEMS.filter(i => i.isSecondary);

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div 
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-[#16352E]/30 backdrop-blur-xs lg:hidden transition-opacity"
        />
      )}

      <aside className={`
        fixed top-0 left-0 bottom-0 z-50 w-64 bg-white border-r border-[#DCE8E3]
        flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Brand Header */}
        <div className="p-5 border-b border-[#EEF5F1] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-[#087F5B] text-white shadow-sm">
              <Leaf className="w-5 h-5 fill-current" />
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="font-extrabold text-base tracking-tight text-[#16352E]">UrbanHeat</span>
                <span className="text-xs font-bold text-[#087F5B]">AI</span>
              </div>
              <p className="text-[11px] font-medium text-[#64756F]">
                Urban Heat Intelligence
              </p>
            </div>
          </div>
          
          <button 
            onClick={onCloseMobile}
            className="p-1 rounded-lg text-[#64756F] hover:text-[#16352E] hover:bg-[#EEF5F1] lg:hidden"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Section */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          <div className="px-3 py-1.5 text-[11px] font-bold text-[#64756F] uppercase tracking-wider">
            Core Module
          </div>
          
          {primaryItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => {
                  onSelectPage(item.id);
                  onCloseMobile();
                }}
                className={`
                  w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-colors group
                  ${isActive 
                    ? 'bg-[#DDF5EA] text-[#087F5B] font-semibold border border-[#087F5B]/20 shadow-xs' 
                    : 'text-[#64756F] hover:bg-[#EEF5F1] hover:text-[#16352E]'}
                `}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#087F5B]' : 'text-[#64756F] group-hover:text-[#16352E]'}`} />
                <span className="flex-1">{item.label}</span>
                <ChevronRight className={`w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity ${isActive ? 'opacity-100 text-[#087F5B]' : 'text-[#64756F]'}`} />
              </button>
            );
          })}

          {/* Section Divider */}
          <div className="my-3 pt-3 border-t border-[#EEF5F1]">
            <div className="px-3 py-1.5 text-[11px] font-bold text-[#64756F] uppercase tracking-wider">
              Benchmarking
            </div>
          </div>

          {secondaryItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => {
                  onSelectPage(item.id);
                  onCloseMobile();
                }}
                className={`
                  w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-colors group
                  ${isActive 
                    ? 'bg-[#DDF5EA] text-[#087F5B] font-semibold border border-[#087F5B]/20 shadow-xs' 
                    : 'text-[#64756F] hover:bg-[#EEF5F1] hover:text-[#16352E]'}
                `}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#087F5B]' : 'text-[#64756F] group-hover:text-[#16352E]'}`} />
                <span className="flex-1">{item.label}</span>
                <ChevronRight className={`w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity ${isActive ? 'opacity-100 text-[#087F5B]' : 'text-[#64756F]'}`} />
              </button>
            );
          })}
        </nav>

        {/* Footer Info */}
        <div className="p-4 border-t border-[#EEF5F1] bg-[#F5F8F6]">
          <div className="text-[11px] text-[#64756F] space-y-1">
            <p className="font-semibold text-[#16352E]">UrbanHeat AI Platform</p>
            <p className="text-[10px] text-[#64756F]">Mumbai & Pune Climate Decision Support</p>
          </div>
        </div>
      </aside>
    </>
  );
};
