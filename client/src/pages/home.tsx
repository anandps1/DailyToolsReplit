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
  { id: 'signature', label: '✍️ Signature', component: SignatureMaker, color: 'from-pink-500 to-rose-500' },
  { id: 'worldtime', label: '🌍 World Time', component: WorldTime, color: 'from-blue-500 to-cyan-500' },
  { id: 'stopwatch', label: '⏱️ Stopwatch', component: Stopwatch, color: 'from-green-500 to-emerald-500' },
  { id: 'qr', label: '📱 QR Code', component: QRGenerator, color: 'from-purple-500 to-violet-500' },
  { id: 'barcode', label: '📊 Barcode', component: BarcodeGenerator, color: 'from-indigo-500 to-blue-500' },
  { id: 'uuid', label: '🆔 UUID', component: UUIDGenerator, color: 'from-teal-500 to-green-500' },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState('password');

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component || PasswordGenerator;

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <Navbar />
      
      {/* Main Content Container - Responsive Layout */}
      <div className="flex-1 flex flex-col lg:flex-row lg:overflow-hidden">
        {/* Main Content */}
        <div className="flex-1 flex flex-col px-2 sm:px-4 lg:px-8 py-2 lg:py-4 min-w-0">
          {/* Compact Hero Section */}
          <div className="text-center relative mb-2 lg:mb-4">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5 dark:opacity-10">
              <div className="flex flex-wrap justify-center items-center h-full gap-2 lg:gap-4 text-2xl lg:text-4xl">
                <span>🔐</span><span>⏱️</span><span>🌍</span><span>📱</span><span>📊</span><span>🆔</span><span>✍️</span>
              </div>
            </div>
            <div className="relative z-10">
              <h1 className="text-xl sm:text-2xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-1 lg:mb-2">
                Daily Utility Tools
              </h1>
              <p className="text-xs sm:text-sm lg:text-base text-gray-600 dark:text-gray-300 hidden sm:block">
                Your all-in-one daily utility hub! Generate secure passwords, create signatures, scan QR & barcodes, check world time, track with a stopwatch, and generate UUIDs — all in one place, instantly. All tools work offline for your privacy
              </p>
            </div>
          </div>

          {/* Mobile-Optimized Tools Navigation Tabs */}
          <div className="mb-2 lg:mb-4">
            <div className="flex flex-wrap gap-1 sm:gap-2 justify-center">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "px-2 sm:px-4 py-1 sm:py-2 text-xs sm:text-sm font-bold rounded-lg lg:rounded-xl transition-all duration-300 transform hover:scale-105 border",
                    activeTab === tab.id
                      ? `bg-gradient-to-r ${tab.color} text-white shadow-lg border-white/30 scale-105`
                      : "bg-white/80 dark:bg-slate-800/80 text-gray-800 dark:text-gray-200 hover:bg-white dark:hover:bg-slate-700 backdrop-blur-sm border-gray-300 dark:border-gray-600"
                  )}
                  data-testid={`tab-${tab.id}`}
                >
                  <span className="text-sm sm:text-lg mr-1 sm:mr-2">{tab.label.split(' ')[0]}</span>
                  <span className="hidden md:inline text-xs sm:text-sm">{tab.label.substring(tab.label.indexOf(' ') + 1)}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content - Takes remaining space */}
          <div className="flex-1 lg:min-h-0 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-xl lg:rounded-2xl p-2 sm:p-4 shadow-xl border border-gray-200 dark:border-gray-700 overflow-auto">
            <ActiveComponent />
          </div>
        </div>

        {/* Right Side - AdSense (Hidden on mobile, shown on desktop) */}
        <div className="hidden lg:flex lg:w-80 bg-white/30 dark:bg-slate-800/30 backdrop-blur-sm border-l border-gray-200 dark:border-gray-700 p-4 flex-col">
          <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Sponsored</h3>
          
          {/* Google AdSense - Large Rectangle 300x250 */}
          {/* 
            To implement real AdSense:
            1. Replace this div with your AdSense code from Google AdSense dashboard
            2. Add the script tag to index.html head section:
               <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXX" crossorigin="anonymous"></script>
            3. Replace the ins element below with your actual ad unit code
          */}
          <div className="flex-1 min-h-[250px] bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-700 dark:to-slate-600 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600 flex flex-col items-center justify-center text-center p-6">
            {/* Replace this entire div with your AdSense code */}
            <ins 
              className="adsbygoogle"
              style={{display: 'block'}}
              data-ad-client="ca-pub-XXXXXXXXXX"
              data-ad-slot="XXXXXXXXXX"
              data-ad-format="rectangle"
              data-full-width-responsive="true"
            ></ins>
            
            {/* Remove this placeholder content when implementing real ads */}
            <div className="mb-4">
              <svg className="w-16 h-16 text-gray-400 dark:text-gray-500 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 19V6l6-3v13l-6 3z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 12c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z" />
              </svg>
            </div>
            <h4 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
              AdSense Large Rectangle
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              300x250 - Perfect for sidebar placement
            </p>
            <div className="bg-white/60 dark:bg-slate-700/60 rounded-lg p-3 text-xs text-gray-500 dark:text-gray-400 font-mono">
              Replace with your AdSense unit
            </div>
          </div>

          {/* Google AdSense - Banner 320x100 */}
          <div className="mt-4 h-32 bg-gradient-to-br from-purple-50 to-pink-100 dark:from-slate-700 dark:to-slate-600 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600 flex items-center justify-center">
            {/* Replace with your banner AdSense code */}
            <ins 
              className="adsbygoogle"
              style={{display: 'block'}}
              data-ad-client="ca-pub-XXXXXXXXXX"
              data-ad-slot="XXXXXXXXXX"
              data-ad-format="horizontal"
              data-full-width-responsive="true"
            ></ins>
            
            {/* Remove this placeholder when implementing real ads */}
            <div className="text-center">
              <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">AdSense Banner</p>
              <p className="text-xs text-gray-500 dark:text-gray-500">320x100 - Horizontal Banner</p>
            </div>
          </div>
        </div>

        {/* Mobile AdSense - Bottom banner (visible only on mobile) */}
        <div className="lg:hidden bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-t border-gray-200 dark:border-gray-700 p-2">
          <div className="h-16 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-slate-700 dark:to-slate-600 rounded-lg border border-dashed border-gray-300 dark:border-gray-600 flex items-center justify-center">
            {/* Mobile AdSense Banner */}
            <ins 
              className="adsbygoogle"
              style={{display: 'block'}}
              data-ad-client="ca-pub-XXXXXXXXXX"
              data-ad-slot="XXXXXXXXXX"
              data-ad-format="horizontal"
              data-full-width-responsive="true"
            ></ins>
            
            {/* Placeholder - remove when implementing real ads */}
            <div className="text-center">
              <p className="text-xs font-semibold text-gray-600 dark:text-gray-400">Mobile AdSense Banner</p>
            </div>
          </div>
        </div>
      </div>

      {/* Compact Footer */}
      <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-t border-gray-200 dark:border-gray-700 px-2 sm:px-4 py-1 sm:py-2">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center text-xs text-gray-600 dark:text-gray-400 gap-2 sm:gap-0">
          <p className="text-center sm:text-left">&copy; 2025 Daily Utility Tools. All rights reserved.</p>
          <div className="flex space-x-2 sm:space-x-4 text-xs">
            <button onClick={() => (document.querySelector('[data-testid="tab-password"]') as HTMLElement)?.click()} className="hover:text-gray-900 dark:hover:text-white">Password</button>
            <button onClick={() => (document.querySelector('[data-testid="tab-stopwatch"]') as HTMLElement)?.click()} className="hover:text-gray-900 dark:hover:text-white">Stopwatch</button>
            <button onClick={() => (document.querySelector('[data-testid="tab-qr"]') as HTMLElement)?.click()} className="hover:text-gray-900 dark:hover:text-white">QR Code</button>
            <button onClick={() => (document.querySelector('[data-testid="tab-signature"]') as HTMLElement)?.click()} className="hover:text-gray-900 dark:hover:text-white">Signature</button>
          </div>
        </div>
      </div>
    </div>
  );
}
