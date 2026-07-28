import JSZip from 'jszip';
import { saveAs } from 'file-saver';

/**
 * Format Wi-Fi credentials into standard QR code payload string
 */
export function formatWifiPayload({ ssid, password, encryption, hidden }) {
  if (!ssid) return '';
  const enc = encryption || 'WPA';
  const pass = enc !== 'nopass' ? password || '' : '';
  return `WIFI:S:${ssid};T:${enc};P:${pass};H:${hidden ? 'true' : 'false'};;`;
}

/**
 * Format vCard 3.0 string for contact QR code
 */
export function formatVCardPayload({ firstName, lastName, phone, email, company, title, website }) {
  const fn = `${firstName || ''} ${lastName || ''}`.trim() || 'Contact';
  let card = `BEGIN:VCARD\nVERSION:3.0\nN:${lastName || ''};${firstName || ''};;;\nFN:${fn}\n`;
  if (company) card += `ORG:${company}\n`;
  if (title) card += `TITLE:${title}\n`;
  if (phone) card += `TEL;TYPE=CELL:${phone}\n`;
  if (email) card += `EMAIL:${email}\n`;
  if (website) card += `URL:${website.startsWith('http') ? website : 'https://' + website}\n`;
  card += `END:VCARD`;
  return card;
}

/**
 * Format WhatsApp Payload
 */
export function formatWhatsappPayload({ phone, message }) {
  const cleanPhone = (phone || '').replace(/[^0-9]/g, '');
  const encodedMsg = encodeURIComponent(message || '');
  return `https://wa.me/${cleanPhone}${encodedMsg ? `?text=${encodedMsg}` : ''}`;
}

/**
 * Format Email Payload
 */
export function formatEmailPayload({ email, subject, body }) {
  const params = [];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${email || ''}${params.length ? `?${params.join('&')}` : ''}`;
}

/**
 * Format SMS Payload
 */
export function formatSMSPayload({ phone, message }) {
  const cleanPhone = (phone || '').replace(/[^0-9]/g, '');
  return `smsto:${cleanPhone}:${message || ''}`;
}

/**
 * Download single canvas element as PNG or WEBP image
 */
export function downloadCanvasImage(canvas, filename = 'qr-code.png', format = 'image/png') {
  if (!canvas) return;
  const link = document.createElement('a');
  link.download = filename;
  link.href = canvas.toDataURL(format, 1.0);
  link.click();
}

/**
 * Download SVG element as SVG file
 */
export function downloadSVG(svgElement, filename = 'qr-code.svg') {
  if (!svgElement) return;
  const serializer = new XMLSerializer();
  let source = serializer.serializeToString(svgElement);
  if (!source.match(/^<svg[^>]+xmlns="http\:\/\/www\.w3\.org\/2000\/svg"/)) {
    source = source.replace(/^<svg/, '<svg xmlns="http://www.w3.org/2000/svg"');
  }
  const svgBlob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
  saveAs(svgBlob, filename);
}

/**
 * Batch Download items as a ZIP archive
 * @param {Array<{ name: string, dataUrl: string }>} items 
 * @param {string} zipFilename 
 */
export async function downloadBulkZip(items, zipFilename = 'qr-codes.zip') {
  const zip = new JSZip();
  const folder = zip.folder('qr-codes');

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    if (item.dataUrl) {
      // Extract base64 part
      const base64Data = item.dataUrl.split(',')[1];
      const filename = item.filename || `qr_code_${i + 1}.png`;
      folder.file(filename, base64Data, { base64: true });
    }
  }

  const content = await zip.generateAsync({ type: 'blob' });
  saveAs(content, zipFilename);
}
