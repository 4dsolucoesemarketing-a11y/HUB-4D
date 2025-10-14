"use client";

import { useState, useEffect, useRef } from "react";
import { Play, Pause, RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function StopwatchClient() {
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
    const hours = Math.floor(time / 3600000);
    return `${hours > 0 ? `${`0${hours}`.slice(-2)}:` : ''}${minutes}:${seconds}.${milliseconds}`;
  };

  return (
    <Card className="w-full max-w-md bg-card shadow-[0_4px_14px_rgba(0,0,0,0.25)] border border-white/5">
      <CardContent className="p-6 md:p-10 flex flex-col items-center justify-center gap-6">
        <div className="text-6xl md:text-7xl font-mono text-foreground tracking-wider" style={{ textShadow: '0 0 20px hsl(var(--primary) / 0.5)'}}>
          {formatTime(time)}
        </div>
        <div className="flex gap-4">
          {!isRunning && (
            <Button onClick={handleStart} size="lg" className="px-6 py-6 text-lg bg-gradient-to-r from-primary to-[#9E47FF] hover:shadow-primary/40 hover:shadow-[0_0_12px_var(--tw-shadow-color)] hover:-translate-y-0.5 transition-all duration-200">
              <Play className="mr-2 h-5 w-5" /> {time > 0 ? "Continuar" : "Iniciar"}
            </Button>
          )}
          {isRunning && (
            <Button onClick={handlePause} size="lg" variant="secondary" className="text-lg px-6 py-6">
              <Pause className="mr-2 h-5 w-5" /> Pausar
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
