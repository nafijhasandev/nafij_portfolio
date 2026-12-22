import { expect, test } from "@playwright/test";
import { codeExamples } from "../src/content/portfolio";

for (const width of [360, 390, 768, 1024, 1440]) {
  test(`home fits a ${width}px viewport`, async ({ page }) => {
    await page.setViewportSize({ width, height: 860 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator("#home img")).toHaveCount(0);
    const demo = page.getByRole("region", { name: "Coding demo" });
    const panel = await demo.boundingBox();
    const title = await page.locator("#headline").boundingBox();
    if (width >= 760) {
      expect(panel!.x).toBeGreaterThanOrEqual(title!.x + title!.width);
      expect(panel!.y).toBeLessThan(title!.y + title!.height);
      expect(panel!.y + panel!.height).toBeGreaterThan(title!.y);
    } else {
      expect(panel!.y).toBeGreaterThan(title!.y + title!.height);
    }
    await expect(demo.getByRole("button", { name: "Pause coding demo" })).toHaveCount(0);
    for (const example of codeExamples) {
      const button = demo.getByRole("button", { name: example.language, exact: true });
      await button.click();
      await expect(button).toHaveAttribute("aria-pressed", "true");
      await expect(demo.locator(".source-line")).toHaveText(example.lines);
      await expect(demo.locator(".reply").last()).toHaveText(example.output);
      expect((await demo.boundingBox())!.height).toBeCloseTo(panel!.height, 0);
    }
    const about = page.locator("#about");
    const portrait = about.getByRole("img", { name: "Nafij Hasan" });
    await portrait.scrollIntoViewIfNeeded();
    await expect(portrait).toHaveAttribute("src", "/nafij-hasan.jpg");
    await expect(portrait).toHaveJSProperty("naturalWidth", 1086);
    await expect(about.getByText("AI Olympiad · National Round Finalist")).toBeVisible();
    if (width >= 760) {
      const bio = await about.locator(".bio").boundingBox();
      expect((await portrait.boundingBox())!.x).toBeGreaterThan(bio!.x + bio!.width);
    }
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

test("the demo types, pauses, switches languages and resumes", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const demo = page.getByRole("region", { name: "Coding demo" });
  await demo.getByRole("button", { name: "Pause coding demo" }).click();
  await demo.getByRole("button", { name: "Python" }).click();
  await expect(demo.locator(".reply").last()).toHaveText("[0, 1, 1]");
  await demo.getByRole("button", { name: "Resume coding demo" }).click();
  await demo.getByRole("button", { name: "C++" }).click();
  await expect(demo.locator(".source-line").first()).toHaveText("#include <iostream>");
  await expect(demo.locator(".reply").last()).toHaveText("32", { timeout: 8000 });
  await expect(demo.getByRole("button", { name: "C# .NET" })).toHaveAttribute("aria-pressed", "true", { timeout: 7000 });
});

test("How I Work opens the original workflow without leaving home", async ({ page }) => {
  await page.goto("/");
  const button = page.locator("#about").getByRole("button", { name: "Workflow", exact: true });
  const dialog = page.getByRole("dialog", { name: "Engineering workflow" });
  await expect(dialog).toBeHidden();
  await button.press("Enter");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("listitem")).toHaveText([
    "Idea", "AI-Assisted Development", "Human Review", "Testing", "Deployment",
  ]);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(button).toBeFocused();
  await page.setViewportSize({ width: 360, height: 780 });
  await button.click();
  await expect(dialog).toBeInViewport({ ratio: 1 });
  await dialog.getByRole("button", { name: "Close workflow" }).click();
  await expect(dialog).toBeHidden();
  await expect(page).toHaveURL("/");
});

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
