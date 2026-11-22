export class PaymentPage {
  constructor(page) {
    this.page = page;
    this.AccountName = page.getByLabel('Name on Card');  
    this.AccountNumber = page.getByLabel('Card Number'); 
    this.paymentCvc = page.getByLabel('CVC'); 
    this.paymentExpire = page.getByLabel('Expiration'); 
    this.paymentYear = page.getByPlaceholder('YYYY');
    this.finishButton = page.getByRole('button',{name:'Pay and Confirm Order'})
    this.paymentSuccess = page.getByText(/Your order has been placed successfully!/i);
    this.orderConfirmation = page.getByText(/Congratulations! Your order has been confirmed!/i);
  }


  async fillBankTransfer({accountName, accountNumber, paymentcvc, paymentexpire,paymentyear }) {
    await this.AccountName.fill(accountName);
    await this.AccountNumber.fill(accountNumber);
     await this.paymentCvc.fill(paymentcvc);
      await this.paymentExpire.fill(paymentexpire);
       await this.paymentYear.fill(paymentyear);
  }


  // El mismo botón (data-test="finish") dice "Confirmacion de pago" y luego "Confirm".
  async checkPayment() {
    await this.finishButton.click();
  }

  async confirmOrder() {
    await this.finishButton.click();
  }
}