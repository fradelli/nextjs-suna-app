import { useTranslations } from "next-intl";
import { LinkCard } from "@/components/shared/link-card/link-card";
import { Marker } from "@/components/shared/marker/marker";
import {
  PageHeader,
  PageTitle,
} from "@/components/shared/page-header/page-header";
import { PageLayout } from "@/components/shared/page-layout/page-layout";
import { PUBLIC_HOME_ACTIONS } from "./public-home.constants";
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
    </PageLayout>
  );
}

export { PublicHomeScreen };
