'use client';

import { useState, useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import Papa from 'papaparse';
import { 
  Layers, Upload, Download, FileText, Trash2, CheckCircle2, 
  Search, ArrowRight, Sparkles, Archive, RefreshCw, Copy
} from 'lucide-react';
import { downloadBulkZip, downloadCanvasImage } from '../utils/qrHelpers';

export default function BulkQRStudio({ styleConfig, onSaveToHistory }) {
  const [bulkInput, setBulkInput] = useState(
    "https://google.com\nhttps://github.com\nhttps://nextjs.org\nhttps://tailwindcss.com"
  );
  const [qrItems, setQrItems] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [fileName, setFileName] = useState('');
  const [copiedIndex, setCopiedIndex] = useState(null);

  const containerRefs = useRef({});

  // Generate Bulk QR Cards
  const handleGenerateBulk = () => {
    const lines = bulkInput
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l.length > 0);

    if (lines.length === 0) return;

    setIsGenerating(true);

    const items = lines.map((text, idx) => ({
      id: `bulk-${idx}-${Date.now()}`,
      title: text,
      index: idx + 1,
      filename: `qr_${idx + 1}_${text.replace(/[^a-zA-Z0-9]/g, '_').slice(0, 15)}.png`,
    }));

    setQrItems(items);
    setIsGenerating(false);
  };

  // CSV File Upload Handler
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFileName(file.name);

    if (file.name.endsWith('.csv')) {
      Papa.parse(file, {
        complete: (results) => {
          const links = [];
          results.data.forEach((row) => {
            if (Array.isArray(row)) {
              row.forEach((cell) => {
                if (cell && cell.trim().length > 0) links.push(cell.trim());
              });
            } else if (typeof row === 'string' && row.trim()) {
              links.push(row.trim());
            }
          });
          setBulkInput(links.join('\n'));
        },
      });
    } else {
      // Plain text file
      const reader = new FileReader();
      reader.onload = (event) => {
        setBulkInput(event.target.result);
      };
      reader.readAsText(file);
    }
  };

  // Download All as ZIP archive
  const handleDownloadAllZip = async () => {
    if (qrItems.length === 0) return;

    const itemsToExport = [];
    qrItems.forEach((item, idx) => {
      const container = containerRefs.current[item.id];
      if (container) {
        const canvas = container.querySelector('canvas');
        if (canvas) {
          const dataUrl = canvas.toDataURL('image/png');
          itemsToExport.push({
            filename: item.filename,
            dataUrl,
          });
        }
      }
    });

    if (itemsToExport.length > 0) {
      await downloadBulkZip(itemsToExport, `bulk_qr_codes_${Date.now()}.zip`);
    }
  };

  // Download Individual QR Code
  const handleDownloadSingle = (item) => {
    const container = containerRefs.current[item.id];
    if (container) {
      const canvas = container.querySelector('canvas');
      if (canvas) {
        downloadCanvasImage(canvas, item.filename);
      }
    }
  };

  // Filtered QR items for search
  const filteredItems = qrItems.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 sm:space-y-8">
      
      {/* Top Control Panel: Bulk Input & File Upload */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-4 sm:p-8 backdrop-blur-xl shadow-xl space-y-6">
        
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-100">Bulk QR Code Generator</h2>
              <p className="text-xs text-slate-400">
                Paste multiple links or upload a CSV / TXT file to batch render QR codes
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Textarea Input */}
          <div className="lg:col-span-8 space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
              <span>Paste Links / Data (One per line)</span>
              <span className="text-cyan-400 font-mono">
                {bulkInput.split('\n').filter((l) => l.trim()).length} Items Found
              </span>
            </div>
            <textarea
              value={bulkInput}
              onChange={(e) => setBulkInput(e.target.value)}
              placeholder="Paste URLs or text lines here...&#10;https://example.com/item-1&#10;https://example.com/item-2"
              className="w-full h-44 bg-slate-950 border border-slate-800 rounded-2xl p-4 text-xs font-mono text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition"
            />
          </div>

          {/* CSV File Upload & Actions */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-4">
            
            <div className="space-y-3">
              <label className="text-xs font-semibold text-slate-300 block">
                Import from CSV or TXT File
              </label>
              <label className="flex flex-col items-center justify-center p-5 border-2 border-dashed border-slate-700 hover:border-cyan-500/60 bg-slate-950/60 hover:bg-slate-950 rounded-2xl cursor-pointer transition text-center space-y-2 min-h-[110px]">
                <Upload className="w-6 h-6 text-cyan-400 shrink-0" />
                <span className="text-xs text-slate-300 font-medium truncate max-w-full">
                  {fileName ? fileName : 'Drag & drop or browse file'}
                </span>
                <span className="text-[10px] text-slate-500">Supports .csv, .txt files</span>
                <input
                  type="file"
                  accept=".csv,.txt"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>

            <div className="space-y-2">
              <button
                onClick={handleGenerateBulk}
                className="w-full flex items-center justify-center space-x-2 min-h-[48px] py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold rounded-2xl shadow-lg shadow-cyan-500/25 transition active:scale-98 text-xs"
              >
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>Generate Batch ({bulkInput.split('\n').filter((l) => l.trim()).length})</span>
              </button>

              {qrItems.length > 0 && (
                <button
                  onClick={() => setQrItems([])}
                  className="w-full flex items-center justify-center space-x-1.5 py-2.5 text-xs text-slate-400 hover:text-rose-400 transition"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear Batch Cards</span>
                </button>
              )}
            </div>

          </div>

        </div>

      </div>

      {/* Output Grid & Batch Actions */}
      {qrItems.length > 0 && (
        <div className="space-y-6">
          
          {/* Header Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-4 rounded-2xl backdrop-blur-lg">
            
            <div className="w-full sm:w-auto flex items-center justify-between sm:justify-start space-x-3">
              <span className="text-xs font-bold text-slate-200">
                Cards: <span className="text-cyan-400 font-mono">{qrItems.length}</span>
              </span>
              
              {/* Search Bar */}
              <div className="relative flex-1 sm:flex-initial">
                <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-500" />
                <input
                  type="text"
                  placeholder="Filter links..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full sm:w-48 bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            {/* ZIP Download Button */}
            <button
              onClick={handleDownloadAllZip}
              className="w-full sm:w-auto flex items-center justify-center space-x-2 min-h-[44px] px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow-lg shadow-emerald-600/20 transition text-xs active:scale-98"
            >
              <Archive className="w-4 h-4 shrink-0" />
              <span>Download All as ZIP Archive</span>
            </button>

          </div>

          {/* Grid of Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                ref={(el) => (containerRefs.current[item.id] = el)}
                className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 flex flex-col items-center justify-between space-y-4 hover:border-cyan-500/50 transition group shadow-md"
              >
                <div className="w-full flex items-center justify-between text-[11px] text-slate-400 font-mono">
                  <span>#{item.index}</span>
                  <span className="truncate max-w-[140px]" title={item.title}>
                    {item.title}
                  </span>
                </div>

                {/* Canvas Render */}
                <div
                  className="p-3 rounded-xl transition-all shadow-inner"
                  style={{ backgroundColor: styleConfig.bgColor }}
                >
                  <QRCodeCanvas
                    value={item.title}
                    size={160}
                    fgColor={styleConfig.fgColor}
                    bgColor={styleConfig.bgColor}
                    level={styleConfig.level}
                    includeMargin={styleConfig.includeMargin}
                    imageSettings={
                      styleConfig.logo
                        ? {
                            src: styleConfig.logo,
                            x: undefined,
                            y: undefined,
                            height: 30,
                            width: 30,
                            excavate: true,
                          }
                        : undefined
                    }
                  />
                </div>

                {/* Action Controls */}
                <div className="w-full grid grid-cols-2 gap-2 pt-2 border-t border-slate-800/80">
                  <button
                    onClick={() => handleDownloadSingle(item)}
                    className="flex items-center justify-center space-x-1 min-h-[40px] py-2 bg-slate-950 hover:bg-cyan-950 text-slate-300 hover:text-cyan-300 border border-slate-800 rounded-xl text-xs font-medium transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>PNG</span>
                  </button>

                  <button
                    onClick={() => {
                      const container = containerRefs.current[item.id];
                      if (container) {
                        const canvas = container.querySelector('canvas');
                        if (canvas) {
                          canvas.toBlob(async (blob) => {
                            await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
                            setCopiedIndex(item.id);
                            setTimeout(() => setCopiedIndex(null), 2000);
                          });
                        }
                      }
                    }}
                    className="flex items-center justify-center space-x-1 min-h-[40px] py-2 bg-slate-950 hover:bg-slate-800 text-slate-300 rounded-xl text-xs font-medium transition"
                  >
                    {copiedIndex === item.id ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-slate-400" />
                    )}
                    <span>{copiedIndex === item.id ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

              </div>
            ))}
          </div>

        </div>
      )}

    </div>
  );
}
