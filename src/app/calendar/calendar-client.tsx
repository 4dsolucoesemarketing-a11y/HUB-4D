"use client";

import { useState } from "react";
import { format, isToday } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Calendar } from "@/components/ui/calendar";
import { AddTaskForm } from "./add-task-form";
import { TaskList } from "./task-list";
import { Task } from "@/lib/types";

export function CalendarPageClient({ tasks: initialTasks }: { tasks: Task[] }) {
  const [date, setDate] = useState<Date | undefined>(new Date());
  
  const selectedDate = date || new Date();

  const tasksForSelectedDay = initialTasks.filter(
    (task) => task.date === format(selectedDate, "yyyy-MM-dd")
  );

  const modifiers = {
    ...initialTasks.reduce((acc, task) => {
      const taskDate = new Date(task.date);
      // workaround to fix timezone issues, dates are stored as yyyy-mm-dd
      const utcDate = new Date(taskDate.getUTCFullYear(), taskDate.getUTCMonth(), taskDate.getUTCDate());
      const formattedDate = format(utcDate, "yyyy-MM-dd");
      if (!acc[formattedDate]) {
        acc[formattedDate] = { hasTask: true };
      }
      return acc;
    }, {} as Record<string, { hasTask: boolean }>),
  };

  const modifiersStyles = {
    hasTask: {
      position: 'relative' as React.CSSProperties['position'],
      '&::after': {
        content: '""',
        position: 'absolute' as React.CSSProperties['position'],
        bottom: '6px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '4px',
        height: '4px',
        borderRadius: '50%',
        backgroundColor: 'hsl(var(--primary))',
      },
    },
    today: {
      color: 'hsl(var(--accent))',
      fontWeight: 'bold',
    },
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="md:col-span-2 flex justify-center">
         <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          className="rounded-md border bg-card"
          locale={ptBR}
          modifiers={modifiers}
          modifiersClassNames={{ hasTask: 'has-task' }}
          styles={modifiersStyles}
        />
        <style>{`
          .has-task .rdp-day-content:after {
            content: '';
            position: absolute;
            bottom: 4px;
            left: 50%;
            transform: translateX(-50%);
            width: 4px;
            height: 4px;
            border-radius: 50%;
            background-color: hsl(var(--primary));
          }
        `}</style>
      </div>
      <div className="space-y-6">
        <h2 className="text-xl font-bold text-foreground">
          Tarefas para {format(selectedDate, "dd 'de' MMMM", { locale: ptBR })}
        </h2>
        <AddTaskForm selectedDate={selectedDate} />
        <TaskList tasks={tasksForSelectedDay} />
      </div>
    </div>
  );
}
