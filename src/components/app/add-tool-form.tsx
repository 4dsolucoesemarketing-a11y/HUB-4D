"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Loader2, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { suggestDetailsAction } from "@/lib/actions";
import { AddToolDialog, SuggestedDetails } from "./add-tool-dialog";

const formSchema = z.object({
  url: z.string().url("Por favor, insira uma URL válida."),
});

export function AddToolForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [suggestedDetails, setSuggestedDetails] = useState<SuggestedDetails | undefined>();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      url: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
      const details = await suggestDetailsAction(values.url);
      setSuggestedDetails({ ...details, url: values.url });
      setDialogOpen(true);
      form.reset();
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Erro ao Sugerir",
        description: "Não foi possível obter sugestões para esta URL. Tente novamente.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const handleDialogClose = () => {
    setDialogOpen(false);
    setSuggestedDetails(undefined);
  };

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
      {suggestedDetails && (
        <AddToolDialog
          open={dialogOpen}
          onOpenChange={handleDialogClose}
          suggestedDetails={suggestedDetails}
        />
      )}
    </div>
  );
}
