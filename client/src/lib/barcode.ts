import JsBarcode from 'jsbarcode';

interface BarcodeOptions {
  value: string;
  format: string;
  width: number;
  height: number;
  displayValue: boolean;
  margin: number;
}

export async function generateBarcode(options: BarcodeOptions): Promise<string> {
  return new Promise((resolve, reject) => {
    try {
      const canvas = document.createElement('canvas');
      
      JsBarcode(canvas, options.value, {
        format: options.format,
        width: options.width,
        height: options.height,
        displayValue: options.displayValue,
        margin: options.margin,
        background: '#ffffff',
        lineColor: '#000000',
      });
      
      const dataURL = canvas.toDataURL('image/png');
      resolve(dataURL);
    } catch (error) {
      reject(new Error('Failed to generate barcode'));
    }
  });
}

export async function generateBarcodeSVG(options: BarcodeOptions): Promise<string> {
  return new Promise((resolve, reject) => {
    try {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      
      JsBarcode(svg, options.value, {
        format: options.format,
        width: options.width,
        height: options.height,
        displayValue: options.displayValue,
        margin: options.margin,
        background: '#ffffff',
        lineColor: '#000000',
      });
      
      const serializer = new XMLSerializer();
      const svgString = serializer.serializeToString(svg);
      const dataURL = 'data:image/svg+xml;base64,' + btoa(svgString);
      
      resolve(dataURL);
    } catch (error) {
      reject(new Error('Failed to generate barcode SVG'));
    }
  });
}
