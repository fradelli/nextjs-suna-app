import { expect, test } from "@playwright/test";

const representativeViewports = [
  { width: 320, height: 720 },
  { width: 390, height: 844 },
  { width: 768, height: 900 },
  { width: 1440, height: 900 },
] as const;

test("publishes the active variant and accessible shared brand link", async ({
  page,
}) => {
  await page.goto("/");

  await expect(page.locator("html")).toHaveAttribute(
    "data-brand-variant",
    "default",
  );
  await expect(page.getByRole("link", { name: "Suna — início" })).toHaveCount(
    1,
  );
  await expect(page.locator("[data-brand-link] [data-brand-mark]")).toHaveCount(
    1,
  );
  await expect(page.locator("[data-brand-link] [data-brand-name]")).toHaveCount(
    0,
  );
});

for (const viewport of representativeViewports) {
  test(`renders the approved header mark without effects at ${viewport.width}px`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");

    const link = page.getByRole("link", { name: "Suna — início" });
    const mark = link.locator("[data-brand-mark]");
    const solid = mark.locator('image[href="/brand/suna-symbol.png"]');
    const vivid = mark.locator('image[href="/brand/suna-symbol-vivid.png"]');
    await expect(solid).toHaveCSS("opacity", "1");
    await expect(vivid).toHaveCSS("opacity", "0");
    await expect(mark).toHaveCSS("filter", "none");
    await expect(mark).toHaveCSS("box-shadow", "none");
    await expect(link.locator("[data-brand-name]")).toHaveCount(0);
    if (viewport.width === 1440) {
      const transitionSeconds = () =>
        vivid.evaluate((image) =>
          Number.parseFloat(getComputedStyle(image).transitionDuration),
        );
      await expect.poll(transitionSeconds).toBeGreaterThan(0.001);
      await link.hover({ position: { x: 5, y: 1 } });
      await expect(vivid).toHaveCSS("opacity", "0");
      await mark.hover();
      await expect(solid).toHaveCSS("opacity", "0");
      await expect(vivid).toHaveCSS("opacity", "1");
      await expect(mark).toHaveCSS("filter", "none");
      await page.mouse.move(0, viewport.height - 1);
      await link.focus();
      await expect(solid).toHaveCSS("opacity", "1");
      await expect(vivid).toHaveCSS("opacity", "0");

      await page.emulateMedia({ reducedMotion: "reduce" });
      await mark.hover();
      await expect(vivid).toHaveCSS("opacity", "1");
      await expect.poll(transitionSeconds).toBeLessThanOrEqual(0.001);
    }
    expect(
      await page.locator("html").evaluate((element) => element.scrollWidth),
    ).toBeLessThanOrEqual(viewport.width);
  });
}

test("renders the gallery and propagates fixture theme tokens", async ({
  page,
}) => {
  await page.goto("/prototypes/brand");

  await expect(
    page.getByRole("heading", { level: 1, name: "Galeria da marca Suna" }),
  ).toBeVisible();

  const defaultVariant = page.locator('[data-brand-gallery-variant="default"]');
  const fixtureVariant = page.locator(
    '[data-brand-gallery-variant="celebration-fixture"]',
  );

  await expect(defaultVariant).toHaveCount(1);
  await expect(fixtureVariant).toHaveCount(1);

  const defaultBrandColor = await defaultVariant.evaluate((element) =>
    getComputedStyle(element).getPropertyValue("--sandicts-brand"),
  );
  const fixtureBrandColor = await fixtureVariant.evaluate((element) =>
    getComputedStyle(element).getPropertyValue("--sandicts-brand"),
  );

  expect(defaultBrandColor).toBeTruthy();
  expect(fixtureBrandColor).toBeTruthy();
  expect(fixtureBrandColor).not.toBe(defaultBrandColor);

  const [darkSurfaceColor, lightSurfaceColor] = await Promise.all([
    defaultVariant
      .locator('[data-brand-gallery-surface="flat-dark"]')
      .evaluate((element) => {
        const lockup = element.querySelector("[data-brand-lockup]");

        return lockup
          ? getComputedStyle(lockup).getPropertyValue("--sandicts-brand")
          : "";
      }),
    defaultVariant
      .locator('[data-brand-gallery-surface="flat-light"]')
      .evaluate((element) => {
        const lockup = element.querySelector("[data-brand-lockup]");

        return lockup
          ? getComputedStyle(lockup).getPropertyValue("--sandicts-brand")
          : "";
      }),
  ]);

  expect(darkSurfaceColor).not.toBe(lightSurfaceColor);
  await expect(
    page.locator('[data-brand-mark] image[href="/brand/suna-symbol.png"]'),
  ).not.toHaveCount(0);
});

for (const viewport of representativeViewports) {
  test(`keeps the brand gallery stable at ${viewport.width}x${viewport.height}`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto("/prototypes/brand");

    const layoutMetrics = await page.locator("html").evaluate((element) => ({
      clientWidth: element.clientWidth,
      scrollWidth: element.scrollWidth,
    }));

    expect(layoutMetrics.scrollWidth).toBeLessThanOrEqual(
      layoutMetrics.clientWidth,
    );
    await expect(
      page.locator('[data-brand-mark] image[href="/brand/suna-symbol.png"]'),
    ).not.toHaveCount(0);
  });
}

test("serves the canonical Suna mark and icon assets", async ({ request }) => {
  const [markResponse, iconResponse] = await Promise.all([
    request.get("/brand/suna-symbol.png"),
    request.get("/icon.png"),
  ]);

  expect(markResponse.ok()).toBe(true);
  expect(iconResponse.ok()).toBe(true);

  expect(markResponse.headers()["content-type"]).toContain("image/png");
  expect(iconResponse.headers()["content-type"]).toContain("image/png");
  expect((await markResponse.body()).byteLength).toBeGreaterThan(0);
  expect((await iconResponse.body()).byteLength).toBeGreaterThan(0);
});
