import { useState, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { generateUUID, generateUUIDs } from "@/lib/uuid";
import { Copy, Download, Trash2 } from "lucide-react";

export default function UUIDGenerator() {
  const [version, setVersion] = useState("v4");
  const [quantity, setQuantity] = useState(5);
  const [options, setOptions] = useState({
    uppercase: true,
    hyphens: true,
    braces: false,
  });
  const [uuids, setUuids] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const generateUUIDList = async () => {
    try {
      setIsGenerating(true);
      setError(null);
      
      if (quantity < 1 || quantity > 1000) {
        throw new Error("Quantity must be between 1 and 1000");
      }
      
      const uuidList = generateUUIDs(quantity, version as 'v4' | 'v7', options);
      
      if (!uuidList || uuidList.length === 0) {
        throw new Error("Failed to generate UUIDs");
      }
      
      setUuids(uuidList.join('\n'));
      
      toast({
        title: "Success!",
        description: `Generated ${quantity} UUID${quantity > 1 ? 's' : ''} successfully`,
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to generate UUIDs";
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

  const clearUUIDs = () => {
    setUuids("");
    setError(null);
    toast({
      title: "Cleared",
      description: "Generated UUIDs have been cleared",
    });
  };

  // Reset function for dropdown changes
  const resetToDefaults = () => {
    setVersion("v4");
    setQuantity(5);
    setOptions({
      uppercase: true,
      hyphens: true,
      braces: false,
    });
    setUuids("");
    setError(null);
    
    toast({
      title: "Reset Complete",
      description: "All settings have been reset to defaults",
    });
  };

  // Handle quantity changes with validation
  const handleQuantityChange = (value: string) => {
    const numValue = parseInt(value);
    if (isNaN(numValue) || numValue < 1) {
      setQuantity(1);
    } else if (numValue > 1000) {
      setQuantity(1000);
      toast({
        title: "Value Adjusted",
        description: "Quantity cannot exceed 1000",
        variant: "destructive",
      });
    } else {
      setQuantity(numValue);
    }
    setError(null);
  };

  // Handle version changes
  const handleVersionChange = (newVersion: string) => {
    setVersion(newVersion);
    setError(null);
    toast({
      title: "Version Changed",
      description: `Switched to UUID ${newVersion.toUpperCase()}`,
    });
  };

  const copyAllUUIDs = async () => {
    if (!uuids) {
      toast({
        title: "Error",
        description: "No UUIDs to copy",
        variant: "destructive",
      });
      return;
    }

    try {
      await navigator.clipboard.writeText(uuids);
      toast({
        title: "Copied!",
        description: "UUIDs copied to clipboard",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to copy UUIDs",
        variant: "destructive",
      });
    }
  };

  const downloadUUIDs = (format: 'txt' | 'csv') => {
    if (!uuids) {
      toast({
        title: "Error",
        description: "No UUIDs to download",
        variant: "destructive",
      });
      return;
    }

    let content = uuids;
    let mimeType = 'text/plain';
    
    if (format === 'csv') {
      content = 'UUID\n' + uuids.split('\n').join('\n');
      mimeType = 'text/csv';
    }

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `uuids-${new Date().toISOString().split('T')[0]}.${format}`;
    a.click();
    URL.revokeObjectURL(url);

    toast({
      title: "Downloaded!",
      description: `UUIDs downloaded as ${format.toUpperCase()}`,
    });
  };

  return (
    <Card>
      <CardContent className="p-6">
        <h2 className="text-2xl mb-6 font-bold">                                                                                                       UUID Generator</h2>
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Controls */}
          <div className="space-y-6">
            <div>
              <Label className="text-sm font-medium mb-3">UUID Version</Label>
              <RadioGroup value={version} onValueChange={handleVersionChange} className="grid grid-cols-2 gap-2 mt-3">
                <div className="flex items-center space-x-2 p-3 border border-border rounded-lg">
                  <RadioGroupItem value="v4" id="uuid-v4" data-testid="radio-uuid-v4" />
                  <div>
                    <Label htmlFor="uuid-v4" className="font-medium text-sm">UUID v4</Label>
                    <div className="text-xs text-muted-foreground">Random</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2 p-3 border border-border rounded-lg">
                  <RadioGroupItem value="v7" id="uuid-v7" data-testid="radio-uuid-v7" />
                  <div>
                    <Label htmlFor="uuid-v7" className="font-medium text-sm">UUID v7</Label>
                    <div className="text-xs text-muted-foreground">Time-based</div>
                  </div>
                </div>
              </RadioGroup>
            </div>

            <div>
              <Label className="text-sm font-medium mb-2">Quantity</Label>
              <Input
                type="number"
                min="1"
                max="1000"
                value={quantity}
                onChange={(e) => handleQuantityChange(e.target.value)}
                className="mt-2"
                data-testid="input-uuid-quantity"
              />
              <p className="text-xs text-muted-foreground mt-1">Generate up to 1000 UUIDs at once</p>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-medium">Format Options</h3>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="uppercase"
                    checked={options.uppercase}
                    onCheckedChange={(checked) => setOptions(prev => ({ ...prev, uppercase: !!checked }))}
                    data-testid="checkbox-uuid-uppercase"
                  />
                  <Label htmlFor="uppercase" className="text-sm">Uppercase</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="hyphens"
                    checked={options.hyphens}
                    onCheckedChange={(checked) => setOptions(prev => ({ ...prev, hyphens: !!checked }))}
                    data-testid="checkbox-uuid-hyphens"
                  />
                  <Label htmlFor="hyphens" className="text-sm">Include Hyphens</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="braces"
                    checked={options.braces}
                    onCheckedChange={(checked) => setOptions(prev => ({ ...prev, braces: !!checked }))}
                    data-testid="checkbox-uuid-braces"
                  />
                  <Label htmlFor="braces" className="text-sm">Include Braces {}</Label>
                </div>
              </div>
            </div>

            {error && (
              <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3 mb-4">
                <p className="text-sm text-destructive font-medium">Error: {error}</p>
              </div>
            )}
            
            <div className="flex gap-2 mb-4">
              <Button onClick={generateUUIDList} className="flex-1" disabled={isGenerating} data-testid="button-generate-uuids">
                {isGenerating ? "Generating..." : "Generate UUIDs"}
              </Button>
              <Button onClick={clearUUIDs} variant="secondary" data-testid="button-clear-uuids">
                <Trash2 className="h-4 w-4 mr-2" />
                Clear
              </Button>
            </div>
            
            <div className="flex gap-2">
              <Button onClick={resetToDefaults} variant="outline" className="flex-1" data-testid="button-reset-uuid-defaults">
                Reset to Defaults
              </Button>
            </div>
          </div>

          {/* Output */}
          <div className="space-y-6">
            <div>
              <div className="flex justify-between items-center mb-2">
                <Label className="text-sm font-medium">Generated UUIDs</Label>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={copyAllUUIDs}
                  className="text-xs text-primary hover:text-primary/80"
                  data-testid="button-copy-all-uuids"
                >
                  <Copy className="h-3 w-3 mr-1" />
                  Copy All
                </Button>
              </div>
              <Textarea
                readOnly
                rows={12}
                placeholder="Generated UUIDs will appear here..."
                value={uuids}
                className="font-mono text-sm resize-none mt-2"
                data-testid="textarea-uuid-output"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Button 
                onClick={() => downloadUUIDs('txt')} 
                variant="secondary"
                disabled={!uuids}
                data-testid="button-download-uuids-txt"
              >
                <Download className="h-4 w-4 mr-2" />
                Download TXT
              </Button>
              <Button 
                onClick={() => downloadUUIDs('csv')} 
                variant="secondary"
                disabled={!uuids}
                data-testid="button-download-uuids-csv"
              >
                <Download className="h-4 w-4 mr-2" />
                Download CSV
              </Button>
            </div>

            <div className="bg-muted rounded-lg p-4">
              <h4 className="text-sm font-medium mb-2">UUID Information</h4>
              <div className="text-xs text-muted-foreground space-y-1">
                <div><strong>Version 4:</strong> Random/pseudo-random numbers</div>
                <div><strong>Version 7:</strong> Unix timestamp + random data</div>
                <div><strong>Format:</strong> 8-4-4-4-12 hexadecimal digits</div>
                <div><strong>Total Length:</strong> 36 characters with hyphens</div>
              </div>
            </div>
          </div>
        </div>
        <canvas ref={canvasRef} style={{ display: 'none' }} />
      </CardContent>
    </Card>
  );
}
