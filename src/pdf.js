// Zo strán SVG vyrobí jedno PDF priamo v prehliadači (vektorovo, s vloženými písmami).
import { jsPDF } from 'jspdf'; import 'svg2pdf.js';
import andika from '../assets/Andika.ttf'; import bold from '../assets/AndikaBold.ttf'; import baloo from '../assets/Baloo.ttf';
const b64 = (u8) => { let s = ''; for (let i = 0; i < u8.length; i += 8192) s += String.fromCharCode(...u8.subarray(i, i + 8192)); return btoa(s); };
export async function makePdf(pages, title, onPage = () => {}) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
  for (const [file, data, name, style] of [['Andika.ttf', andika, 'Andika', 'normal'], ['AndikaBold.ttf', bold, 'Andika', 'bold'], ['Baloo.ttf', baloo, 'Baloo', 'normal']]) { doc.addFileToVFS(file, b64(data)); doc.addFont(file, name, style, undefined, 'Identity-H'); }
  doc.setProperties({ title });
  const box = document.createElement('div'); box.style.cssText = 'position:absolute;left:-9999px;top:0;width:210mm'; document.body.append(box);
  try { for (let i = 0; i < pages.length; ++i) { if (i) doc.addPage('a4', 'portrait'); box.innerHTML = pages[i].svg(); await doc.svg(box.firstElementChild, { x: 0, y: 0, width: 210, height: 297 }); onPage(i + 1, pages.length); await new Promise(r => setTimeout(r)); } } finally { box.remove(); }
  return doc;
}
