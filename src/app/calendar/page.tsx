import DashboardHeader from "@/components/app/dashboard-header";
import { getTasks } from "@/lib/tasks-data";
import { CalendarPageClient } from "./calendar-client";

export default async function CalendarPage() {
  const tasks = await getTasks();

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <DashboardHeader />
      <main className="flex-1 p-6 md:p-9">
        <CalendarPageClient tasks={tasks} />
      </main>
    </div>
  );
}
