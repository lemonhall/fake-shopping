import { expect, test } from "@playwright/test";

test("registered user can fake-buy a product and view shipment", async ({ page }) => {
  const email = `lemon-${Date.now()}@example.com`;

  await page.goto("/");
  await page.getByRole("button", { name: "注册" }).click();
  await page.getByLabel("邮箱").fill(email);
  await page.getByLabel("昵称").fill("柠檬叔");
  await page.getByLabel("密码").fill("secret123");
  await page.getByRole("button", { name: "创建账号" }).click();
  await expect(page.getByText("柠檬叔")).toBeVisible();

  await page.getByRole("searchbox", { name: "搜索商品" }).fill("Headphones");
  await page.getByRole("button", { name: "搜索" }).click();
  await page.getByRole("button", { name: /Headphones/ }).first().click();
  await page.getByRole("button", { name: "加入购物车" }).click();
  await expect(page.getByText("已加入购物车")).toBeVisible();
  await page.getByRole("button", { name: "购物车", exact: true }).click();
  await page.getByRole("button", { name: "去结算" }).click();
  await page.getByLabel("收货地址").fill("西安市雁塔区 fake 路 1 号");
  await page.getByRole("button", { name: "提交订单" }).click();
  await page.getByRole("button", { name: "确认假支付" }).click();

  await expect(page.getByText("支付成功")).toBeVisible();
  await page.getByRole("button", { name: "查看订单" }).click();
  await expect(page.getByText("物流轨迹")).toBeVisible();
});
