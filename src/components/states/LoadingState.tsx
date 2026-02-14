import React from 'react';

interface LoadingStateProps {
  message?: string;
}

export const LoadingState: React.FC<LoadingStateProps> = ({ 
  message = 'Preparing your dashboard...' 
}) => {
  return (
    <div className="w-full h-full flex flex-col bg-[#f8fafc] p-8 space-y-6">
      {/* Header Loading (Skeleton) */}
      <div className="flex justify-between items-center mb-4">
        <div className="space-y-3">
          <div className="h-8 w-64 bg-gray-200 rounded-lg animate-pulse"></div>
          <div className="h-4 w-40 bg-gray-100 rounded-md animate-pulse"></div>
        </div>
        <div className="h-10 w-10 bg-gray-200 rounded-full animate-pulse"></div>
      </div>

      <div className="flex-1 bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
        {/* Table Head Skeleton */}
        <div className="bg-gray-50 border-b border-gray-200 px-6 py-4 flex gap-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className={`h-4 bg-gray-200 rounded animate-pulse ${i === 1 ? 'w-48' : 'flex-1'}`}></div>
          ))}
        </div>

        {/* Table Body Skeleton */}
        <div className="divide-y divide-gray-100">
          {[...Array(8)].map((_, index) => (
            <div key={index} className="px-6 py-5 flex items-center gap-4">
              <div className="w-10 h-10 bg-gray-100 rounded-full animate-pulse"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 w-1/4 bg-gray-100 rounded animate-pulse"></div>
                <div className="h-3 w-1/3 bg-gray-50 rounded animate-pulse"></div>
              </div>
              <div className="h-6 w-20 bg-gray-100 rounded-full animate-pulse"></div>
              <div className="h-4 w-24 bg-gray-100 rounded animate-pulse"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Overlay Loading */}
      <div className="fixed inset-0 flex flex-col items-center justify-center bg-white/10 backdrop-blur-[2px] z-50">
        <div className="bg-white p-6 rounded-3xl shadow-2xl border border-gray-100 flex flex-col items-center space-y-4 animate-in fade-in zoom-in duration-300">
          <div className="relative flex items-center justify-center">
            {/* Tashqi aylanuvchi halqa */}
            <div className="w-14 h-14 border-4 border-blue-100 rounded-full"></div>
            <div className="absolute w-14 h-14 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              {/* Markazdagi doira */}
            <div className="absolute w-6 h-6 bg-blue-600 rounded-lg animate-pulse shadow-[0_0_15px_rgba(37,99,235,0.5)]"></div>
          </div>
          
          <div className="text-center">
            <h3 className="text-sm font-bold text-gray-900 tracking-wide uppercase">{message}</h3>
            <p className="text-[11px] text-gray-400 mt-1 font-medium tracking-widest animate-pulse">OPTIMIZING DATA</p>
          </div>
        </div>
      </div>
    </div>
  );
};