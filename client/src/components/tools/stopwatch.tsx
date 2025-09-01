import { useState, useEffect, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Pause, Square, RotateCcw, Clock } from "lucide-react";

interface LapTime {
  id: number;
  time: number;
  duration: number;
}

export default function Stopwatch() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState<LapTime[]>([]);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime(prevTime => prevTime + 10);
      }, 10);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]);

  const formatTime = (milliseconds: number) => {
    const mins = Math.floor(milliseconds / 60000);
    const secs = Math.floor((milliseconds % 60000) / 1000);
    const ms = Math.floor((milliseconds % 1000) / 10);
    
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;
  };

  const handleStart = () => {
    setIsRunning(true);
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
    setLaps([]);
  };

  const handleLap = () => {
    if (isRunning) {
      const lapDuration = laps.length > 0 ? time - laps[0].time : time;
      const newLap: LapTime = {
        id: laps.length + 1,
        time: time,
        duration: lapDuration
      };
      setLaps([newLap, ...laps]);
    }
  };

  const getBestLap = () => {
    if (laps.length === 0) return null;
    return laps.reduce((best, current) => 
      current.duration < best.duration ? current : best
    );
  };

  const getWorstLap = () => {
    if (laps.length === 0) return null;
    return laps.reduce((worst, current) => 
      current.duration > worst.duration ? current : worst
    );
  };

  const bestLap = getBestLap();
  const worstLap = getWorstLap();

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardContent className="p-8">
        <div className="space-y-8">
          {/* Header */}
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-green-500 to-blue-600 rounded-lg">
                <Clock className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">Stopwatch</h2>
            </div>
            <p className="text-muted-foreground">Precise timing with lap functionality</p>
          </div>

          {/* Time Display */}
          <div className="text-center">
            <div className="text-6xl md:text-7xl font-mono font-bold text-foreground mb-4" data-testid="text-stopwatch-time">
              {formatTime(time)}
            </div>
            
            {/* Control Buttons */}
            <div className="flex flex-wrap justify-center gap-2 sm:gap-4">
              {!isRunning ? (
                <Button 
                  onClick={handleStart} 
                  size="sm"
                  className="bg-green-500 hover:bg-green-600 text-white px-4 sm:px-8 py-2 sm:py-3 text-sm sm:text-base transition-all hover:scale-105"
                  data-testid="button-start-stopwatch"
                >
                  <Play className="h-4 w-4 sm:h-5 sm:w-5 mr-1 sm:mr-2" />
                  Start
                </Button>
              ) : (
                <Button 
                  onClick={handlePause} 
                  size="sm"
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 sm:px-8 py-2 sm:py-3 text-sm sm:text-base transition-all hover:scale-105"
                  data-testid="button-pause-stopwatch"
                >
                  <Pause className="h-4 w-4 sm:h-5 sm:w-5 mr-1 sm:mr-2" />
                  Pause
                </Button>
              )}
              
              <Button 
                onClick={handleLap} 
                size="sm"
                variant="outline"
                disabled={!isRunning}
                className="px-4 sm:px-8 py-2 sm:py-3 text-sm sm:text-base transition-all hover:scale-105 disabled:hover:scale-100"
                data-testid="button-lap-stopwatch"
              >
                <Square className="h-4 w-4 sm:h-5 sm:w-5 mr-1 sm:mr-2" />
                Lap
              </Button>
              
              <Button 
                onClick={handleReset} 
                size="sm"
                variant="outline"
                className="px-4 sm:px-8 py-2 sm:py-3 text-sm sm:text-base transition-all hover:scale-105 border-red-500 text-red-500 hover:bg-red-50 dark:hover:bg-red-950"
                data-testid="button-reset-stopwatch"
              >
                <RotateCcw className="h-4 w-4 sm:h-5 sm:w-5 mr-1 sm:mr-2" />
                Reset
              </Button>
            </div>
          </div>

          {/* Lap Times */}
          {laps.length > 0 && (
            <div className="border-t border-border pt-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Lap Times</h3>
              <div className="max-h-64 overflow-y-auto space-y-2">
                {laps.map((lap) => (
                  <div 
                    key={lap.id} 
                    className={`flex justify-between items-center p-3 rounded-lg border ${
                      bestLap && lap.id === bestLap.id 
                        ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800' 
                        : worstLap && lap.id === worstLap.id 
                        ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800'
                        : 'bg-muted/50 border-border'
                    }`}
                    data-testid={`lap-${lap.id}`}
                  >
                    <span className="font-medium">Lap {lap.id}</span>
                    <div className="text-right">
                      <div className="font-mono text-lg">{formatTime(lap.duration)}</div>
                      <div className="text-sm text-muted-foreground font-mono">{formatTime(lap.time)}</div>
                    </div>
                  </div>
                ))}
              </div>
              
              {laps.length > 1 && (
                <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                  <div className="text-center p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="text-green-600 dark:text-green-400 font-semibold">Best Lap</div>
                    <div className="font-mono">{bestLap && formatTime(bestLap.duration)}</div>
                  </div>
                  <div className="text-center p-2 bg-red-50 dark:bg-red-900/20 rounded-lg">
                    <div className="text-red-600 dark:text-red-400 font-semibold">Worst Lap</div>
                    <div className="font-mono">{worstLap && formatTime(worstLap.duration)}</div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}