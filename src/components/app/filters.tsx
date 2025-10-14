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
    <div className="flex flex-wrap items-center gap-2">
      {Object.entries(CATEGORIES).map(([key, { icon: Icon, colorClass, shadowClass }]) => {
        const isActive = currentCategory === key;
        return (
          <Button
            key={key}
            variant={isActive ? "default" : "secondary"}
            size="sm"
            onClick={() => handleFilter(key)}
            className={cn(
              "transition-all duration-300",
              isActive ? `shadow-md ${shadowClass}` : "hover:shadow-md"
            )}
          >
            <Icon className={cn("mr-2 h-4 w-4", isActive ? "" : colorClass)} />
            {key}
          </Button>
        );
      })}
    </div>
  );
}
