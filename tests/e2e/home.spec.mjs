import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("portfolio_analytics", "declined"));
});

test("the root and old landing links open the home page", async ({ page }) => {
  for (const [source, destination] of [["/", "/en"], ["/about", "/en"], ["/projects2", "/en#work"], ["/speaking", "/en#contact"]]) {
    await page.goto(source);
    await expect(page).toHaveURL(destination);
  }
});

for (const copy of [
  { locale: "en", work: "Now building", path: ["First products", "Founding", "Building with AI"], more: "More about this work at Nixtla", play: "Play Parachute by Paul Kalkbrenner", menu: "Menu" },
  { locale: "es", work: "Construyendo", path: ["Primeros productos", "Fundar", "Construir con IA"], more: "Más sobre este trabajo en Nixtla", play: "Escuchar Parachute de Paul Kalkbrenner", menu: "Menú" },
]) {
  test(`the ${copy.locale} home page presents the full career record`, async ({ page }) => {
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    const response = await page.goto(`/${copy.locale}`);
    expect(response?.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang", copy.locale);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Eduardo López");
    await expect(page.getByRole("heading", { level: 2, name: copy.work, exact: true })).toBeVisible();
    for (const name of copy.path) await expect(page.getByRole("heading", { level: 3, name, exact: true })).toBeAttached();
    for (const company of ["Supervisor", "Nixtla", "amiloz", "Betterfin", "Zeel", "Eiya", "Rappi", "Centraal"]) {
      await expect(page.getByRole("heading", { level: 4, name: company, exact: true })).toBeAttached();
    }
    await expect(page.locator("#work").getByRole("link", { name: /Supervisor$/ }).first()).toHaveAttribute("href", "https://trysupervisor.com");
    await expect(page.locator("#work").getByRole("link", { name: /Constructor$/ }).first()).toHaveAttribute("href", "https://useconstructor.com");
    await expect(page.locator("#work").getByRole("link", { name: /Live Transit$/ }).first()).toHaveAttribute("href", "https://livetransit.vercel.app");
    const nixtla = page.locator("#experience-nixtla");
    await nixtla.locator("summary").filter({ hasText: copy.more }).click();
    await expect(nixtla.getByRole("link", { name: /fix|rutas/i }).first()).toHaveAttribute("href", "https://github.com/Nixtla/nixtla/pull/855");
    await expect(page.getByRole("link", { name: copy.locale === "es" ? "Descargar CV" : "Download CV" })).toHaveAttribute("href", `/resume/eduardo-lopez-founder-${copy.locale}.pdf`);
    await expect(page.locator("#agents").getByRole("link", { name: "llms.txt" })).toHaveAttribute("href", "/llms.txt");
    await expect(page.locator("#contact").getByRole("link", { name: "hello@eduardo-lopez.com" })).toHaveAttribute("href", "mailto:hello@eduardo-lopez.com");
    await expect(page.getByRole("button", { name: copy.play })).toBeVisible();
    const data = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
    expect(data.mainEntity).toMatchObject({ "@type": "Person", name: "Eduardo López", sameAs: expect.arrayContaining(["https://github.com/loama"]) });
    await expect(page.locator('link[rel="alternate"][type="application/json"]')).toHaveAttribute("href", `https://eduardo-lopez.com/resume/eduardo-lopez-founder-${copy.locale}.json`);
    expect(errors).toEqual([]);
  });

  test(`the ${copy.locale} phone menu opens and closes on navigation`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/${copy.locale}`);
    await page.getByRole("button", { name: copy.menu, exact: true }).click();
    const menu = page.locator("#home-menu");
    await expect(menu).toBeVisible();
    await menu.getByRole("link").nth(1).click();
    await expect(menu).toBeHidden();
    await expect(page).toHaveURL(new RegExp(`/${copy.locale}#path$`));
  });
}

test("the soundtrack loads only after the visitor asks for it", async ({ page }) => {
  const spotify = [];
  page.on("request", (request) => { if (/spotify/.test(request.url())) spotify.push(request.url()); });
  await page.route(/spotify/, (route) => route.abort());
  await page.goto("/en");
  await page.waitForLoadState("networkidle");
  expect(spotify).toEqual([]);
  await page.getByRole("button", { name: "Play Parachute by Paul Kalkbrenner" }).click();
  await expect(page.getByRole("region", { name: "Soundtrack" })).toBeVisible();
  await expect.poll(() => spotify.length).toBeGreaterThan(0);
  await expect(page.getByRole("link", { name: /Open in Spotify/ })).toHaveAttribute("href", "https://open.spotify.com/track/3NgAAoUZPkxL5mpvUI7Rl5");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("region", { name: "Soundtrack" })).toBeHidden();
});

test("the soundtrack follows playback messages from the Spotify embed only", async ({ page }) => {
  await page.route(/spotify/, (route) => route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>embed</title>" }));
  await page.goto("/en");
  await page.getByRole("button", { name: "Play Parachute by Paul Kalkbrenner" }).click();
  await expect(page.locator(".soundtrack iframe")).toBeAttached();
  const send = (origin, data, fromFrame = true) => page.evaluate(([origin, data, fromFrame]) => {
    const source = fromFrame ? document.querySelector(".soundtrack iframe").contentWindow : window;
    window.dispatchEvent(new MessageEvent("message", { origin, source, data }));
  }, [origin, data, fromFrame]);
  const playing = () => page.evaluate(() => document.documentElement.dataset.soundtrack ?? null);
  const playingUpdate = { type: "playback_update", payload: { isPaused: false } };

  await send("https://example.com", playingUpdate);
  await send("https://open.spotify.com", playingUpdate, false);
  expect(await playing()).toBeNull();

  await send("https://open.spotify.com", { type: "ready" });
  await send("https://open.spotify.com", playingUpdate);
  await expect.poll(playing).toBe("playing");
  await expect(page.getByRole("button", { name: "Pause Parachute" })).toBeVisible();

  await send("https://open.spotify.com", { type: "playback_update", payload: { isPaused: true } });
  await expect.poll(playing).toBeNull();
});
