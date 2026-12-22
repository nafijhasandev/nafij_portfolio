import { expect, test } from "@playwright/test";

for (const width of [360, 390, 768, 1024, 1440]) {
  test(`home fits a ${width}px viewport`, async ({ page }) => {
    await page.setViewportSize({ width, height: 860 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    const portrait = page.locator("#home").getByRole("img", { name: "Nafij Hasan" });
    await expect(portrait).toBeVisible();
    await expect(portrait).toHaveJSProperty("naturalWidth", 475);
    await expect(page.locator(".portrait")).toHaveCSS("border-radius", "50%");
    await expect(page.locator(".portrait")).toHaveCSS("overflow", "hidden");
    await expect(page.locator("h1")).toHaveText("Turning ideas into intelligent, reliable software.");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await expect(page.locator(".float").first()).toHaveCSS("animation-name", "none");
    await expect(page.locator(".sky")).toHaveCSS("animation-name", "none");
    await expect(page.locator(".cursor-glow")).toBeHidden();
    const nav = page.getByRole("navigation", { name: "Main" });
    if (width <= 980) {
      const menu = page.getByRole("button", { name: "Open menu" });
      await menu.click();
      await expect(nav).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(menu).toBeFocused();
      await menu.click();
      await page.keyboard.press("Tab");
      await expect(nav.getByRole("link", { name: "Home" })).toBeFocused();
      await nav.getByText("Projects").click();
      await expect(nav).toBeHidden();
      await expect(page.locator("#projects-heading")).toBeInViewport();
    } else {
      for (const section of ["About", "Skills", "Projects", "Experience", "Contact", "Home"]) {
        const link = nav.getByRole("link", { name: section });
        await link.click();
        await expect(link).toHaveAttribute("aria-current", "location");
        await expect(page.locator("#" + section.toLowerCase())).toBeInViewport();
      }
    }
  });
}

test("theme selection persists across reloads and project routes", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(page.getByRole("button", { name: "Switch to dark theme" })).toBeVisible();
  await page.getByText("Explore My Projects").click();
  await expect(page.locator("#projects-heading")).toBeInViewport();
  await page.getByRole("link", { name: /View project details/ }).first().click();
  await expect(page.locator(".detail")).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("contact and profile links match the public identity", async ({ page }) => {
  await page.goto("/");
  await page.getByText("Contact Me").click();
  const contact = page.locator("#contact");
  await expect(contact).toBeInViewport();
  await expect(contact.locator(".email")).toHaveAttribute("href", "mailto:nafijhasan.sh@gmail.com");
  for (const section of ["#home", "#contact", "footer"]) {
    const area = page.locator(section);
    await expect(area.getByText("GitHub")).toHaveAttribute("href", "https://github.com/nafijhasandev");
    await expect(area.getByText("LinkedIn")).toHaveAttribute("href", "https://www.linkedin.com/in/nafij-hasan-131903337/");
  }
  await expect(page.locator("[download], form")).toHaveCount(0);
});
