import { useTranslations } from "next-intl";

function SkipLink() {
  const t = useTranslations("Common");

  return (
    <a
      href="#shell-main"
      className="fixed top-3 left-3 z-50 -translate-y-[calc(100%+1rem)] rounded-md border border-border bg-surface-elevated px-3 py-2 text-foreground focus-visible:translate-y-0"
    >
      {t("skipToContent")}
    </a>
  );
}

export { SkipLink };
