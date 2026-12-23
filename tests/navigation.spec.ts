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
    await expect(demo.locator(".code-languages button")).toHaveText(["Bash", "C++", "C# .NET", "Python", "C"]);
    for (const example of codeExamples) {
      const button = demo.getByRole("button", { name: example.language, exact: true });
      await button.click();
      await expect(button).toHaveAttribute("aria-pressed", "true");
      await expect(demo.locator(".source-line")).toHaveText(example.lines);
      await expect(demo.locator(".reply").last()).toHaveText(example.output);
      expect((await demo.boundingBox())!.height).toBeCloseTo(panel!.height, 0);
    }
    const about = page.locator("#about");
    const network = about.locator(".about-network");
    await expect(network).toHaveAttribute("aria-hidden", "true");
    await expect(network).toHaveCSS("pointer-events", "none");
    await expect(network.locator("svg").first()).toHaveCSS("animation-name", "none");
    const portrait = about.getByRole("img", { name: "Nafij Hasan" });
    await portrait.scrollIntoViewIfNeeded();
    await expect(portrait).toHaveAttribute("src", "/nafij-hasan.jpg");
    await expect(portrait).toHaveJSProperty("naturalWidth", 1086);
    await expect(about.getByText("AI Olympiad Bangladesh · National-level finalist")).toBeVisible();
    if (width >= 760) {
      const bio = await about.locator(".bio").boundingBox();
      expect((await portrait.boundingBox())!.x).toBeGreaterThan(bio!.x + bio!.width);
    }
    await expect(page.locator("h1")).toHaveText("Turning ideas into intelligent, reliable software.");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await expect(page.locator(".float").first()).toHaveCSS("animation-name", "none");
    const particles = page.locator(".hero-background .capsule");
    await expect(particles).toHaveCount(5);
    await expect(particles.first()).toHaveCSS("animation-name", "none");
    const logos = page.locator(".brand img");
    await expect(logos).toHaveCount(2);
    for (const logo of await logos.all()) {
      await logo.scrollIntoViewIfNeeded();
      await expect(logo).toHaveJSProperty("complete", true);
      expect(await logo.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    }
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

test("the About portrait scatters near the mouse and restores the original photo", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const frame = page.locator(".about-portrait-frame");
  const photo = frame.getByRole("img", { name: "Nafij Hasan" });
  await photo.scrollIntoViewIfNeeded();
  await expect(photo).toHaveJSProperty("naturalWidth", 1086);
  await expect(frame).toHaveAttribute("data-particles", "");
  await expect(frame).not.toHaveAttribute("data-particles", "", { timeout: 6000 });
  const before = await frame.boundingBox();
  await frame.hover({ position: { x: 100, y: 120 } });
  await expect(frame).toHaveAttribute("data-particles", "");
  await expect(photo).toHaveCSS("opacity", "0");
  await expect(frame.locator("canvas")).toHaveAttribute("aria-hidden", "true");
  expect(await frame.boundingBox()).toEqual(before);
  await page.mouse.move(4, 90);
  await expect(frame).not.toHaveAttribute("data-particles", "", { timeout: 6000 });
  await expect(photo).toHaveCSS("opacity", "1");
  await frame.hover();
  await expect(frame).toHaveAttribute("data-particles", "");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(frame).not.toHaveAttribute("data-particles", "");
  await expect(photo).toHaveCSS("opacity", "1");
});

test("headings and paragraphs lift on hover without reflowing the page", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Pause coding demo" })).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  const headline = page.locator("#headline");
  const paragraph = page.locator(".intro > p");
  const start = await paragraph.boundingBox();
  await headline.hover();
  await expect.poll(() => headline.evaluate(el => {
    const transform = new DOMMatrix(getComputedStyle(el).transform);
    return transform.a > 1 && transform.f < 0;
  })).toBe(true);
  expect(await paragraph.boundingBox()).toEqual(start);
  await paragraph.hover();
  await expect.poll(async () => (await paragraph.boundingBox())!.width).toBeGreaterThan(start!.width);
  await expect(headline).toHaveCSS("transform", "none");
  const cluster = page.locator("#about .about-network svg").first();
  await expect(cluster).toHaveCSS("animation-name", "network-drift");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(paragraph).toHaveCSS("transform", "none");
  await expect(cluster).toHaveCSS("animation-name", "none");
});

test("hero particles drift, follow mouse movement and reset for reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const scene = page.locator(".hero-background");
  await expect(scene).toHaveCSS("pointer-events", "none");
  await expect(scene.locator(".west")).toHaveCSS("animation-name", "float-capsule");
  await expect(page.getByRole("button", { name: "Pause coding demo" })).toBeVisible();
  await page.mouse.move(180, 200);
  const horizontalShift = () => scene.evaluate((el) => el.style.getPropertyValue("--pointer-x"));
  await expect.poll(horizontalShift).toMatch(/^-/);
  await page.mouse.move(1000, 360);
  await expect.poll(horizontalShift).toMatch(/^[1-9]/);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(scene.locator(".west")).toHaveCSS("animation-name", "none");
  await expect.poll(horizontalShift).toBe("");
});

test("section backgrounds respect motion preferences and only light up under the mouse", async ({ page }) => {
  await page.goto("/");
  for (const selector of ["#skills .skill-shapes", "#skills .skill-orbits", "#projects .pattern-grid",
    "#experience .pattern-dots", "#contact .contact-network"]) {
    const layer = page.locator(selector);
    await expect(layer).toHaveAttribute("aria-hidden", "true");
    await expect(layer).toHaveCSS("pointer-events", "none");
  }
  const ring = page.locator(".tech-ring").first();
  const contact = page.locator(".contact-network svg").first();
  await expect(ring).toHaveCSS("animation-name", "none");
  await expect(contact).toHaveCSS("animation-name", "none");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(ring).toHaveCSS("animation-name", "tech-spin");
  await expect(contact).toHaveCSS("animation-name", "network-drift");
  for (const id of ["projects", "experience"]) {
    const section = page.locator("#" + id);
    const layer = section.locator(".section-pattern");
    await section.evaluate(el => el.scrollIntoView({ behavior: "instant", block: "start" }));
    await page.mouse.move(95, 165, { steps: 3 });
    await expect(layer).toHaveAttribute("data-lit", "");
    await page.mouse.move(5, 8);
    await expect(layer).not.toHaveAttribute("data-lit", "");
  }
  await page.mouse.move(120, 185);
  const dots = page.locator("#experience .pattern-dots");
  await expect(dots).toHaveAttribute("data-lit", "");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(dots).not.toHaveAttribute("data-lit", "");
});

test("touch screens keep scrolling independent of the background", async ({ browser }) => {
  const page = await browser.newPage({ hasTouch: true, reducedMotion: "no-preference", viewport: { width: 390, height: 844 } });
  await page.goto("/");
  await page.getByRole("button", { name: "Pause coding demo" }).tap();
  await page.locator("#headline").tap();
  await expect(page.locator("#headline")).toHaveCSS("transform", "none");
  const scene = page.locator(".hero-background");
  await expect(scene).not.toHaveAttribute("style", /--pointer/);
  await page.getByRole("button", { name: "C", exact: true }).tap();
  await expect(page.locator(".reply").last()).toHaveText("55");
  await page.locator("#experience-heading").tap();
  await expect(page.locator("#experience .pattern-dots")).not.toHaveAttribute("data-lit", "");
  await expect(page.locator(".cursor-ink")).toBeHidden();
  await page.getByRole("button", { name: "Switch to light theme" }).tap();
  await expect(page.locator(".cursor-ink")).toBeHidden();
  await page.close();
});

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
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(13, 19, 33)");
  await expect(page.locator(".code-keyword").first()).toHaveCSS("color", "rgb(128, 230, 175)");
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(253, 249, 255)");
  await expect(page.locator(".code-keyword").first()).toHaveCSS("color", "rgb(18, 98, 62)");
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

test("navigation and social links use the theme’s red on hover and keyboard focus", async ({ page }) => {
  await page.goto("/");
  const navigation = page.getByRole("navigation", { name: "Main" });
  const about = navigation.getByRole("link", { name: "About" });
  for (const red of ["rgb(255, 120, 120)", "rgb(181, 31, 50)"]) {
    await about.hover();
    await expect(about).toHaveCSS("color", red);
    await navigation.getByRole("link", { name: "Home" }).focus();
    await page.keyboard.press("Tab");
    await page.mouse.move(1, 1);
    await expect(about).toBeFocused();
    await expect(about).toHaveCSS("color", red);
    await expect(about).toHaveCSS("outline-color", red);
    for (const area of ["#home", "#contact", "footer"]) {
      for (const link of await page.locator(area + " .socials a").all()) {
        await link.hover();
        await expect(link).toHaveCSS("color", red);
        await expect(link.locator("svg").first()).toHaveCSS("fill", red);
        await expect(link.locator("svg").last()).toHaveCSS("color", red);
      }
    }
    await page.locator(".theme").click();
  }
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

test("work, leadership and training are reachable without showing resume dates", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/#experience");
  await expect(page.locator("#about")).toContainText("I’m a full-stack web developer.");
  await expect(page.locator("#about")).toContainText("I’m now learning AI engineering");
  await expect(page.locator(".timeline").first().getByRole("listitem")).toHaveCount(3);
  await expect(page.locator("#experience")).toContainText("Software Engineering Intern, Unilever Team");
  await expect(page.locator("#skills h3")).toHaveCount(6);
  await expect(page.locator("#projects article")).toHaveCount(4);
  const links = page.getByRole("navigation", { name: "More about my background" });
  await links.getByText("Leadership & achievements").click();
  await expect(page.locator("#leadership-heading")).toBeInViewport();
  await expect(page.locator("#leadership li")).toHaveCount(5);
  await expect(page.locator("#leadership")).toContainText("AI Olympiad Bangladesh");
  await links.getByText("Education & training").click();
  await expect(page.locator("#education-heading")).toBeInViewport();
  await expect(page.locator("#education li")).toHaveCount(4);
  await expect(page.locator("#education")).toContainText("CGPA 3.60");
  await expect(page.locator("#education")).toContainText("BCC Certified Ethical Hacker");
  await expect(page.locator("main")).not.toContainText(/\b20\d\d\b|placeholder|sample (skills|project)/i);
});

test("fluid cursor continues across both themes and respects reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const ink = page.locator(".cursor-ink");
  const glow = page.locator(".cursor-glow");
  await expect(page.getByRole("button", { name: "Pause coding demo" })).toBeVisible();
  await page.mouse.move(100, 400, { steps: 5 });
  await expect(ink).toBeVisible();
  await expect(ink).toHaveCSS("opacity", "0.75");
  await expect(ink).toHaveCSS("pointer-events", "none");
  await expect(glow).toHaveCSS("opacity", "0");
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await expect(ink).toHaveCSS("opacity", "1");
  await page.mouse.move(240, 250);
  await page.mouse.move(590, 340, { steps: 10 });
  await expect(ink).toHaveCSS("pointer-events", "none");
  await expect(ink).toHaveCSS("opacity", "1");
  await expect(glow).toHaveCSS("opacity", "0");
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await expect(ink).toHaveCSS("opacity", "0.75");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(ink).toBeHidden();
  await expect(glow).toBeHidden();
});

test("cursor still changes color in both themes without WebGL", async ({ page }) => {
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, ...args: Parameters<typeof getContext>) {
      return args[0] === "webgl2" ? null : getContext.apply(this, args);
    } as typeof getContext;
  });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Pause coding demo" })).toBeVisible();
  await page.mouse.move(320, 180);
  const glow = page.locator(".cursor-glow");
  await expect(glow).toHaveCSS("opacity", "1");
  const color = () => glow.evaluate(element => getComputedStyle(element).filter);
  const original = await color();
  await page.mouse.move(410, 210, { steps: 4 });
  expect(await color()).not.toBe(original);
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  const light = await color();
  await page.mouse.move(340, 245, { steps: 4 });
  expect(await color()).not.toBe(light);
  await expect(page.locator(".cursor-ink")).toHaveCSS("opacity", "0");
});
