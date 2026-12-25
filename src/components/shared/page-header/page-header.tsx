import type { ReactNode, Ref } from "react";
import { pageHeaderStyles } from "./page-header.styles";

type PageHeaderProps = Readonly<{
  /** The way back. */
  back?: ReactNode;
  /** The page title, a `PageTitle`. */
  title: ReactNode;
  /** Shown after the title, such as a status badge. */
  titleExtras?: ReactNode;
  description?: ReactNode;
  /** Page actions on the right, such as a menu. */
  actions?: ReactNode;
}>;

type PageTitleProps = Readonly<{
  id: string;
  children: ReactNode;
  /** Lets the page move the focus to its title. */
  ref?: Ref<HTMLHeadingElement>;
}>;

/** The top of a content page: way back, title, description, and page actions. */
function PageHeader({
  back,
  title,
  titleExtras,
  description,
  actions,
}: PageHeaderProps) {
  return (
    <header className={pageHeaderStyles.root}>
      {back}
      <div className={pageHeaderStyles.body}>
        <div className={pageHeaderStyles.content}>
          <div className={pageHeaderStyles.heading}>
            {title}
            {titleExtras}
          </div>
          {description ? (
            <p className={pageHeaderStyles.description}>{description}</p>
          ) : null}
        </div>
        {actions ? (
          <div className={pageHeaderStyles.actions}>{actions}</div>
        ) : null}
      </div>
    </header>
  );
}

/** The page title, in the page title size; its `id` names the page region. */
function PageTitle({ id, children, ref }: PageTitleProps) {
  return (
    <h1
      ref={ref}
      id={id}
      tabIndex={ref ? -1 : undefined}
      className={pageHeaderStyles.title}
    >
      {children}
    </h1>
  );
}

export { PageHeader, PageTitle };
export type { PageHeaderProps, PageTitleProps };
