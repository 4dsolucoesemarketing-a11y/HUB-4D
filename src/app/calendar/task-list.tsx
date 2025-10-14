"use client";

import { deleteTaskAction } from "@/lib/actions";
import { Task } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Loader2, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { isSameDay, parseISO } from "date-fns";

type TaskListProps = {
  tasks: Task[];
};

export function TaskList({ tasks }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-10 rounded-lg bg-card border-2 border-dashed border-white/10">
        <p className="text-muted-foreground">Nenhuma tarefa para este dia.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
}

function TaskItem({ task }: { task: Task }) {
  const { toast } = useToast();
  const [isDeleting, setIsDeleting] = useState(false);
  // The date string 'YYYY-MM-DD' is parsed as UTC midnight by parseISO.
  // We compare it with the current date, which can have timezone issues.
  // A robust way is to create a new Date object from parts to treat it as local.
  const [year, month, day] = task.date.split('-').map(Number);
  const taskDate = new Date(year, month - 1, day);
  const taskIsToday = isSameDay(taskDate, new Date());


  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await deleteTaskAction(task.id);
      toast({
        title: "Tarefa excluída!",
        description: `"${task.title}" foi removida.`,
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Erro ao excluir",
        description: "Não foi possível remover a tarefa.",
      });
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="flex items-center justify-between p-3 rounded-lg bg-card border border-white/5 group">
      <div className="flex items-center gap-3">
        {task.time && (
          <div className={cn(
            "text-sm font-semibold p-2 rounded-md",
            taskIsToday ? "bg-accent/20 text-accent" : "bg-primary/10 text-primary"
            )}>
            {task.time}
          </div>
        )}
        <p className="text-sm text-foreground">{task.title}</p>
      </div>
      <Button
        variant="ghost"
        size="icon"
        onClick={handleDelete}
        disabled={isDeleting}
        className="h-8 w-8 text-muted-foreground opacity-0 group-hover:opacity-100 hover:bg-accent/20 hover:text-accent"
        aria-label="Excluir tarefa"
      >
        {isDeleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
      </Button>
    </div>
  );
}
