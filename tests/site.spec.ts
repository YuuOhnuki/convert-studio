import { expect, test, type Page } from "@playwright/test";

const pages = [
  "/",
  "/works/",
  "/works/axis/",
  "/works/lumina/",
  "/contact/",
  "/privacy/",
  "/demo/axis/",
  "/demo/lumina/",
];

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  return errors;
}

for (const path of pages) {
  test(`${path} renders without console errors or horizontal overflow`, async ({ page }) => {
    const errors = collectErrors(page);
    const res = await page.goto(path, { waitUntil: "networkidle" });
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1").first()).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}

test("home shows hero copy, three plans with correct prices, and sample disclosures", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "見られるサイトから、選ばれるサイトへ",
  );
  const pricing = page.locator("#pricing");
  for (const price of ["49,800", "99,800", "149,800"]) await expect(pricing).toContainText(price);
  await expect(page.locator("#works")).toContainText("架空店舗の制作サンプル");
});

test("primary CTA leads to the contact page", async ({ page }) => {
  await page.goto("/");
  await page.locator("#hero-title ~ div").getByRole("link", { name: "無料で相談する" }).click();
  await expect(page).toHaveURL(/\/contact\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("お問い合わせ・無料相談");
});

test("pricing CTA preselects the plan on the contact form", async ({ page }) => {
  await page.goto("/contact/?plan=standard");
  await expect(page.locator("#plan")).toHaveValue("STANDARD");
});

test("contact form validates, then sends once to the form service (mocked)", async ({ page }) => {
  // Never reach the real inbox from tests.
  const bodies: Record<string, string>[] = [];
  await page.route("https://formspree.io/**", async (route) => {
    if (route.request().method() === "POST") bodies.push(route.request().postDataJSON());
    await route.fulfill({
      status: 200,
      headers: { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "*" },
      json: { ok: true },
    });
  });
  await page.goto("/contact/");
  await expect(page.getByText("受付準備中")).toHaveCount(0);
  const submit = page.getByRole("button", { name: "この内容で相談する" });
  await page.locator("#email").fill("not-an-email");
  await submit.click();
  await expect(page.locator("#name-error")).toHaveText("お名前を入力してください。");
  await expect(page.locator("#email-error")).toContainText("形式");
  await expect(page.locator("#name")).toBeFocused();
  await expect(page.locator("#email")).toHaveAttribute("aria-invalid", "true");
  await expect(page.locator("#consent-error")).toBeVisible();
  expect(bodies).toEqual([]);

  await page.locator("#name").fill("テスト");
  await page.locator("#email").fill("test@example.com");
  await page.locator("#message").fill("サイトのリニューアルを相談したいです。");
  await page.locator("#consent").check();
  await submit.click();
  await expect(page.getByText("お問い合わせを送信しました")).toBeVisible();
  expect(bodies).toHaveLength(1);
  expect(bodies[0]).toMatchObject({ name: "テスト", email: "test@example.com" });
});

test("FAQ items open with the keyboard", async ({ page }) => {
  await page.goto("/#faq");
  const first = page.locator("#faq summary").first();
  await first.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#faq details").first()).toHaveAttribute("open", "");
});

test("unknown URL serves the 404 page", async ({ page }) => {
  const res = await page.goto("/does-not-exist/");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("見つかりませんでした");
});

test.describe("mobile navigation", () => {
  test.skip(({ isMobile }) => !isMobile, "mobile only");

  test("menu opens, traps Escape, and navigates", async ({ page }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "メニューを開く" });
    await toggle.click();
    const menu = page.locator("#mobile-menu");
    await expect(menu).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await page.getByRole("button", { name: "メニューを開く" }).click();
    await menu.getByRole("link", { name: "料金" }).click();
    await expect(menu).toBeHidden();
    await expect(page).toHaveURL(/#pricing$/);
  });
});
