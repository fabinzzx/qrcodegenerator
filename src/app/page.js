'use client';

import { useState, useEffect } from 'react';
import Header from '../components/Header';
import SingleQRStudio from '../components/SingleQRStudio';
import BulkQRStudio from '../components/BulkQRStudio';
import HistoryDrawer from '../components/HistoryDrawer';
import { Sparkles, QrCode, Layers, Zap, ShieldCheck } from 'lucide-react';

export default function Home() {
  const [activeTab, setActiveTab] = useState('single');
  const [darkMode, setDarkMode] = useState(true);
  const [historyList, setHistoryList] = useState([]);

  // Shared Style State
  const [styleConfig, setStyleConfig] = useState({
    fgColor: '#000000',
    bgColor: '#ffffff',
    size: 300,
    level: 'H',
    includeMargin: true,
    logo: null,
    logoSize: 45,
  });

  // Load history from LocalStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('qrcraft_history');
      if (saved) {
        setHistoryList(JSON.parse(saved));
      }
    } catch (e) {
      console.error('Failed to load history', e);
    }
  }, []);

  // Sync Dark mode state on <html> class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Save to history helper
  const handleSaveToHistory = (newItem) => {
    setHistoryList((prev) => {
      const updated = [newItem, ...prev.filter((item) => item.payload !== newItem.payload)].slice(0, 50);
      try {
        localStorage.setItem('qrcraft_history', JSON.stringify(updated));
      } catch (e) {
        console.error('LocalStorage save failed', e);
      }
      return updated;
    });
  };

  const handleClearHistory = () => {
    setHistoryList([]);
    try {
      localStorage.removeItem('qrcraft_history');
    } catch (e) {}
  };

  const handleDeleteHistoryItem = (id) => {
    setHistoryList((prev) => {
      const updated = prev.filter((item) => item.id !== id);
      try {
        localStorage.setItem('qrcraft_history', JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      
      {/* Header Bar */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        historyCount={historyList.length}
      />

      {/* Hero Banner Section */}
      <section className="relative overflow-hidden pt-8 pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold">
              <Zap className="w-3.5 h-3.5" />
              <span>Next-Gen Bulk & Custom QR Code Engine</span>
            </div>
            
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Create, Customise & Export <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent">
                High-Resolution QR Codes
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto">
              Generate single codes with Wi-Fi, vCard, WhatsApp presets, or upload a CSV for fast bulk rendering and ZIP archives.
            </p>
          </div>
        </div>
      </section>

      {/* Main Studio View */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1">
        {activeTab === 'single' && (
          <SingleQRStudio
            styleConfig={styleConfig}
            setStyleConfig={setStyleConfig}
            onSaveToHistory={handleSaveToHistory}
          />
        )}

        {activeTab === 'bulk' && (
          <BulkQRStudio
            styleConfig={styleConfig}
            onSaveToHistory={handleSaveToHistory}
          />
        )}

        {activeTab === 'history' && (
          <HistoryDrawer
            historyList={historyList}
            onClearHistory={handleClearHistory}
            onDeleteHistoryItem={handleDeleteHistoryItem}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-900/40 py-6 mt-12 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span>100% Client-Side Processing • Your Data Never Leaves Your Browser</span>
          </div>
          <p>© {new Date().getFullYear()} QR Craft Pro. Next.js & React Studio.</p>
        </div>
      </footer>

    </div>
  );
}
