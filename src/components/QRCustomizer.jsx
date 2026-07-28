'use client';

import { useState } from 'react';
import { Palette, Image as ImageIcon, Sliders, Shield, RefreshCw, Upload, Check } from 'lucide-react';

const PRESET_COLORS = [
  { fg: '#000000', bg: '#ffffff', label: 'Classic' },
  { fg: '#0f172a', bg: '#f8fafc', label: 'Slate' },
  { fg: '#0284c7', bg: '#ffffff', label: 'Ocean Blue' },
  { fg: '#0d9488', bg: '#ffffff', label: 'Emerald' },
  { fg: '#7c3aed', bg: '#ffffff', label: 'Purple' },
  { fg: '#e11d48', bg: '#ffffff', label: 'Crimson' },
  { fg: '#ffffff', bg: '#0f172a', label: 'Dark Mode' },
  { fg: '#38bdf8', bg: '#090d16', label: 'Neon Cyber' },
];

const POPULAR_LOGOS = [
  { name: 'None', src: null },
  { name: 'Link', src: 'https://cdn-icons-png.flaticon.com/512/1006/1006771.png' },
  { name: 'WhatsApp', src: 'https://cdn-icons-png.flaticon.com/512/3670/3670051.png' },
  { name: 'Wi-Fi', src: 'https://cdn-icons-png.flaticon.com/512/93/93158.png' },
  { name: 'Email', src: 'https://cdn-icons-png.flaticon.com/512/732/732200.png' },
  { name: 'GitHub', src: 'https://cdn-icons-png.flaticon.com/512/25/25231.png' },
  { name: 'LinkedIn', src: 'https://cdn-icons-png.flaticon.com/512/3536/3536505.png' },
];

export default function QRCustomizer({ styleConfig, setStyleConfig }) {
  const [customLogoFile, setCustomLogoFile] = useState(null);

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const logoUrl = event.target.result;
        setCustomLogoFile(file.name);
        setStyleConfig((prev) => ({ ...prev, logo: logoUrl }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-4 sm:p-6 backdrop-blur-xl shadow-xl space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3.5">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-100">Styling & Branding</h3>
            <p className="text-xs text-slate-400">Customize colors, logo, and resolution</p>
          </div>
        </div>
        <button
          onClick={() =>
            setStyleConfig({
              fgColor: '#000000',
              bgColor: '#ffffff',
              size: 300,
              level: 'H',
              includeMargin: true,
              logo: null,
              logoSize: 45,
            })
          }
          className="flex items-center space-x-1 text-xs text-slate-400 hover:text-cyan-400 transition min-h-[36px] px-2"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {/* Preset Palettes */}
      <div>
        <label className="text-xs font-semibold text-slate-300 mb-2.5 flex items-center gap-1.5">
          <Palette className="w-3.5 h-3.5 text-cyan-400" /> Color Presets
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {PRESET_COLORS.map((preset, idx) => (
            <button
              key={idx}
              onClick={() =>
                setStyleConfig((prev) => ({
                  ...prev,
                  fgColor: preset.fg,
                  bgColor: preset.bg,
                }))
              }
              className={`p-2.5 rounded-xl border flex flex-col items-center gap-1.5 transition-all min-h-[50px] active:scale-97 ${
                styleConfig.fgColor === preset.fg && styleConfig.bgColor === preset.bg
                  ? 'border-cyan-400 bg-cyan-950/50 shadow-sm'
                  : 'border-slate-800 bg-slate-950/50 hover:border-slate-700'
              }`}
            >
              <div className="w-full h-5 rounded-md flex overflow-hidden border border-slate-700">
                <div className="w-1/2 h-full" style={{ backgroundColor: preset.fg }} />
                <div className="w-1/2 h-full" style={{ backgroundColor: preset.bg }} />
              </div>
              <span className="text-[10px] font-medium text-slate-300 truncate w-full text-center">
                {preset.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Custom Color Pickers */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-semibold text-slate-300 mb-1.5 block">
            Foreground Color
          </label>
          <div className="flex items-center space-x-2.5 bg-slate-950 p-2.5 rounded-xl border border-slate-800 min-h-[46px]">
            <input
              type="color"
              value={styleConfig.fgColor}
              onChange={(e) => setStyleConfig((p) => ({ ...p, fgColor: e.target.value }))}
              className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-0"
            />
            <input
              type="text"
              value={styleConfig.fgColor}
              onChange={(e) => setStyleConfig((p) => ({ ...p, fgColor: e.target.value }))}
              className="w-full bg-transparent text-xs font-mono text-slate-200 focus:outline-none uppercase"
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-300 mb-1.5 block">
            Background Color
          </label>
          <div className="flex items-center space-x-2.5 bg-slate-950 p-2.5 rounded-xl border border-slate-800 min-h-[46px]">
            <input
              type="color"
              value={styleConfig.bgColor}
              onChange={(e) => setStyleConfig((p) => ({ ...p, bgColor: e.target.value }))}
              className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-0"
            />
            <input
              type="text"
              value={styleConfig.bgColor}
              onChange={(e) => setStyleConfig((p) => ({ ...p, bgColor: e.target.value }))}
              className="w-full bg-transparent text-xs font-mono text-slate-200 focus:outline-none uppercase"
            />
          </div>
        </div>
      </div>

      {/* Logo Overlay Picker */}
      <div>
        <label className="text-xs font-semibold text-slate-300 mb-2.5 flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <ImageIcon className="w-3.5 h-3.5 text-cyan-400" /> Center Logo Overlay
          </span>
          <span className="text-[10px] text-slate-500">(Auto-scaled)</span>
        </label>
        
        <div className="flex flex-wrap gap-2 mb-3">
          {POPULAR_LOGOS.map((logoItem, idx) => (
            <button
              key={idx}
              onClick={() => {
                setCustomLogoFile(null);
                setStyleConfig((p) => ({ ...p, logo: logoItem.src }));
              }}
              className={`px-3 py-2 rounded-xl border text-xs font-medium flex items-center space-x-2 transition min-h-[40px] active:scale-97 ${
                styleConfig.logo === logoItem.src && !customLogoFile
                  ? 'border-cyan-400 bg-cyan-950/60 text-cyan-300'
                  : 'border-slate-800 bg-slate-950 text-slate-400 hover:text-slate-200'
              }`}
            >
              {logoItem.src ? (
                <img src={logoItem.src} alt={logoItem.name} className="w-4 h-4 object-contain" />
              ) : null}
              <span>{logoItem.name}</span>
            </button>
          ))}
        </div>

        {/* Custom Upload */}
        <label className="flex items-center justify-center space-x-2 w-full p-3 rounded-xl border border-dashed border-slate-700 bg-slate-950/60 hover:bg-slate-950 hover:border-cyan-500/50 cursor-pointer transition min-h-[48px]">
          <Upload className="w-4 h-4 text-cyan-400 shrink-0" />
          <span className="text-xs text-slate-300 font-medium">
            {customLogoFile ? `Custom Logo: ${customLogoFile}` : 'Upload Custom Image Logo'}
          </span>
          <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
        </label>
      </div>

      {/* Resolution & Error Correction */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-semibold text-slate-300 mb-1.5 block">
            Export Size (px)
          </label>
          <select
            value={styleConfig.size}
            onChange={(e) => setStyleConfig((p) => ({ ...p, size: Number(e.target.value) }))}
            className="w-full min-h-[46px] bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
          >
            <option value={200}>200 x 200 (Compact)</option>
            <option value={300}>300 x 300 (Standard)</option>
            <option value={512}>512 x 512 (HD Quality)</option>
            <option value={1024}>1024 x 1024 (Ultra HD)</option>
          </select>
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1">
            <Shield className="w-3.5 h-3.5 text-cyan-400" /> Error Correction
          </label>
          <select
            value={styleConfig.level}
            onChange={(e) => setStyleConfig((p) => ({ ...p, level: e.target.value }))}
            className="w-full min-h-[46px] bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
          >
            <option value="L">Low (7% recovery)</option>
            <option value="M">Medium (15% recovery)</option>
            <option value="Q">Quartile (25% recovery)</option>
            <option value="H">High (30% recovery - Recommended for logos)</option>
          </select>
        </div>
      </div>

    </div>
  );
}
