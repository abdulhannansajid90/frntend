import React, { useEffect, useState } from 'react';

function ResultCard({ result }) {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (result) {
      setAnimate(false);
      const timer = setTimeout(() => setAnimate(true), 50);
      return () => clearTimeout(timer);
    }
  }, [result]);

  if (!result) return null;

  const categoryEmoji = {
    "Plastic": "🧴",
    "Paper": "📄",
    "Glass": "🫙",
    "Metal": "🥫",
    "Organic": "🍃",
    "E-Waste": "📱",
    "General Waste": "🗑️"
  }[result.category] || "🗑️";

  let bannerClass = "bg-red-500";
  let bannerTitle = "❌ GENERAL WASTE";
  let bannerSub = "Use the Green general waste bin";
  let dotColor = "bg-green-500"; // General waste color indicator

  if (result.isRecyclable) {
    bannerClass = "bg-green-500";
    bannerTitle = "✅ RECYCLABLE";
    bannerSub = "This item can be recycled at CUI Wah";
    dotColor = "bg-blue-500";
  } else if (result.category === "Organic") {
    bannerClass = "bg-amber-600";
    bannerTitle = "🍃 ORGANIC WASTE";
    bannerSub = "Compostable — use the Brown bin";
    dotColor = "bg-amber-700";
  } else if (result.category === "E-Waste") {
    bannerClass = "bg-purple-600";
    bannerTitle = "📱 E-WASTE";
    bannerSub = "Drop at designated E-Waste point";
    dotColor = "bg-purple-600";
  }

  const confidenceColor = result.confidence >= 80 ? 'bg-green-500' : result.confidence >= 50 ? 'bg-amber-500' : 'bg-red-500';

  return (
    <div className={`w-full max-w-[640px] mx-auto bg-white rounded-2xl overflow-hidden shadow-xl border border-green-200 transition-all duration-400 ease-out transform ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
      
      <div className={`w-full p-4 text-center text-white ${bannerClass}`}>
        <h2 className="font-mono font-black text-2xl tracking-wide">{bannerTitle}</h2>
        <p className="text-sm font-medium opacity-90">{bannerSub}</p>
      </div>

      <div className="p-6 space-y-6">
        <div className="flex items-center gap-3">
          <span className="text-4xl">{categoryEmoji}</span>
          <div>
            <h3 className="text-xl font-bold text-gray-800">{result.itemName}</h3>
            <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">{result.category}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg border border-gray-100">
          <div className={`w-3 h-3 rounded-full ${dotColor}`}></div>
          <span className="font-medium text-gray-700">Bin Type:</span>
          <span className="font-mono text-gray-900">{result.binColor} • {result.binType}</span>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-sm font-medium">
            <span className="text-gray-600">AI Confidence</span>
            <span className="font-mono text-gray-900">{result.confidence}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <div 
              className={`h-2 rounded-full transition-all duration-1000 ease-out ${confidenceColor}`}
              style={{ width: animate ? `${result.confidence}%` : '0%' }}
            ></div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="p-3 bg-green-50 border-l-4 border-green-700 rounded-r-lg">
            <div className="flex items-center gap-2 mb-1">
              <span>💡</span>
              <span className="font-bold text-green-900 text-sm">Disposal Tip</span>
            </div>
            <p className="text-sm text-green-800 leading-snug">{result.disposalTip}</p>
          </div>

          <div className="p-3 bg-blue-50 border-l-4 border-blue-400 rounded-r-lg">
            <div className="flex items-center gap-2 mb-1">
              <span>🌍</span>
              <span className="font-bold text-blue-900 text-sm">Did You Know?</span>
            </div>
            <p className="text-sm text-blue-800 leading-snug">{result.environmentalFact}</p>
          </div>
        </div>

        {result.recyclableComponents && result.recyclableComponents.length > 0 && (
          <div className="space-y-2">
            <span className="text-sm font-bold text-gray-700">♻️ Recyclable Parts:</span>
            <div className="flex flex-wrap gap-2">
              {result.recyclableComponents.map((comp, idx) => (
                <span key={idx} className="px-2 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-md border border-green-200">
                  {comp}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {result.nearestBin && (
        <div className="bg-green-50/50 border-t border-green-100 p-4">
          <p className="font-bold text-green-900 text-sm mb-1">📍 Nearest Bin:</p>
          <p className="text-lg font-bold text-gray-800">{result.nearestBin.name} <span className="text-gray-500 text-base font-normal">({result.nearestBin.building})</span></p>
          <p className="text-sm text-gray-600 mt-1">{result.nearestBin.description}</p>
          <a href="#campus-map" className="inline-block mt-2 text-xs font-semibold text-green-600 hover:text-green-700">
            View on Map ↓
          </a>
        </div>
      )}
    </div>
  );
}

export default ResultCard;
