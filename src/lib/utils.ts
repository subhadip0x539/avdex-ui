import type { Ctrl, Filter } from "@/types/common";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { operator } from "@/constants/operator.const";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function sf(search?: Ctrl["search"]): Filter[] {
  if (!search || !search.value) return [];

  return [
    {
      field: search.name,
      operator: operator.LIKE,
      values: [search.value],
    },
  ];
}
