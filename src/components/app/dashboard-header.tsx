"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import { AddToolDialog } from "./add-tool-dialog";
import { Filters } from "./filters";
import { CommandMenu } from "./command-menu";
import { useDebouncedCallback } from "use-debounce";
import Link from "next/link";
import { AddToolForm } from "./add-tool-form";
import { Separator } from "../ui/separator";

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
        <Link href="/" className="text-2xl font-bold text-primary tracking-tighter mr-4">
          Hub4D
        </Link>
        <div className="flex flex-1 items-center gap-4">
            <div className="relative w-full max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar ferramenta..."
                className="pl-9"
                onChange={(e) => handleSearch(e.target.value)}
                defaultValue={searchParams.get("q")?.toString()}
              />
            </div>
            <div className="hidden lg:block w-full max-w-md">
             <AddToolForm />
            </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden md:block">
            <Filters />
          </div>
          <CommandMenu />
          <div className="md:hidden">
            <AddToolDialog />
          </div>
        </div>
      </div>
       <div className="container pb-4 space-y-4">
            <div className="lg:hidden">
              <AddToolForm />
            </div>
            <div className="md:hidden">
                <Separator className="my-2" />
                <Filters />
            </div>
        </div>
    </header>
  );
}
