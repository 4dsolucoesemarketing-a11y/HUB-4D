"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Loader2, Plus } from "lucide-react";
import { useRouter } from "next/navigation";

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
import { addToolAction } from "@/lib/actions";
import { ToolCategory } from "@/lib/types";
import { CATEGORIES } from "@/lib/categories";

const formSchema = z.object({
  url: z.string().url("Por favor, insira uma URL válida."),
  name: z.string().min(2, "O nome deve ter pelo menos 2 caracteres."),
  category: z.enum(Object.keys(CATEGORIES) as [ToolCategory, ...ToolCategory[]]),
  description: z.string().optional(),
  // These are now for form state only, with defaults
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
        name: suggestedDetails.type, // Will default to 'Link'
        category: "Outros",
        description: "",
        icon: "link.svg",
        color: "#808080",
        type: "Link",
      });
    }
  }, [suggestedDetails, form, open]); // re-run when dialog opens

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
      // Ensure default values if they are somehow empty
      const submissionValues = {
        ...values,
        type: values.type || "Link",
        icon: values.icon || "link.svg",
        color: values.color || "#808080",
      };
      await addToolAction(submissionValues);
      toast({
        title: "Sucesso!",
        description: `A ferramenta "${values.name}" foi adicionada.`,
      });
      form.reset();
      setOpen(false);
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
        Preencha os detalhes da sua ferramenta manualmente.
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
                <FormControl>
                  <Input placeholder="https://..." {...field} />
                </FormControl>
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
           <Button className="hidden md:flex bg-gradient-to-r from-primary to-[#9E47FF] hover:shadow-primary/40 hover:shadow-[0_0_12px_var(--tw-shadow-color)] hover:-translate-y-0.5 transition-all duration-200">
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
