import { CircleCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@fradelli/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@fradelli/ui/alert";
import {
  PageHeader,
  PageTitle,
} from "@/components/shared/page-header/page-header";
import { PageLayout } from "@/components/shared/page-layout/page-layout";
import { SignInSessionSurface } from "./components/sign-in-session-surface";
import { signInScreenStyles } from "./sign-in-screen.styles";
import type { SignInScreenProps } from "./sign-in-screen.types";

function SignInScreen(props: SignInScreenProps) {
  const t = useTranslations("SignIn");

  return (
    <PageLayout aria-labelledby="sign-in-title">
      <div className={signInScreenStyles.introduction}>
        <p className={signInScreenStyles.eyebrow}>{t("eyebrow")}</p>
        <PageHeader
          title={<PageTitle id="sign-in-title">{t("title")}</PageTitle>}
          description={t("description")}
        />
        <ul className={signInScreenStyles.benefits}>
          <li className={signInScreenStyles.benefit}>
            <CircleCheck
              aria-hidden="true"
              className={signInScreenStyles.benefitIcon}
            />
            {t("benefits.session")}
          </li>
          <li className={signInScreenStyles.benefit}>
            <CircleCheck
              aria-hidden="true"
              className={signInScreenStyles.benefitIcon}
            />
            {t("benefits.contexts")}
          </li>
        </ul>
      </div>

      <aside>
        <Card>
          <CardHeader className={signInScreenStyles.cardHeader}>
            <p className={signInScreenStyles.cardEyebrow}>
              {t("surface.eyebrow")}
            </p>
            <h2 className={signInScreenStyles.cardTitle}>
              {t("surface.title")}
            </h2>
            <CardDescription className={signInScreenStyles.cardDescription}>
              {t("surface.description")}
            </CardDescription>
          </CardHeader>
          <CardContent className={signInScreenStyles.cardContent}>
            <Alert
              aria-labelledby="beta-notice-title"
              className={signInScreenStyles.betaNotice}
              role="note"
              variant="info"
            >
              <AlertTitle id="beta-notice-title">
                {t("betaNotice.title")}
              </AlertTitle>
              <AlertDescription>{t("betaNotice.description")}</AlertDescription>
            </Alert>
            <SignInSessionSurface {...props} />
          </CardContent>
        </Card>
      </aside>
    </PageLayout>
  );
}

export { SignInScreen };
