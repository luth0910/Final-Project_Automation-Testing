import loginPage from "../pages/loginPages";
import forgotPasswordPage from "../pages/ForgetPassword";
describe("Forgot Password Feature - OrangeHRM", () => {
  beforeEach(() => {
    cy.clearAllCookies();
    cy.clearAllLocalStorage();
    forgotPasswordPage.visit();
  });
  // TC001: Tampilan Halaman Forgot Password

  it("TC0001 - Halaman forgot password tampil dengan benar", () => {
    cy.intercept("GET", "**/requestPasswordResetCode").as("forgotPage");
    forgotPasswordPage.visit();
    forgotPasswordPage.elements.pageTitle().should("be.visible").and("contain", "Reset Password");
    forgotPasswordPage.elements.usernameInput().should("be.visible");
    forgotPasswordPage.elements.resetButton().should("be.visible");
    forgotPasswordPage.elements.cancelButton().should("be.visible");
  });
  // TC0002: URL Halaman Forgot Password Benar
  it("TC0002 - URL halaman forgot password sudah benar", () => {
    cy.url().should("include", "requestPasswordResetCode");
  });
  // TC0003: Submit dengan Username Kosong
  it("TC0003 - Validasi error ketika username kosong", () => {
    forgotPasswordPage.elements.resetButton().click();
    cy.get(".oxd-input-field-error-message").should("be.visible").and("contain", "Required");
  });
  it("TC0004 - Klik cancel kembali ke halaman login", () => {
    forgotPasswordPage.elements.cancelButton().click();
    cy.url().should("include", "/auth/login");
  });
  // TC0005: Input Username Bisa Diketik
  it("TC0005 - Input username pada halaman forgot password bisa diketik", () => {
    forgotPasswordPage.typeUsername("TestAdmin");
    forgotPasswordPage.elements.usernameInput().should("have.value", "TestAdmin");
  });
  // TC0006: Akses Melalui Link di Halaman Login
  it("TC0006 - Akses halaman forgot password melalui link di halaman login", () => {
    // Mulai dari halaman login
    loginPage.visit();
    loginPage.clickForgotPassword();
    cy.url().should("include", "requestPasswordResetCode");
    forgotPasswordPage.elements.pageTitle().should("contain", "Reset Password");
  });
  // TC0007: Tombol Reset Password Ada dan Enabled
  it("TC0007 - Tombol Reset Password tidak disabled", () => {
    forgotPasswordPage.elements.resetButton().should("not.be.disabled").and("be.visible");
  });
  // TC0008: Tombol Cancel Ada dan Enabled
  it("TC0008 - Tombol Cancel tidak disabled dan bisa diklik", () => {
    forgotPasswordPage.elements.cancelButton().should("not.be.disabled").and("be.visible");
  });
});
