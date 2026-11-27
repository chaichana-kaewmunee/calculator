import { expect, test } from "@playwright/test";

test("loads the calculator foundation", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Calculator" }),
  ).toBeAttached();
  await expect(page.getByLabel("Calculator")).toBeVisible();
});

test("calculates from keypad and handles errors", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("button", { name: "2", exact: true }).click();
  await page.getByRole("button", { name: "+", exact: true }).click();
  await page.getByRole("button", { name: "3", exact: true }).click();
  await page.getByRole("button", { name: "Multiply", exact: true }).click();
  await page.getByRole("button", { name: "4", exact: true }).click();
  await page.getByRole("button", { name: "Equals" }).click();

  await expect(page.getByTestId("result")).toHaveText("14");

  await page.getByRole("button", { name: "C", exact: true }).click();
  await page.getByRole("button", { name: "1", exact: true }).click();
  await page.getByRole("button", { name: "/", exact: true }).click();
  await page.getByRole("button", { name: "0", exact: true }).click();
  await page.getByRole("button", { name: "Equals" }).click();

  await expect(page.getByRole("alert")).toContainText("Cannot divide by zero");
});

test("supports keyboard input after a result", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.keyboard.press("2");
  await expect(page.getByTestId("expression")).toHaveText("2");
  await page.keyboard.press("+");
  await expect(page.getByTestId("expression")).toHaveText("2 + ");
  await page.keyboard.press("3");
  await expect(page.getByTestId("expression")).toHaveText("2 + 3");
  await page.keyboard.press("Enter");
  await expect(page.getByTestId("result")).toHaveText("5");

  await page.keyboard.press("7");
  await expect(page.getByTestId("expression")).toHaveText("7");
});

test("persists preferences and history", async ({ page, context }) => {
  await context.clearPermissions();
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForTimeout(100);

  await page.keyboard.press("2");
  await expect(page.getByTestId("expression")).toHaveText("2");
  await page.keyboard.press("+");
  await page.keyboard.press("3");
  await expect(page.getByTestId("expression")).toHaveText("2 + 3");
  await page.keyboard.press("Enter");
  await expect(page.getByTestId("result")).toHaveText("5");

  await page.getByRole("button", { name: "Copy" }).click();
  await expect(page.getByRole("button", { name: "Copied" })).toBeVisible();
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe("5");

  await page.getByLabel("Theme").selectOption("dark");
  await page.getByLabel("Language").selectOption("th");
  await expect(page.getByRole("heading", { name: "ประวัติ" })).toBeVisible();

  await page.reload();
  await expect(page.getByLabel("ธีม")).toHaveValue("dark");
  await expect(page.getByLabel("ภาษา")).toHaveValue("th");
  await expect(page.getByRole("heading", { name: "ประวัติ" })).toBeVisible();
  await expect(page.getByText("2 + 3")).toBeVisible();

  await page.getByRole("button", { name: "นำกลับมาใช้: 2 + 3" }).click();
  await expect(page.getByTestId("expression")).toHaveText("2 + 3");

  await page.getByRole("button", { name: "ล้างประวัติ" }).click();
  await expect(page.getByRole("heading", { name: "ประวัติ" })).toBeVisible();
  await expect(
    page
      .getByRole("complementary", { name: "ประวัติ" })
      .getByText("-", { exact: true }),
  ).toBeVisible();
});

test("handles corrupted storage safely", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("calculator.history.v1", "{bad-json");
    localStorage.setItem("calculator.theme.v1", '"invalid-theme"');
    localStorage.setItem("calculator.language.v1", '"invalid-language"');
  });

  await page.goto("/");
  await expect(page.getByLabel("Calculator")).toBeVisible();
  await expect(page.getByLabel("Theme")).toHaveValue("light");
  await expect(page.getByLabel("Language")).toHaveValue("en");
});

test("keeps controls usable at a mobile viewport", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");

  await expect(page.getByLabel("Calculator")).toBeVisible();
  await expect(page.getByRole("button", { name: "Equals" })).toBeVisible();

  const keypadBox = await page
    .getByRole("button", { name: "Equals" })
    .boundingBox();
  expect(keypadBox).not.toBeNull();
  expect(keypadBox!.x).toBeGreaterThanOrEqual(0);
  expect(keypadBox!.x + keypadBox!.width).toBeLessThanOrEqual(360);
});
