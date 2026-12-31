import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.getByRole("status", { name: "Loading portfolio" }).waitFor({ state: "detached" });
});

test("small screens have no horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });

  const dimensions = await page.evaluate(() => ({
    clientWidth: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }));

  expect(dimensions.scrollWidth).toBe(dimensions.clientWidth);
});

test("skill highlights stay fully visible on tablet and mobile", async ({ page }) => {
  for (const viewport of [{ width: 1024, height: 768 }, { width: 390, height: 844 }]) {
    await page.setViewportSize(viewport);
    const chips = page.locator("#skills [data-skill-highlight]");
    const count = await chips.count();
    expect(count).toBe(7);

    for (let index = 0; index < count; index += 1) {
      const box = await chips.nth(index).boundingBox();
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(viewport.width);
    }
  }
});

test("mobile navigation opens from an accessible menu button", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => scrollTo(0, 1000));

  const menuButton = page.locator('button[aria-controls="primary-navigation"]');
  await expect(menuButton).toBeVisible();
  await expect(menuButton).toHaveAttribute("aria-expanded", "false");
  await menuButton.click();
  await expect(menuButton).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByRole("link", { name: "Projects" })).toBeVisible();
});

test("project actions never use placeholder hash links", async ({ page }) => {
  await expect(page.locator('#projects a[href="#"]')).toHaveCount(0);
});

test("back to top only appears after scrolling", async ({ page }) => {
  const button = page.getByRole("link", { name: "Back to top" });
  await expect(button).toBeHidden();

  await page.evaluate(() => scrollTo(0, 700));
  await expect(button).toBeVisible();
});

test("saved dark palette and theme switch work in the hero", async ({ page }) => {
  await page.evaluate(() => localStorage.setItem("theme", "light"));
  await page.reload();
  await page.getByRole("status", { name: "Loading portfolio" }).waitFor({ state: "detached" });

  const toggle = page.getByRole("switch", { name: "Dark mode" });
  await expect(page.locator("body")).toHaveClass("light");
  await expect(toggle).toBeChecked();

  await toggle.focus();
  await page.keyboard.press("Space");
  await expect(toggle).not.toBeChecked();
  await expect(page.locator("body")).not.toHaveClass("light");
});

test("journey cards stay inside their container on tablet", async ({ page }) => {
  for (const width of [769, 820]) {
    await page.setViewportSize({ width, height: 1100 });
    const boxes = await page.locator("#journey .container").evaluate((container) => {
      const outer = container.getBoundingClientRect();
      return [...container.querySelectorAll('[class*="experience-card"]')].map((card) => {
        const box = card.getBoundingClientRect();
        return { left: box.left - outer.left, right: outer.right - box.right };
      });
    });

    expect(boxes).toHaveLength(2);
    for (const box of boxes) {
      expect(box.left).toBeGreaterThanOrEqual(0);
      expect(box.right).toBeGreaterThanOrEqual(0);
    }
  }
});

test("the hero capybara hops and shows a heart when clicked", async ({ page }) => {
  const capybara = page.locator("#hero button").filter({ has: page.locator('[class*="capybara"]') });

  // It is always walking, so click through the DOM instead of waiting for it to stand still.
  await capybara.dispatchEvent("click");
  await expect(capybara.locator('[class*="heart"]')).toHaveCount(1);
  await expect(capybara.locator('[class*="hop"]')).toHaveCount(1);
});

test("reduced motion keeps the hero static and the theme switch working", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await page.getByRole("status", { name: "Loading portfolio" }).waitFor({ state: "detached" });

  const running = await page.locator("#hero").evaluate((hero) =>
    hero.getAnimations({ subtree: true })
      .filter((item) => item instanceof CSSAnimation && item.playState === "running").length);
  expect(running).toBe(0);

  const toggle = page.getByRole("switch", { name: "Dark mode" });
  await toggle.focus();
  await page.keyboard.press("Space");
  await expect(page.locator("body")).toHaveClass("light");
});
