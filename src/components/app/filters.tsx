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
    <div className="flex items-center gap-2 overflow-x-auto pb-2">
      {Object.entries(CATEGORIES).map(([key, { icon: Icon }]) => (
        <Button
          key={key}
          variant={currentCategory === key ? "default" : "secondary"}
          size="sm"
          onClick={() => handleFilter(key)}
          className={cn(
            "flex-shrink-0",
            currentCategory === key && "bg-primary text-primary-foreground"
          )}
        >
          <Icon className="mr-2 h-4 w-4" />
          {key}
        </Button>
      ))}
    </div>
  );
}
