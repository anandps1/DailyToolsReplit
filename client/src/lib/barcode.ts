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
      
      // Configure JsBarcode options based on format
      const barcodeOptions: any = {
        format: options.format,
        width: options.width,
        height: options.height,
        displayValue: options.displayValue,
        margin: options.margin,
        background: '#ffffff',
        lineColor: '#000000',
        valid: function(valid: boolean) {
          if (!valid) {
            reject(new Error(`Invalid ${options.format} barcode value: ${options.value}`));
            return;
          }
        }
      };

      // Handle EAN13 specifically
      if (options.format === 'EAN13') {
        // Ensure the value is exactly 12 or 13 digits
        if (options.value.length === 12) {
          // JsBarcode will calculate the check digit
          barcodeOptions.valid = function(valid: boolean) {
            if (!valid) {
              reject(new Error('Invalid EAN-13 value. Please check your 12-digit number.'));
              return;
            }
          };
        } else if (options.value.length === 13) {
          // JsBarcode will validate the check digit
          barcodeOptions.valid = function(valid: boolean) {
            if (!valid) {
              reject(new Error('Invalid EAN-13 check digit. Please verify your 13-digit number.'));
              return;
            }
          };
        }
      }
      
      JsBarcode(canvas, options.value, barcodeOptions);
      
      const dataURL = canvas.toDataURL('image/png');
      resolve(dataURL);
    } catch (error) {
      reject(new Error(`Failed to generate ${options.format} barcode: ${error instanceof Error ? error.message : 'Unknown error'}`));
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
