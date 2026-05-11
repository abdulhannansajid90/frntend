import React from 'react';

function Header() {
  return (
    <header className="sticky top-0 z-40 w-full bg-gradient-to-r from-green-700 to-green-600 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col sm:flex-row justify-between items-center text-white gap-2">
        <div className="flex items-center gap-3">
          <div className="text-3xl spin-slow">♻️</div>
          <div className="flex flex-col">
            <h1 className="font-sans font-bold text-2xl tracking-tight leading-none">EcoSort CUI</h1>
            <span className="text-white/80 text-xs">Scan. Sort. Sustain.</span>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <span className="text-xs text-white/90">CUI Wah Campus · GDGoC 2026</span>
          <span className="px-2 py-1 rounded-full bg-green-800 text-xs font-semibold flex items-center gap-1 border border-green-500">
            🌱 AI Powered
          </span>
        </div>
      </div>
    </header>
  );
}

export default Header;
