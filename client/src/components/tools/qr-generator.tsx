import { useState, useEffect, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";
import { generateQRCode } from "@/lib/qr";
import { Download, Trash2 } from "lucide-react";

export default function QRGenerator() {
  const [text, setText] = useState("");
  const [size, setSize] = useState(512);
  const [errorCorrection, setErrorCorrection] = useState("M");
  const [fgColor, setFgColor] = useState("#000000");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [margin, setMargin] = useState(4);
  const [qrCodeUrl, setQrCodeUrl] = useState("");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (text.trim()) {
      generateQR();
    }
  }, [text, size, errorCorrection, fgColor, bgColor, margin]);

  const generateQR = async () => {
    if (!text.trim()) return;

    try {
      const qrUrl = await generateQRCode({
        text,
        size,
        errorCorrectionLevel: errorCorrection as any,
        color: {
          dark: fgColor,
          light: bgColor,
        },
        margin,
      });
      setQrCodeUrl(qrUrl);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate QR code",
        variant: "destructive",
      });
    }
  };

  const clearQR = () => {
    setText("");
    setQrCodeUrl("");
  };

  const downloadQR = (format: 'png' | 'svg') => {
    if (!qrCodeUrl) {
      toast({
        title: "Error",
        description: "Please generate a QR code first",
        variant: "destructive",
      });
      return;
    }

    const a = document.createElement('a');
    a.href = qrCodeUrl;
    a.download = `qrcode-${new Date().toISOString().split('T')[0]}.${format}`;
    a.click();

    toast({
      title: "Downloaded!",
      description: `QR code downloaded as ${format.toUpperCase()}`,
    });
  };

  return (
    <Card>
      <CardContent className="p-6">
        <h2 className="text-2xl font-semibold mb-6">QR Code Generator</h2>
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Controls */}
          <div className="space-y-6">
            <div>
              <Label className="text-sm font-medium mb-2">Text or URL</Label>
              <Textarea
                rows={4}
                placeholder="Enter text, URL, or any data..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="resize-none mt-2"
                data-testid="textarea-qr-input"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium mb-2">Size (px)</Label>
                <Select value={size.toString()} onValueChange={(value) => setSize(parseInt(value))}>
                  <SelectTrigger data-testid="select-qr-size">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="256">256x256</SelectItem>
                    <SelectItem value="512">512x512</SelectItem>
                    <SelectItem value="1024">1024x1024</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-sm font-medium mb-2">Error Correction</Label>
                <Select value={errorCorrection} onValueChange={setErrorCorrection}>
                  <SelectTrigger data-testid="select-qr-error">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="L">Low (7%)</SelectItem>
                    <SelectItem value="M">Medium (15%)</SelectItem>
                    <SelectItem value="Q">Quartile (25%)</SelectItem>
                    <SelectItem value="H">High (30%)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium mb-2">Foreground Color</Label>
                <Input
                  type="color"
                  value={fgColor}
                  onChange={(e) => setFgColor(e.target.value)}
                  className="h-10 mt-2"
                  data-testid="input-qr-fg-color"
                />
              </div>
              <div>
                <Label className="text-sm font-medium mb-2">Background Color</Label>
                <Input
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="h-10 mt-2"
                  data-testid="input-qr-bg-color"
                />
              </div>
            </div>

            <div>
              <Label className="text-sm font-medium mb-2">Margin</Label>
              <Slider
                value={[margin]}
                onValueChange={(value) => setMargin(value[0])}
                max={10}
                min={0}
                step={1}
                className="w-full mt-2"
                data-testid="slider-qr-margin"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>0</span>
                <span>{margin}</span>
                <span>10</span>
              </div>
            </div>

            <div className="flex gap-2">
              <Button onClick={generateQR} className="flex-1" data-testid="button-generate-qr">
                Generate QR Code
              </Button>
              <Button onClick={clearQR} variant="secondary" data-testid="button-clear-qr">
                <Trash2 className="h-4 w-4 mr-2" />
                Clear
              </Button>
            </div>
          </div>

          {/* Preview */}
          <div className="space-y-6">
            <div>
              <Label className="text-sm font-medium mb-2">Preview</Label>
              <div className="border border-border rounded-lg bg-muted p-8 text-center min-h-[300px] flex items-center justify-center mt-2">
                {qrCodeUrl ? (
                  <img 
                    src={qrCodeUrl} 
                    alt="Generated QR Code" 
                    className="max-w-full max-h-full"
                    data-testid="img-qr-preview"
                  />
                ) : (
                  <div className="text-muted-foreground">
                    <svg className="h-16 w-16 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                    </svg>
                    <p className="text-sm">QR code will appear here</p>
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Button 
                onClick={() => downloadQR('png')} 
                variant="secondary"
                disabled={!qrCodeUrl}
                data-testid="button-download-qr-png"
              >
                Download PNG
              </Button>
              <Button 
                onClick={() => downloadQR('svg')} 
                variant="secondary"
                disabled={!qrCodeUrl}
                data-testid="button-download-qr-svg"
              >
                Download SVG
              </Button>
            </div>

            <div className="bg-muted rounded-lg p-4">
              <h4 className="text-sm font-medium mb-2">QR Code Info</h4>
              <div className="text-xs text-muted-foreground space-y-1">
                <div>Size: <span className="text-foreground">{size}x{size} pixels</span></div>
                <div>Format: <span className="text-foreground">PNG/SVG</span></div>
                <div>Error Correction: <span className="text-foreground">
                  {errorCorrection === 'L' ? 'Low (7%)' : 
                   errorCorrection === 'M' ? 'Medium (15%)' : 
                   errorCorrection === 'Q' ? 'Quartile (25%)' : 'High (30%)'}
                </span></div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
