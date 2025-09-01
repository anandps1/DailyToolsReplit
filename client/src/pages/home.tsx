import { useState } from "react";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import PasswordGenerator from "@/components/tools/password-generator";
import QRGenerator from "@/components/tools/qr-generator";
import BarcodeGenerator from "@/components/tools/barcode-generator";
import UUIDGenerator from "@/components/tools/uuid-generator";
import InvoiceGenerator from "@/components/tools/invoice-generator";
import SignatureMaker from "@/components/tools/signature-maker";
import Stopwatch from "@/components/tools/stopwatch";
import WorldTime from "@/components/tools/world-time";
import { cn } from "@/lib/utils";

const tabs = [
  { id: 'password', label: '🔐 Password Generator', component: PasswordGenerator },
  { id: 'stopwatch', label: '⏱️ Stopwatch', component: Stopwatch },
  { id: 'worldtime', label: '🌍 World Time', component: WorldTime },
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <Navbar />
      
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Professional Utility Tools
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Generate secure passwords, QR codes, barcodes, and more. All tools work offline for your privacy.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Tools Navigation Tabs */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-3 mb-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "px-6 py-3 text-sm font-medium rounded-xl transition-all duration-200 transform hover:scale-105 hover:shadow-lg",
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
                    : "bg-white/70 dark:bg-slate-800/70 text-gray-700 dark:text-gray-300 hover:bg-white dark:hover:bg-slate-700 backdrop-blur-sm border border-gray-200 dark:border-gray-600 hover:border-blue-300 dark:hover:border-blue-500"
                )}
                data-testid={`tab-${tab.id}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="animate-fade-in bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-gray-700">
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
