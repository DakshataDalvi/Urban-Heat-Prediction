import React from 'react';

export type BadgeVariant = 
  | 'demo' 
  | 'live' 
  | 'low' 
  | 'moderate' 
  | 'high' 
  | 'critical'
  | 'forest';

interface StatusBadgeProps {
  variant: BadgeVariant;
  customText?: string;
  size?: 'sm' | 'md';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ variant, customText, size = 'sm' }) => {
  const sizeClasses = size === 'sm' ? 'px-2.5 py-0.5 text-xs font-medium' : 'px-3 py-1 text-xs font-semibold';

  switch (variant) {
    case 'demo':
      return (
        <span className={`inline-flex items-center gap-1.5 rounded-full bg-[#EEF5F1] text-[#087F5B] border border-[#DCE8E3] ${sizeClasses}`}>
          <span className="w-2 h-2 rounded-full bg-[#087F5B]" />
          <span>{customText || 'Demo Mode'}</span>
        </span>
      );
    case 'live':
      return (
        <span className={`inline-flex items-center gap-1.5 rounded-full bg-[#DDF5EA] text-[#087F5B] border border-[#087F5B]/30 ${sizeClasses}`}>
          <span className="w-2 h-2 rounded-full bg-[#087F5B] animate-pulse" />
          <span>{customText || 'Live Model'}</span>
        </span>
      );
    case 'low':
      return (
        <span className={`inline-flex items-center gap-1.5 rounded-full bg-[#EEF5F1] text-[#087F5B] border border-[#DCE8E3] ${sizeClasses}`}>
          <span className="w-2 h-2 rounded-full bg-[#087F5B]" />
          <span>{customText || 'Low Heat (<35°C)'}</span>
        </span>
      );
    case 'moderate':
      return (
        <span className={`inline-flex items-center gap-1.5 rounded-full bg-[#FEF3C7] text-[#D97706] border border-[#FDE68A] ${sizeClasses}`}>
          <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
          <span>{customText || 'Moderate (35-38°C)'}</span>
        </span>
      );
    case 'high':
      return (
        <span className={`inline-flex items-center gap-1.5 rounded-full bg-[#FEF2F2] text-[#DC2626] border border-[#FCA5A5] ${sizeClasses}`}>
          <span className="w-2 h-2 rounded-full bg-[#EF4444]" />
          <span>{customText || 'High Heat (>38°C)'}</span>
        </span>
      );
    case 'critical':
      return (
        <span className={`inline-flex items-center gap-1.5 rounded-full bg-[#EF4444] text-white ${sizeClasses}`}>
          <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
          <span>{customText || 'Critical Hotspot'}</span>
        </span>
      );
    case 'forest':
      return (
        <span className={`inline-flex items-center gap-1.5 rounded-full bg-[#EEF5F1] text-[#14532D] border border-[#DCE8E3] ${sizeClasses}`}>
          <span>{customText}</span>
        </span>
      );
    default:
      return null;
  }
};
