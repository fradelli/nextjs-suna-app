import { e2eAuthSession, expect, test } from "./fixtures/auth.fixture";

test("navigates from the public shell to sign-in", async ({
  authApi,
  page,
}) => {
  authApi.setSession(null);
  await page.goto("/");

  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Encontre quadras, partidas e gente para jogar.",
    }),
  ).toBeVisible();

  await page.getByRole("link", { name: "Entrar", exact: true }).click();

  await expect(page).toHaveURL(/\/sign-in$/);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Entre para continuar",
    }),
  ).toBeVisible();
});

test("moves the Player navigation from the header to the bottom bar on phones", async ({
  authApi,
  page,
}) => {
  authApi.setSession(e2eAuthSession);
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/app");

  const navigation = page.getByRole("navigation", { name: "Navegação Player" });
  const header = page.locator("header").first();

  await expect(navigation).toBeVisible();
  const desktopNavigation = (await navigation.boundingBox())!;
  const desktopHeader = (await header.boundingBox())!;
  expect(desktopHeader.height).toBe(77);
  expect(desktopNavigation.y + desktopNavigation.height).toBeLessThan(
    desktopHeader.height,
  );

  await page.setViewportSize({ width: 390, height: 844 });
  const phoneNavigation = (await navigation.boundingBox())!;
  expect((await header.boundingBox())!.height).toBe(61);
  expect(phoneNavigation).toEqual({ x: 0, y: 780, width: 390, height: 64 });

  await expect(
    navigation.getByRole("link", { name: "Início" }),
  ).toHaveAttribute("aria-current", "page");
  await navigation.getByRole("link", { name: "Reservas" }).click();
  await expect(page).toHaveURL(/\/app\/reservations$/);
  await expect(
    navigation.getByRole("link", { name: "Reservas" }),
  ).toHaveAttribute("aria-current", "page");
});

test("reaches every Organization destination by keyboard on a small phone", async ({
  authApi,
  page,
}) => {
  authApi.setSession(e2eAuthSession);
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/organizations/arena-sul");

  const links = page
    .getByRole("navigation", { name: "Navegação da organização" })
    .getByRole("link");
  await expect(links).toHaveCount(7);
  await links.first().focus();

  for (const name of [
    "Painel",
    "Agenda",
    "Reservas",
    "Quadras",
    "Disponibilidade",
    "Pagamentos",
    "Perfil da organização",
  ]) {
    const link = links.and(page.getByRole("link", { name, exact: true }));
    await expect(link).toBeFocused();
    await expect(link).toBeInViewport({ ratio: 1 });
    await page.keyboard.press("Tab");
  }
});

test("opens the account menu, returns the focus, and names icon links on hover", async ({
  authApi,
  page,
}) => {
  authApi.setSession(e2eAuthSession);
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/organizations/arena-sul");

  const trigger = page.getByRole("button", { name: /menu da conta/i });
  await trigger.click();
  await expect(page.getByText(/^Contexto atual: /)).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Sair da conta" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();

  await page.getByRole("link", { name: "Agenda" }).hover();
  await expect(page.getByText("Agenda", { exact: true })).toBeVisible();
});

test("selects the most specific Organization route on expanded viewports", async ({
  authApi,
  page,
}) => {
  authApi.setSession(e2eAuthSession);
  const consoleErrors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") {
      consoleErrors.push(message.text());
    }
  });

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/organizations/arena-sul/calendar/configuration");

  const organizationNavigation = page.getByRole("navigation", {
    name: "Navegação da organização",
  });

  await expect(organizationNavigation).toBeVisible();
  await expect(
    organizationNavigation.getByRole("link", { name: "Disponibilidade" }),
  ).toHaveAttribute("aria-current", "page");
  await expect(
    organizationNavigation.getByRole("link", { name: "Agenda" }),
  ).not.toHaveAttribute("aria-current");
  expect(consoleErrors).toEqual([]);
});
