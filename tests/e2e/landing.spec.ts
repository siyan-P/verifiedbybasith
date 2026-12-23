import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const widths = [320, 375, 390, 430, 480, 540, 767, 768, 900, 1024, 1280, 1440, 1600, 1920];

for (const width of widths) {
  test(`landing layout at ${width}px`, async ({ page }, testInfo) => {
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("console", message => {
      if (message.type() === "error") errors.push(`${message.text()} (${message.location().url})`);
    });
    await page.setViewportSize({ width, height: width < 768 ? 844 : 900 });
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    const hero = page.locator(".hero-media img");
    await expect.poll(() => hero.evaluate(image => (image as HTMLImageElement).currentSrc)).toContain(width < 768 ? "hero-mobile.webp" : "hero-desktop.webp");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow).toBe(false);
    const canvas = page.locator(".hotspot-canvas");
    const wheelPin = canvas.getByRole("button", { name: "Wheel" });
    const bounds = await canvas.boundingBox();
    const pin = await wheelPin.boundingBox();
    expect(bounds && pin).toBeTruthy();
    if (bounds && pin) {
      expect(pin.width).toBeGreaterThanOrEqual(44);
      expect((pin.x + pin.width / 2 - bounds.x) / bounds.width).toBeCloseTo(0.80, 2);
      expect((pin.y + pin.height / 2 - bounds.y) / bounds.height).toBeCloseTo(0.65, 2);
    }

    for (const img of await page.locator("main img:visible").all()) {
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate(image => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    }

    const invalidAnchors = await page.locator('a[href*="#"]').evaluateAll(links => links
      .map(link => (link as HTMLAnchorElement).hash)
      .filter(hash => !document.getElementById(hash.slice(1))));
    expect(invalidAnchors).toEqual([]);
    expect(errors).toEqual([]);
    if (width === 390 || width === 1440) {
      await page.evaluate(() => document.fonts.ready);
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      await page.screenshot({ path: testInfo.outputPath(`landing-${width}.png`), fullPage: true });
    }
  });
}

test("desktop links and keyboard skip link reach their sections", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Our Standard" }).click();
  await expect(page).toHaveURL(/#standard$/);
  await expect(page.getByRole("heading", { name: "Confidence in every detail." })).toBeInViewport();
  await expect(page.getByRole("link", { name: "Our Standard" }).first()).toHaveAttribute("aria-current", "location");
});

test("scroll reveals play once when content first enters the viewport", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const heading = page.getByRole("heading", { name: "Automotive lifestyle." });
  await expect(heading).not.toBeInViewport();
  await expect(heading).toHaveCSS("opacity", "1");
  await expect(page.locator("main")).toHaveAttribute("data-reveal-ready", "");
  await heading.scrollIntoViewIfNeeded();
  await expect(heading).toHaveAttribute("data-revealed", "");
  await expect(heading).toHaveCSS("opacity", "1");

  await page.getByRole("heading", { level: 1 }).scrollIntoViewIfNeeded();
  await heading.scrollIntoViewIfNeeded();
  await expect(heading).toHaveCSS("opacity", "1");
});

test("reduced motion keeps the hero and scrolled content static", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const hero = page.getByRole("heading", { level: 1 });
  await expect(hero).toHaveCSS("animation-name", "none");
  await expect(hero).toHaveCSS("opacity", "1");

  const heading = page.getByRole("heading", { name: "The finer details." });
  await heading.scrollIntoViewIfNeeded();
  await expect(heading).toBeInViewport();
  await expect(heading).toHaveCSS("animation-name", "none");
  await expect(heading).toHaveCSS("opacity", "1");
  await expect(page.locator(".verification-visual")).toBeHidden();
  await expect(page.locator(".journey-progress")).toBeHidden();
});

test("desktop chapters track forward and reverse scrolling and fall back after resize", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const chapters = page.locator("[data-verification-chapter]");
  const activeFrame = page.locator('[data-verification-frame][data-active="true"]');
  const goToChapter = async (index: number) => {
    await chapters.nth(index).evaluate(chapter => {
      const bounds = chapter.getBoundingClientRect();
      window.scrollTo({ top: window.scrollY + bounds.top + bounds.height / 2 - window.innerHeight * 0.52, behavior: "instant" });
    });
    await expect(chapters.nth(index)).toHaveAttribute("data-active", "true");
    await expect(activeFrame).toHaveCount(1);
  };
  await expect(page.locator(".verification-visual")).toHaveCSS("position", "sticky");
  await goToChapter(3);
  await goToChapter(1);
  await page.setViewportSize({ width: 820, height: 1180 });
  await expect(page.locator(".verification-visual")).toBeHidden();
  await expect(page.locator(".verification-inline").first()).toBeVisible();
  await page.setViewportSize({ width: 1440, height: 900 });
  await goToChapter(2);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".verification-visual")).toBeHidden();
  await expect(page.locator(".scene-foreground")).toHaveCSS("transform", "none");
});

test("journey progress and the hero layers respond to scroll", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const scene = page.locator("[data-cinematic-scene]");
  await scene.scrollIntoViewIfNeeded();
  await expect(page.locator(".scene-foreground")).not.toHaveCSS("transform", "none");
  const journey = page.locator("[data-journey]");
  await journey.scrollIntoViewIfNeeded();
  await expect(journey).toHaveAttribute("data-journey-ready", "");
  await expect(journey.locator(".journey-progress")).toBeVisible();
});

test("static copy, chapters and category controls work without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator(".verification-inline")).toHaveCount(4);
    await expect(page.locator(".verification-inline").last()).toBeVisible();
    await page.getByText("Premium Electric", { exact: true }).first().click();
    await expect(page.getByRole("heading", { name: "Premium Electric" })).toBeVisible();
    await expect(page.locator(".hotspot-fallback dt")).toHaveText(["Exterior", "Wheel", "Lighting", "Interior"]);
  } finally {
    await context.close();
  }
});

test("hotspot and text buttons stay synchronized with keyboard interaction", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto("/");
  const panel = page.locator("#craftsmanship-detail");
  const height = await panel.evaluate(element => element.clientHeight);
  const image = page.getByRole("group", { name: "Vehicle detail hotspots" });
  const text = page.getByRole("group", { name: "Explore vehicle details" });
  const pin = image.getByRole("button", { name: "Lighting" });
  await pin.focus();
  await pin.press("Enter");
  await expect(pin).toBeFocused();
  await expect(text.getByRole("button", { name: "Lighting" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#craftsmanship-detail-heading")).toHaveText("Lighting");
  const interior = text.getByRole("button", { name: "Interior" });
  await interior.focus();
  await interior.press("Space");
  await expect(image.getByRole("button", { name: "Interior" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#craftsmanship-detail-heading")).toHaveText("Interior");
  await expect.poll(() => panel.evaluate(element => element.clientHeight)).toBe(height);
});

test.describe("touch controls", () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });

  test("hotspot selection survives rotation and a missing scene asset", async ({ page }) => {
    await page.route("**/images/experience/phase01-1/hero-background.webp", route => route.abort());
    await page.goto("/");
    const hero = page.locator(".hero-media img");
    await expect.poll(() => hero.evaluate(image => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    await page.getByRole("group", { name: "Vehicle detail hotspots" }).getByRole("button", { name: "Wheel" }).tap();
    await expect(page.locator("#craftsmanship-detail-heading")).toHaveText("Wheel");
    await page.setViewportSize({ width: 844, height: 390 });
    await expect(page.locator("#craftsmanship-detail-heading")).toHaveText("Wheel");
    await expect(page.getByRole("group", { name: "Explore vehicle details" }).getByRole("button", { name: "Wheel" })).toHaveAttribute("aria-pressed", "true");
  });

  test("mobile starts the scroll runtime near the journey", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");
    await page.getByRole("heading", { name: "A name behind every detail." }).scrollIntoViewIfNeeded();
    const journey = page.locator("[data-journey]");
    await expect(journey).not.toHaveAttribute("data-journey-ready", "");
    await journey.scrollIntoViewIfNeeded();
    await expect(journey).toHaveAttribute("data-journey-ready", "");
    await expect(journey.locator(".journey-progress")).toBeVisible();
  });
});

test("mobile menu loops focus, restores it on Escape and follows anchors", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Open menu" });
  await trigger.focus();
  await trigger.press("Enter");
  const menu = page.getByRole("dialog", { name: "Navigation menu" });
  const close = menu.getByRole("button", { name: "Close menu" });
  await expect(close).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(menu.getByRole("link", { name: "Contact" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(trigger).toBeFocused();
  await trigger.click();
  await menu.getByRole("link", { name: "Gallery" }).click();
  await expect(page).toHaveURL(/#gallery$/);
  await expect(menu).toBeHidden();
  await expect(page.locator("#gallery")).toBeFocused();
});

test("FAQ and gallery are keyboard accessible", async ({ page }) => {
  await page.goto("/");
  const question = page.getByText("Can I arrange a vehicle viewing?", { exact: true });
  await question.focus();
  await question.press("Enter");
  await expect(page.getByText("Contact the team to discuss availability.")).toBeVisible();
  const tile = page.getByRole("button", { name: /Enlarge image: Cognac/ });
  await tile.focus();
  await tile.press("Enter");
  const lightbox = page.getByRole("dialog", { name: "Gallery image viewer" });
  const close = lightbox.getByRole("button", { name: "Close image viewer" });
  await expect(close).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(lightbox.getByRole("button", { name: "Next image" })).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(lightbox.getByRole("img", { name: /Dark alloy wheel/ })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(lightbox).toBeHidden();
  await expect(tile).toBeFocused();
});

test("category prefill survives provider failure and clears only after acceptance", async ({ page }) => {
  await page.goto("/");
  const category = page.getByRole("radio", { name: "Luxury Sedans" });
  await category.focus();
  await category.press("ArrowRight");
  await expect(page.getByRole("radio", { name: "Premium SUVs" })).toBeChecked();
  await page.getByRole("link", { name: "Enquire about Premium SUVs" }).click();
  const form = page.getByRole("form", { name: "Vehicle enquiry" });
  await expect(page).toHaveURL(/#contact$/);
  await expect(form.getByLabel("Category (optional)")).toHaveValue("premium-suv");
  await form.getByLabel("Full name").fill("Sample Driver");
  await form.getByLabel("Mobile number").fill("+919876543210");
  await form.getByRole("checkbox").check();
  let attempts = 0;
  await page.route("**/api/enquiries", async route => {
    expect(route.request().postDataJSON()).toMatchObject({ intent: "buy", category: "premium-suv", consent: true });
    attempts++;
    await route.fulfill(attempts === 1
      ? { status: 503, json: { success: false, message: "Please try again." } }
      : { json: { success: true, referenceId: "mock-provider-reference" } });
  });
  const submit = form.getByRole("button", { name: "Submit enquiry" });
  await submit.click();
  await expect(form.getByRole("status")).toHaveText("Please try again.");
  await expect(form.getByLabel("Full name")).toHaveValue("Sample Driver");
  await submit.click();
  await expect(form.getByRole("status")).toHaveText("Thank you. Your enquiry has been received.");
  await expect(form.getByLabel("Full name")).toHaveValue("");
  expect(attempts).toBe(2);
});

test("axe checks desktop, mobile, menu and gallery", async ({ page }) => {
  async function check() {
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(result.violations).toEqual([]);
  }

  await page.goto("/");
  await check();
  await page.setViewportSize({ width: 390, height: 844 });
  await check();
  await page.getByRole("button", { name: "Open menu" }).click();
  await check();
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: /Enlarge image: Cognac/ }).click();
  await check();
});
