import { Badge } from "@fradelli/ui/badge";
import { PageState } from "@/components/shared/page-state/page-state";
import type { ShellPagePlaceholderProps } from "./shell-page-placeholder.types";

function ShellPagePlaceholder({
  eyebrow,
  title,
  description,
  Icon,
}: ShellPagePlaceholderProps) {
  return (
    <PageState
      layout="page"
      headingLevel={1}
      eyebrow={<Badge variant="secondary">{eyebrow}</Badge>}
      title={title}
      description={description}
      Icon={Icon}
    />
  );
}

export { ShellPagePlaceholder };
