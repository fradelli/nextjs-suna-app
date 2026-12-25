import { cn } from "@fradelli/ui/cn";

const linkCardStyles = {
  // The title link covers the card, so the whole card opens its page.
  root: "relative transition-colors hover:bg-surface-interactive",
  row: "flex items-center gap-3",
  content: "flex min-w-0 flex-1 flex-col gap-1",
  heading: "flex flex-wrap items-center gap-2 break-words",
  link: cn(
    "fd-focus-managed rounded-sm outline-none after:absolute after:inset-0",
    "after:rounded-[inherit] after:content-['']",
    "focus-visible:after:ring-2 focus-visible:after:ring-focus-ring",
  ),
} as const;

export { linkCardStyles };
