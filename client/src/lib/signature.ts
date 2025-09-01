import SignaturePad from 'signature_pad';
import jsPDF from 'jspdf';

interface SignaturePadOptions {
  penColor?: string;
  minWidth?: number;
  maxWidth?: number;
  backgroundColor?: string;
}

interface DownloadOptions {
  backgroundColor?: string;
}

export function initSignaturePad(canvas: HTMLCanvasElement, options: SignaturePadOptions = {}): SignaturePad {
  // Set canvas size for high DPI displays
  const ratio = Math.max(window.devicePixelRatio || 1, 1);
  const rect = canvas.getBoundingClientRect();
  
  canvas.width = rect.width * ratio;
  canvas.height = rect.height * ratio;
  canvas.style.width = rect.width + 'px';
  canvas.style.height = rect.height + 'px';
  
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.scale(ratio, ratio);
  }
  
  const signaturePad = new SignaturePad(canvas, {
    penColor: options.penColor || '#000000',
    minWidth: options.minWidth || 1,
    maxWidth: options.maxWidth || 3,
    backgroundColor: options.backgroundColor || 'rgba(0,0,0,0)',
  });
  
  return signaturePad;
}

export function clearSignature(signaturePad: SignaturePad): void {
  signaturePad.clear();
}

export function undoSignature(signaturePad: SignaturePad): void {
  const data = signaturePad.toData();
  if (data.length > 0) {
    data.pop();
    signaturePad.fromData(data);
  }
}

export async function downloadSignature(
  signaturePad: SignaturePad, 
  format: 'png' | 'svg' | 'pdf',
  options: DownloadOptions = {}
): Promise<void> {
  if (signaturePad.isEmpty()) {
    throw new Error('Signature pad is empty');
  }
  
  const canvas = signaturePad.getCanvas();
  let dataUrl: string;
  let filename: string;
  
  switch (format) {
    case 'png':
      dataUrl = signaturePad.toDataURL('image/png', {
        backgroundColor: options.backgroundColor || 'rgba(0,0,0,0)'
      });
      filename = `signature-${new Date().toISOString().split('T')[0]}.png`;
      break;
      
    case 'svg':
      dataUrl = signaturePad.toDataURL('image/svg+xml');
      filename = `signature-${new Date().toISOString().split('T')[0]}.svg`;
      break;
      
    case 'pdf':
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'px',
        format: [canvas.width, canvas.height]
      });
      
      const imgData = signaturePad.toDataURL('image/png', {
        backgroundColor: options.backgroundColor || '#ffffff'
      });
      
      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
      pdf.save(`signature-${new Date().toISOString().split('T')[0]}.pdf`);
      return;
      
    default:
      throw new Error('Unsupported format');
  }
  
  // Download the file
  const link = document.createElement('a');
  link.download = filename;
  link.href = dataUrl;
  link.click();
}

export function resizeSignaturePad(signaturePad: SignaturePad): void {
  const canvas = signaturePad.getCanvas();
  const ratio = Math.max(window.devicePixelRatio || 1, 1);
  const rect = canvas.getBoundingClientRect();
  
  canvas.width = rect.width * ratio;
  canvas.height = rect.height * ratio;
  canvas.style.width = rect.width + 'px';
  canvas.style.height = rect.height + 'px';
  
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.scale(ratio, ratio);
  }
  
  signaturePad.clear();
}

export function setSignaturePadOptions(signaturePad: SignaturePad, options: SignaturePadOptions): void {
  if (options.penColor) {
    signaturePad.penColor = options.penColor;
  }
  if (options.minWidth !== undefined) {
    signaturePad.minWidth = options.minWidth;
  }
  if (options.maxWidth !== undefined) {
    signaturePad.maxWidth = options.maxWidth;
  }
  if (options.backgroundColor) {
    signaturePad.backgroundColor = options.backgroundColor;
  }
}
