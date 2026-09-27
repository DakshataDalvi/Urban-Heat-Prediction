import React from 'react';
import type { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  elevated?: boolean;
  hoverEffect?: boolean;
  accentBorder?: 'forest' | 'teal' | 'amber' | 'rose' | 'none';
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  elevated = false,
  hoverEffect = true,
  accentBorder = 'none'
}) => {
  const baseStyle = elevated 
    ? 'bg-white border border-[#C8DDD6] rounded-2xl shadow-md' 
    : 'bg-white border border-[#DCE8E3] rounded-2xl shadow-sm';
  
  const hoverStyle = hoverEffect ? 'transition-all duration-200 hover:border-[#B2D8CD] hover:shadow-md' : '';
  
  let borderStyle = '';
  if (accentBorder === 'forest') borderStyle = 'border-l-4 border-l-[#087F5B]';
  if (accentBorder === 'teal') borderStyle = 'border-l-4 border-l-[#0F9F92]';
  if (accentBorder === 'amber') borderStyle = 'border-l-4 border-l-[#F59E0B]';
  if (accentBorder === 'rose') borderStyle = 'border-l-4 border-l-[#EF4444]';

  return (
    <div className={`${baseStyle} ${hoverStyle} ${borderStyle} p-5 ${className}`}>
      {children}
    </div>
  );
};
