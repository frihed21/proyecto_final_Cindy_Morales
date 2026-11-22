export class CheckoutLoginPage {
  constructor(page) {
    this.page = page;
    this.linkLogin = page.getByRole('link',{ name: 'Register / Login' })
    this.username = page.locator('[data-qa="login-email"]');
    this.password = page.getByRole('textbox', { name: 'Password' });
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.cartLink = page.getByRole('link', { name: /Cart/i });
    this.proceedFromCart = page.getByRole("link", { name: /Proceed To Checkout/i });
    this.orderbutton = page.getByRole('link', { name: 'Place Order' });

  }

  async login(user, password) {
    await this.username.fill(user);
    await this.password.fill(password);
    await this.loginButton.click();
  }

  async continueAfterLogin() {
    await this.cartLink.click();
    await this.proceedFromCart.click();
    await this.orderbutton.click();
  }
}