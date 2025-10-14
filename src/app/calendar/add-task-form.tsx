"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { format } from "date-fns";
import { Loader2, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { addTaskAction } from "@/lib/actions";

const formSchema = z.object({
  title: z.string().min(2, "Título muito curto"),
  time: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, {message: "Hora inválida (HH:mm)"}).optional().or(z.literal('')),
});

type AddTaskFormProps = {
  selectedDate: Date;
};

export function AddTaskForm({ selectedDate }: AddTaskFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      time: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
      await addTaskAction({
        ...values,
        date: format(selectedDate, "yyyy-MM-dd"),
      });
      toast({
        title: "Sucesso!",
        description: `A tarefa "${values.title}" foi adicionada.`,
      });
      form.reset();
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Erro ao Adicionar",
        description: "Não foi possível adicionar a tarefa.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-start gap-2">
        <div className="flex-1 space-y-2">
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input placeholder="Nova tarefa..." {...field} className="bg-secondary border-white/5"/>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="time"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input placeholder="Hora (HH:mm, opcional)" {...field} className="bg-secondary border-white/5"/>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-auto bg-gradient-to-r from-primary to-[#9E47FF] hover:shadow-primary/40 hover:shadow-[0_0_12px_var(--tw-shadow-color)] hover:-translate-y-0.5 transition-all duration-200 aspect-square p-2 self-stretch"
          aria-label="Adicionar Tarefa"
        >
          {isSubmitting ? <Loader2 className="h-5 w-5 animate-spin" /> : <Plus className="h-5 w-5" />}
        </Button>
      </form>
    </Form>
  );
}
