import { useTranslations } from "next-intl";
import { Alert, AlertDescription, AlertTitle } from "@fradelli/ui/alert";
import { Card } from "@fradelli/ui/card";
import { LinkCard } from "@/components/shared/link-card/link-card";
import { Marker } from "@/components/shared/marker/marker";
import {
  PageHeader,
  PageTitle,
} from "@/components/shared/page-header/page-header";
import { PageLayout } from "@/components/shared/page-layout/page-layout";
import { SectionHeader } from "@/components/shared/section-header/section-header";
import {
  PUBLIC_HOME_ACTIONS,
  PUBLIC_HOME_SIGNALS,
} from "./public-home.constants";
import { publicHomeScreenStyles } from "./public-home-screen.styles";

function PublicHomeScreen() {
  const t = useTranslations("PublicHome");

  return (
    <PageLayout aria-labelledby="public-home-title">
      <PageHeader
        title={<PageTitle id="public-home-title">{t("title")}</PageTitle>}
        description={t("description")}
      />

      <ul className={publicHomeScreenStyles.actions}>
        {PUBLIC_HOME_ACTIONS.map(({ id, href, Icon }) => (
          <li key={id}>
            <LinkCard
              href={href}
              title={t(`actions.${id}.label`)}
              description={t(`actions.${id}.detail`)}
              marker={
                <Marker>
                  <Icon />
                </Marker>
              }
            />
          </li>
        ))}
      </ul>

      <section
        aria-labelledby="public-home-status-title"
        className={publicHomeScreenStyles.status}
      >
        <SectionHeader id="public-home-status-title" title={t("cardTitle")} />
        <Alert variant="success">
          <AlertTitle>{t("cardStatus")}</AlertTitle>
          <AlertDescription>{t("cardDescription")}</AlertDescription>
        </Alert>
        <Card surface="solid" size="sm">
          <dl className={publicHomeScreenStyles.signals}>
            {PUBLIC_HOME_SIGNALS.map(({ id }) => (
              <div key={id} className={publicHomeScreenStyles.signal}>
                <dt className={publicHomeScreenStyles.signalLabel}>
                  {t(`signals.${id}.label`)}
                </dt>
                <dd className={publicHomeScreenStyles.signalValue}>
                  {t(`signals.${id}.value`)}
                </dd>
              </div>
            ))}
          </dl>
        </Card>
      </section>
    </PageLayout>
  );
}

export { PublicHomeScreen };
