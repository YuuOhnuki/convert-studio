import { expect, test, type Page } from "@playwright/test";

const formEndpoint = /^https:\/\/formspree\.io\/f\//;

test.beforeEach(async ({ page }) => {
  await page.route(formEndpoint, (route) => route.abort());
});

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

test("all pricing links preselect their plan and open optional fields", async ({ page }) => {
  for (const plan of ["LIGHT", "STANDARD", "PREMIUM"]) {
    await page.goto("/#pricing");
    await page.getByRole("link", { name: `${plan}で相談する` }).click();
    await expect(page.locator("#plan")).toHaveValue(plan);
    await expect(page.locator("#plan")).toBeVisible();
  }
});

test("contact form validates locally and preserves input on failure before retrying", async ({
  page,
}) => {
  const requests: unknown[] = [];
  await page.route(formEndpoint, async (route) => {
    requests.push(route.request().postDataJSON());
    await route.fulfill({
      status: requests.length === 1 ? 503 : 200,
      json: { ok: requests.length > 1 },
    });
  });

  await page.goto("/contact/");
  const submit = page.getByRole("button", { name: "この内容で相談する" });
  await expect(page.locator("#plan")).toBeHidden();
  await page.locator("#email").fill("not-an-email");
  await submit.click();
  await expect(page.locator("#name-error")).toHaveText("お名前を入力してください。");
  await expect(page.locator("#email-error")).toContainText("形式");
  await expect(page.locator("#name")).toBeFocused();
  await expect(page.locator("#consent-error")).toBeVisible();
  expect(requests).toEqual([]);

  await page.locator("#name").fill("テスト");
  await page.locator("#email").fill("test@example.com");
  await page.locator("#message").fill("サイトのリニューアルを相談したいです。");
  await page.locator("#consent").check();
  await submit.click();
  await expect(page.getByRole("main").getByRole("alert")).toBeFocused();
  await expect(page.locator("#email")).toHaveValue("test@example.com");
  await submit.click();
  await expect(page.getByRole("status")).toBeFocused();
  expect(requests).toHaveLength(2);
  expect(requests[1]).toMatchObject({ email: "test@example.com" });
});

test("contact form times out, keeps the message and restores the submit button", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const timeout = AbortSignal.timeout.bind(AbortSignal);
    AbortSignal.timeout = () => timeout(50);
  });
  await page.route(formEndpoint, async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 200));
    await route.abort().catch(() => {});
  });
  await page.goto("/contact/");
  await page.locator("#name").fill("テスト");
  await page.locator("#email").fill("test@example.com");
  const message = page.locator("#message");
  await message.fill("入力内容は待機期限の後も保持されます。");
  await page.locator("#consent").check();
  const submit = page.getByRole("button", { name: "この内容で相談する" });
  await submit.click();
  await expect(page.getByRole("main").getByRole("alert")).toContainText(
    "時間内に送信結果を確認できませんでした",
  );
  await expect(submit).toBeEnabled();
  await expect(message).toHaveValue("入力内容は待機期限の後も保持されます。");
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
    await expect(page.locator("#main")).toHaveAttribute("inert", "");
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(page.locator("#main")).not.toHaveAttribute("inert", "");
    await page.getByRole("button", { name: "メニューを開く" }).click();
    await menu.getByRole("link", { name: "料金" }).click();
    await expect(menu).toBeHidden();
    await expect(page).toHaveURL(/#pricing$/);
  });
});
