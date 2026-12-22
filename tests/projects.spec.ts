import { expect, test } from "@playwright/test";
import { projects } from "../src/content/portfolio";
import { localCV, webLink } from "../src/lib/links";

for (const project of projects) {
  test(`opens ${project.title} at phone width`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 790 });
    await page.goto("/#projects");
    const card = page.getByRole("article").filter({ hasText: project.title });
    await expect(card.getByText(project.summary)).toBeVisible();
    await card.getByRole("link").click();
    await expect(page).toHaveURL("/projects/" + project.slug);
    await expect(page).toHaveTitle(project.title + " | Nafij Hasan");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(project.title);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", project.summary);
    await expect(page.getByText(project.contribution)).toBeVisible();
    const flow = page.getByRole("list", { name: "Architecture flow" });
    if (project.study) await expect(flow.locator("li")).toHaveText(project.study.architecture);
    else await expect(flow).toHaveCount(0);
    const github = page.getByRole("link", { name: "GitHub source" });
    if (project.source) await expect(github).toHaveAttribute("href", project.source);
    else await expect(github).toHaveCount(0);
    const play = page.getByRole("link", { name: "Google Play" });
    if (project.playStore) await expect(play).toHaveAttribute("href", project.playStore);
    else await expect(play).toHaveCount(0);
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
    await page.reload();
    await expect(page.locator("main")).not.toContainText(/placeholder|sample project/i);
    await page.getByRole("link", { name: "Back to projects" }).click();
    await expect(page.locator("#projects-heading")).toBeInViewport();
  });
}

test("missing project offers a way back", async ({ page }) => {
  const response = await page.goto("/projects/unknown");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  await page.getByRole("link", { name: "Back to projects" }).click();
  await expect(page.locator("#projects-heading")).toBeInViewport();
});

test("home has share metadata and a locally generated PNG", async ({ page, request }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Nafij Hasan/);
  const image = await page.locator('meta[property="og:image"]').getAttribute("content");
  expect(image).toBeTruthy();
  const url = new URL(image!);
  const response = await request.get(url.pathname + url.search);
  expect(response.ok()).toBe(true);
  expect(response.headers()["content-type"]).toContain("image/png");
});

test("optional links reject missing and unsafe destinations", () => {
  for (const value of [undefined, "", "#", "javascript:void(0)", "https://", "https://in valid.test"]) {
    expect(webLink(value)).toBeUndefined();
  }
  expect(webLink("https://example.org/demo")).toBe("https://example.org/demo");
  expect(localCV("")).toBeUndefined();
  expect(localCV("../resume.pdf")).toBeUndefined();
  expect(localCV("missing-cv-file.pdf")).toBeUndefined();
});
