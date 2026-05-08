import loginPage from "../pages/loginPages";
describe("Login Feature - OrangeHRM", () => {
  beforeEach(() => {
    loginPage.visit();
  });
  // TC 001: Tampilan Halaman Login
  it("TC01 - Halaman login tampil dengan benar", () => {
    // Intercept request untuk memastikan halaman berhasil dimuat
    cy.intercept("GET", "**/auth/login").as("loginPage");
    loginPage.visit();
    loginPage.elements.logoOrangeHRM().should("be.visible");
    loginPage.elements.loginTitle().should("contain", "Login");
    loginPage.elements.usernameInput().should("be.visible");
    loginPage.elements.passwordInput().should("be.visible");
    loginPage.elements.loginButton().should("be.visible");
    loginPage.elements.forgotPasswordLink().should("be.visible");
  });

  //  TC 002: Login Berhasil
  it("TC02 - Login berhasil dengan username dan password yang benar", () => {
    // Intercept API login
    cy.intercept("POST", "**/auth/validate").as("loginRequest");
    loginPage.login("Admin", "admin123");
    cy.wait("@loginRequest").then((interception) => {
      expect(interception.response.statusCode).to.be.oneOf([200, 302]);
    });
    cy.url().should("include", "dashboard");
  });
  //  TC 003: Login Gagal - Password Salah
  it("TC03 - Login gagal dengan password yang salah", () => {
    // Intercept API login
    cy.intercept("POST", "**/auth/validate").as("loginFail");
    loginPage.login("Admin", "passwordsalah123");
    cy.wait("@loginFail");
    loginPage.getErrorMessage().should("be.visible").and("contain", "Invalid credentials");
  });
  //  TC 004: Login Gagal - Username Salah
  it("TC04 - Login gagal dengan username yang salah", () => {
    cy.intercept("POST", "**/auth/validate").as("loginFail");
    loginPage.login("UserSalah999", "admin123");
    cy.wait("@loginFail");
    loginPage.getErrorMessage().should("be.visible").and("contain", "Invalid credentials");
  });

  //  TC 005: Login Gagal - Field Kosong
  it("TC05 - Login gagal ketika username dan password kosong", () => {
    loginPage.elements.loginButton().click();
    cy.get(".oxd-input-field-error-message").should("be.visible").and("contain", "Required");
  });
  //  TC 006: Login Gagal - Hanya Username
  it("TC06 - Login gagal ketika hanya username yang diisi", () => {
    loginPage.typeUsername("Admin");
    loginPage.elements.loginButton().click();
    cy.get(".oxd-input-field-error-message").should("be.visible").and("contain", "Required");
  });
  //  TC 007: Login Gagal - Hanya Password
  it("TC07 - Login gagal ketika hanya password yang diisi", () => {
    loginPage.typePassword("admin123");
    loginPage.elements.loginButton().click();
    cy.get(".oxd-input-field-error-message").should("be.visible").and("contain", "Required");
  });
});
