import {test as base, expect} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import {HomePage} from '../pages/HomePage';
import {CartPage} from '../pages/CartPage';
import {ProductPage} from '../pages/ProductPage';
import { CheckoutCartPage } from "../pages/CheckoutCartPage.js";
import { CheckoutLoginPage } from "../pages/CheckoutLoginPage.js";
import { PaymentPage } from "../pages/PaymentPage.js";
import checkoutData from "../test-data/checkout-data.json";

function requireEnv(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Falta la variable ${name} en tu archivo .env`);
  }
  return value;
}

  // Producto en el carrito y checkout iniciado (precondición de varias pruebas).
async function startCheckoutWithProduct({ homePage, productPage, checkoutCartPage }) {
  await homePage.openProduct(checkoutData.product);
  await productPage.addToCart();
  await expect(productPage.confirmation).toBeVisible();
  await productPage.openCart();
  await checkoutCartPage.startCheckout();
}

export const test = base.extend({
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await use(loginPage);
    },  
    credentials: async ({}, use) => {
        await use({
            username: requireEnv("LOGIN_USER"),
            password: process.env.LOGIN_PASSWORD
        });
    },
    homePage: async ({ page }, use) => {
        const homePage = new HomePage(page);
        await homePage.goto();
        await use(homePage);
    },
  
    productPage: async ({ page }, use) => {
        await use(new ProductPage(page));
    },
    cartPage: async ({ page }, use) => {
        await use(new CartPage(page));
    },


  checkoutCartPage: async ({ page }, use) => {
    await use(new CheckoutCartPage(page));
  },

  checkoutLoginPage: async ({ page }, use) => {
    await use(new CheckoutLoginPage(page));
  },

  paymentPage: async ({ page }, use) => {
    await use(new PaymentPage(page));
  },

  // Sesión de la tienda: se inicia sesión UNA vez por worker y se guarda.
  // La tienda guarda el token en localStorage, y storageState lo captura.
  shopStorageState: [
    async ({ browser }, use) => {
      const context = await browser.newContext({ baseURL: process.env.SHOP_URL });
      const page = await context.newPage();
      await page.goto("/login");
      await page.username.fill(requireEnv("SHOP_USER"));
      await page.password.fill(requireEnv("SHOP_PASSWORD"));
      await page.loginButton.click();
      await expect(page).toHaveURL('https://automationexercise.com/');
      const state = await context.storageState();
      await context.close();
      await use(state);
    },
    { scope: "worker" },
  ],
});

export { expect };