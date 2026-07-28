import './globals.css';

export const metadata = {
  title: 'QR Craft Pro | Bulk & Custom QR Code Studio',
  description: 'Generate customizable single & bulk QR codes with logos, custom colors, presets for WiFi, Contacts, WhatsApp, and ZIP download options.',
  keywords: 'QR code generator, bulk QR generator, custom QR code, WiFi QR code, vCard QR code, ZIP export QR',
  icons: {
    icon: '/icon.svg',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-slate-950 text-slate-100 antialiased selection:bg-cyan-500 selection:text-white transition-colors duration-300 min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
