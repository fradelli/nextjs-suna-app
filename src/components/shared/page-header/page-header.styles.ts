const pageHeaderStyles = {
  root: "flex flex-col gap-4",
  body: "flex items-center gap-4",
  content: "flex min-w-0 flex-1 flex-col gap-1",
  heading: "flex flex-wrap items-center gap-2",
  // A page may move the focus here for screen readers; it is not a control.
  title: "fd-focus-managed min-w-0 outline-none fd-text-section break-words",
  description:
    "flex flex-wrap items-center gap-x-2 fd-text-interface text-muted-foreground",
  actions: "flex shrink-0 items-center gap-1",
} as const;

export { pageHeaderStyles };
