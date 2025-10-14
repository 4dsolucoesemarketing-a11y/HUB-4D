"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Loader2, Plus } from "lucide-react";
import { useDebouncedCallback } from "use-debounce";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AddToolDialog, SuggestedDetails } from "./add-tool-dialog";

const formSchema = z.object({
  url: z.string().url("Por favor, insira uma URL válida."),
});

export function AddToolForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [suggestedDetails, setSuggestedDetails] = useState<SuggestedDetails | undefined>();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      url: "",
    },
  });

  // Simplified submission logic
  const onSubmit = (values: z.infer<typeof formSchema>) => {
    setIsSubmitting(true);
    // Directly open the dialog with the URL
    setSuggestedDetails({ url: values.url, type: 'Link', category: 'Outros' });
    setDialogOpen(true);
    form.reset();
    setIsSubmitting(false);
  };

  const handleDialogClose = () => {
    setDialogOpen(false);
    setSuggestedDetails(undefined);
  };

  return (
    <div className="w-full">
       <form onSubmit={form.handleSubmit(onSubmit)} className="relative">
        <Input
          placeholder="Cole um link para adicionar..."
          className="h-11 pl-4 pr-32 bg-secondary border-white/5 placeholder:text-muted-foreground/60"
          {...form.register("url")}
          disabled={isSubmitting}
        />
        <Button
          type="submit"
          className="absolute right-1.5 top-1/2 -translate-y-1/2 h-9 px-5 font-semibold rounded-lg bg-gradient-to-r from-[#7A33FF] to-[#9E47FF] hover:shadow-[0_0_12px_rgba(122,51,255,0.4)] hover:-translate-y-[calc(50%_+_2px)] transition-all duration-200"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <>
              <Plus className="mr-2 h-4 w-4" />
              Adicionar
            </>
          )}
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
