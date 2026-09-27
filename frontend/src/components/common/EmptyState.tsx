import React from 'react';
import type { ReactNode } from 'react';

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  actionText?: string;
  onAction?: () => void;
  badgeText?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  actionText,
  onAction,
  badgeText
}) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 sm:p-10 rounded-2xl bg-[#EEF5F1]/60 border border-[#DCE8E3]">
      <div className="p-3.5 rounded-full bg-white text-[#087F5B] border border-[#DCE8E3] mb-3 shadow-sm">
        {icon}
      </div>
      {badgeText && (
        <span className="px-2.5 py-0.5 mb-2.5 text-xs font-semibold rounded-full bg-[#DDF5EA] text-[#087F5B] border border-[#087F5B]/20">
          {badgeText}
        </span>
      )}
      <h3 className="text-base font-bold text-[#16352E] mb-1.5">{title}</h3>
      <p className="text-xs text-[#64756F] max-w-md mb-5 leading-relaxed">{description}</p>
      {actionText && onAction && (
        <button
          onClick={onAction}
          className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#087F5B] text-white hover:bg-[#066649] transition-colors shadow-sm"
        >
          {actionText}
        </button>
      )}
    </div>
  );
};
