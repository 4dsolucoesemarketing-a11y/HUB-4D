"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Loader2, Plus, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { addToolAction, suggestDetailsAction } from "@/lib/actions";
import { ToolCategory } from "@/lib/types";
import { CATEGORIES } from "@/lib/categories";

const formSchema = z.object({
  url: z.string().url("Por favor, insira uma URL válida."),
  name: z.string().min(2, "O nome deve ter pelo menos 2 caracteres."),
  category: z.enum(Object.keys(CATEGORIES) as [ToolCategory, ...ToolCategory[]]),
  description: z.string().optional(),
  // Fields from suggestion that we need for saving
  icon: z.string().optional(),
  color: z.string().optional(),
  type: z.string().optional(),
});

export type SuggestedDetails = {
  url: string;
  type: string;
  category: string;
  description?: string;
  icon?: string;
  color?: string;
};

type AddToolDialogProps = {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  suggestedDetails?: SuggestedDetails;
};

export function AddToolDialog({ open: controlledOpen, onOpenChange: setControlledOpen, suggestedDetails }: AddToolDialogProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const isControlled = controlledOpen !== undefined && setControlledOpen !== undefined;
  const open = isControlled ? controlledOpen : internalOpen;
  const setOpen = isControlled ? setControlledOpen : setInternalOpen;

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      url: "",
      name: "",
      category: "Outros",
      description: "",
      icon: "link.svg",
      color: "#808080",
      type: "Link"
    },
  });

  useEffect(() => {
    if (suggestedDetails) {
      form.reset({
        url: suggestedDetails.url,
        name: suggestedDetails.type,
        category: (Object.keys(CATEGORIES).includes(suggestedDetails.category) ? suggestedDetails.category : 'Outros') as ToolCategory,
        description: suggestedDetails.description || "",
        // Pass along the suggested details for submission
        icon: suggestedDetails.icon,
        color: suggestedDetails.color,
        type: suggestedDetails.type,
      });
    }
  }, [suggestedDetails, form, open]); // re-run when dialog opens


  const handleSuggestDetails = useDebouncedCallback(async () => {
    const url = form.getValues("url");
    if (!url || !z.string().url().safeParse(url).success) {
      form.setError("url", { message: "URL inválida para sugestão." });
      return;
    }
    setIsSuggesting(true);
    try {
      const result = await suggestDetailsAction(url);
      if (result) {
        form.setValue("name", result.type, { shouldValidate: true });
        if (
          Object.keys(CATEGORIES).includes(result.category)
        ) {
          form.setValue("category", result.category as ToolCategory, {
            shouldValidate: true,
          });
        }
        form.setValue("description", result.description || "", { shouldValidate: true });
        form.setValue("icon", result.icon);
        form.setValue("color", result.color);
        form.setValue("type", result.type);
      }
    } catch (error: any) {
      console.error(error);
      const isRateLimitError = error.message?.includes('429');
      toast({
        variant: "destructive",
        title: isRateLimitError ? "Muitas Requisições" : "Erro na Sugestão",
        description: isRateLimitError
          ? "Limite de uso atingido. Tente preencher manualmente."
          : "Não foi possível obter sugestões para esta URL.",
      });
    } finally {
      setIsSuggesting(false);
    }
  }, 500); // 500ms debounce

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
      // The `addToolAction` now receives all the necessary details
      await addToolAction(values);
      toast({
        title: "Sucesso!",
        description: `A ferramenta "${values.name}" foi adicionada.`,
      });
      form.reset();
      setOpen(false);
      // router.refresh() is handled by the server action now
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Erro ao Adicionar",
        description: "Não foi possível adicionar a ferramenta.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const dialogContent = (
    <DialogContent className="sm:max-w-[425px]">
    <DialogHeader>
      <DialogTitle>Adicionar Nova Ferramenta</DialogTitle>
      <DialogDescription>
        Cole um link para obter sugestões automáticas ou preencha manualmente.
      </DialogDescription>
    </DialogHeader>
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="url"
          render={({ field }) => (
            <FormItem>
              <FormLabel>URL</FormLabel>
              <div className="flex items-center gap-2">
                <FormControl>
                  <Input placeholder="https://..." {...field} />
                </FormControl>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={handleSuggestDetails}
                  disabled={isSuggesting}
                  aria-label="Sugerir detalhes"
                >
                  {isSuggesting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Sparkles className="h-4 w-4" />
                  )}
                </Button>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nome da Ferramenta</FormLabel>
              <FormControl>
                <Input placeholder="Ex: Painel Financeiro" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="category"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Categoria</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione uma categoria" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {Object.entries(CATEGORIES).map(([key, { icon: Icon }]) => (
                    <SelectItem key={key} value={key}>
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-muted-foreground" />
                        {key}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Descrição (Opcional)</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Descreva brevemente a finalidade desta ferramenta."
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <DialogFooter>
          <Button type="submit" disabled={isSubmitting} className="bg-gradient-to-r from-primary to-[#9E47FF] hover:shadow-primary/40 hover:shadow-[0_0_12px_var(--tw-shadow-color)] hover:-translate-y-0.5 transition-all duration-200">
            {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Salvar Ferramenta
          </Button>
        </DialogFooter>
      </form>
    </Form>
  </DialogContent>
  );

  // This is the "Add Manually" button trigger
  if (!isControlled) {
    return (
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
           <Button className="bg-gradient-to-r from-primary to-[#9E47FF] hover:shadow-primary/40 hover:shadow-[0_0_12px_var(--tw-shadow-color)] hover:-translate-y-0.5 transition-all duration-200">
            <Plus className="-ml-1 h-4 w-4" />
            Adicionar Manualmente
          </Button>
        </DialogTrigger>
        {dialogContent}
      </Dialog>
    );
  }

  // This is for the "Add by Link" flow
  return <Dialog open={open} onOpenChange={setOpen}>{dialogContent}</Dialog>;
}
