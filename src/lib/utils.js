import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Standard Shadcn UI utility function.
 * Flexibly combines, joins, and merges Tailwind classes,
 * resolving conflicts cleanly (e.g. padding overrides).
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
