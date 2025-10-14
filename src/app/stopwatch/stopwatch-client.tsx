"use client";

import { useState, useEffect, useRef } from "react";
import { Play, Pause, RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function StopwatchClient() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // This block is to prevent hydration errors with `window`
    // It's a no-op for now but good practice for client components.
  }, []);

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTime((prevTime) => prevTime + 10);
      }, 10);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isRunning]);

  const handleStart = () => setIsRunning(true);
  const handlePause = () => setIsRunning(false);

  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
  };

  const formatTime = (time: number) => {
    const milliseconds = `0${(time % 1000) / 10}`.slice(-2);
    const seconds = `0${Math.floor((time / 1000) % 60)}`.slice(-2);
    const minutes = `0${Math.floor((time / 60000) % 60)}`.slice(-2);
    return `${minutes}:${seconds}.${milliseconds}`;
  };

  return (
    <Card className="w-full max-w-xs bg-card shadow-[0_4px_14px_rgba(0,0,0,0.25)] border border-white/5">
      <CardContent className="p-4 flex items-center justify-between gap-4">
        <div className="text-3xl font-mono text-foreground tracking-wider" style={{ textShadow: '0 0 10px hsl(var(--primary) / 0.5)'}}>
          {formatTime(time)}
        </div>
        <div className="flex gap-2">
          {!isRunning ? (
             <Button 
                onClick={handleStart} 
                size="icon" 
                className="w-10 h-10 bg-gradient-to-r from-primary to-[#9E47FF] hover:shadow-primary/40 hover:shadow-[0_0_12px_var(--tw-shadow-color)] transition-all duration-200"
                aria-label={time > 0 ? "Continuar cronômetro" : "Iniciar cronômetro"}
             >
              <Play className="h-5 w-5" />
            </Button>
          ) : (
             <Button 
                onClick={handlePause} 
                size="icon" 
                variant="secondary" 
                className="w-10 h-10"
                aria-label="Pausar cronômetro"
              >
              <Pause className="h-5 w-5" />
            </Button>
          )}
          <Button 
            onClick={handleReset} 
            size="icon" 
            variant="ghost" 
            className="w-10 h-10 text-muted-foreground hover:bg-accent/20 hover:text-accent"
            aria-label="Resetar cronômetro"
            disabled={time === 0 && !isRunning}
          >
            <RotateCw className="h-5 w-5" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
