# QR Craft Pro | Bulk & Custom QR Code Studio

A modern Next.js + React web application for creating single & bulk QR codes with custom styling, center logo overlays, CSV imports, and multi-format exports (PNG, SVG, ZIP archives).

## ✨ Features

- ⚡ **Single QR Studio**: Pre-formatted templates for Web URLs, Wi-Fi Networks, vCard Contacts, WhatsApp Direct Messages, Email, and SMS.
- 📦 **Bulk QR Studio**: Paste multi-line text or drag & drop CSV/TXT files to batch render QR cards.
- 🎨 **Branding & Styling**: Custom colors, preset themes, embedded center logo overlays, error correction levels (L, M, Q, H), and 4K resolution scaling.
- 📁 **Export Formats**: Download as PNG, vector SVG, copy to clipboard, or export batch as ZIP package.
- 📜 **Generation History**: Stores generated codes locally in `LocalStorage`.
- 🌙 **Dark / Light Mode**: Sleek glassmorphic dark design with light mode toggle.

## 🛠️ Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS + Glassmorphism
- **Icons**: Lucide React
- **QR Engine**: qrcode.react
- **Export & Compression**: JSZip + FileSaver + PapaParse
