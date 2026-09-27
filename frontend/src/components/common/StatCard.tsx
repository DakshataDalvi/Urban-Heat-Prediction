import React from 'react';
import type { ReactNode } from 'react';
import { GlassCard } from './GlassCard';

interface StatCardProps {
  title: string;
  value: string | number;
  unit?: string;
  icon: ReactNode;
  subtitle?: string;
  badge?: ReactNode;
  trend?: {
    value: string;
    isPositive?: boolean;
    isNeutral?: boolean;
    label: string;
  };
  accentColor?: 'forest' | 'teal' | 'amber' | 'sky' | 'rose';
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  unit,
  icon,
  subtitle,
  badge,
  trend,
  accentColor = 'forest'
}) => {
  const colorMap = {
    forest: 'bg-[#EEF5F1] text-[#087F5B] border-[#DCE8E3]',
    teal: 'bg-[#EEF5F1] text-[#0F9F92] border-[#DCE8E3]',
    amber: 'bg-[#FEF3C7] text-[#D97706] border-[#FDE68A]',
    sky: 'bg-[#E0F2FE] text-[#0284C7] border-[#BAE6FD]',
    rose: 'bg-[#FEF2F2] text-[#DC2626] border-[#FCA5A5]',
  };

  return (
    <GlassCard className="relative overflow-hidden group">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-[#64756F]">{title}</p>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl sm:text-3xl font-bold tracking-tight text-[#16352E] font-mono">
              {value}
            </span>
            {unit && <span className="text-sm font-medium text-[#64756F]">{unit}</span>}
          </div>
        </div>

        <div className={`p-2.5 rounded-xl border ${colorMap[accentColor]} shrink-0 transition-transform group-hover:scale-105`}>
          {icon}
        </div>
      </div>

      {(subtitle || badge || trend) && (
        <div className="mt-3 pt-2.5 border-t border-[#EEF5F1] flex items-center justify-between flex-wrap gap-2 text-xs">
          {subtitle && <span className="text-[#64756F]">{subtitle}</span>}
          {badge}
          {trend && (
            <span className={`flex items-center gap-1 font-medium ${
              trend.isNeutral ? 'text-[#64756F]' : trend.isPositive ? 'text-[#087F5B]' : 'text-[#DC2626]'
            }`}>
              <span>{trend.value}</span>
              <span className="text-[#64756F] font-normal">({trend.label})</span>
            </span>
          )}
        </div>
      )}
    </GlassCard>
  );
};
