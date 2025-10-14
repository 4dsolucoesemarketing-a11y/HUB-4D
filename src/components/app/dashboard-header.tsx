"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";
import Link from "next/link";

import { AddToolForm } from "./add-tool-form";
import { Filters } from "./filters";
import { cn } from "@/lib/utils";

export default function DashboardHeader() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const handleSearch = useDebouncedCallback((term: string) => {
    const params = new URLSearchParams(searchParams);
    if (term) {
      params.set("q", term);
    } else {
      params.delete("q");
    }
    replace(`${pathname}?${params.toString()}`);
  }, 300);

  return (
    <header className="sticky top-0 z-10 w-full border-b border-white/5 bg-[#0F1014]/80 backdrop-blur-sm pt-4">
      <div className="container flex h-[72px] items-center justify-between gap-8">
        <div className="flex items-center gap-6">
          <Link href="/" className="text-xl font-extrabold text-primary" style={{ textShadow: '0 0 12px hsl(var(--primary) / 0.5)'}}>
            Hub4D
          </Link>
          <nav className="flex items-center gap-2">
            <Link 
              href="/" 
              className={cn(
                "px-3 py-1.5 text-sm font-medium rounded-md transition-colors", 
                pathname === "/" 
                  ? "bg-primary/10 text-primary" 
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
            >
              Ferramentas
            </Link>
            <Link 
              href="/calendar" 
              className={cn(
                "px-3 py-1.5 text-sm font-medium rounded-md transition-colors", 
                pathname === "/calendar" 
                  ? "bg-primary/10 text-primary" 
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
            >
              Agenda
            </Link>
             <Link
              href="/stopwatch"
              className={cn(
                "px-3 py-1.5 text-sm font-medium rounded-md transition-colors",
                pathname === "/stopwatch"
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
            >
              Cronômetro
            </Link>
          </nav>
        </div>
        
        <div className="flex-1 flex justify-end">
            <div className="w-full max-w-md">
             <AddToolForm />
            </div>
        </div>

      </div>
       <div className="container pb-4">
        {pathname === "/" && <Filters />}
      </div>
    </header>
  );
}
