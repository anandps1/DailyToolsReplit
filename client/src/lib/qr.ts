import QRCode from 'qrcode';

interface QROptions {
  text: string;
  size: number;
  errorCorrectionLevel: 'L' | 'M' | 'Q' | 'H';
  color: {
    dark: string;
    light: string;
  };
  margin: number;
}

export async function generateQRCode(options: QROptions): Promise<string> {
  try {
    const qrDataURL = await QRCode.toDataURL(options.text, {
      width: options.size,
      margin: options.margin,
      color: options.color,
      errorCorrectionLevel: options.errorCorrectionLevel,
    });
    
    return qrDataURL;
  } catch (error) {
    throw new Error('Failed to generate QR code');
  }
}

export async function generateQRCodeSVG(options: QROptions): Promise<string> {
  try {
    const qrSVG = await QRCode.toString(options.text, {
      type: 'svg',
      width: options.size,
      margin: options.margin,
      color: options.color,
      errorCorrectionLevel: options.errorCorrectionLevel,
    });
    
    return qrSVG;
  } catch (error) {
    throw new Error('Failed to generate QR code SVG');
  }
}
