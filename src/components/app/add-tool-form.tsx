"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Loader2, Plus, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { addToolAction, suggestDetailsAction } from "@/lib/actions";
import { AddToolDialog } from "./add-tool-dialog";

const formSchema = z.object({
  url: z.string().url("Por favor, insira uma URL válida."),
});

export function AddToolForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      url: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
      // Fetch suggestions first
      const details = await suggestDetailsAction(values.url);
      const toolName = details?.type || "Novo Link";
      
      // Add tool with suggested details
      await addToolAction({
        url: values.url,
        name: toolName,
        category: details?.category ? details.category as any : "Outros",
        description: details?.description || "",
      });

      toast({
        title: "Sucesso!",
        description: `A ferramenta "${toolName}" foi adicionada.`,
      });
      form.reset();
      router.refresh();
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Erro ao Adicionar",
        description: "Não foi possível adicionar a ferramenta. Tente novamente.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="w-full">
      <form onSubmit={form.handleSubmit(onSubmit)} className="relative">
        <Input
          placeholder="Cole um link para adicionar uma ferramenta..."
          className="pl-4 pr-24"
          {...form.register("url")}
          disabled={isSubmitting}
        />
        <Button
          type="submit"
          className="absolute right-1 top-1/2 -translate-y-1/2 h-8"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Plus className="-ml-1 h-4 w-4 mr-1" />
          )}
          Adicionar
        </Button>
      </form>
      {form.formState.errors.url && (
         <p className="text-sm text-destructive mt-2">{form.formState.errors.url.message}</p>
      )}
    </div>
  );
}
