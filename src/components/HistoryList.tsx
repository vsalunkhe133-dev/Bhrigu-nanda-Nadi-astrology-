import React from 'react';
import { HistoryEntry } from '../types';
import { Clock, ChevronRight, Trash2 } from 'lucide-react';

interface Props {
  history: HistoryEntry[];
  onSelect: (entry: HistoryEntry) => void;
  onClose: () => void;
  onClear: () => void;
}

export function HistoryList({ history, onSelect, onClose, onClear }: Props) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex justify-end">
      <div className="bg-orange-50 w-full max-w-md h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        <div className="p-4 border-b border-orange-200 flex justify-between items-center bg-orange-100">
          <div className="flex items-center gap-2 text-orange-900">
            <Clock className="w-5 h-5" />
            <h2 className="font-serif font-bold text-lg">पूर्वीच्या कुंडली</h2>
          </div>
          <button 
            onClick={onClose}
            className="text-orange-700 hover:text-orange-900 font-bold p-2"
          >
            ✕
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {history.length === 0 ? (
            <p className="text-orange-600/70 text-center mt-10">कोणतीही पूर्वीची कुंडली आढळली नाही.</p>
          ) : (
            history.map((entry) => (
              <div 
                key={entry.id} 
                onClick={() => onSelect(entry)}
                className="bg-white border border-orange-100 p-3 rounded-lg shadow-sm hover:shadow-md cursor-pointer transition group"
              >
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-bold text-orange-900 group-hover:text-orange-700 transition">
                    {entry.details.name}
                  </h3>
                  <ChevronRight className="w-4 h-4 text-orange-300 group-hover:text-orange-500 transition" />
                </div>
                <div className="text-xs text-orange-700/80 mb-2">
                  {new Date(entry.date).toLocaleDateString('mr-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </div>
                <div className="text-sm text-gray-600 line-clamp-2">
                  {entry.details.query}
                </div>
              </div>
            ))
          )}
        </div>
        
        {history.length > 0 && (
          <div className="p-4 border-t border-orange-200 bg-orange-50">
            <button 
              onClick={onClear}
              className="w-full flex items-center justify-center gap-2 py-2 px-4 text-red-600 hover:bg-red-50 rounded-lg transition text-sm font-medium"
            >
              <Trash2 className="w-4 h-4" />
              सर्व इतिहास हटवा
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
