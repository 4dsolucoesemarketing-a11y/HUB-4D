import DashboardHeader from "@/components/app/dashboard-header";
import { StopwatchClient } from "./stopwatch-client";

export default function StopwatchPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <DashboardHeader />
      <main className="flex-1 flex items-center justify-center p-6 md:p-9">
        <StopwatchClient />
      </main>
    </div>
  );
}
