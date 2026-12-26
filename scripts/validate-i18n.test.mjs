import { describe, expect, it } from "vitest";
import { createRepository } from "./repository-fixture.mjs";
import {
  findHardcodedText,
  inspectMessageUse,
  validateCatalog,
  validateI18n,
} from "./validate-i18n.mjs";

const keys = ["Page.title", "Page.states.on", "Page.states.off", "Other.title"];

function inspect(content) {
  const { errors, usedKeys } = inspectMessageUse("page.tsx", content, keys);
  return { errors, used: [...usedKeys] };
}

describe("message use", () => {
  it.each([
    ['const t = useTranslations("Page"); t("title");', ["Page.title"]],
    ['const t = useTranslations(); t("Other.title");', ["Other.title"]],
    [
      'import * as intl from "next-intl"; const t = intl.useTranslations("Page"); t("title");',
      ["Page.title"],
    ],
    [
      'async function a() { const t = await getTranslations({ locale, namespace: "Page" }); t.rich("title", {}); }',
      ["Page.title"],
    ],
    [
      'async function a() { const [x, t] = await Promise.all([load(), getTranslations("Page")]); t("title"); }',
      ["Page.title"],
    ],
    [
      'const t = useTranslations("Page"); t(`states.${state}`);',
      ["Page.states.on", "Page.states.off"],
    ],
    [
      'const t = useTranslations("Page"); t(on ? "states.on" : "title");',
      ["Page.states.on", "Page.title"],
    ],
    [
      'const t = useTranslations("Page"); useMemo(() => t("title"), [t]);',
      ["Page.title"],
    ],
    [
      'import messages from "@/i18n/messages/pt-BR.json"; const a = messages.Page.title;',
      ["Page.title"],
    ],
  ])("reads %s", (content, used) => {
    expect(inspect(content)).toEqual({ errors: [], used });
  });

  it("separates translators with the same name in two functions", () => {
    expect(
      inspect(
        'function A() { const t = useTranslations("Page"); t("title"); } function B() { const t = useTranslations("Other"); t("title"); }',
      ),
    ).toEqual({ errors: [], used: ["Page.title", "Other.title"] });
  });

  it.each([
    [
      'const t = useTranslations("Page"); t("missing");',
      "the message Page.missing does not exist.",
    ],
    [
      'import { getTranslations as load } from "next-intl/server"; const t = await load({ "namespace": "Page" }); t("missing");',
      "the message Page.missing does not exist.",
    ],
    [
      'const t = useTranslations("Page"); t(`missing.${state}`);',
      "the message Page.missing.* does not exist.",
    ],
    [
      'const t = useTranslations("Missing");',
      "the namespace Missing does not exist.",
    ],
    [
      'const t = useTranslations("Page"); t("states");',
      "the message Page.states does not exist.",
    ],
    [
      'const t = useTranslations("Page"); t(key);',
      "the message key cannot be checked; use a literal text or a template with fixed text.",
    ],
    [
      'const t = useTranslations("Page"); t(`${key}`);',
      "the message key cannot be checked; use a literal text or a template with fixed text.",
    ],
    [
      'const t = useTranslations("Page"); format({ translate: t });',
      "a translator passed to other code cannot be checked; pass the translated text.",
    ],
    [
      "const t = useTranslations(namespace);",
      "the namespace must be a literal text.",
    ],
    [
      'const t = await getTranslations({ namespace: "Page", ...options });',
      "the namespace must be a literal text.",
    ],
  ])("rejects %s", (content, message) => {
    expect(inspect(content).errors).toEqual([`page.tsx:1: ${message}`]);
  });
});

describe("message catalog", () => {
  it("rejects an empty message and a broken syntax", () => {
    expect(validateCatalog({ a: "Olá, {name}", b: "{count, number}" })).toEqual(
      [],
    );
    expect(validateCatalog({ a: " " })).toEqual([
      "src/i18n/messages/pt-BR.json: a is empty.",
    ]);
    expect(validateCatalog({ a: "Olá, {name" })).toHaveLength(1);
  });
});

describe("text outside the catalog", () => {
  it.each([
    "const a = <p>Olá</p>;",
    'const a = <p>{"Olá"}</p>;',
    'const a = <p>{on ? "Olá" : null}</p>;',
    "const a = <p>{on && `Olá ${name}`}</p>;",
    'const a = <Card title="Olá" />;',
    'const a = <Card aria-label={"Olá"} />;',
  ])("rejects %s", (content) => {
    expect(findHardcodedText("page.tsx", content)).toEqual([
      'page.tsx:1: move the text "Olá" to src/i18n/messages/pt-BR.json.',
    ]);
  });

  it.each([
    'const a = <p className="Texto">Suna · {t("title")} &nbsp; 10</p>;',
    'const a = <p>{format(value, "currency")}</p>;',
  ])("accepts %s", (content) => {
    expect(findHardcodedText("page.tsx", content)).toEqual([]);
  });
});

describe("message check", () => {
  const page =
    'export function Page() { const t = useTranslations("Page"); return <p>{t("title")}</p>; }';
  const catalogPath = "src/i18n/messages/pt-BR.json";

  it("accepts pt-BR as the only locale", () => {
    const repositoryRoot = createRepository({
      "src/app/page.tsx": page,
      [catalogPath]: '{ "Page": { "title": "Início" } }',
    });
    expect(validateI18n(repositoryRoot)).toEqual({
      errors: [],
      messageCount: 1,
    });
  });

  it("rejects an unused message and a second locale", () => {
    const repositoryRoot = createRepository({
      "src/app/page.tsx": page,
      "src/app/page.test.tsx": 'const t = useTranslations("Page"); t("old");',
      "src/i18n/messages/en.json": "{}",
      [catalogPath]: '{ "Page": { "title": "Início", "old": "Antigo" } }',
    });
    expect(validateI18n(repositoryRoot).errors).toEqual([
      "src/i18n/messages/en.json: pt-BR is the only locale.",
      `${catalogPath}: Page.old is not used.`,
    ]);
  });
});
