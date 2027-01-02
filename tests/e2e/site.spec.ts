import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const routes = [
  "/",
  "/product-and-services/",
  "/bulk-chemical/",
  "/speciality-chemical/",
  "/cleaning-and-disinfection-services/",
  "/product-list/",
  "/logistics-and-warehouse/",
  "/references/",
];
for (const path of routes) {
  test(`static route ${path}`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    expect((await page.goto(path))?.status()).toBe(200);
    const heading = await page.locator("h1").innerText();
    // Firefox exposes the server's 304 response on cache revalidation.
    const refresh = await page.reload();
    expect([200, 304]).toContain(refresh?.status());
    expect(new URL(page.url()).pathname).toBe(path);
    await expect(page.locator("h1")).toHaveText(heading);
    await expect(page.locator("h1")).toHaveCount(1);
    // The owner's personal name is retained in the management list.
    const content = await page.locator("body").innerText();
    await expect(page.locator("dialog[open], form")).toHaveCount(0);
    await expect(
      page.locator("button, a").filter({ hasText: /quote|enquire/i }),
    ).toHaveCount(0);
    expect(content).not.toMatch(
      /seham|munshi|pending approval|await confirmation/i,
    );
    expect(await page.title()).toContain("Apex Meridian Co. Ltd");
    expect(await page.locator("head").innerHTML()).not.toMatch(/seham|munshi/i);
    await expect(page.locator("meta[name=robots]")).toHaveAttribute(
      "content",
      /noindex/,
    );
    for (const width of [320, 375, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 850 });
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
        `${path} at ${width}`,
      ).toBeLessThanOrEqual(width);
    }
    for (const image of await page.locator("img").all()) {
      await image.evaluate((el) => {
        const element = el as HTMLImageElement;
        // WebKit can defer below-fold lazy images during scripted scrolling.
        element.loading = "eager";
        element.scrollIntoView({ block: "center", inline: "center" });
      });
      await expect
        .poll(() =>
          image.evaluate((el) => (el as HTMLImageElement).naturalWidth),
        )
        .toBeGreaterThan(0);
    }
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(violations.map((v) => [v.id, v.nodes.map((n) => n.target)])).toEqual(
      [],
    );
    expect(errors).toEqual([]);
  });
}
test("cleaning slides share the same controls and counter", async ({
  page,
}) => {
  await page.goto("/cleaning-and-disinfection-services/");
  const gallery = page.getByRole("group", { name: "Water tank cleaning" });
  await expect(gallery.getByText("1 / 2")).toBeVisible();
  await expect(gallery.getByRole("link")).toHaveCount(0);
  await gallery.getByRole("button", { name: "Next image" }).click();
  await expect(gallery.getByText("2 / 2")).toBeVisible();
  const enlarge = gallery.getByRole("button", { name: "Enlarge diagram" });
  await enlarge.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(enlarge).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(gallery.getByText("1 / 2")).toBeVisible();
  await expect(gallery.getByRole("link")).toHaveCount(0);
});
test("find a product and narrow results without enquiry buttons", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("link", { name: "Find products" }).click();
  const search = page.getByRole("searchbox");
  await search.fill(" caustic SODA ");
  await expect(page.getByText("Original order")).toHaveCount(0);
  const industry = page.getByRole("button", { name: /^Industry:/ });
  await industry.click();
  await page
    .getByRole("button", { name: "Water Treatment Chemicals", exact: true })
    .click();
  await expect(page.locator("details")).toHaveCount(1);
  await expect(industry).toHaveAttribute("aria-expanded", "false");
  await industry.press("ArrowDown");
  await expect(
    page.getByRole("button", {
      name: "Water Treatment Chemicals",
      exact: true,
    }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(industry).toBeFocused();
  await expect(page.locator(".product-item").first()).toContainText(
    /Caustic Soda/i,
  );
  await expect(page.locator(".product-item button")).toHaveCount(0);
  await expect(page.locator(".mobile-actions a")).toHaveCount(2);
  await search.fill("missing product xyz");
  await expect(page.getByText(/No matches/)).toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(page.locator(".product-item")).toHaveCount(650);
});
test("mobile disclosure, product list, back and contact", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await page.getByRole("button", { name: "Menu" }).click();
  await page.getByRole("button", { name: "Product categories" }).click();
  await page.locator("nav").getByRole("link", { name: "Product List" }).click();
  await expect(page).toHaveURL(/product-list\/$/);
  const groups = page.locator("details");
  await expect(groups).toHaveCount(7);
  for (const [i, count] of [50, 116, 95, 261, 6, 23, 99].entries()) {
    const group = groups.nth(i);
    await group.locator("summary").click();
    await expect(group.locator("li")).toHaveCount(count);
    await expect(group.locator("li").first()).toBeVisible();
  }
  await page.getByRole("link", { name: "BACK" }).click();
  await expect(page).toHaveURL(/product-and-services\/$/);
  await page
    .locator("header")
    .getByRole("link", { name: "Contact Us" })
    .click();
  await expect(page.locator("#contact")).toBeInViewport();
});
test("keyboard navigation and image controls", async ({
  page,
  browserName,
}) => {
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Product categories" });
  await toggle.focus();
  await page.keyboard.press("Enter");
  // macOS WebKit uses Option+Tab to include links in keyboard navigation.
  await page.keyboard.press(
    browserName === "webkit" && process.platform === "darwin"
      ? "Alt+Tab"
      : "Tab",
  );
  await expect(
    page.locator("nav").getByRole("link", { name: "Bulk Chemical" }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await page.getByRole("button", { name: "Next image" }).click();
  await expect(
    page.getByAltText("Laboratory pipette and glassware"),
  ).toBeVisible();
});
test("overview links and detail return journeys", async ({ page }) => {
  await page.goto("/product-and-services/");
  for (const path of routes.slice(2, 6)) {
    await page.locator(`main a[href="${path}"]`).click();
    await expect(page).toHaveURL(`http://127.0.0.1:4173${path}`);
    await page.getByRole("link", { name: "BACK" }).click();
    await expect(page).toHaveURL(/product-and-services\/$/);
  }
});
test("review content, logo strip and references", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await expect(page.locator(".leadership dt")).toHaveCount(4);
  await expect(page.locator("main")).toContainText("Gaznafer Ali Khan");
  await expect(page.locator("main")).toContainText("Sahal Gaznafer Khan");
  await expect(page.locator("main")).toContainText("specialized warehouses");
  const strip = page.getByRole("list", { name: "Our clients" });
  await expect(strip.locator("img")).toHaveCount(19);
  await strip.getByRole("button", { name: "Gulfmaid" }).click();
  await expect(page.getByRole("dialog", { name: "Gulfmaid" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  const carousel = page.getByRole("region", {
    name: "Client logo carousel",
  });
  await expect(carousel).toBeVisible();
  await expect(
    page.getByRole("button", { name: /Previous clients|Next clients/ }),
  ).toHaveCount(0);
  await expect(page.locator("footer a[href^='tel:']")).toHaveCount(3);
  await expect(page.locator("footer")).toContainText(
    "info@apexmeridian.com (proposed)",
  );
  await expect(page.locator("a[href^='mailto:']")).toHaveCount(0);
  await page.locator('footer a[href="/references/"]').click();
  await expect(page.locator("main li img")).toHaveCount(19);
  await page.getByRole("button", { name: "NOMAC" }).press("Enter");
  await expect(page.getByRole("dialog", { name: "NOMAC" })).toBeVisible();
  await page.getByRole("button", { name: "Close client details" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
});
test("desktop dropdown, primary and footer navigation", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Primary" });
  await nav.getByRole("link", { name: "Product & Services" }).hover();
  await expect(
    nav.getByRole("link", { name: "Speciality Chemical" }),
  ).toBeVisible();
  for (const selector of ["nav", "footer"]) {
    const paths = await page
      .locator(`${selector} a[href^="/"]`)
      .evaluateAll((links) => links.map((link) => link.getAttribute("href")));
    expect(paths).toEqual(
      selector === "nav"
        ? routes
        : [routes[0], routes[1], routes[6], routes[7]],
    );
  }
  await nav.getByRole("link", { name: "Logistics & Warehouse" }).click();
  await expect(page.locator("main")).toContainText("70 percent");
  await expect(page.locator("main img[src*='logist']")).toHaveCount(3);
  await page.getByRole("button", { name: "Next image" }).click();
  await expect(
    page.getByAltText("Trucks lined up for transport"),
  ).toBeVisible();
});
test("client carousel loops automatically and respects pause controls", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto("/");
  const carousel = page.getByRole("region", {
    name: "Client logo carousel",
  });
  await carousel.scrollIntoViewIfNeeded();
  await expect(
    page.getByRole("button", { name: /Previous clients|Next clients/ }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: /Pause|Play client carousel/ }),
  ).toHaveCount(0);
  await expect
    .poll(() => carousel.evaluate((row) => row.scrollLeft), { timeout: 5000 })
    .toBeGreaterThan(2);
  await carousel.hover();
  await page.waitForTimeout(120);
  const hoveredAt = await carousel.evaluate((row) => row.scrollLeft);
  await page.waitForTimeout(350);
  expect(
    Math.abs((await carousel.evaluate((row) => row.scrollLeft)) - hoveredAt),
  ).toBeLessThan(0.5);
  await page.mouse.move(0, 0);
  await expect
    .poll(() => carousel.evaluate((row) => row.scrollLeft))
    .toBeGreaterThan(hoveredAt + 2);
  await carousel.focus();
  await page.waitForTimeout(120);
  const focusedAt = await carousel.evaluate((row) => row.scrollLeft);
  await page.waitForTimeout(350);
  expect(
    Math.abs((await carousel.evaluate((row) => row.scrollLeft)) - focusedAt),
  ).toBeLessThan(0.5);
  await carousel.evaluate((el) => (el as HTMLElement).blur());
  await expect
    .poll(() => carousel.evaluate((row) => row.scrollLeft))
    .toBeGreaterThan(focusedAt + 2);
  await carousel.press("Space");
  await expect(carousel).toHaveAccessibleDescription(/^Paused/);
  await carousel.blur();
  await page.mouse.move(0, 0);
  await page.waitForTimeout(120);
  const userPausedAt = await carousel.evaluate((row) => row.scrollLeft);
  await page.waitForTimeout(350);
  expect(
    Math.abs((await carousel.evaluate((row) => row.scrollLeft)) - userPausedAt),
  ).toBeLessThan(0.5);
  await carousel.press("Space");
  await carousel.blur();
  await page.mouse.move(0, 0);
  await expect
    .poll(() => carousel.evaluate((row) => row.scrollLeft))
    .toBeGreaterThan(userPausedAt + 2);
});
test("navbar, footer and contact links have no underline on hover", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const path of ["/", "/product-and-services/", "/references/"]) {
    await page.goto(path);
    const links = [
      page.locator('header a[href="#contact"]').first(),
      page.locator('header a[href^="tel:"]').first(),
      page.locator('nav a[href="/"]'),
      page.locator('footer a[href="/references/"]'),
      page.locator('footer a[href="#contact"]'),
      page.locator('footer a[href^="tel:"]').first(),
    ];
    for (const link of links) {
      await link.scrollIntoViewIfNeeded();
      await link.hover();
      const styles = await link.evaluate((el) => {
        const s = getComputedStyle(el);
        return {
          decoration: s.textDecorationLine,
          transition: s.transitionProperty,
        };
      });
      expect(styles.decoration).toBe("none");
      expect(styles.transition).toContain("color");
    }
    const footerLink = page.locator('footer a[href="/references/"]');
    await footerLink.hover();
    await expect
      .poll(() => footerLink.evaluate((el) => getComputedStyle(el).color))
      .toBe("rgb(227, 197, 130)");
  }
});
test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("keeps the carousel static while preserving accessible pause state", async ({
    page,
  }) => {
    await page.goto("/");
    const carousel = page.getByRole("region", {
      name: "Client logo carousel",
    });
    await carousel.scrollIntoViewIfNeeded();
    await expect(
      page.getByRole("button", { name: /Previous clients|Next clients/ }),
    ).toHaveCount(0);
    await expect(carousel).toHaveAccessibleDescription(
      /disabled for reduced motion/,
    );
    await page.waitForTimeout(450);
    expect(await carousel.evaluate((row) => row.scrollLeft)).toBe(0);
  });
});
test("responsive images, lazy loading and product flask icons", async ({
  page,
}) => {
  await page.goto("/");
  const hero = page.locator(".hero picture");
  await expect(hero).toHaveCount(1);
  await expect(hero.locator("source[type='image/avif']")).toHaveCount(1);
  expect(
    await hero.locator("source[type='image/avif']").getAttribute("srcset"),
  ).toContain(".avif");
  expect(
    await hero.locator("source[type='image/avif']").getAttribute("srcset"),
  ).toContain("640w");
  await expect(page.locator(".hero img")).toHaveAttribute(
    "fetchpriority",
    "high",
  );
  const belowFoldImages = page.locator("main .home-sections picture img");
  expect(await belowFoldImages.count()).toBeGreaterThan(4);
  for (const image of await belowFoldImages.all()) {
    await expect(image).toHaveAttribute("loading", "lazy");
  }
  await expect(
    page.getByRole("list", { name: "Our clients" }).locator("img").first(),
  ).toHaveAttribute("loading", "lazy");
  await page.goto("/references/");
  const referenceLogos = page
    .getByRole("list", { name: "Client references" })
    .locator("img");
  await expect(referenceLogos).toHaveCount(19);
  const logoSources = await referenceLogos.evaluateAll((images) =>
    images.map((image) => image.getAttribute("src")),
  );
  expect(logoSources).toContain("/images/clients/alupco.svg");
  expect(logoSources).toContain("/images/clients/frieslandcampina.svg");
  for (const image of await referenceLogos.all()) {
    expect(await image.getAttribute("alt")).toBeTruthy();
    await expect(image).toHaveAttribute("loading", "lazy");
  }
  await page.goto("/product-list/");
  await expect(page.locator("li.product-item")).toHaveCount(650);
  await page.locator("details").first().locator("summary").click();
  const item = page.locator("li.product-item").first();
  await expect(item).toBeVisible();
  const iconStyle = await item.evaluate((element) => {
    const style = getComputedStyle(element);
    return {
      image: style.backgroundImage,
      size: style.backgroundSize,
      repeat: style.backgroundRepeat,
      padding: style.paddingLeft,
    };
  });
  expect(iconStyle.image).toContain("/images/flask.png");
  expect(iconStyle.size).toBe("15px 18px");
  expect(iconStyle.repeat).toBe("no-repeat");
  expect(iconStyle.padding).toBe("25px");
  const iconSize = await page.evaluate(async () => {
    const image = new Image();
    image.src = "/images/flask.png";
    await image.decode();
    return [image.naturalWidth, image.naturalHeight];
  });
  expect(iconSize).toEqual([21, 25]);
  expect((await page.request.get("/images/flask.png")).status()).toBe(200);
});
