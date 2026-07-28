'use client';

import { QrCode, Layers, History, Sparkles, Sun, Moon } from 'lucide-react';

export default function Header({ activeTab, setActiveTab, darkMode, setDarkMode, historyCount = 0 }) {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-900/90 border-b border-slate-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 md:py-0">
        
        {/* Desktop Layout (md+) & Mobile Top Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 md:h-20">
          
          {/* Logo & Branding Top Bar */}
          <div className="w-full md:w-auto flex items-center justify-between md:justify-start">
            <div className="flex items-center space-x-3">
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-300"></div>
                <div className="relative w-10 h-10 md:w-11 md:h-11 bg-slate-950 rounded-xl flex items-center justify-center border border-slate-800 text-cyan-400 font-bold shadow-xl">
                  <QrCode className="w-6 h-6 stroke-[2.2]" />
                </div>
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h1 className="text-lg md:text-xl font-extrabold bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent tracking-tight">
                    QR Craft Pro
                  </h1>
                  <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-cyan-950/80 text-cyan-400 border border-cyan-800/60">
                    <Sparkles className="w-3 h-3" /> Pro
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 hidden sm:block">
                  Bulk & Single High-Res Custom QR Studio
                </p>
              </div>
            </div>

            {/* Mobile Theme Toggle (Right side of top bar) */}
            <div className="md:hidden">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-xl bg-slate-800/90 border border-slate-700/80 text-slate-300 active:scale-95 transition shadow-sm"
                title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
              >
                {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-400" />}
              </button>
            </div>
          </div>

          {/* Navigation Tabs (Full width segment on Mobile, Centered on Desktop) */}
          <div className="w-full md:w-auto bg-slate-950/90 p-1.5 rounded-2xl border border-slate-800/90 shadow-inner">
            <div className="grid grid-cols-3 gap-1 md:flex md:space-x-1">
              
              <button
                onClick={() => setActiveTab('single')}
                className={`flex items-center justify-center space-x-1.5 md:space-x-2 py-2 px-2 md:px-4 rounded-xl text-xs font-semibold transition-all duration-200 ${
                  activeTab === 'single'
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/25'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                }`}
              >
                <QrCode className="w-4 h-4 shrink-0" />
                <span className="truncate">Single</span>
              </button>

              <button
                onClick={() => setActiveTab('bulk')}
                className={`flex items-center justify-center space-x-1.5 md:space-x-2 py-2 px-2 md:px-4 rounded-xl text-xs font-semibold transition-all duration-200 ${
                  activeTab === 'bulk'
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/25'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                }`}
              >
                <Layers className="w-4 h-4 shrink-0" />
                <span className="truncate">Bulk</span>
              </button>

              <button
                onClick={() => setActiveTab('history')}
                className={`flex items-center justify-center space-x-1.5 md:space-x-2 py-2 px-2 md:px-4 rounded-xl text-xs font-semibold transition-all duration-200 relative ${
                  activeTab === 'history'
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/25'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                }`}
              >
                <History className="w-4 h-4 shrink-0" />
                <span className="truncate">History</span>
                {historyCount > 0 && (
                  <span className="ml-1 text-[10px] bg-cyan-500/20 text-cyan-300 px-1.5 py-0.5 rounded-full border border-cyan-500/30">
                    {historyCount}
                  </span>
                )}
              </button>

            </div>
          </div>

          {/* Desktop Right Theme Toggle */}
          <div className="hidden md:flex items-center space-x-3">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/80 text-slate-300 hover:text-white hover:bg-slate-700/80 transition-all duration-200 shadow-sm"
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-indigo-400" />}
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}
