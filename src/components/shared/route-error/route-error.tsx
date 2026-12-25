import { useId, type ReactNode } from "react";
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@fradelli/ui/alert";

type LoadErrorProps = Readonly<{
  title: string;
  description: string;
  /** The retry first, then a way back. */
  actions?: ReactNode;
  headingLevel?: 1 | 2;
}>;

/** Something that failed to load, inside a page or a card. */
function LoadError({
  title,
  description,
  actions,
  headingLevel = 2,
}: LoadErrorProps) {
  const titleId = useId();
  const Heading = headingLevel === 1 ? "h1" : "h2";

  return (
    <Alert role="alert" aria-labelledby={titleId} variant="destructive">
      <AlertTitle id={titleId} className="col-start-1 min-w-0">
        <Heading>{title}</Heading>
      </AlertTitle>
      <AlertDescription>{description}</AlertDescription>
      {actions ? (
        <AlertAction className="flex flex-wrap gap-2">{actions}</AlertAction>
      ) : null}
    </Alert>
  );
}

/** A page that failed to load, in the column of a content page. */
function RouteError(props: Omit<LoadErrorProps, "headingLevel">) {
  return (
    <div className="mx-auto flex min-h-[60svh] w-full max-w-3xl items-center py-8">
      <LoadError {...props} headingLevel={1} />
    </div>
  );
}

export { LoadError, RouteError };
export type { LoadErrorProps };
