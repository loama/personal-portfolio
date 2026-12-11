import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("portfolio_analytics", "declined"));
  await page.route(/spotify/, (route) => route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>embed</title>" }));
});

async function skipGate(page) {
  await expect(page.locator(".v3-gate[open]")).toBeAttached();
  await page.keyboard.press("Escape");
  await expect(page.locator(".v3-gate")).toBeHidden();
}

for (const copy of [
  { locale: "en", enter: "Enter", story: "The story", pause: "Pause Parachute", write: "Write to me" },
  { locale: "es", enter: "Entrar", story: "La historia", pause: "Pausar Parachute", write: "Escríbeme" },
]) {
  test(`the ${copy.locale} poster version opens with the gate and starts Parachute on enter`, async ({ page }) => {
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    const response = await page.goto(`/${copy.locale}/v3`);
    expect(response?.status()).toBe(200);
    const gate = page.locator(".v3-gate");
    await expect(page.locator(".v3-gate[open]")).toBeAttached();
    await page.getByRole("button", { name: copy.enter, exact: true }).click();
    await expect(gate).toBeHidden();
    await expect(page.locator(".soundtrack iframe")).toBeAttached();

    await page.evaluate(() => {
      const source = document.querySelector(".soundtrack iframe").contentWindow;
      window.dispatchEvent(new MessageEvent("message", { origin: "https://open.spotify.com", source, data: { type: "ready" } }));
      window.dispatchEvent(new MessageEvent("message", { origin: "https://open.spotify.com", source, data: { type: "playback_update", payload: { isPaused: false } } }));
    });
    await expect(page.getByRole("button", { name: copy.pause })).toBeVisible();

    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Eduardo López");
    await expect(page.getByRole("heading", { level: 2, name: copy.story, exact: true })).toBeAttached();
    for (const company of ["Supervisor", "Nixtla", "amiloz", "Betterfin", "Zeel", "Eiya", "Rappi", "Centraal"]) {
      await expect(page.getByRole("heading", { level: 3, name: new RegExp(`^${company}`) })).toBeAttached();
    }
    await expect(page.getByRole("link", { name: new RegExp(copy.write) })).toHaveAttribute("href", "mailto:hello@eduardo-lopez.com");
    await expect(page.locator("#contact").getByRole("link", { name: "llms.txt" })).toHaveAttribute("href", "/llms.txt");
    for (const href of await page.locator(".v3-chapters a").evaluateAll((links) => links.map((link) => link.getAttribute("href")))) {
      await expect(page.locator(href)).toBeAttached();
    }
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://eduardo-lopez.com/${copy.locale}/v3`);
    const data = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
    expect(data.mainEntity).toMatchObject({ "@type": "Person", name: "Eduardo López" });
    expect(errors).toEqual([]);
  });
}

test("the gate shows once per visit and Escape enters without sound", async ({ page }) => {
  await page.goto("/en/v3");
  await skipGate(page);
  await expect(page.locator(".soundtrack iframe")).toHaveCount(0);
  await page.reload();
  await expect(page.locator(".v3-gate")).toBeHidden();
  await expect(page.getByRole("button", { name: "Play Parachute by Paul Kalkbrenner" })).toBeVisible();
});

test("the listen button starts the soundtrack", async ({ page }) => {
  await page.goto("/en/v3");
  await skipGate(page);
  await page.getByRole("button", { name: "Listen" }).first().click();
  await expect(page.locator(".soundtrack iframe")).toBeAttached();
});

test("the phone menu closes on navigation", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/es/v3");
  await skipGate(page);
  await page.getByRole("button", { name: "Menú", exact: true }).click();
  const menu = page.locator("#v3-menu");
  await expect(menu).toBeVisible();
  await menu.getByRole("link", { name: /Supervisor/ }).click();
  await expect(menu).toBeHidden();
  await expect(page).toHaveURL(/\/es\/v3#supervisor$/);
});

for (const path of ["/en/v3", "/es/v3"]) {
  test(`${path} meets automated accessibility checks`, async ({ page }) => {
    test.setTimeout(60000);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    await skipGate(page);
    const reel = page.locator("#experience-rappi .v3-reel");
    await reel.scrollIntoViewIfNeeded();
    const [frame, shown] = await Promise.all([reel.boundingBox(), reel.locator("span").last().boundingBox()]);
    expect(Math.abs(shown.y - frame.y)).toBeLessThan(2);
    const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
    expect(result.violations, JSON.stringify(result.violations.map((item) => ({ id: item.id, nodes: item.nodes.map((node) => node.target) })))).toEqual([]);
  });
}

test("the poster version reads without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/en/v3");
  await expect(page.locator(".v3-gate")).toBeHidden();
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator("#experience-amiloz")).toContainText("USD 3.5");
  await context.close();
});
