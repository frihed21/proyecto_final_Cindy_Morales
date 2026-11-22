export class CheckoutCartPage {
  constructor(page) {
    this.page = page;
    this.proceedFromCart = page.getByRole("link", { name: /Proceed To Checkout/i });
  }

  async startCheckout() {
    await this.proceedFromCart.click();
  }
}