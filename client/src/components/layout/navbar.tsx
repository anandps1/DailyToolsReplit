import { ModeToggle } from "@/components/ui/mode-toggle";
import { Shield } from "lucide-react";

export default function Navbar() {

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-green-500 to-blue-600 rounded-lg">
                <span className="text-white text-lg sm:text-xl font-bold">🛠️</span>
              </div>
              <h1 className="text-sm sm:text-xl font-bold text-foreground">Daily Utility Tools</h1>
            </div>
          </div>
          
          <div className="flex items-center">
            <ModeToggle />
          </div>
        </div>
      </div>
    </nav>
  );
}
