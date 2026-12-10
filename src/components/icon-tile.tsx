import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * Raised square holding an accent icon. Inside a `group` parent, it tilts and
 * grows slightly when that parent is hovered.
 */
export function IconTile({ icon: Icon, className, size = "md" }: { icon: LucideIcon; className?: string; size?: "sm" | "md" }) {
  return (
    <span
      aria-hidden
      className={cn(
        "neu-sm flex shrink-0 items-center justify-center text-accent transition-transform duration-300 ease-out group-hover:-rotate-6 group-hover:scale-110",
        size === "md" ? "h-11 w-11 rounded-xl" : "h-9 w-9 rounded-lg",
        className
      )}
    >
      <Icon className={size === "md" ? "h-5 w-5" : "h-4 w-4"} />
    </span>
  );
}
