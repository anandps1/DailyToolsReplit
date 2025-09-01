import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { Lock, Zap, Heart } from "lucide-react";

export default function Landing() {
  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  const scrollToTools = () => {
    const toolsSection = document.getElementById('features-section');
    toolsSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6">
              Free Online Utility Tools
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Generate passwords, QR codes, barcodes, UUIDs, invoices, and digital signatures. 
              Privacy-first, fast, and completely free to use.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={handleLogin} 
                size="lg"
                className="px-8 py-3"
                data-testid="button-login"
              >
                Get Started Free
              </Button>
              <Button 
                variant="outline" 
                onClick={scrollToTools}
                size="lg"
                className="px-8 py-3"
                data-testid="button-learn-more"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* AdSense Placeholder - Top */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-muted border border-dashed border-border rounded-lg p-8 text-center">
          <div className="text-muted-foreground">
            <svg className="h-12 w-12 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2m-9 4v10a2 2 0 002 2h6a2 2 0 002-2V8M7 8h10" />
            </svg>
            <p className="text-sm">Google AdSense Advertisement</p>
            <p className="text-xs mt-1">728x90 Leaderboard</p>
          </div>
        </div>
      </div>

      {/* Features Overview */}
      <section id="features-section" className="bg-muted/50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Why Choose Daily Utilities?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Fast, secure, and privacy-focused online tools for your daily needs
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Lock className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Privacy First</h3>
              <p className="text-muted-foreground">Your data stays in your browser. No tracking, no storage of sensitive information.</p>
            </div>
            
            <div className="text-center">
              <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Lightning Fast</h3>
              <p className="text-muted-foreground">Instant generation and downloads. No waiting, no server delays.</p>
            </div>
            
            <div className="text-center">
              <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Always Free</h3>
              <p className="text-muted-foreground">All tools are completely free to use. No hidden costs, no premium features.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tool Preview Cards */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Available Tools</h2>
            <p className="text-lg text-muted-foreground">
              Sign in to access all utility tools
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="text-4xl mb-4">🔐</div>
                <h3 className="text-lg font-semibold mb-2">Password Generator</h3>
                <p className="text-muted-foreground text-sm">Generate secure passwords with customizable rules and strength meter.</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="text-4xl mb-4">📱</div>
                <h3 className="text-lg font-semibold mb-2">QR Code Generator</h3>
                <p className="text-muted-foreground text-sm">Create QR codes for text, URLs, and data with custom styling options.</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="text-4xl mb-4">📊</div>
                <h3 className="text-lg font-semibold mb-2">Barcode Generator</h3>
                <p className="text-muted-foreground text-sm">Generate various barcode formats including Code128 and EAN-13.</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="text-4xl mb-4">🆔</div>
                <h3 className="text-lg font-semibold mb-2">UUID Generator</h3>
                <p className="text-muted-foreground text-sm">Create unique identifiers in v4 and v7 formats with bulk generation.</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="text-4xl mb-4">🧾</div>
                <h3 className="text-lg font-semibold mb-2">Invoice Generator</h3>
                <p className="text-muted-foreground text-sm">Create professional invoices with logo, items, and PDF export.</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="text-4xl mb-4">✍️</div>
                <h3 className="text-lg font-semibold mb-2">Signature Maker</h3>
                <p className="text-muted-foreground text-sm">Draw digital signatures and export in multiple formats.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
