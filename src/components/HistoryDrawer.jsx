'use client';

import { History, Download, Trash2, Copy, ExternalLink, Calendar, Check } from 'lucide-react';
import { useState } from 'react';
import { downloadCanvasImage } from '../utils/qrHelpers';

export default function HistoryDrawer({ historyList, onClearHistory, onDeleteHistoryItem }) {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopyPayload = (item) => {
    navigator.clipboard.writeText(item.payload);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDownloadFromHistory = (item) => {
    if (!item.dataUrl) return;
    const a = document.createElement('a');
    a.href = item.dataUrl;
    a.download = `qr_${item.type}_${Date.now()}.png`;
    a.click();
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-xl space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
            <History className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-100">Generation History</h2>
            <p className="text-xs text-slate-400">Recently generated QR codes stored locally</p>
          </div>
        </div>

        {historyList.length > 0 && (
          <button
            onClick={onClearHistory}
            className="flex items-center space-x-1.5 px-3 py-1.5 bg-rose-950/60 hover:bg-rose-900 text-rose-300 border border-rose-800/60 rounded-xl text-xs font-semibold transition"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear History</span>
          </button>
        )}
      </div>

      {/* History Items List */}
      {historyList.length === 0 ? (
        <div className="text-center py-16 space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-600 mx-auto">
            <History className="w-7 h-7" />
          </div>
          <p className="text-sm font-semibold text-slate-300">No History Yet</p>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Generated QR codes will be saved here automatically for easy re-downloading.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {historyList.map((item) => (
            <div
              key={item.id}
              className="bg-slate-950 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between space-y-4 hover:border-slate-700 transition group"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <span className="inline-block text-[10px] font-mono font-bold bg-cyan-950 text-cyan-400 px-2 py-0.5 rounded-full border border-cyan-800/60 uppercase">
                    {item.type}
                  </span>
                  <h4 className="text-xs font-bold text-slate-200 truncate max-w-[180px]">
                    {item.title}
                  </h4>
                  <div className="flex items-center space-x-1 text-[10px] text-slate-500">
                    <Calendar className="w-3 h-3" />
                    <span>{item.timestamp}</span>
                  </div>
                </div>

                <button
                  onClick={() => onDeleteHistoryItem(item.id)}
                  className="text-slate-600 hover:text-rose-400 transition"
                  title="Remove from history"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Data Preview */}
              <div className="flex items-center space-x-3 bg-slate-900/80 p-2.5 rounded-xl border border-slate-800">
                {item.dataUrl && (
                  <img
                    src={item.dataUrl}
                    alt={item.title}
                    className="w-12 h-12 rounded-lg bg-white p-1 object-contain"
                  />
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] text-slate-400 truncate font-mono">
                    {item.payload}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={() => handleDownloadFromHistory(item)}
                  className="flex items-center justify-center space-x-1 py-1.5 bg-slate-900 hover:bg-cyan-950 text-slate-300 hover:text-cyan-300 border border-slate-800 rounded-xl text-xs font-medium transition"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </button>

                <button
                  onClick={() => handleCopyPayload(item)}
                  className="flex items-center justify-center space-x-1 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-xl text-xs font-medium transition"
                >
                  {copiedId === item.id ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-slate-400" />
                  )}
                  <span>{copiedId === item.id ? 'Copied' : 'Payload'}</span>
                </button>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
}
