const appShellNavigationStyles = {
  // On phones the same links move to a bar at the bottom of the screen.
  root: [
    "max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:z-20 max-md:grid",
    "max-md:min-h-(--suna-mobile-nav-height) max-md:border-t max-md:border-border",
    "max-md:bg-background max-md:px-4 max-md:pt-2",
    "max-md:pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))]",
  ].join(" "),
  list: "flex items-center gap-2 max-md:grid max-md:auto-cols-[minmax(0,1fr)] max-md:grid-flow-col",
  item: "max-md:flex max-md:justify-center",
} as const;

export { appShellNavigationStyles };
