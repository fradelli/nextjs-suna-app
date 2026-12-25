const signInScreenStyles = {
  cardContent: "flex flex-col gap-4",
  sessionSurface: "flex flex-col gap-4",
  methodStack: "flex flex-col gap-4",
  divider: "flex items-center gap-3",
  dividerLine: "min-w-0 flex-1",
  dividerLabel: "shrink-0 text-xs text-muted-foreground",
  googleHost: "flex flex-col gap-3",
  // The Google script draws its own button; 32 px is its size closest to our controls.
  googleButtonHost: "flex min-h-8 w-full items-center",
  googleButtonPending: "pointer-events-none opacity-60",
  googleSkeleton: "h-8 w-full max-w-100",
  magicLinkForm: "flex flex-col gap-4",
  magicLinkAction: "self-start",
  secondaryText: "fd-text-interface text-muted-foreground",
  loadingSkeletons: "space-y-3",
  loadingTitle: "h-6 w-3/5",
  loadingDescription: "h-4 w-full",
  loadingDescriptionShort: "h-4 w-4/5",
  loadingSurface: "h-80 w-full",
} as const;

export { signInScreenStyles };
