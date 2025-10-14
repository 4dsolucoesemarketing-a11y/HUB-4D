"use client";

import { useState } from "react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Calendar } from "@/components/ui/calendar";
import { AddTaskForm } from "./add-task-form";
import { TaskList } from "./task-list";
import { Task } from "@/lib/types";

export function CalendarPageClient({ tasks: initialTasks }: { tasks: Task[] }) {
  const [date, setDate] = useState<Date | undefined>(new Date());
  
  const selectedDate = date || new Date();

  const tasksForSelectedDay = initialTasks.filter(
    (task) => {
        const [year, month, day] = task.date.split('-').map(Number);
        const taskDate = new Date(Date.UTC(year, month -1, day));
        const selected = new Date(Date.UTC(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate()));
        return taskDate.getTime() === selected.getTime();
    }
  );

  const taskDates = initialTasks.map(task => {
    const [year, month, day] = task.date.split('-').map(Number);
    // Create date in UTC to avoid timezone issues with DayPicker
    return new Date(Date.UTC(year, month - 1, day));
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="md:col-span-2 flex justify-center">
         <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          className="rounded-md border bg-card"
          locale={ptBR}
          modifiers={{ hasTask: taskDates }}
          modifiersClassNames={{
            hasTask: 'has-task',
            today: 'today'
          }}
          modifiersStyles={{
            today: {
              color: 'hsl(var(--accent))',
              fontWeight: 'bold',
            }
          }}
        />
        {/* This style applies the dot modifier for days with tasks */}
        <style>{`
          .has-task:not(.rdp-day_selected) .rdp-day-content::after {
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
          .rdp-day_today:not(.rdp-day_selected) {
             background-color: hsl(var(--accent) / 0.1);
             color: hsl(var(--accent-foreground));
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
