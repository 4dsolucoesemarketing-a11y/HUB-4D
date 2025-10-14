"use client";

import { useState, useEffect, useRef } from "react";
import { Play, Pause, RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function StopwatchPageClient() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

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

  const handleStart = () => {
    setIsRunning(true);
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
  };

  const formatTime = (time: number) => {
    const milliseconds = `0${(time % 1000) / 10}`.slice(-2);
    const seconds = `0${Math.floor((time / 1000) % 60)}`.slice(-2);
    const minutes = `0${Math.floor((time / 60000) % 60)}`.slice(-2);
    const hours = `0${Math.floor(time / 3600000)}`.slice(-2);
    return `${hours}:${minutes}:${seconds}.${milliseconds}`;
  };

  return (
    <Card className="w-full max-w-md bg-card shadow-[0_4px_14px_rgba(0,0,0,0.25)]">
      <CardContent className="p-8 flex flex-col items-center justify-center gap-8">
        <div className="text-7xl font-mono text-foreground tracking-widest" style={{ textShadow: '0 0 12px hsl(var(--primary) / 0.5)'}}>
          {formatTime(time)}
        </div>
        <div className="flex gap-4">
          {!isRunning && time === 0 && (
            <Button onClick={handleStart} size="lg" className="bg-gradient-to-r from-primary to-[#9E47FF] hover:shadow-primary/40 hover:shadow-[0_0_12px_var(--tw-shadow-color)] hover:-translate-y-0.5 transition-all duration-200">
              <Play className="mr-2 h-5 w-5" /> Iniciar
            </Button>
          )}
          {isRunning && (
            <Button onClick={handlePause} size="lg" variant="secondary" className="text-lg px-6 py-6">
              <Pause className="mr-2 h-5 w-5" /> Pausar
            </Button>
          )}
          {!isRunning && time > 0 && (
            <Button onClick={handleStart} size="lg" className="bg-gradient-to-r from-primary to-[#9E47FF] hover:shadow-primary/40 hover:shadow-[0_0_12px_var(--tw-shadow-color)] hover:-translate-y-0.5 transition-all duration-200">
              <Play className="mr-2 h-5 w-5" /> Continuar
            </Button>
          )}
          <Button onClick={handleReset} size="lg" variant="destructive" className="bg-accent/80 text-accent-foreground hover:bg-accent/90 text-lg px-6 py-6">
            <RotateCw className="mr-2 h-5 w-5" /> Resetar
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
