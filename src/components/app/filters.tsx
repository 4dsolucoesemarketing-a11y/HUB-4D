"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { CATEGORIES } from "@/lib/categories";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";

export function Filters() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const currentCategory = searchParams.get("category");

  const handleFilter = (category: string) => {
    const params = new URLSearchParams(searchParams);
    if (category === currentCategory) {
      params.delete("category");
    } else {
      params.set("category", category);
    }
    replace(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      {Object.entries(CATEGORIES).map(([key, { icon: Icon, colorClass }]) => {
        const isActive = currentCategory === key;
        return (
          <Button
            key={key}
            variant="secondary"
            size="sm"
            onClick={() => handleFilter(key)}
            className={cn(
              "h-auto px-4 py-1.5 text-sm rounded-lg border-white/5 text-muted-foreground hover:text-foreground transition-all duration-150 ease-in-out",
              isActive ? 'bg-primary text-primary-foreground border-transparent' : 'hover:bg-primary/20'
            )}
          >
            <Icon className={cn("mr-2 h-4 w-4", !isActive ? colorClass : "")} />
            {key}
          </Button>
        );
      })}
    </div>
  );
}
