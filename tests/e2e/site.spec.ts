import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const pages = [
  ["/", "Everyday work, made simpler."],
  ["/about", "A software company from the Philippines."],
  ["/products", "Products we build, own and operate."],
  ["/contact", "Contact us"],
  ["/privacy", "Privacy Policy"],
  ["/privacy/facebook-app", "Facebook App Privacy Policy"],
  ["/terms", "Terms of Use"],
] as const;

const html = (page: Page) => page.locator("html");

for (const [path, heading] of pages) {
  for (const theme of ["light", "dark"]) {
    test(`${path} loads and is accessible in ${theme}`, async ({ page }) => {
      const problems: string[] = [];
      page.on("pageerror", (error) => problems.push(error.message));
      page.on("console", (message) => {
        if (message.type() === "error") problems.push(message.text());
      });
      await page.addInitScript((value) => localStorage.setItem("theme", value), theme);

      expect((await page.goto(path))?.status()).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
      await expect(html(page)).toHaveAttribute("data-theme", theme);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
      ).toBeLessThanOrEqual(0);
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
      expect(problems).toEqual([]);
    });
  }
}

test("unknown pages return a 404", async ({ page }) => {
  expect((await page.goto("/missing"))?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test("navigation reaches each main page and marks it", async ({ page }) => {
  await page.goto("/");
  for (const name of ["About", "Products", "Contact"]) {
    // Phones show the tab bar and larger screens the top bar, never both.
    const link = page.getByRole("banner").getByRole("link", { name, exact: true });
    await link.click();
    await expect(page).toHaveURL(`/${name.toLowerCase()}`);
    await expect(link).toHaveAttribute("aria-current", "page");
  }
});

test("a page still works when the visitor comes back to it", async ({ page }) => {
  await page.goto("/");
  const bar = page.getByRole("banner");
  await bar.getByRole("link", { name: "Contact", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Contact us");
  // The homepage and its form are still in the document, hidden.
  await page.getByText("Name", { exact: true }).locator("visible=true").click();
  await expect(page.getByRole("textbox", { name: "Name" })).toBeFocused();
  await bar.getByRole("link", { name: "CloudStach home" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Everyday work, made simpler.");
});

test("the header turns light over the dark end of the homepage", async ({ page }) => {
  await page.goto("/");
  const logo = page.getByRole("link", { name: "CloudStach home" });
  await expect(logo).toHaveCSS("color", "rgb(11, 16, 32)");
  await page.getByRole("contentinfo").scrollIntoViewIfNeeded();
  await expect(logo).toHaveCSS("color", "rgb(244, 247, 255)");
});

for (const [path, name] of [
  ["/contact", "contact"],
  ["/missing", "not found"],
]) {
  test(`the theme button changes the ${name} page`, async ({ page }) => {
    await page.goto(path);
    const heading = page.getByRole("heading", { level: 1 });
    const parts = [heading, page.getByRole("contentinfo")];
    if (path === "/contact") parts.push(page.getByLabel("Name"));
    for (const part of parts) await expect(part).toHaveCSS("color", "rgb(11, 16, 32)");
    await page.getByRole("button", { name: "Switch to dark mode" }).click();
    for (const part of parts) await expect(part).toHaveCSS("color", "rgb(244, 247, 255)");
    await page.getByRole("button", { name: "Switch to light mode" }).click();
    for (const part of parts) await expect(part).toHaveCSS("color", "rgb(11, 16, 32)");
  });
}

test.describe("on a device that prefers dark", () => {
  test.use({ colorScheme: "dark" });

  test("starts light, then remembers the visitor's choice", async ({ page }) => {
    await page.goto("/");
    await expect(html(page)).toHaveAttribute("data-theme", "light");
    await expect(page.locator("body")).toHaveCSS("background-color", "rgb(227, 234, 244)");

    await page.getByRole("button", { name: "Switch to dark mode" }).click();
    await page.reload();
    await expect(html(page)).toHaveAttribute("data-theme", "dark");
    await expect(page.locator("body")).toHaveCSS("background-color", "rgb(11, 16, 32)");

    await page.getByRole("button", { name: "Switch to light mode" }).click();
    await expect(html(page)).toHaveAttribute("data-theme", "light");
  });
});

async function fillForm(page: Page, email: string) {
  await page.getByLabel("Name").fill("Ana Cruz");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Inquiry type").selectOption("Partnership");
  await page.getByLabel("Message").fill("I would like to discuss a partnership.");
  await page.getByRole("button", { name: "Send message" }).click();
}

test("contact form points to the first problem", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Enter your name.")).toBeVisible();
  await expect(page.getByLabel("Name")).toBeFocused();
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test("contact form confirms a sent message", async ({ page }) => {
  await page.goto("/contact");
  await fillForm(page, "ana@example.com");
  await expect(page.getByRole("heading", { name: "Message sent" })).toBeVisible();
});

test("the homepage form sends a message too", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("main").getByRole("link", { name: "Contact us" }).click();
  await expect(page).toHaveURL("/#contact");
  await fillForm(page, "ana@example.com");
  await expect(page.getByRole("heading", { name: "Message sent" })).toBeVisible();
});

test("contact form keeps the text when sending fails", async ({ page }) => {
  await page.goto("/contact");
  await fillForm(page, "fail@example.com");
  await expect(page.getByText("Your message was not sent.")).toBeVisible();
  await expect(page.getByLabel("Message")).toHaveValue("I would like to discuss a partnership.");
  await expect(page.getByLabel("Inquiry type")).toHaveValue("Partnership");
});
