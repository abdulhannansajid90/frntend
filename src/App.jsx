import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ScanInput from './components/ScanInput';
import ResultCard from './components/ResultCard';
import CampusMap from './components/CampusMap';
import StatsBar from './components/StatsBar';
import { checkBackendHealth } from './lib/apiClient';

function App() {
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [backendOnline, setBackendOnline] = useState(true);
  const [hideBanner, setHideBanner] = useState(false);

  useEffect(() => {
    const loadedHistory = JSON.parse(localStorage.getItem('ecosort_history') || '[]');
    setHistory(loadedHistory);

    checkBackendHealth().then(isOnline => {
      setBackendOnline(isOnline);
    });
  }, []);

  const handleResult = (newResult) => {
    setResult(newResult);
    const updatedHistory = [newResult, ...history];
    setHistory(updatedHistory);
    localStorage.setItem('ecosort_history', JSON.stringify(updatedHistory));
  };

  return (
    <div className="min-h-screen pb-24 relative flex flex-col">
      {!backendOnline && !hideBanner && (
        <div className="sticky top-0 z-50 bg-yellow-400 text-yellow-900 px-4 py-2 flex justify-between items-center text-sm font-medium">
          <span>⚠️ Backend unreachable. Check your connection or Railway deployment.</span>
          <button onClick={() => setHideBanner(true)} className="p-1 hover:bg-yellow-500 rounded">✕</button>
        </div>
      )}

      <Header />

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 py-8 space-y-8">
        <ScanInput 
          onResult={handleResult} 
          isLoading={isLoading} 
          setIsLoading={setIsLoading}
          loadingMessage={loadingMessage} 
          setLoadingMessage={setLoadingMessage}
        />
        
        <ResultCard result={result} />
        
        <CampusMap result={result} />
      </main>

      <StatsBar history={history} />
    </div>
  );
}

export default App;
