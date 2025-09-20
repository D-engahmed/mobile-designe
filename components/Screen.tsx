
import React from 'react';
import { ScreenProps } from '../types';

const Screen: React.FC<ScreenProps> = ({ title, children, showBackButton, onBack, headerRight }) => {
  return (
    <div className="flex flex-col h-full bg-slate-900">
      <header className="flex-shrink-0 bg-slate-900/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="px-4 h-16 flex items-center justify-between">
          <div className="w-10">
            {showBackButton && (
              <button onClick={onBack} className="text-slate-300 hover:text-white">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            )}
          </div>
          <h1 className="text-xl font-bold text-slate-100">{title}</h1>
          <div className="w-10 flex justify-end">
            {headerRight}
          </div>
        </div>
      </header>
      <main className="flex-grow overflow-y-auto px-4 pb-4">
        {children}
      </main>
    </div>
  );
};

export default Screen;
