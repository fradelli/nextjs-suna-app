const prototypeStyles = {
  scenarioPanel:
    "grid gap-3 rounded-lg border border-dashed border-status-warning-border bg-status-warning-subtle p-4 sm:grid-cols-2 sm:items-end",
  scenarioHeading: "fd-text-interface flex items-center gap-2 font-medium",
  scenarioSelect: "w-full",
  secondaryText: "fd-text-interface text-muted-foreground",
  form: "flex flex-col gap-6",
  section: "flex flex-col gap-4",
  groupErrorSummary: "sr-only",
  radioGrid: "grid grid-cols-1 gap-3 sm:grid-cols-3",
  levelGrid: "grid grid-cols-1 gap-3 sm:grid-cols-2",
  radioCard: "group/choice flex w-full items-start gap-3",
  radioIndicator:
    "flex h-5 shrink-0 items-center justify-center [&_svg]:size-4",
  radioText: "flex min-w-0 flex-1 flex-col gap-1",
  radioTitleRow: "flex flex-wrap items-baseline gap-x-2",
  radioTitle: "fd-text-interface font-medium",
  radioDescription: "text-xs/relaxed text-muted-foreground",
  note: "fd-text-interface rounded-lg border border-border p-3 text-muted-foreground",
  // The actions stay in view while the form scrolls, as in the Kaizen plan editor.
  actions:
    "sticky bottom-0 flex justify-end gap-2 border-t border-border bg-background py-3",
  alert: "scroll-mt-24",
  alertActions: "flex flex-wrap gap-2",
  routeCode: "mt-1 block font-mono text-xs break-all text-muted-foreground",
  loading: "flex flex-col gap-6",
  skeletonBlock: "flex flex-col gap-3",
  comboboxTrigger: "w-full justify-between font-normal",
  comboboxContent: "z-50 w-[min(28rem,calc(100vw-2rem))] p-3 text-foreground",
  comboboxTitle: "fd-text-interface mb-3 font-medium",
  listbox: "mt-2 max-h-72 overflow-y-auto outline-none",
  option:
    "flex min-h-7 w-full items-center justify-between gap-2 rounded-md px-2 py-1 text-left text-xs/relaxed outline-none hover:bg-surface-interactive focus-visible:bg-surface-interactive data-[active=true]:bg-surface-interactive",
  noResults: "py-2 text-center text-xs/relaxed text-muted-foreground",
  clearSearch: "mt-2",
} as const;

export { prototypeStyles };
