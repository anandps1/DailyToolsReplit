import { useState } from "react";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import PasswordGenerator from "@/components/tools/password-generator";
import QRGenerator from "@/components/tools/qr-generator";
import BarcodeGenerator from "@/components/tools/barcode-generator";
import UUIDGenerator from "@/components/tools/uuid-generator";
import SignatureMaker from "@/components/tools/signature-maker";
import Stopwatch from "@/components/tools/stopwatch";
import WorldTime from "@/components/tools/world-time";
import { cn } from "@/lib/utils";

const tabs = [
  { id: 'password', label: '🔐 Password Generator', component: PasswordGenerator, color: 'from-red-500 to-orange-500' },
  { id: 'stopwatch', label: '⏱️ Stopwatch', component: Stopwatch, color: 'from-green-500 to-emerald-500' },
  { id: 'worldtime', label: '🌍 World Time', component: WorldTime, color: 'from-blue-500 to-cyan-500' },
  { id: 'qr', label: '📱 QR Code', component: QRGenerator, color: 'from-purple-500 to-violet-500' },
  { id: 'barcode', label: '📊 Barcode', component: BarcodeGenerator, color: 'from-indigo-500 to-blue-500' },
  { id: 'uuid', label: '🆔 UUID', component: UUIDGenerator, color: 'from-teal-500 to-green-500' },
  { id: 'signature', label: '✍️ Signature', component: SignatureMaker, color: 'from-pink-500 to-rose-500' },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState('password');

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component || PasswordGenerator;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <Navbar />
      
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center relative">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5 dark:opacity-10">
            <div className="flex flex-wrap justify-center items-center h-full gap-8 text-6xl">
              <span>🔐</span><span>⏱️</span><span>🌍</span><span>📱</span><span>📊</span><span>🆔</span><span>✍️</span>
              <span>🔒</span><span>⏰</span><span>🌎</span><span>📲</span><span>📈</span><span>🏷️</span><span>📝</span>
              <span>🛡️</span><span>🕐</span><span>🌏</span><span>💻</span><span>📋</span><span>🔑</span><span>🖊️</span>
            </div>
          </div>
          <div className="relative z-10">
            <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6">
              Professional Utility Tools
            </h1>
            <p className="text-xl lg:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Generate secure passwords, QR codes, barcodes, and more. All tools work offline for your privacy.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Tools Navigation Tabs */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-4 mb-8 justify-center">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "px-8 py-4 text-lg font-bold rounded-2xl transition-all duration-300 transform hover:scale-110 hover:shadow-xl border-2",
                  activeTab === tab.id
                    ? `bg-gradient-to-r ${tab.color} text-white shadow-2xl border-white/30 scale-105`
                    : "bg-white/80 dark:bg-slate-800/80 text-gray-800 dark:text-gray-200 hover:bg-white dark:hover:bg-slate-700 backdrop-blur-sm border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500"
                )}
                data-testid={`tab-${tab.id}`}
              >
                <span className="text-2xl mr-3">{tab.label.split(' ')[0]}</span>
                <span>{tab.label.substring(tab.label.indexOf(' ') + 1)}</span>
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
