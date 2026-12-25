import { Trophy } from "lucide-react";
import { useTranslations } from "next-intl";
import { Badge } from "@fradelli/ui/badge";
import {
  PageHeader,
  PageTitle,
} from "@/components/shared/page-header/page-header";
import { PageLayout } from "@/components/shared/page-layout/page-layout";
import { PublicHomeActionCard } from "./components/public-home-action-card";
import { PublicHomeStatusCard } from "./components/public-home-status-card";
import {
  PUBLIC_HOME_ACTIONS,
  PUBLIC_HOME_SIGNALS,
} from "./public-home.constants";
import { publicHomeScreenStyles } from "./public-home-screen.styles";
import type {
  PublicHomeAction,
  PublicHomeSignal,
} from "./public-home-screen.types";

function PublicHomeScreen() {
  const t = useTranslations("PublicHome");
  const actions: PublicHomeAction[] = PUBLIC_HOME_ACTIONS.map(
    ({ id, href, Icon }) => ({
      id,
      href,
      Icon,
      label: t(`actions.${id}.label`),
      detail: t(`actions.${id}.detail`),
    }),
  );
  const signals: PublicHomeSignal[] = PUBLIC_HOME_SIGNALS.map(({ id }) => ({
    id,
    label: t(`signals.${id}.label`),
    value: t(`signals.${id}.value`),
  }));

  return (
    <PageLayout aria-labelledby="public-home-title">
      <div className={publicHomeScreenStyles.hero}>
        <Badge variant="outline" className={publicHomeScreenStyles.badge}>
          <Trophy
            className={publicHomeScreenStyles.badgeIcon}
            aria-hidden="true"
          />
          {t("badge")}
        </Badge>
        <PageHeader
          title={<PageTitle id="public-home-title">{t("title")}</PageTitle>}
          description={t("description")}
        />
        <div className={publicHomeScreenStyles.actionsGrid}>
          {actions.map(({ id, ...action }) => (
            <PublicHomeActionCard
              key={id}
              href={action.href}
              Icon={action.Icon}
              label={action.label}
              detail={action.detail}
            />
          ))}
        </div>
      </div>

      <PublicHomeStatusCard
        eyebrow={t("cardEyebrow")}
        title={t("cardTitle")}
        status={t("cardStatus")}
        description={t("cardDescription")}
        signals={signals}
      />
    </PageLayout>
  );
}

export { PublicHomeScreen };
