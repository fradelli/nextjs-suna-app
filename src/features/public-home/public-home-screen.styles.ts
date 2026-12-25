const publicHomeScreenStyles = {
  actions: "flex flex-col gap-3",
  status: "flex flex-col gap-3",
  signals: "flex flex-col gap-3",
  signal: "flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-4",
  signalLabel: "fd-text-interface text-muted-foreground",
  signalValue: "fd-text-interface sm:text-right",
} as const;

export { publicHomeScreenStyles };
