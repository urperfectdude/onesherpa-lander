import { asset } from "@/lib/base-path";
import { cn } from "@/lib/cn";

/** Full simplrun wordmark (mark + name). */
export function Logo({
  className,
  decorative = false,
}: {
  className?: string;
  decorative?: boolean;
}) {
  return (
    <img
      src={asset("/simplrun_logo_plain.svg")}
      alt={decorative ? "" : "simplrun"}
      aria-hidden={decorative || undefined}
      width={970}
      height={326}
      className={cn("h-12 w-auto", className)}
    />
  );
}
