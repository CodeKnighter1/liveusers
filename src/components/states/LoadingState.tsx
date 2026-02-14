import React from 'react';

interface LoadingStateProps {
  message?: string;
}

export const LoadingState: React.FC<LoadingStateProps> = ({ 
  message = 'Loading...' 
}) => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="text-center">
        <div className="inline-block relative w-20 h-20 mb-4">
          <div className="absolute border-4 border-blue-200 rounded-full w-20 h-20"></div>
          <div 
            className="absolute border-4 border-blue-500 rounded-full w-20 h-20 border-t-transparent animate-spin"
          ></div>
        </div>
        <h2 className="text-xl font-semibold text-gray-700 mb-2">
          {message}
        </h2>
        <p className="text-sm text-gray-500">Please wait...</p>
      </div>
    </div>
  );
};