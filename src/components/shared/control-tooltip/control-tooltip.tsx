"use client";

import { Children, isValidElement, type ComponentProps } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@fradelli/ui/tooltip";

type ControlTooltipProps = Omit<
  ComponentProps<typeof TooltipTrigger>,
  "render" | "children"
> &
  Readonly<{ label: string; children: React.ReactNode }>;

/** Shows the name of an icon-only control. The control still needs its own accessible name. */
function ControlTooltip({
  label,
  children,
  ...triggerProps
}: ControlTooltipProps) {
  const child = Children.toArray(children).find(isValidElement);

  if (!child) {
    return children;
  }

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={child} {...triggerProps} />
        <TooltipContent>{label}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

export { ControlTooltip };
