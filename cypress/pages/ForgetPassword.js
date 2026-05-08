class ForgotPasswordPage {
  elements = {
    pageTitle: () => cy.get("h6"),
    usernameInput: () => cy.get('[name="username"]'),
    resetButton: () => cy.get('[type="submit"]'),
    cancelButton: () => cy.get(".orangehrm-forgot-password-button--cancel"),
    successTitle: () => cy.get("h6"),
    successMessage: () => cy.get(".orangehrm-forgot-password-title--success"),
    backToLoginLink: () => cy.get(".orangehrm-forgot-password-button--back"),
  };
  visit() {
    cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/requestPasswordResetCode");
  }
  typeUsername(username) {
    this.elements.usernameInput().clear().type(username);
  }
  clickReset() {
    this.elements.resetButton().click();
  }
  clickCancel() {
    this.elements.cancelButton().click();
  }
  clickBackToLogin() {
    this.elements.backToLoginLink().click();
  }
  submitResetPassword(username) {
    this.typeUsername(username);
    this.clickReset();
  }
}
module.exports = new ForgotPasswordPage();
