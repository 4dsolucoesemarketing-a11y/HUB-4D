"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import { AddToolDialog } from "./add-tool-dialog";
import { Filters } from "./filters";
import { CommandMenu } from "./command-menu";
import { useDebouncedCallback } from "use-debounce";
import Link from "next/link";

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
    <header className="sticky top-0 z-10 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link href="/" className="text-2xl font-bold text-primary tracking-tighter">
          Hub4D
        </Link>
        <div className="flex flex-1 items-center justify-end gap-2 md:justify-center">
          <div className="w-full max-w-md lg:max-w-lg">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar ferramenta..."
                className="pl-9"
                onChange={(e) => handleSearch(e.target.value)}
                defaultValue={searchParams.get("q")?.toString()}
              />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden md:block">
            <Filters />
          </div>
          <CommandMenu />
          <AddToolDialog />
        </div>
      </div>
       <div className="container pb-4 md:hidden">
            <Filters />
        </div>
    </header>
  );
}
