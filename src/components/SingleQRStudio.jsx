'use client';

import { useState, useRef, useEffect } from 'react';
import { QRCodeCanvas, QRCodeSVG } from 'qrcode.react';
import { 
  Globe, Wifi, Contact, MessageSquare, Mail, MessageCircle, 
  Download, Copy, Check, Sparkles, Share2, Eye 
} from 'lucide-react';
import QRCustomizer from './QRCustomizer';
import { 
  formatWifiPayload, 
  formatVCardPayload, 
  formatWhatsappPayload, 
  formatEmailPayload, 
  formatSMSPayload,
  downloadCanvasImage,
  downloadSVG
} from '../utils/qrHelpers';

const PRESETS = [
  { id: 'url', label: 'URL / Text', icon: Globe },
  { id: 'wifi', label: 'Wi-Fi Network', icon: Wifi },
  { id: 'vcard', label: 'vCard Contact', icon: Contact },
  { id: 'whatsapp', label: 'WhatsApp', icon: MessageCircle },
  { id: 'email', label: 'Email', icon: Mail },
  { id: 'sms', label: 'SMS', icon: MessageSquare },
];

export default function SingleQRStudio({ styleConfig, setStyleConfig, onSaveToHistory }) {
  const [activePreset, setActivePreset] = useState('url');
  const [copied, setCopied] = useState(false);
  const [copiedPayload, setCopiedPayload] = useState(false);

  // Form States
  const [urlInput, setUrlInput] = useState('https://github.com');
  const [wifiData, setWifiData] = useState({ ssid: '', password: '', encryption: 'WPA', hidden: false });
  const [vcardData, setVcardData] = useState({ firstName: '', lastName: '', phone: '', email: '', company: '', title: '', website: '' });
  const [whatsappData, setWhatsappData] = useState({ phone: '', message: 'Hello! Got your QR code.' });
  const [emailData, setEmailData] = useState({ email: '', subject: '', body: '' });
  const [smsData, setSmsData] = useState({ phone: '', message: '' });

  const canvasRef = useRef(null);
  const svgRef = useRef(null);

  // Compute final QR payload based on preset
  const getPayload = () => {
    switch (activePreset) {
      case 'url':
        return urlInput.trim() || 'https://google.com';
      case 'wifi':
        return formatWifiPayload(wifiData) || 'WIFI:S:MyNetwork;T:WPA;P:secret123;;';
      case 'vcard':
        return formatVCardPayload(vcardData) || 'BEGIN:VCARD\nVERSION:3.0\nFN:John Doe\nTEL:1234567890\nEND:VCARD';
      case 'whatsapp':
        return formatWhatsappPayload(whatsappData) || 'https://wa.me/1234567890';
      case 'email':
        return formatEmailPayload(emailData) || 'mailto:hello@example.com';
      case 'sms':
        return formatSMSPayload(smsData) || 'smsto:1234567890:Hello';
      default:
        return urlInput;
    }
  };

  const payload = getPayload();

  // Save to local history when payload or design changes
  const handleSaveToHistory = () => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current.querySelector('canvas');
    if (canvas) {
      const dataUrl = canvas.toDataURL();
      onSaveToHistory({
        id: Date.now().toString(),
        type: activePreset,
        title: activePreset.toUpperCase() + ': ' + payload.slice(0, 30),
        payload,
        dataUrl,
        timestamp: new Date().toLocaleDateString()
      });
    }
  };

  const handleDownloadPNG = () => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current.querySelector('canvas');
    if (canvas) {
      downloadCanvasImage(canvas, `qr_${activePreset}_${Date.now()}.png`);
      handleSaveToHistory();
    }
  };

  const handleDownloadSVG = () => {
    if (!svgRef.current) return;
    const svg = svgRef.current.querySelector('svg');
    if (svg) {
      downloadSVG(svg, `qr_${activePreset}_${Date.now()}.svg`);
      handleSaveToHistory();
    }
  };

  const handleCopyImage = async () => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current.querySelector('canvas');
    if (canvas) {
      canvas.toBlob(async (blob) => {
        try {
          await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch (err) {
          console.error('Clipboard copy failed:', err);
        }
      });
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
      
      {/* Left Column: Input Forms & Presets */}
      <div className="lg:col-span-7 space-y-6">
        
        {/* Preset Selector Header */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-4 sm:p-6 backdrop-blur-xl shadow-xl space-y-4">
          <div className="flex items-center space-x-3 border-b border-slate-800 pb-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-100">Select QR Code Type</h2>
              <p className="text-xs text-slate-400">Choose a preset type or enter custom text</p>
            </div>
          </div>

          {/* Preset Buttons Grid - Optimized touch targets */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {PRESETS.map((preset) => {
              const Icon = preset.icon;
              const isSelected = activePreset === preset.id;
              return (
                <button
                  key={preset.id}
                  onClick={() => setActivePreset(preset.id)}
                  className={`flex items-center justify-start space-x-2.5 min-h-[48px] px-3.5 py-3 rounded-2xl border text-xs font-semibold transition-all duration-200 active:scale-97 ${
                    isSelected
                      ? 'border-cyan-500/80 bg-cyan-950/70 text-cyan-300 shadow-md shadow-cyan-950/50'
                      : 'border-slate-800/80 bg-slate-950/60 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isSelected ? 'text-cyan-400' : 'text-slate-400'}`} />
                  <span className="truncate">{preset.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Preset Inputs */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-4 sm:p-6 backdrop-blur-xl shadow-xl">
          
          {/* Preset 1: URL / Text */}
          {activePreset === 'url' && (
            <div className="space-y-3">
              <label className="text-xs font-semibold text-slate-300 block">
                Target Web URL or Plain Text
              </label>
              <textarea
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="https://example.com or enter any text message..."
                className="w-full h-32 bg-slate-950 border border-slate-800 rounded-2xl p-4 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500/80 transition"
              />
            </div>
          )}

          {/* Preset 2: Wi-Fi */}
          {activePreset === 'wifi' && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 mb-1.5 block">Network Name (SSID)</label>
                <input
                  type="text"
                  placeholder="e.g. Home_WiFi_5G"
                  value={wifiData.ssid}
                  onChange={(e) => setWifiData((p) => ({ ...p, ssid: e.target.value }))}
                  className="w-full min-h-[46px] bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-300 mb-1.5 block">Password</label>
                  <input
                    type="password"
                    placeholder="Enter Wi-Fi Password"
                    value={wifiData.password}
                    onChange={(e) => setWifiData((p) => ({ ...p, password: e.target.value }))}
                    className="w-full min-h-[46px] bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-300 mb-1.5 block">Encryption</label>
                  <select
                    value={wifiData.encryption}
                    onChange={(e) => setWifiData((p) => ({ ...p, encryption: e.target.value }))}
                    className="w-full min-h-[46px] bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
                  >
                    <option value="WPA">WPA / WPA2 / WPA3</option>
                    <option value="WEP">WEP</option>
                    <option value="nopass">None (Open Network)</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Preset 3: vCard Contact */}
          {activePreset === 'vcard' && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-300 mb-1 block">First Name</label>
                  <input
                    type="text"
                    placeholder="John"
                    value={vcardData.firstName}
                    onChange={(e) => setVcardData((p) => ({ ...p, firstName: e.target.value }))}
                    className="w-full min-h-[44px] bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-300 mb-1 block">Last Name</label>
                  <input
                    type="text"
                    placeholder="Doe"
                    value={vcardData.lastName}
                    onChange={(e) => setVcardData((p) => ({ ...p, lastName: e.target.value }))}
                    className="w-full min-h-[44px] bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-300 mb-1 block">Phone Number</label>
                  <input
                    type="text"
                    placeholder="+1 234 567 890"
                    value={vcardData.phone}
                    onChange={(e) => setVcardData((p) => ({ ...p, phone: e.target.value }))}
                    className="w-full min-h-[44px] bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-300 mb-1 block">Email</label>
                  <input
                    type="email"
                    placeholder="john@company.com"
                    value={vcardData.email}
                    onChange={(e) => setVcardData((p) => ({ ...p, email: e.target.value }))}
                    className="w-full min-h-[44px] bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-300 mb-1 block">Company</label>
                  <input
                    type="text"
                    placeholder="Acme Inc."
                    value={vcardData.company}
                    onChange={(e) => setVcardData((p) => ({ ...p, company: e.target.value }))}
                    className="w-full min-h-[44px] bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-300 mb-1 block">Website</label>
                  <input
                    type="text"
                    placeholder="https://acme.com"
                    value={vcardData.website}
                    onChange={(e) => setVcardData((p) => ({ ...p, website: e.target.value }))}
                    className="w-full min-h-[44px] bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Preset 4: WhatsApp */}
          {activePreset === 'whatsapp' && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 mb-1.5 block">Phone Number (with country code)</label>
                <input
                  type="text"
                  placeholder="12345678900"
                  value={whatsappData.phone}
                  onChange={(e) => setWhatsappData((p) => ({ ...p, phone: e.target.value }))}
                  className="w-full min-h-[46px] bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-300 mb-1.5 block">Pre-filled Message</label>
                <textarea
                  placeholder="Hello! I scanned your QR code."
                  value={whatsappData.message}
                  onChange={(e) => setWhatsappData((p) => ({ ...p, message: e.target.value }))}
                  className="w-full h-24 bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>
          )}

          {/* Preset 5: Email */}
          {activePreset === 'email' && (
            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-300 mb-1 block">Recipient Email</label>
                <input
                  type="email"
                  placeholder="recipient@example.com"
                  value={emailData.email}
                  onChange={(e) => setEmailData((p) => ({ ...p, email: e.target.value }))}
                  className="w-full min-h-[46px] bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-300 mb-1 block">Subject</label>
                <input
                  type="text"
                  placeholder="Inquiry from QR code"
                  value={emailData.subject}
                  onChange={(e) => setEmailData((p) => ({ ...p, subject: e.target.value }))}
                  className="w-full min-h-[44px] bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-300 mb-1 block">Email Body</label>
                <textarea
                  placeholder="Write your email body..."
                  value={emailData.body}
                  onChange={(e) => setEmailData((p) => ({ ...p, body: e.target.value }))}
                  className="w-full h-24 bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>
          )}

          {/* Preset 6: SMS */}
          {activePreset === 'sms' && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 mb-1.5 block">Recipient Phone Number</label>
                <input
                  type="text"
                  placeholder="+1 234 567 890"
                  value={smsData.phone}
                  onChange={(e) => setSmsData((p) => ({ ...p, phone: e.target.value }))}
                  className="w-full min-h-[46px] bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-300 mb-1.5 block">SMS Message</label>
                <textarea
                  placeholder="Type your SMS message..."
                  value={smsData.message}
                  onChange={(e) => setSmsData((p) => ({ ...p, message: e.target.value }))}
                  className="w-full h-24 bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>
          )}

        </div>

        {/* QR Customization Panel */}
        <QRCustomizer styleConfig={styleConfig} setStyleConfig={setStyleConfig} />

      </div>

      {/* Right Column: Live Interactive Preview & Action Controls */}
      <div className="lg:col-span-5 space-y-6">
        <div className="lg:sticky lg:top-24 bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-6 backdrop-blur-xl shadow-2xl space-y-6">
          
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2 text-cyan-400">
              <Eye className="w-5 h-5" />
              <h3 className="text-base font-bold text-slate-100">Live Preview</h3>
            </div>
            <span className="text-[11px] font-mono bg-cyan-950 text-cyan-300 px-2.5 py-0.5 rounded-full border border-cyan-800/50">
              {styleConfig.size}x{styleConfig.size}px
            </span>
          </div>

          {/* QR Canvas Container */}
          <div className="flex flex-col items-center justify-center p-5 sm:p-6 bg-slate-950/80 rounded-2xl border border-slate-800/80 shadow-inner group relative">
            <div
              ref={canvasRef}
              className="p-4 rounded-2xl transition-all duration-300 shadow-xl"
              style={{ backgroundColor: styleConfig.bgColor }}
            >
              <QRCodeCanvas
                value={payload}
                size={Math.min(styleConfig.size, 240)}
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
                        height: styleConfig.logoSize,
                        width: styleConfig.logoSize,
                        excavate: true,
                      }
                    : undefined
                }
              />
            </div>

            {/* Hidden SVG ref for SVG export */}
            <div ref={svgRef} className="hidden">
              <QRCodeSVG
                value={payload}
                size={styleConfig.size}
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
                        height: styleConfig.logoSize,
                        width: styleConfig.logoSize,
                        excavate: true,
                      }
                    : undefined
                }
              />
            </div>

            <p className="mt-4 text-xs font-mono text-slate-400 max-w-full truncate text-center bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800">
              {payload}
            </p>
          </div>

          {/* Mobile-Friendly Action Buttons */}
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={handleDownloadPNG}
                className="flex items-center justify-center space-x-2 min-h-[48px] px-3 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold rounded-2xl shadow-lg shadow-cyan-500/25 transition duration-200 active:scale-95 text-xs"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>PNG</span>
              </button>

              <button
                onClick={handleDownloadSVG}
                className="flex items-center justify-center space-x-2 min-h-[48px] px-3 py-3 bg-slate-800 hover:bg-slate-700 text-slate-100 font-semibold rounded-2xl border border-slate-700 transition duration-200 active:scale-95 text-xs"
              >
                <Download className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>SVG</span>
              </button>
            </div>

            <button
              onClick={handleCopyImage}
              className="flex items-center justify-center space-x-2 w-full min-h-[48px] py-3 bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-white font-medium rounded-2xl border border-slate-800 transition duration-200 text-xs active:scale-98"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-emerald-400 font-semibold">Image Copied to Clipboard!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>Copy Image to Clipboard</span>
                </>
              )}
            </button>
          </div>

        </div>
      </div>

    </div>
  );
}
