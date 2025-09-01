import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";
import { generatePassword, getPasswordStrength } from "@/lib/password";
import { Copy, RefreshCw, Download } from "lucide-react";
import { cn } from "@/lib/utils";

export default function PasswordGenerator() {
  const [length, setLength] = useState(16);
  const [options, setOptions] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: false,
    excludeAmbiguous: false,
    excludeSimilar: false,
  });
  const [password, setPassword] = useState("");
  const [strength, setStrength] = useState({ score: 0, text: "Weak" });
  const [bulkCount, setBulkCount] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    generateNewPassword();
  }, [length, options]);

  // Reset function for dropdown changes
  const resetToDefaults = () => {
    setLength(16);
    setOptions({
      uppercase: true,
      lowercase: true,
      numbers: true,
      symbols: false,
      excludeAmbiguous: false,
      excludeSimilar: false,
    });
    setBulkCount(1);
    setPassword("");
    setStrength({ score: 0, text: "Weak" });
    setError(null);
    
    toast({
      title: "Reset Complete",
      description: "All settings have been reset to defaults",
    });
  };

  // Handle bulk count changes with validation
  const handleBulkCountChange = (value: string) => {
    const numValue = parseInt(value);
    if (isNaN(numValue) || numValue < 1) {
      setBulkCount(1);
    } else if (numValue > 100) {
      setBulkCount(100);
      toast({
        title: "Value Adjusted",
        description: "Bulk count cannot exceed 100",
        variant: "destructive",
      });
    } else {
      setBulkCount(numValue);
    }
  };

  const generateNewPassword = async () => {
    try {
      setIsGenerating(true);
      setError(null);
      
      // Validate that at least one character type is selected
      const hasAnyType = options.uppercase || options.lowercase || options.numbers || options.symbols;
      if (!hasAnyType) {
        throw new Error("Please select at least one character type");
      }
      
      // Validate length
      if (length < 4 || length > 64) {
        throw new Error("Password length must be between 4 and 64 characters");
      }
      
      const newPassword = generatePassword(length, options);
      if (!newPassword) {
        throw new Error("Failed to generate password");
      }
      
      setPassword(newPassword);
      setStrength(getPasswordStrength(newPassword));
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Unknown error occurred";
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

  const copyPassword = async () => {
    try {
      await navigator.clipboard.writeText(password);
      toast({
        title: "Copied!",
        description: "Password copied to clipboard",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to copy password",
        variant: "destructive",
      });
    }
  };

  const generateBulkPasswords = async () => {
    try {
      setIsGenerating(true);
      setError(null);
      
      // Validate bulk count
      if (bulkCount < 1 || bulkCount > 100) {
        throw new Error("Bulk count must be between 1 and 100");
      }
      
      // Validate options
      const hasAnyType = options.uppercase || options.lowercase || options.numbers || options.symbols;
      if (!hasAnyType) {
        throw new Error("Please select at least one character type");
      }
      
      const passwords = Array.from({ length: bulkCount }, () => {
        const pwd = generatePassword(length, options);
        if (!pwd) throw new Error("Failed to generate one or more passwords");
        return pwd;
      }).join('\n');

      if (!passwords) {
        throw new Error("No passwords were generated");
      }

      const blob = new Blob([passwords], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `passwords-${new Date().toISOString().split('T')[0]}.txt`;
      a.click();
      URL.revokeObjectURL(url);

      toast({
        title: "Downloaded!",
        description: `${bulkCount} passwords downloaded`,
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to generate bulk passwords";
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

  const getStrengthColor = () => {
    switch (strength.score) {
      case 0: return "bg-destructive";
      case 1: return "bg-orange-500";
      case 2: return "bg-yellow-500";
      case 3: return "bg-green-500";
      default: return "bg-destructive";
    }
  };

  const getStrengthWidth = () => {
    switch (strength.score) {
      case 0: return "w-1/4";
      case 1: return "w-2/4";
      case 2: return "w-3/4";
      case 3: return "w-full";
      default: return "w-1/4";
    }
  };

  return (
    <Card>
      <CardContent className="p-6">
        <h2 className="text-2xl font-semibold mb-6">Password Generator</h2>
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Controls */}
          <div className="space-y-6">
            <div>
              <Label className="text-sm font-medium mb-2">Password Length</Label>
              <Slider
                value={[length]}
                onValueChange={(value) => setLength(value[0])}
                max={64}
                min={8}
                step={1}
                className="w-full mt-2"
                data-testid="slider-password-length"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>8</span>
                <span className="font-medium text-foreground" data-testid="text-length-display">{length}</span>
                <span>64</span>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-medium">Character Types</h3>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="uppercase"
                    checked={options.uppercase}
                    onCheckedChange={(checked) => setOptions(prev => ({ ...prev, uppercase: !!checked }))}
                    data-testid="checkbox-uppercase"
                  />
                  <Label htmlFor="uppercase" className="text-sm">Uppercase Letters (A-Z)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="lowercase"
                    checked={options.lowercase}
                    onCheckedChange={(checked) => setOptions(prev => ({ ...prev, lowercase: !!checked }))}
                    data-testid="checkbox-lowercase"
                  />
                  <Label htmlFor="lowercase" className="text-sm">Lowercase Letters (a-z)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="numbers"
                    checked={options.numbers}
                    onCheckedChange={(checked) => setOptions(prev => ({ ...prev, numbers: !!checked }))}
                    data-testid="checkbox-numbers"
                  />
                  <Label htmlFor="numbers" className="text-sm">Numbers (0-9)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="symbols"
                    checked={options.symbols}
                    onCheckedChange={(checked) => setOptions(prev => ({ ...prev, symbols: !!checked }))}
                    data-testid="checkbox-symbols"
                  />
                  <Label htmlFor="symbols" className="text-sm">Symbols (!@#$%^&*)</Label>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-medium">Options</h3>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="exclude-ambiguous"
                    checked={options.excludeAmbiguous}
                    onCheckedChange={(checked) => setOptions(prev => ({ ...prev, excludeAmbiguous: !!checked }))}
                    data-testid="checkbox-exclude-ambiguous"
                  />
                  <Label htmlFor="exclude-ambiguous" className="text-sm">Exclude Ambiguous (0,O,l,I)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="exclude-similar"
                    checked={options.excludeSimilar}
                    onCheckedChange={(checked) => setOptions(prev => ({ ...prev, excludeSimilar: !!checked }))}
                    data-testid="checkbox-exclude-similar"
                  />
                  <Label htmlFor="exclude-similar" className="text-sm">Exclude Similar Characters</Label>
                </div>
              </div>
            </div>

            <div>
              <Label className="text-sm font-medium mb-2">Bulk Generation</Label>
              <div className="flex gap-2 mt-2">
                <Input
                  type="number"
                  min="1"
                  max="100"
                  value={bulkCount}
                  onChange={(e) => handleBulkCountChange(e.target.value)}
                  className="flex-1"
                  data-testid="input-bulk-count"
                />
                <Button 
                  onClick={generateBulkPasswords}
                  variant="secondary"
                  disabled={isGenerating}
                  data-testid="button-generate-bulk"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Generate
                </Button>
              </div>
            </div>
          </div>

          {/* Output */}
          <div className="space-y-6">
            <div>
              <Label className="text-sm font-medium mb-2">Generated Password</Label>
              <div className="relative mt-2">
                <Input
                  type="text"
                  readOnly
                  value={password}
                  className="pr-20 font-mono text-lg"
                  data-testid="input-generated-password"
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={copyPassword}
                    className="h-8 w-8 p-0"
                    data-testid="button-copy-password"
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={generateNewPassword}
                    disabled={isGenerating}
                    className="h-8 w-8 p-0"
                    data-testid="button-regenerate-password"
                  >
                    <RefreshCw className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Password Strength</span>
                <span className="text-sm text-muted-foreground" data-testid="text-strength">{strength.text}</span>
              </div>
              <div className="bg-muted rounded-full h-2">
                <div className={cn("rounded-full h-2 transition-all duration-300", getStrengthColor(), getStrengthWidth())} />
              </div>
            </div>

            {error && (
              <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3 mb-4">
                <p className="text-sm text-destructive font-medium">Error: {error}</p>
              </div>
            )}
            
            <div className="flex gap-2 mb-4">
              <Button onClick={resetToDefaults} variant="outline" className="flex-1" data-testid="button-reset-defaults">
                Reset to Defaults
              </Button>
            </div>

            <div className="bg-muted rounded-lg p-4">
              <h4 className="text-sm font-medium mb-2">Security Tips</h4>
              <ul className="text-xs text-muted-foreground space-y-1">
                <li>• Use unique passwords for each account</li>
                <li>• Enable two-factor authentication when possible</li>
                <li>• Store passwords in a password manager</li>
                <li>• Never share passwords via email or text</li>
              </ul>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
