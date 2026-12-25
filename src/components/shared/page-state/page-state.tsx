import { useId } from "react";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@fradelli/ui/empty";
import { pageStateStyles } from "./page-state.styles";
import type { PageStateProps } from "./page-state.types";
import { getAnnouncementProps } from "./page-state.utils";

/** An empty, missing, or blocked state, always built on the design system `Empty`. */
function PageState({
  announcement,
  description,
  eyebrow,
  headingLevel,
  Icon,
  layout = "inline",
  primaryAction,
  secondaryAction,
  title,
}: PageStateProps) {
  const titleId = useId();
  const Heading = headingLevel === 1 ? "h1" : "h2";

  return (
    <section
      data-slot="page-state"
      aria-labelledby={titleId}
      className={layout === "page" ? pageStateStyles.page : undefined}
      {...getAnnouncementProps(announcement)}
    >
      <Empty>
        <EmptyHeader>
          {Icon ? (
            <EmptyMedia variant="icon">
              <Icon aria-hidden="true" />
            </EmptyMedia>
          ) : null}
          {eyebrow}
          <EmptyTitle>
            <Heading id={titleId}>{title}</Heading>
          </EmptyTitle>
          <EmptyDescription>{description}</EmptyDescription>
        </EmptyHeader>
        {primaryAction || secondaryAction ? (
          <EmptyContent>
            {primaryAction}
            {secondaryAction}
          </EmptyContent>
        ) : null}
      </Empty>
    </section>
  );
}

export { PageState };
