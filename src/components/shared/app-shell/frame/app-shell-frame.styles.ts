const appShellFrameStyles = {
  root: "grid min-h-svh w-full grid-cols-[minmax(0,1fr)] grid-rows-[auto_1fr] text-foreground",
  header: "border-b border-border",
  headerInner:
    "flex w-full items-center justify-between gap-4 px-4 py-0.5 md:py-1.5",
  controls: "flex min-w-0 items-center gap-2",
  content: "w-full min-w-0 p-4 md:p-6",
  contentAboveBottomBar: "max-md:pb-[calc(var(--suna-mobile-nav-height)+1rem)]",
} as const;

export { appShellFrameStyles };
