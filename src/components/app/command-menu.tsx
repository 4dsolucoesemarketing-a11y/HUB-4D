"use client";

import { useCallback, useEffect, useState } from "react";
import { BrainCircuit, Loader2, Send } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { executeCommand } from "@/ai/flows/execute-commands";
import { useToast } from "@/hooks/use-toast";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";

export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const handleCommand = useCallback(async () => {
    if (!input) return;
    setIsLoading(true);
    setResult("");
    try {
      const response = await executeCommand({ command: input });
      setResult(response.result);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Erro do Agente",
        description: "Não foi possível executar o comando.",
      });
    } finally {
      setIsLoading(false);
      setInput("");
    }
  }, [input, toast]);

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    if (!isOpen) {
      setInput("");
      setResult("");
    }
  };

  return (
    <>
      <Button
        variant="outline"
        className="h-9 w-9 p-0"
        onClick={() => setOpen(true)}
        aria-label="Abrir menu de comando"
      >
        <BrainCircuit className="h-4 w-4" />
      </Button>
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>Agente Inteligente</DialogTitle>
            <DialogDescription>
              Use comandos para interagir com o Hub4D. Ex: "Listar ferramentas de Finanças".
            </DialogDescription>
          </DialogHeader>
          <div className="flex items-center space-x-2">
            <Input
              id="command"
              placeholder="Seu comando..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleCommand()}
              disabled={isLoading}
            />
            <Button type="submit" size="icon" onClick={handleCommand} disabled={isLoading}>
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
            </Button>
          </div>
          {result && (
            <div className="mt-4 space-y-4 rounded-lg border bg-card p-4">
               <div className="flex items-start gap-3">
                 <Avatar className="h-8 w-8">
                    <AvatarFallback>AI</AvatarFallback>
                 </Avatar>
                 <div className="flex-1 space-y-2 pt-1.5">
                    <p className="text-sm text-foreground">{result}</p>
                    <Badge variant="secondary">Resposta do Agente</Badge>
                 </div>
               </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
