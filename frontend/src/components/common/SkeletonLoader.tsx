import React from 'react';

export const SkeletonCard: React.FC = () => {
  return (
    <div className="rounded-2xl p-5 bg-white border border-[#DCE8E3] animate-pulse">
      <div className="flex items-center justify-between mb-4">
        <div className="h-4 w-28 bg-[#EEF5F1] rounded"></div>
        <div className="h-8 w-8 bg-[#EEF5F1] rounded-lg"></div>
      </div>
      <div className="h-8 w-20 bg-[#EEF5F1] rounded mb-3"></div>
      <div className="h-3 w-full bg-[#EEF5F1] rounded"></div>
    </div>
  );
};

export const SkeletonChart: React.FC<{ height?: string }> = ({ height = 'h-64' }) => {
  return (
    <div className={`rounded-2xl p-5 bg-white border border-[#DCE8E3] animate-pulse flex flex-col justify-between ${height}`}>
      <div className="flex items-center justify-between mb-6">
        <div className="h-5 w-40 bg-[#EEF5F1] rounded"></div>
        <div className="h-6 w-20 bg-[#EEF5F1] rounded-full"></div>
      </div>
      <div className="space-y-3 flex-1 flex items-end justify-between gap-2 pt-4">
        <div className="w-1/6 h-1/3 bg-[#EEF5F1] rounded-t"></div>
        <div className="w-1/6 h-2/3 bg-[#EEF5F1] rounded-t"></div>
        <div className="w-1/6 h-1/2 bg-[#EEF5F1] rounded-t"></div>
        <div className="w-1/6 h-5/6 bg-[#EEF5F1] rounded-t"></div>
        <div className="w-1/6 h-2/5 bg-[#EEF5F1] rounded-t"></div>
        <div className="w-1/6 h-3/4 bg-[#EEF5F1] rounded-t"></div>
      </div>
    </div>
  );
};
