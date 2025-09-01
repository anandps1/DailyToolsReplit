import { useState } from "react";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import PasswordGenerator from "@/components/tools/password-generator";
import QRGenerator from "@/components/tools/qr-generator";
import BarcodeGenerator from "@/components/tools/barcode-generator";
import UUIDGenerator from "@/components/tools/uuid-generator";
import InvoiceGenerator from "@/components/tools/invoice-generator";
import SignatureMaker from "@/components/tools/signature-maker";
import { cn } from "@/lib/utils";

const tabs = [
  { id: 'password', label: '🔐 Password Generator', component: PasswordGenerator },
  { id: 'qr', label: '📱 QR Code', component: QRGenerator },
  { id: 'barcode', label: '📊 Barcode', component: BarcodeGenerator },
  { id: 'uuid', label: '🆔 UUID', component: UUIDGenerator },
  { id: 'invoice', label: '🧾 Invoice', component: InvoiceGenerator },
  { id: 'signature', label: '✍️ Signature', component: SignatureMaker },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState('password');

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component || PasswordGenerator;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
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

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Tools Navigation Tabs */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2 border-b border-border">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded-t-lg border-b-2 transition-colors",
                  activeTab === tab.id
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:border-primary hover:text-foreground"
                )}
                data-testid={`tab-${tab.id}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="animate-fade-in">
          <ActiveComponent />
        </div>

        {/* AdSense Placeholder - Middle */}
        <div className="py-6">
          <div className="bg-muted border border-dashed border-border rounded-lg p-8 text-center">
            <div className="text-muted-foreground">
              <svg className="h-8 w-8 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2m-9 4v10a2 2 0 002 2h6a2 2 0 002-2V8M7 8h10" />
              </svg>
              <p className="text-xs">Google AdSense Advertisement</p>
              <p className="text-xs mt-1">300x250 Medium Rectangle</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
