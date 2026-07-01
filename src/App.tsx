/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { AstrologyForm } from './components/AstrologyForm';
import { ReadingResult } from './components/ReadingResult';
import { HistoryList } from './components/HistoryList';
import { UserDetails, ApiResponse, HistoryEntry } from './types';
import { Moon, Sun, Clock } from 'lucide-react';

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('astrology_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse history', e);
      }
    }
  }, []);

  const saveToHistory = (details: UserDetails, readingResult: string) => {
    const newEntry: HistoryEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      details,
      result: readingResult,
    };
    
    const updatedHistory = [newEntry, ...history];
    setHistory(updatedHistory);
    localStorage.setItem('astrology_history', JSON.stringify(updatedHistory));
  };

  const handleClearHistory = () => {
    if (window.confirm('तुम्हाला खात्री आहे का की तुम्हाला सर्व इतिहास हटवायचा आहे?')) {
      setHistory([]);
      localStorage.removeItem('astrology_history');
    }
  };

  const handleSubmit = async (details: UserDetails) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/astrology', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(details),
      });

      const data: ApiResponse = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong');
      }

      setResult(data.result || 'No reading generated.');
      if (data.result) {
        saveToHistory(details, data.result);
      }
    } catch (err: any) {
      setError(err.message || 'अडचण आली आहे, कृपया पुन्हा प्रयत्न करा.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center relative pb-20">
      <button 
        onClick={() => setShowHistory(true)}
        className="fixed top-4 right-4 md:top-8 md:right-8 bg-orange-100 hover:bg-orange-200 text-orange-900 px-4 py-2 rounded-full font-medium shadow-sm transition flex items-center gap-2 z-40 print:hidden"
      >
        <Clock className="w-4 h-4" />
        <span className="hidden sm:inline">इतिहास</span>
      </button>

      {showHistory && (
        <HistoryList 
          history={history} 
          onSelect={(entry) => {
            setResult(entry.result);
            setShowHistory(false);
          }} 
          onClose={() => setShowHistory(false)} 
          onClear={handleClearHistory}
        />
      )}

      <header className="text-center mb-12">
        <div className="flex justify-center items-center mb-4 space-x-4">
          <Moon className="w-8 h-8 text-orange-600" />
          <h1 className="text-5xl md:text-6xl font-bold text-orange-800 font-serif">
            दिव्य शिव कुंडली
          </h1>
          <Sun className="w-8 h-8 text-red-600" />
        </div>
        <p className="text-xl text-orange-700 max-w-2xl mx-auto font-medium">
          प्राचीन ज्योतिषशास्त्रानुसार तुमचे भविष्य, अडचणी आणि त्यावरील अचूक उपाय जाणून घ्या
        </p>
      </header>


      <main className="w-full flex-grow flex justify-center items-start">
        {error && (
          <div className="w-full max-w-2xl mb-8 p-4 bg-red-100 border-l-4 border-red-500 text-red-700 rounded shadow">
            <p className="font-medium">{error}</p>
          </div>
        )}

        {!result && !error && (
          <AstrologyForm onSubmit={handleSubmit} isLoading={isLoading} />
        )}

        {result && (
          <ReadingResult result={result} onReset={handleReset} />
        )}
      </main>

      <footer className="mt-16 text-center text-orange-600/80 text-sm">
        <p>हे ॲप केवळ मार्गदर्शनासाठी आहे. कर्म आणि प्रयत्न यांवर विश्वास ठेवा.</p>
      </footer>
      
      <div className="hidden print:block fixed bottom-4 right-4 text-xs text-black/60 font-semibold tracking-wide z-50">
        दिव्य शिव कुंडली
      </div>
    </div>
  );
}

