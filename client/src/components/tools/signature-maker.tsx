import { useState, useRef, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";
import { initSignaturePad, clearSignature, downloadSignature } from "@/lib/signature";
import { Download, Trash2, Undo, Upload } from "lucide-react";

export default function SignatureMaker() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const signaturePadRef = useRef<any>(null);
  const [penColor, setPenColor] = useState("#000000");
  const [penSize, setPenSize] = useState(3);
  const [background, setBackground] = useState("transparent");
  const [bgColor, setBgColor] = useState("#ffffff");
  const { toast } = useToast();

  useEffect(() => {
    if (canvasRef.current) {
      signaturePadRef.current = initSignaturePad(canvasRef.current, {
        penColor,
        minWidth: penSize * 0.5,
        maxWidth: penSize * 2,
        backgroundColor: background === 'transparent' ? 'rgba(0,0,0,0)' : 
                        background === 'white' ? '#ffffff' : bgColor,
      });
    }
  }, [penColor, penSize, background, bgColor]);

  const handleClear = () => {
    if (signaturePadRef.current) {
      clearSignature(signaturePadRef.current);
    }
  };

  const handleUndo = () => {
    if (signaturePadRef.current && signaturePadRef.current.toData) {
      const data = signaturePadRef.current.toData();
      if (data.length > 0) {
        data.pop();
        signaturePadRef.current.fromData(data);
      }
    }
  };

  const handleDownload = async (format: 'png' | 'svg' | 'pdf') => {
    if (!signaturePadRef.current || signaturePadRef.current.isEmpty()) {
      toast({
        title: "Error",
        description: "Please draw a signature first",
        variant: "destructive",
      });
      return;
    }

    try {
      await downloadSignature(signaturePadRef.current, format, {
        backgroundColor: background === 'transparent' ? 'rgba(0,0,0,0)' : 
                        background === 'white' ? '#ffffff' : bgColor,
      });
      
      toast({
        title: "Downloaded!",
        description: `Signature downloaded as ${format.toUpperCase()}`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to download signature",
        variant: "destructive",
      });
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Clear canvas and draw uploaded image as background
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.globalAlpha = 0.3;
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        ctx.globalAlpha = 1.0;
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  return (
    <Card>
      <CardContent className="p-6">
        <h2 className="text-2xl font-semibold mb-6">Digital Signature Maker</h2>
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Canvas */}
          <div className="space-y-6">
            <div>
              <Label className="text-sm font-medium mb-2">Draw Your Signature</Label>
              <canvas
                ref={canvasRef}
                className="w-full bg-white rounded-lg border-2 border-dashed border-border cursor-crosshair mt-2"
                width={400}
                height={200}
                data-testid="canvas-signature"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium mb-2">Pen Color</Label>
                <Input
                  type="color"
                  value={penColor}
                  onChange={(e) => setPenColor(e.target.value)}
                  className="h-10 mt-2"
                  data-testid="input-pen-color"
                />
              </div>
              <div>
                <Label className="text-sm font-medium mb-2">Pen Size</Label>
                <Slider
                  value={[penSize]}
                  onValueChange={(value) => setPenSize(value[0])}
                  max={10}
                  min={1}
                  step={1}
                  className="w-full mt-3"
                  data-testid="slider-pen-size"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>1px</span>
                  <span>10px</span>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <Button onClick={handleClear} variant="secondary" className="flex-1" data-testid="button-clear-signature">
                <Trash2 className="h-4 w-4 mr-2" />
                Clear
              </Button>
              <Button onClick={handleUndo} variant="secondary" data-testid="button-undo-signature">
                <Undo className="h-4 w-4 mr-2" />
                Undo
              </Button>
            </div>
          </div>

          {/* Options & Export */}
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium mb-4">Background Options</h3>
              <RadioGroup value={background} onValueChange={setBackground} className="space-y-3">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="transparent" id="bg-transparent" data-testid="radio-bg-transparent" />
                  <Label htmlFor="bg-transparent" className="text-sm">Transparent Background</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="white" id="bg-white" data-testid="radio-bg-white" />
                  <Label htmlFor="bg-white" className="text-sm">White Background</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="custom" id="bg-custom" data-testid="radio-bg-custom" />
                  <Label htmlFor="bg-custom" className="text-sm">Custom Color:</Label>
                  <Input
                    type="color"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    className="h-6 w-12 ml-2"
                    data-testid="input-bg-color"
                  />
                </div>
              </RadioGroup>
            </div>

            <div>
              <h3 className="text-lg font-medium mb-4">Export Options</h3>
              <div className="space-y-2">
                <Button 
                  onClick={() => handleDownload('png')} 
                  className="w-full"
                  data-testid="button-download-signature-png"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Download PNG
                </Button>
                <Button 
                  onClick={() => handleDownload('svg')} 
                  variant="secondary" 
                  className="w-full"
                  data-testid="button-download-signature-svg"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Download SVG
                </Button>
                <Button 
                  onClick={() => handleDownload('pdf')} 
                  variant="secondary" 
                  className="w-full"
                  data-testid="button-download-signature-pdf"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </Button>
              </div>
            </div>

            <div className="bg-muted rounded-lg p-4">
              <h4 className="text-sm font-medium mb-2">Tips for Better Signatures</h4>
              <ul className="text-xs text-muted-foreground space-y-1">
                <li>• Use a consistent speed when drawing</li>
                <li>• Try to write in one continuous motion</li>
                <li>• Use a stylus or your finger for better control</li>
                <li>• PNG format supports transparency</li>
                <li>• PDF format is best for documents</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-medium mb-4">Upload Signature Image</h3>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
              <Button 
                onClick={() => fileInputRef.current?.click()} 
                variant="outline" 
                className="w-full"
                data-testid="button-upload-signature"
              >
                <Upload className="h-4 w-4 mr-2" />
                Upload Image
              </Button>
              <p className="text-xs text-muted-foreground mt-2">
                Upload an existing signature image to trace or edit
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
