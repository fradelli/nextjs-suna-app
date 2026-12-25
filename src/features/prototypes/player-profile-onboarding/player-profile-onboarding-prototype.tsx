"use client";

import {
  ArrowRight,
  CircleCheck,
  Info,
  LogIn,
  CircleAlert,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useMemo, useRef, useState } from "react";
import { Controller } from "react-hook-form";
import { AppShellFrame } from "@/components/shared/app-shell/frame/app-shell-frame";
import { BrandLockup, brandHeaderClassName } from "@/components/shared/brand";
import { ConfirmDialog } from "@/components/shared/confirm-dialog/confirm-dialog";
import {
  PageHeader,
  PageTitle,
} from "@/components/shared/page-header/page-header";
import { PageLayout } from "@/components/shared/page-layout/page-layout";
import { LoadError } from "@/components/shared/route-error/route-error";
import { SectionHeader } from "@/components/shared/section-header/section-header";
import { LoadingRegion } from "@fradelli/ui/loading-region";
import { PageState } from "@/components/shared/page-state/page-state";
import { PendingButton } from "@fradelli/ui/pending-button";
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@fradelli/ui/alert";
import { Button } from "@fradelli/ui/button";
import { Badge } from "@fradelli/ui/badge";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@fradelli/ui/field";
import { Input } from "@fradelli/ui/input";
import { Skeleton } from "@fradelli/ui/skeleton";
import { PrototypeScenarioController } from "./components/prototype-scenario-controller";
import { SelectionCardRadioGroup } from "./components/selection-card-radio-group";
import { SportCatalogSearch } from "./components/sport-catalog-search";
import {
  CONFLICT_SERVER_VALUES,
  DEFAULT_LEVEL_SCALES,
  getSportsForScenario,
  scenarioActionFeedback,
  scenarioFormStates,
  scenarioRouteOutcomes,
} from "./player-profile-onboarding-prototype.constants";
import { prototypeStyles } from "./player-profile-onboarding-prototype.styles";
import type {
  ActionFeedback,
  PrototypeScenarioId,
  RouteOutcome,
} from "./player-profile-onboarding-prototype.types";
import {
  findActiveSportById,
  getLevelsForSport,
} from "./player-profile-onboarding-prototype.utils";
import { usePlayerProfileOnboardingPrototype } from "./hooks/use-player-profile-onboarding-prototype";

function OnboardingLoadingState() {
  const t = useTranslations("PlayerProfileOnboardingPrototype.states");

  return (
    <LoadingRegion
      label={t("loadingProfile")}
      className={prototypeStyles.loading}
    >
      <div className={prototypeStyles.skeletonBlock}>
        <Skeleton className="h-6 w-32" />
        <Skeleton className="h-7 w-full" />
        <Skeleton className="h-4 w-3/4" />
      </div>
      <div className={prototypeStyles.skeletonBlock}>
        <Skeleton className="h-5 w-48" />
        <div className={prototypeStyles.radioGrid}>
          {Array.from({ length: 3 }, (_, index) => (
            <Skeleton key={index} className="h-20 w-full" />
          ))}
        </div>
      </div>
      <div className={prototypeStyles.skeletonBlock}>
        <Skeleton className="h-5 w-56" />
        <div className={prototypeStyles.levelGrid}>
          {Array.from({ length: 4 }, (_, index) => (
            <Skeleton key={index} className="h-32 w-full" />
          ))}
        </div>
      </div>
    </LoadingRegion>
  );
}

type FeedbackAlertProps = Readonly<{
  feedback: ActionFeedback;
  interactive: boolean;
  alertRef: React.RefObject<HTMLDivElement | null>;
  onClear: () => void;
  onReload: () => void;
  onVerify: () => void;
}>;

function FeedbackAlert({
  alertRef,
  feedback,
  interactive,
  onClear,
  onReload,
  onVerify,
}: FeedbackAlertProps) {
  const t = useTranslations("PlayerProfileOnboardingPrototype");
  const isSuccess = feedback.kind === "success";
  const isInfo = feedback.kind === "info";
  const variant =
    isSuccess || isInfo
      ? isSuccess
        ? "success"
        : "info"
      : feedback.kind === "knownFailure"
        ? "destructive"
        : "warning";
  const Icon = isSuccess ? CircleCheck : isInfo ? Info : CircleAlert;

  return (
    <Alert
      ref={alertRef}
      tabIndex={interactive && !isSuccess ? -1 : undefined}
      role={interactive ? (isSuccess ? "status" : "alert") : undefined}
      variant={variant}
      className={prototypeStyles.alert}
    >
      <Icon aria-hidden="true" />
      <AlertTitle>{t(`feedback.${feedback.kind}.title`)}</AlertTitle>
      <AlertDescription>
        <p>{t(`feedback.${feedback.kind}.description`)}</p>
      </AlertDescription>
      {feedback.kind === "knownFailure" || feedback.kind === "rateLimit" ? (
        <AlertAction className={prototypeStyles.alertActions}>
          <Button type="button" variant="outline" onClick={onClear}>
            {t("actions.retry")}
          </Button>
        </AlertAction>
      ) : null}
      {feedback.kind === "unknownOutcome" ? (
        <AlertAction className={prototypeStyles.alertActions}>
          <Button type="button" variant="outline" onClick={onVerify}>
            {t("actions.verifyProfile")}
          </Button>
        </AlertAction>
      ) : null}
      {feedback.kind === "conflict" ? (
        <AlertAction className={prototypeStyles.alertActions}>
          <Button type="button" variant="outline" onClick={onReload}>
            {t("actions.reloadProfile")}
          </Button>
        </AlertAction>
      ) : null}
    </Alert>
  );
}

type RouteOutcomePanelProps = Readonly<{
  outcome: RouteOutcome;
  standalone?: boolean;
  onReturnToForm?: () => void;
}>;

function RouteOutcomePanel({
  onReturnToForm,
  outcome,
  standalone,
}: RouteOutcomePanelProps) {
  const t = useTranslations("PlayerProfileOnboardingPrototype");
  const Icon = outcome.kind === "signIn" ? LogIn : ArrowRight;

  if (standalone) {
    return (
      <div className={prototypeStyles.section}>
        <PageState
          headingLevel={2}
          Icon={Icon}
          eyebrow={<Badge variant="secondary">{t("routing.eyebrow")}</Badge>}
          title={t(`routing.${outcome.kind}.title`)}
          description={t(`routing.${outcome.kind}.description`)}
          primaryAction={
            onReturnToForm ? (
              <Button type="button" onClick={onReturnToForm}>
                {outcome.kind === "signIn"
                  ? t("actions.signInAgain")
                  : t("actions.returnToForm")}
              </Button>
            ) : undefined
          }
        />
        <div className={prototypeStyles.note}>
          {t("routing.destinationLabel")}
          <code className={prototypeStyles.routeCode}>
            {outcome.destination}
          </code>
        </div>
      </div>
    );
  }

  return (
    <div className={prototypeStyles.note}>
      <span>{t(`routing.${outcome.kind}.compact`)}</span>
      <code className={prototypeStyles.routeCode}>{outcome.destination}</code>
    </div>
  );
}

function PlayerProfileOnboardingPrototype() {
  const t = useTranslations("PlayerProfileOnboardingPrototype");
  const scenarioT = useTranslations(
    "PlayerProfileOnboardingPrototype.scenarios",
  );
  const [scenarioId, setScenarioId] =
    useState<PrototypeScenarioId>("defaultEmpty");
  const [interactiveFeedback, setInteractiveFeedback] =
    useState<ActionFeedback>();
  const [interactiveOutcome, setInteractiveOutcome] = useState<RouteOutcome>();
  const [exitDialogOpen, setExitDialogOpen] = useState(false);
  const [scenarioAnnouncement, setScenarioAnnouncement] = useState("");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const exitButtonRef = useRef<HTMLButtonElement>(null);
  const alertRef = useRef<HTMLDivElement>(null);
  const sports = useMemo(() => getSportsForScenario(scenarioId), [scenarioId]);
  const initialState = scenarioFormStates[scenarioId];
  const staticFeedback = scenarioActionFeedback[scenarioId];
  const staticOutcome = scenarioRouteOutcomes[scenarioId];
  const feedback = interactiveFeedback ?? staticFeedback;
  const routeOutcome =
    interactiveOutcome ??
    staticOutcome ??
    (scenarioId === "success"
      ? {
          kind: "authorizedContinuation" as const,
          destination: "/app/reservations",
        }
      : undefined);

  const {
    errors,
    form,
    changeMainSportAndResetLevel,
    handleSubmit,
    isSubmitting,
  } = usePlayerProfileOnboardingPrototype({
    scenarioId,
    sports,
    levelScales: DEFAULT_LEVEL_SCALES,
    initialState,
    onSaved: () => {
      setInteractiveFeedback({ kind: "success" });
      setInteractiveOutcome({
        kind: "authorizedContinuation",
        destination: "/app/reservations",
      });
    },
  });

  const selectedSportId = form.watch("mainSportId");
  const selectedSport = findActiveSportById(sports, selectedSportId);
  const levels = getLevelsForSport(
    sports,
    DEFAULT_LEVEL_SCALES,
    selectedSportId,
  );
  const isDirty = form.formState.isDirty;
  const isSaving = isSubmitting || scenarioId === "saving";
  const sportsUnavailable =
    scenarioId === "sportsReadFailure" || scenarioId === "emptySportCatalog";
  const isStandaloneOutcome = Boolean(
    staticOutcome || scenarioId === "expiredSession",
  );

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      headingRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (
      interactiveFeedback &&
      interactiveFeedback.kind !== "success" &&
      interactiveFeedback.kind !== "info"
    ) {
      alertRef.current?.focus();
      return;
    }

    // The message is above the fields, and the action stays at the end of the screen.
    if (interactiveFeedback) {
      alertRef.current?.scrollIntoView?.({ block: "center" });
    }
  }, [interactiveFeedback]);

  function changeScenario(nextScenarioId: PrototypeScenarioId) {
    setInteractiveFeedback(undefined);
    setInteractiveOutcome(undefined);
    setExitDialogOpen(
      Boolean(scenarioFormStates[nextScenarioId].openExitDialog),
    );
    setScenarioAnnouncement(
      t("prototype.scenarioChanged", {
        scenario: scenarioT(`${nextScenarioId}.label`),
      }),
    );
    setScenarioId(nextScenarioId);
  }

  function handleExit() {
    if (isDirty || scenarioId === "exitConfirmation") {
      setExitDialogOpen(true);
      return;
    }

    setInteractiveOutcome({ kind: "publicFallback", destination: "/" });
  }

  function confirmExit() {
    form.reset();
    setExitDialogOpen(false);
    setInteractiveOutcome({ kind: "publicFallback", destination: "/" });
  }

  function showInformationalFeedback() {
    setInteractiveFeedback({ kind: "info" });
  }

  function simulateSuccessfulProfileVerification() {
    setInteractiveFeedback({ kind: "success" });
    setInteractiveOutcome({
      kind: "authorizedContinuation",
      destination: "/app/reservations",
    });
  }

  function loadConflictScenarioProfile() {
    form.reset({ ...CONFLICT_SERVER_VALUES });
    setInteractiveFeedback({ kind: "info" });
  }

  const displayNameDescriptionId = "onboarding-display-name-description";
  const displayNameErrorId = "onboarding-display-name-error";
  const sportDescriptionId = "onboarding-sport-description";
  const sportErrorId = "onboarding-sport-error";
  const levelDescriptionId = "onboarding-level-description";
  const levelErrorId = "onboarding-level-error";

  return (
    <AppShellFrame
      brand={
        <span className={brandHeaderClassName}>
          <BrandLockup markSize={36} treatment="flat" />
        </span>
      }
      controls={
        <Button
          ref={exitButtonRef}
          type="button"
          variant="ghost"
          onClick={handleExit}
        >
          {t("actions.exit")}
        </Button>
      }
    >
      <PageLayout aria-labelledby="onboarding-title">
        <PrototypeScenarioController
          scenarioId={scenarioId}
          onScenarioChange={changeScenario}
        />

        <p className="sr-only" role="status" aria-live="polite">
          {scenarioAnnouncement}
        </p>

        <PageHeader
          title={
            <PageTitle ref={headingRef} id="onboarding-title">
              {t("page.title")}
            </PageTitle>
          }
          description={`${t("page.description")} ${t("page.requiredNote")}`}
        />

        {scenarioId === "initialLoading" ? <OnboardingLoadingState /> : null}

        {scenarioId === "profileReadFailure" ? (
          <LoadError
            title={t("states.profileReadFailureTitle")}
            description={t("states.profileReadFailure")}
            actions={
              <Button
                type="button"
                onClick={() => changeScenario("defaultEmpty")}
              >
                {t("actions.retry")}
              </Button>
            }
          />
        ) : null}

        {scenarioId === "expiredSession" ? (
          <RouteOutcomePanel
            standalone
            outcome={{ kind: "signIn", destination: "/sign-in" }}
            onReturnToForm={() => changeScenario("defaultEmpty")}
          />
        ) : null}

        {staticOutcome ? (
          <RouteOutcomePanel
            standalone
            outcome={staticOutcome}
            onReturnToForm={() => changeScenario("defaultEmpty")}
          />
        ) : null}

        {!isStandaloneOutcome &&
        scenarioId !== "initialLoading" &&
        scenarioId !== "profileReadFailure" ? (
          <form
            noValidate
            aria-busy={isSaving || undefined}
            aria-label={t("form.title")}
            className={prototypeStyles.form}
            onSubmit={handleSubmit}
          >
            {feedback ? (
              <FeedbackAlert
                alertRef={alertRef}
                feedback={feedback}
                interactive={Boolean(interactiveFeedback)}
                onClear={showInformationalFeedback}
                onReload={loadConflictScenarioProfile}
                onVerify={simulateSuccessfulProfileVerification}
              />
            ) : null}

            {routeOutcome && !staticOutcome ? (
              <RouteOutcomePanel outcome={routeOutcome} />
            ) : null}

            <section
              className={prototypeStyles.section}
              aria-labelledby="about-you-heading"
            >
              <SectionHeader
                id="about-you-heading"
                title={t("identification.title")}
              />
              <Field data-invalid={Boolean(errors.displayName)}>
                <FieldLabel htmlFor="onboarding-display-name">
                  {t("identification.displayNameLabel")}
                </FieldLabel>
                <Input
                  {...form.register("displayName")}
                  id="onboarding-display-name"
                  required
                  disabled={isSaving}
                  aria-invalid={Boolean(errors.displayName)}
                  aria-describedby={
                    errors.displayName
                      ? `${displayNameDescriptionId} ${displayNameErrorId}`
                      : displayNameDescriptionId
                  }
                  autoComplete="name"
                  placeholder={t("identification.displayNamePlaceholder")}
                />
                <FieldDescription id={displayNameDescriptionId}>
                  {t("identification.displayNameHelp")}
                </FieldDescription>
                <FieldError
                  id={displayNameErrorId}
                  errors={[errors.displayName]}
                />
              </Field>
            </section>

            <section
              className={prototypeStyles.section}
              aria-labelledby="sport-profile-heading"
            >
              <SectionHeader
                id="sport-profile-heading"
                title={t("selectors.title")}
                description={t("selectors.description")}
              />

              <Controller
                name="mainSportId"
                control={form.control}
                render={({ field }) => (
                  <FieldSet
                    disabled={isSaving}
                    aria-describedby={
                      errors.mainSportId
                        ? `${sportDescriptionId} ${sportErrorId}`
                        : sportDescriptionId
                    }
                  >
                    <FieldLegend>{t("selectors.sportLegend")}</FieldLegend>
                    <FieldDescription id={sportDescriptionId}>
                      {t("selectors.sportHelp")}
                    </FieldDescription>

                    {scenarioId === "sportsReadFailure" ? (
                      <Alert variant="destructive">
                        <CircleAlert aria-hidden="true" />
                        <AlertTitle>
                          {t("states.sportsReadFailureTitle")}
                        </AlertTitle>
                        <AlertDescription>
                          {t("states.sportsReadFailure")}
                        </AlertDescription>
                        <AlertAction>
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => changeScenario("defaultEmpty")}
                          >
                            {t("actions.retry")}
                          </Button>
                        </AlertAction>
                      </Alert>
                    ) : sports.length === 0 ? (
                      <div className={prototypeStyles.note}>
                        {t("states.emptySportCatalog")}
                      </div>
                    ) : sports.length >= 7 ? (
                      <SportCatalogSearch
                        key={scenarioId}
                        {...field}
                        triggerRef={field.ref}
                        scenarioId={scenarioId}
                        sports={sports}
                        value={field.value}
                        ariaDescribedBy={
                          errors.mainSportId
                            ? `${sportDescriptionId} ${sportErrorId}`
                            : sportDescriptionId
                        }
                        ariaLabel={t("selectors.sportLegend")}
                        ariaInvalid={Boolean(errors.mainSportId)}
                        onValueChange={changeMainSportAndResetLevel}
                      />
                    ) : (
                      <SelectionCardRadioGroup
                        value={field.value}
                        options={sports.map((sport) => ({
                          id: sport.id,
                          title: sport.name,
                        }))}
                        gridClassName={prototypeStyles.radioGrid}
                        ariaDescribedBy={
                          errors.mainSportId
                            ? `${sportDescriptionId} ${sportErrorId}`
                            : sportDescriptionId
                        }
                        ariaLabel={t("selectors.sportLegend")}
                        ariaInvalid={Boolean(errors.mainSportId)}
                        disabled={isSaving}
                        firstItemRef={field.ref}
                        onBlur={field.onBlur}
                        onValueChange={changeMainSportAndResetLevel}
                      />
                    )}
                    <FieldError
                      id={sportErrorId}
                      errors={[errors.mainSportId]}
                    />
                  </FieldSet>
                )}
              />

              <Controller
                name="mainSportLevelId"
                control={form.control}
                render={({ field }) => (
                  <FieldSet
                    disabled={!selectedSport || isSaving}
                    aria-describedby={
                      errors.mainSportLevelId
                        ? `${levelDescriptionId} ${levelErrorId}`
                        : levelDescriptionId
                    }
                  >
                    <FieldLegend>
                      {selectedSport
                        ? t("selectors.levelLegend", {
                            sport: selectedSport.name,
                          })
                        : t("selectors.levelLegendFallback")}
                    </FieldLegend>
                    <FieldDescription id={levelDescriptionId}>
                      {selectedSport
                        ? t("selectors.levelHelp")
                        : t("selectors.levelDisabledHelp")}
                    </FieldDescription>

                    {!selectedSport ? (
                      <div className={prototypeStyles.note}>
                        {t("selectors.levelDisabledHelp")}
                      </div>
                    ) : levels.length === 0 ? (
                      <div className={prototypeStyles.note}>
                        {t("states.emptyLevelScale")}
                      </div>
                    ) : (
                      <SelectionCardRadioGroup
                        value={field.value}
                        options={levels.map((level) => ({
                          id: level.id,
                          title: level.name,
                          friendlyName: level.friendlyName,
                          description: level.description,
                          accessibleLabel: `${level.name}. ${level.friendlyName}. ${level.description}`,
                        }))}
                        gridClassName={prototypeStyles.levelGrid}
                        ariaDescribedBy={
                          errors.mainSportLevelId
                            ? `${levelDescriptionId} ${levelErrorId}`
                            : levelDescriptionId
                        }
                        ariaLabel={t("selectors.levelLegend", {
                          sport: selectedSport.name,
                        })}
                        ariaInvalid={Boolean(errors.mainSportLevelId)}
                        disabled={isSaving}
                        firstItemRef={field.ref}
                        onBlur={field.onBlur}
                        onValueChange={field.onChange}
                      />
                    )}
                    <FieldError
                      id={levelErrorId}
                      errors={[errors.mainSportLevelId]}
                    />
                  </FieldSet>
                )}
              />
            </section>

            <p
              className={prototypeStyles.groupErrorSummary}
              role="alert"
              aria-live="assertive"
            >
              {Object.keys(errors).length ? t("validation.summary") : ""}
            </p>

            <div className={prototypeStyles.actions}>
              <PendingButton
                type="submit"
                tone="start"
                pending={isSaving}
                pendingLabel={t("actions.saving")}
                disabled={
                  sportsUnavailable ||
                  (selectedSport ? levels.length === 0 : false)
                }
              >
                {t("actions.continue")}
              </PendingButton>
            </div>
          </form>
        ) : null}
      </PageLayout>

      {exitDialogOpen ? (
        <ConfirmDialog
          title={t("exitConfirmation.title")}
          description={t("exitConfirmation.description")}
          cancelLabel={t("exitConfirmation.safeAction")}
          confirmLabel={t("exitConfirmation.discardAction")}
          tone="danger"
          restoreFocusRef={exitButtonRef}
          onClose={() => setExitDialogOpen(false)}
          onConfirm={confirmExit}
        />
      ) : null}
    </AppShellFrame>
  );
}

export { PlayerProfileOnboardingPrototype };
