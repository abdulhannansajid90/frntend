import React, { useEffect, useState } from 'react';

function useCounter(end, duration = 1500) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime = null;
    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      // easeOutQuart
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      setCount(easeProgress * end);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [end, duration]);

  return count;
}

function StatsBar({ history }) {
  const itemsClassified = history.length + 47; // Seed offset
  const recyclableCount = history.filter(r => r.isRecyclable).length;
  const co2Saved = recyclableCount * 0.12;

  const displayItems = Math.floor(useCounter(itemsClassified));
  const displayCo2 = useCounter(co2Saved).toFixed(2);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#14532d] border-t border-green-800 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
      <div className="max-w-5xl mx-auto px-4 py-3 flex flex-col sm:flex-row justify-between items-center gap-4 text-white">
        
        <div className="flex flex-col items-center justify-center flex-1">
          <span className="text-xs text-green-300 font-semibold tracking-wider uppercase mb-1">♻️ Items Classified</span>
          <span className="text-2xl font-mono font-bold leading-none">{displayItems}</span>
        </div>

        <div className="hidden sm:block w-px h-8 bg-green-800"></div>

        <div className="flex flex-col items-center justify-center flex-1 group relative">
          <span className="text-xs text-green-300 font-semibold tracking-wider uppercase mb-1 cursor-help">🌱 CO₂ Saved (est.)</span>
          <span className="text-2xl font-mono font-bold leading-none text-green-400">{displayCo2} <span className="text-lg">kg</span></span>
          <div className="absolute -top-10 scale-0 group-hover:scale-100 transition-transform bg-green-900 text-green-100 text-[10px] px-2 py-1 rounded whitespace-nowrap z-50">
            Estimated based on avg recyclable item weight
          </div>
        </div>

        <div className="hidden sm:block w-px h-8 bg-green-800"></div>

        <div className="flex flex-col items-center justify-center flex-1">
          <span className="text-xs text-green-300 font-semibold tracking-wider uppercase mb-1">🏫 CUI Wah going GREEN</span>
          <div className="text-sm font-medium flex items-center gap-2">
            GDGoC Sustainability Initiative 2026
            <span className="text-lg bob-animation inline-block">🍃</span>
          </div>
        </div>

      </div>
    </div>
  );
}

export default StatsBar;
