import { getTranslations } from "next-intl/server";
import { Card, CardContent } from "@fradelli/ui/card";
import { MagicLinkCallbackScreen } from "@/features/auth/sign-in/components/magic-link-callback-screen";
import { PageLayout } from "@/components/shared/page-layout/page-layout";
import { DEFAULT_LOCALE } from "@/i18n/config";
import { createPrivatePageMetadata } from "@/lib/seo/seo-metadata";

export async function generateMetadata() {
  const t = await getTranslations({
    locale: DEFAULT_LOCALE,
    namespace: "Pages.signIn",
  });

  return createPrivatePageMetadata({
    description: t("metadataDescription"),
    follow: false,
    title: t("metadataTitle"),
  });
}

export default function MagicLinkCallbackPage() {
  return (
    <PageLayout>
      <Card>
        <CardContent>
          <MagicLinkCallbackScreen />
        </CardContent>
      </Card>
    </PageLayout>
  );
}
