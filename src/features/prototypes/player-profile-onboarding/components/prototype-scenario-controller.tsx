"use client";

import { FlaskConical } from "lucide-react";
import { useTranslations } from "next-intl";
import { Field, FieldLabel } from "@fradelli/ui/field";
import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "@fradelli/ui/native-select";
import { PROTOTYPE_SCENARIOS } from "../player-profile-onboarding-prototype.constants";
import { prototypeStyles } from "../player-profile-onboarding-prototype.styles";
import type {
  PrototypeScenarioGroup,
  PrototypeScenarioId,
} from "../player-profile-onboarding-prototype.types";

type PrototypeScenarioControllerProps = Readonly<{
  scenarioId: PrototypeScenarioId;
  onScenarioChange: (scenarioId: PrototypeScenarioId) => void;
}>;

const scenarioGroups = [
  "form",
  "loadingAndReads",
  "catalogs",
  "commands",
  "sessionAndExit",
  "routing",
] as const satisfies ReadonlyArray<PrototypeScenarioGroup>;

function PrototypeScenarioController({
  onScenarioChange,
  scenarioId,
}: PrototypeScenarioControllerProps) {
  const t = useTranslations("PlayerProfileOnboardingPrototype.prototype");
  const scenarioT = useTranslations(
    "PlayerProfileOnboardingPrototype.scenarios",
  );

  return (
    <aside
      className={prototypeStyles.scenarioPanel}
      aria-labelledby="prototype-controller-title"
    >
      <div>
        <h2
          id="prototype-controller-title"
          className={prototypeStyles.scenarioHeading}
        >
          <FlaskConical className="size-4" aria-hidden="true" />
          {t("controllerTitle")}
        </h2>
        <p className={prototypeStyles.secondaryText}>
          {scenarioT(`${scenarioId}.description`)}
        </p>
      </div>
      <Field>
        <FieldLabel htmlFor="prototype-scenario">
          {t("scenarioLabel")}
        </FieldLabel>
        <NativeSelect
          id="prototype-scenario"
          className={prototypeStyles.scenarioSelect}
          value={scenarioId}
          onChange={(event) =>
            onScenarioChange(event.currentTarget.value as PrototypeScenarioId)
          }
        >
          {scenarioGroups.map((group) => (
            <NativeSelectOptGroup key={group} label={t(`groups.${group}`)}>
              {PROTOTYPE_SCENARIOS.filter(
                (scenario) => scenario.group === group,
              ).map((scenario) => (
                <NativeSelectOption key={scenario.id} value={scenario.id}>
                  {scenarioT(`${scenario.id}.label`)}
                </NativeSelectOption>
              ))}
            </NativeSelectOptGroup>
          ))}
        </NativeSelect>
      </Field>
    </aside>
  );
}

export { PrototypeScenarioController };
