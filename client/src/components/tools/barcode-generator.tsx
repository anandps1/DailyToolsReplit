import { useState, useEffect, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { generateBarcode } from "@/lib/barcode";
import { Download, Trash2 } from "lucide-react";

export default function BarcodeGenerator() {
  const [barcodeType, setBarcodeType] = useState("CODE128");
  const [value, setValue] = useState("");
  const [width, setWidth] = useState(2);
  const [height, setHeight] = useState(100);
  const [showText, setShowText] = useState(true);
  const [quietZone, setQuietZone] = useState(false);
  const [barcodeUrl, setBarcodeUrl] = useState("");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (value.trim()) {
      generateBarcodeImage();
    }
  }, [value, barcodeType, width, height, showText, quietZone]);

  const generateBarcodeImage = async () => {
    if (!value.trim()) return;

    try {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const barcodeUrl = await generateBarcode({
        value,
        format: barcodeType,
        width,
        height,
        displayValue: showText,
        margin: quietZone ? 10 : 0,
      });
      
      setBarcodeUrl(barcodeUrl);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate barcode. Please check your input.",
        variant: "destructive",
      });
    }
  };

  const clearBarcode = () => {
    setValue("");
    setBarcodeUrl("");
  };

  const downloadBarcode = (format: 'png' | 'svg') => {
    if (!barcodeUrl) {
      toast({
        title: "Error",
        description: "Please generate a barcode first",
        variant: "destructive",
      });
      return;
    }

    const a = document.createElement('a');
    a.href = barcodeUrl;
    a.download = `barcode-${new Date().toISOString().split('T')[0]}.${format}`;
    a.click();

    toast({
      title: "Downloaded!",
      description: `Barcode downloaded as ${format.toUpperCase()}`,
    });
  };

  return (
    <Card>
      <CardContent className="p-6">
        <h2 className="text-2xl font-semibold mb-6">Barcode Generator</h2>
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Controls */}
          <div className="space-y-6">
            <div>
              <Label className="text-sm font-medium mb-2">Barcode Type</Label>
              <Select value={barcodeType} onValueChange={setBarcodeType}>
                <SelectTrigger className="mt-2" data-testid="select-barcode-type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="CODE128">Code 128</SelectItem>
                  <SelectItem value="EAN13">EAN-13</SelectItem>
                  <SelectItem value="CODE39">Code 39</SelectItem>
                  <SelectItem value="UPC">UPC-A</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-sm font-medium mb-2">Barcode Value</Label>
              <Input
                type="text"
                placeholder="Enter barcode value..."
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="mt-2"
                data-testid="input-barcode-value"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Enter numeric value for EAN-13/UPC or alphanumeric for Code 128/39
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium mb-2">Width</Label>
                <Input
                  type="number"
                  min="1"
                  max="4"
                  step="0.1"
                  value={width}
                  onChange={(e) => setWidth(parseFloat(e.target.value) || 2)}
                  className="mt-2"
                  data-testid="input-barcode-width"
                />
              </div>
              <div>
                <Label className="text-sm font-medium mb-2">Height (px)</Label>
                <Input
                  type="number"
                  min="20"
                  max="200"
                  value={height}
                  onChange={(e) => setHeight(parseInt(e.target.value) || 100)}
                  className="mt-2"
                  data-testid="input-barcode-height"
                />
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-medium">Options</h3>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="show-text"
                    checked={showText}
                    onCheckedChange={(checked) => setShowText(!!checked)}
                    data-testid="checkbox-show-text"
                  />
                  <Label htmlFor="show-text" className="text-sm">Display Text Below Barcode</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="quiet-zone"
                    checked={quietZone}
                    onCheckedChange={(checked) => setQuietZone(!!checked)}
                    data-testid="checkbox-quiet-zone"
                  />
                  <Label htmlFor="quiet-zone" className="text-sm">Include Quiet Zone</Label>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <Button onClick={generateBarcodeImage} className="flex-1" data-testid="button-generate-barcode">
                Generate Barcode
              </Button>
              <Button onClick={clearBarcode} variant="secondary" data-testid="button-clear-barcode">
                <Trash2 className="h-4 w-4 mr-2" />
                Clear
              </Button>
            </div>
          </div>

          {/* Preview */}
          <div className="space-y-6">
            <div>
              <Label className="text-sm font-medium mb-2">Preview</Label>
              <div className="border border-border rounded-lg bg-muted p-8 text-center min-h-[200px] flex items-center justify-center mt-2">
                {barcodeUrl ? (
                  <img 
                    src={barcodeUrl} 
                    alt="Generated Barcode" 
                    className="max-w-full max-h-full"
                    data-testid="img-barcode-preview"
                  />
                ) : (
                  <div className="text-muted-foreground">
                    <svg className="h-16 w-16 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
                    </svg>
                    <p className="text-sm">Barcode will appear here</p>
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Button 
                onClick={() => downloadBarcode('png')} 
                variant="secondary"
                disabled={!barcodeUrl}
                data-testid="button-download-barcode-png"
              >
                Download PNG
              </Button>
              <Button 
                onClick={() => downloadBarcode('svg')} 
                variant="secondary"
                disabled={!barcodeUrl}
                data-testid="button-download-barcode-svg"
              >
                Download SVG
              </Button>
            </div>

            <div className="bg-muted rounded-lg p-4">
              <h4 className="text-sm font-medium mb-2">Barcode Standards</h4>
              <div className="text-xs text-muted-foreground space-y-1">
                <div><strong>Code 128:</strong> Alphanumeric, high density</div>
                <div><strong>EAN-13:</strong> 13-digit European standard</div>
                <div><strong>Code 39:</strong> Alphanumeric, widely used</div>
                <div><strong>UPC-A:</strong> 12-digit North American</div>
              </div>
            </div>
          </div>
        </div>
        <canvas ref={canvasRef} style={{ display: 'none' }} />
      </CardContent>
    </Card>
  );
}
