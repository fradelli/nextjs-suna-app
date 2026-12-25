import { useTranslations } from "next-intl";
import { Alert, AlertDescription, AlertTitle } from "@fradelli/ui/alert";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@fradelli/ui/card";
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
      <PageHeader
        title={<PageTitle id="sign-in-title">{t("title")}</PageTitle>}
        description={t("description")}
      />
      <Alert aria-labelledby="beta-notice-title" role="note" variant="info">
        <AlertTitle id="beta-notice-title">{t("betaNotice.title")}</AlertTitle>
        <AlertDescription>{t("betaNotice.description")}</AlertDescription>
      </Alert>
      <Card>
        <CardHeader>
          <CardTitle>
            <h2>{t("surface.title")}</h2>
          </CardTitle>
          <CardDescription>{t("surface.description")}</CardDescription>
        </CardHeader>
        <CardContent className={signInScreenStyles.cardContent}>
          <SignInSessionSurface {...props} />
        </CardContent>
      </Card>
      <ul className={signInScreenStyles.secondaryText}>
        <li>{t("benefits.session")}</li>
        <li>{t("benefits.contexts")}</li>
      </ul>
    </PageLayout>
  );
}

export { SignInScreen };
