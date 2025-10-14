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
      <div className="container flex h-16 items-center justify-between gap-4 pt-4">
        <Link href="/" className="text-2xl font-bold text-primary tracking-tighter mr-4">
          Hub4D
        </Link>
        
        <div className="flex-1 flex justify-center lg:justify-start">
            <div className="w-full max-w-md">
             <AddToolForm />
            </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden md:block">
            <Filters />
          </div>
          <CommandMenu />
          <div className="hidden">
            <AddToolDialog />
          </div>
        </div>
      </div>
       <div className="container pb-4 md:hidden">
            <Separator className="my-2" />
            <Filters />
        </div>
    </header>
  );
}
