// cypress/pages/LoginPage.js
// Page Object Model untuk halaman Login

class LoginPage {
  // Elemen-elemen di halaman login
  elements = {
    usernameInput: () => cy.get('[name="username"]'),
    passwordInput: () => cy.get('[name="password"]'),
    loginButton: () => cy.get('[type="submit"]'),
    errorMessage: () => cy.get(".oxd-alert-content-text"),
    logoOrangeHRM: () => cy.get(".orangehrm-login-logo"),
    usernameLabel: () => cy.get("label").contains("Username"),
    passwordLabel: () => cy.get("label").contains("Password"),
    forgotPasswordLink: () => cy.get(".orangehrm-login-forgot > p"),
    loginTitle: () => cy.get("h5"),
  };

  // Buka halaman login - pakai URL lengkap agar tidak conflict dengan baseUrl lokal
  visit() {
    cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
  }

  // Isi username
  typeUsername(username) {
    this.elements.usernameInput().clear().type(username);
  }

  // Isi password
  typePassword(password) {
    this.elements.passwordInput().clear().type(password);
  }

  // Klik tombol login
  clickLogin() {
    this.elements.loginButton().click();
  }

  // Login lengkap
  login(username, password) {
    this.typeUsername(username);
    this.typePassword(password);
    this.clickLogin();
  }

  // Ambil teks error
  getErrorMessage() {
    return this.elements.errorMessage();
  }

  // Klik forgot password
  clickForgotPassword() {
    this.elements.forgotPasswordLink().click();
  }
}
module.exports = new LoginPage();
