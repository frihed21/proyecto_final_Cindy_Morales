import { test, expect } from "../fixtures.js";
import checkoutData from "../../test-data/checkout-data.json";

// El mismo test de siempre, pero con la sesión de la tienda ya iniciada.
const testWithSession = test.extend({
  storageState: async ({ shopStorageState }, use) => {
    await use(shopStorageState);
  },
});

test.describe("Checkout", () => {
  test("CP-CHECKOUT-01: completar la orden de compra", async ({
    paymentPage
  }) => {
    await paymentPage.confirmOrder();
    await expect(paymentPage.orderConfirmation).toBeVisible();
  });

  test("CP-CHECKOUT-02: no se verifica el pago sin información del banco", async ({
    paymentPage
  }) => {
    await paymentPage.fillBankTransfer(checkoutData.bankTransfer);
    await expect(paymentPage.finishButton).toBeEnabled();
  });
});

testWithSession.describe("Checkout con la sesión guardada", () => {
  testWithSession(
    "CP-CHECKOUT-03: completar el pedido sin pasar por el formulario de login",
    async ({ paymentPage }) => {
      await paymentPage.payWithBankTransfer(checkoutData.bankTransfer);
      await expect(paymentPage.paymentSuccess).toBeVisible();

      await paymentPage.confirmOrder();
      await expect(paymentPage.orderConfirmation).toBeVisible();
    },
  );
});