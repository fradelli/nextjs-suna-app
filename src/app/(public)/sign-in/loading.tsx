import { useTranslations } from "next-intl";
import { LoadingRegion } from "@fradelli/ui/loading-region";
import { Skeleton } from "@fradelli/ui/skeleton";
import { PageLayout } from "@/components/shared/page-layout/page-layout";
import { signInScreenStyles } from "@/features/auth/sign-in/sign-in-screen.styles";

export default function SignInLoading() {
  const t = useTranslations("SignIn.states.checking");

  return (
    <PageLayout>
      <LoadingRegion label={t("pageLabel")}>
        <div className={signInScreenStyles.loadingSkeletons}>
          <Skeleton className={signInScreenStyles.loadingTitle} />
          <Skeleton className={signInScreenStyles.loadingDescription} />
          <Skeleton className={signInScreenStyles.loadingDescriptionShort} />
        </div>
      </LoadingRegion>
      <Skeleton className={signInScreenStyles.loadingSurface} />
    </PageLayout>
  );
}
