import Image from "next/image";
import { organizer } from "@/lib/content";
import { cn } from "./ui";

/** VTV Nam Bộ | VTV College | VSCN | V-HUB lockup, no plate: sits on dark backgrounds, with a white glow keeping dark lettering legible. */
export function OrganizerLogos({
  priority,
  compact = false,
  className,
}: {
  priority?: boolean;
  /** Compact: VSCN and V-HUB appear only from the xl breakpoint (header space). */
  compact?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 py-1.5 sm:gap-3", className)}>
      {organizer.logos.map((u, i) => (
        <span key={u.name} className={cn("flex items-center gap-2.5 sm:gap-3", compact && i > 1 && "hidden xl:flex")}>
          {i > 0 && <span aria-hidden className="h-6 w-px bg-white/25" />}
          <Image src={u.logo} alt={u.name} width={u.width} height={u.height} priority={priority} className={cn(u.h, "w-auto logo-glow")} />
        </span>
      ))}
    </span>
  );
}
