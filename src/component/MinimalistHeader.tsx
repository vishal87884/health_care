import React from 'react';
import { HeartPulse } from 'lucide-react';

const MinimalistHeader: React.FC = () => {
  return (
    <header className="w-full bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Left: Simple Icon Branding */}
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="p-2 bg-blue-50 rounded-xl group-hover:bg-blue-600 transition-colors duration-300">
            <HeartPulse className="text-blue-600 group-hover:text-white transition-colors" size={28} />
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-800 hidden sm:block">
            Health Care
          </span>
        </div>

        {/* Center/Right: Attractive Message */}
        <div className="flex-1 flex justify-center md:justify-end">
          <h1 className="text-lg md:text-xl font-medium">
            <span className="text-slate-500">Your health, </span>
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent font-bold">
              our greatest priority.
            </span>
          </h1>
        </div>

      </div>
    </header>
  );
};

export default MinimalistHeader;
