"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { BrainCircuit, Search } from "lucide-react";

import { AddToolForm } from "./add-tool-form";
import { Filters } from "./filters";
import { CommandMenu } from "./command-menu";
import { useDebouncedCallback } from "use-debounce";
import Link from "next/link";
import { Button } from "../ui/button";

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
    <header className="sticky top-0 z-10 w-full border-b border-white/5 bg-[#0F1014]/80 backdrop-blur-sm">
      <div className="container flex h-[72px] items-center justify-between gap-8 pt-4">
        <Link href="/" className="text-xl font-extrabold text-primary" style={{ textShadow: '0 0 12px hsl(var(--primary) / 0.5)'}}>
          Hub4D
        </Link>
        
        <div className="flex-1 flex justify-center lg:justify-end">
            <div className="w-full max-w-md">
             <AddToolForm />
            </div>
        </div>

        <div className="flex items-center gap-2">
          <CommandMenu />
        </div>
      </div>
       <div className="container pb-4">
          <Filters />
        </div>
    </header>
  );
}
