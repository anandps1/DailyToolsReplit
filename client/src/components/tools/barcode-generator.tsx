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
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (value.trim()) {
      generateBarcodeImage();
    }
  }, [value, barcodeType, width, height, showText, quietZone]);

  const generateBarcodeImage = async () => {
    if (!value.trim()) {
      setError("Please enter a value to generate barcode");
      return;
    }

    try {
      setIsGenerating(true);
      setError(null);
      
      // Validate input based on barcode type
      if (barcodeType === "EAN13") {
        if (!/^\d{12,13}$/.test(value)) {
          throw new Error("EAN-13 requires exactly 12-13 digits");
        }
        // If 12 digits, jsbarcode will calculate check digit
        // If 13 digits, jsbarcode will validate the check digit
      }
      
      if (barcodeType === "UPC") {
        if (!/^\d{11,12}$/.test(value)) {
          throw new Error("UPC-A requires exactly 11-12 digits");
        }
      }
      
      if (barcodeType === "CODE39" && !/^[A-Z0-9 $%*+\-.\/:]+$/.test(value)) {
        throw new Error("CODE39 only supports uppercase letters, numbers, and specific symbols");
      }
      
      // Validate dimensions
      if (width < 1 || width > 4) {
        throw new Error("Width must be between 1 and 4");
      }
      
      if (height < 20 || height > 200) {
        throw new Error("Height must be between 20 and 200 pixels");
      }

      const canvas = canvasRef.current;
      if (!canvas) {
        throw new Error("Canvas not available");
      }

      const barcodeUrl = await generateBarcode({
        value,
        format: barcodeType,
        width,
        height,
        displayValue: showText,
        margin: quietZone ? 10 : 0,
      });
      
      if (!barcodeUrl) {
        throw new Error("Failed to generate barcode");
      }
      
      setBarcodeUrl(barcodeUrl);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to generate barcode. Please check your input.";
      setError(errorMessage);
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const clearBarcode = () => {
    setValue("");
    setBarcodeUrl("");
    setError(null);
    toast({
      title: "Cleared",
      description: "Barcode and value have been cleared",
    });
  };

  // Reset function for dropdown changes
  const resetToDefaults = () => {
    setBarcodeType("CODE128");
    setValue("");
    setWidth(2);
    setHeight(100);
    setShowText(true);
    setQuietZone(false);
    setBarcodeUrl("");
    setError(null);
    
    toast({
      title: "Reset Complete",
      description: "All settings have been reset to defaults",
    });
  };

  // Handle barcode type changes with validation reset
  const handleBarcodeTypeChange = (newType: string) => {
    setBarcodeType(newType);
    setValue(""); // Clear value when changing type
    setError(null);
    setBarcodeUrl(""); // Clear existing barcode
    
    // Show appropriate placeholder based on type
    toast({
      title: "Barcode Type Changed",
      description: `Switched to ${newType}. Please enter appropriate value.`,
    });
  };

  // Handle value input with real-time filtering
  const handleValueChange = (inputValue: string) => {
    let filteredValue = inputValue;
    let errorMessage = "";

    // Apply format-specific filtering
    switch (barcodeType) {
      case "EAN13":
        // Only allow digits, max 13 characters
        filteredValue = inputValue.replace(/\D/g, '').slice(0, 13);
        if (inputValue !== filteredValue) {
          errorMessage = "EAN-13 only accepts digits (0-9)";
        }
        break;
      
      case "UPC":
        // Only allow digits, max 12 characters
        filteredValue = inputValue.replace(/\D/g, '').slice(0, 12);
        if (inputValue !== filteredValue) {
          errorMessage = "UPC-A only accepts digits (0-9)";
        }
        break;
      
      case "CODE39":
        // Allow uppercase letters, numbers, and specific symbols
        filteredValue = inputValue.toUpperCase().replace(/[^A-Z0-9 $%*+\-./:]/g, '').slice(0, 40);
        if (inputValue.toUpperCase() !== filteredValue) {
          errorMessage = "CODE39 only accepts A-Z, 0-9, and symbols: $ % * + - . / :";
        }
        break;
      
      case "CODE128":
      default:
        // CODE128 supports all ASCII characters, but limit length
        filteredValue = inputValue.slice(0, 80);
        break;
    }

    setValue(filteredValue);
    
    // Show temporary error message for invalid characters
    if (errorMessage) {
      setError(errorMessage);
      // Clear error after 2 seconds
      setTimeout(() => {
        setError(null);
      }, 2000);
    } else {
      setError(null);
    }
  };

  // Handle numeric inputs with validation
  const handleWidthChange = (value: string) => {
    const numValue = parseFloat(value);
    if (isNaN(numValue)) {
      setWidth(2);
    } else if (numValue < 1) {
      setWidth(1);
    } else if (numValue > 4) {
      setWidth(4);
      toast({
        title: "Value Adjusted",
        description: "Width cannot exceed 4",
        variant: "destructive",
      });
    } else {
      setWidth(numValue);
    }
    setError(null);
  };

  const handleHeightChange = (value: string) => {
    const numValue = parseInt(value);
    if (isNaN(numValue)) {
      setHeight(100);
    } else if (numValue < 20) {
      setHeight(20);
    } else if (numValue > 200) {
      setHeight(200);
      toast({
        title: "Value Adjusted",
        description: "Height cannot exceed 200 pixels",
        variant: "destructive",
      });
    } else {
      setHeight(numValue);
    }
    setError(null);
  };

  // Get placeholder text based on barcode type
  const getPlaceholder = () => {
    switch (barcodeType) {
      case "EAN13": return "Enter 12 digits (e.g., 471234567890)";
      case "UPC": return "Enter 11-12 digits (e.g., 12345678901)";
      case "CODE39": return "Enter A-Z, 0-9, $ % * + - . / :";
      default: return "Enter barcode value...";
    }
  };

  // Get help text based on barcode type
  const getHelpText = () => {
    switch (barcodeType) {
      case "EAN13": return "Only digits allowed, automatically limited to 13 characters";
      case "UPC": return "Only digits allowed, automatically limited to 12 characters";
      case "CODE39": return "Uppercase letters, numbers, and symbols: $ % * + - . / : (max 40 chars)";
      case "CODE128": return "All ASCII characters supported (max 80 characters)";
      default: return "Enter value according to barcode format";
    }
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
              <Select value={barcodeType} onValueChange={handleBarcodeTypeChange}>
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
                placeholder={getPlaceholder()}
                value={value}
                onChange={(e) => handleValueChange(e.target.value)}
                className="mt-2"
                data-testid="input-barcode-value"
              />
              <p className="text-xs text-muted-foreground mt-1">
                {getHelpText()}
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
                  onChange={(e) => handleWidthChange(e.target.value)}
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
                  onChange={(e) => handleHeightChange(e.target.value)}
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

            {error && (
              <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3 mb-4">
                <p className="text-sm text-destructive font-medium">Error: {error}</p>
              </div>
            )}
            
            <div className="flex gap-2 mb-4">
              <Button onClick={generateBarcodeImage} className="flex-1" disabled={isGenerating || !value.trim()} data-testid="button-generate-barcode">
                {isGenerating ? "Generating..." : "Generate Barcode"}
              </Button>
              <Button onClick={clearBarcode} variant="secondary" data-testid="button-clear-barcode">
                <Trash2 className="h-4 w-4 mr-2" />
                Clear
              </Button>
            </div>
            
            <div className="flex gap-2">
              <Button onClick={resetToDefaults} variant="outline" className="flex-1" data-testid="button-reset-barcode-defaults">
                Reset to Defaults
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
