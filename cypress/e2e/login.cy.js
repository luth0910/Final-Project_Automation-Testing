import loginPage from "../pages/loginPages";

describe("Login Feature - OrangeHRM", () => {
  beforeEach(() => {
    loginPage.visit();
  });

  // TC 001: Tampilan Halaman Login
  it("TC01 - Halaman login tampil dengan benar", () => {
    cy.intercept("GET", "**/auth/login").as("loginPage");
    loginPage.visit();
    loginPage.elements.logoOrangeHRM().should("be.visible");
    loginPage.elements.loginTitle().should("contain", "Login");
    loginPage.elements.usernameInput().should("be.visible");
    loginPage.elements.passwordInput().should("be.visible");
    loginPage.elements.loginButton().should("be.visible");
    loginPage.elements.forgotPasswordLink().should("be.visible");
  });

  // TC 002: Login Berhasil
  it("TC02 - Login berhasil dengan username dan password yang benar", () => {
    cy.intercept("POST", "**/auth/validate").as("loginRequest");
    loginPage.login("Admin", "admin123");
    cy.wait("@loginRequest").then((interception) => {
      expect(interception.response.statusCode).to.be.oneOf([200, 302]);
    });
    cy.url().should("include", "dashboard");
  });

  // TC 003: Login Gagal - Password Salah
  it("TC03 - Login gagal dengan password yang salah", () => {
    cy.intercept("POST", "**/auth/validate").as("loginFail");
    loginPage.login("Admin", "passwordsalah123");
    cy.wait("@loginFail");
    loginPage.getErrorMessage().should("be.visible").and("contain", "Invalid credentials");
  });

  // TC 004: Login Gagal - Username Salah
  it("TC04 - Login gagal dengan username yang salah", () => {
    cy.intercept("POST", "**/auth/validate").as("loginFail");
    loginPage.login("UserSalah999", "admin123");
    cy.wait("@loginFail");
    loginPage.getErrorMessage().should("be.visible").and("contain", "Invalid credentials");
  });

  // TC 005: Login Gagal - Field Kosong
  it("TC05 - Login gagal ketika username dan password kosong", () => {
    loginPage.elements.loginButton().click();
    cy.get(".oxd-input-field-error-message").should("be.visible").and("contain", "Required");
  });

  // TC 006: Login Gagal - Hanya Username
  it("TC06 - Login gagal ketika hanya username yang diisi", () => {
    loginPage.typeUsername("Admin");
    loginPage.elements.loginButton().click();
    cy.get(".oxd-input-field-error-message").should("be.visible").and("contain", "Required");
  });

  // TC 007: Login Gagal - Hanya Password
  it("TC07 - Login gagal ketika hanya password yang diisi", () => {
    loginPage.typePassword("admin123");
    loginPage.elements.loginButton().click();
    cy.get(".oxd-input-field-error-message").should("be.visible").and("contain", "Required");
  });

  // TC 008: Password Tersembunyi
  it("TC08 - Password tampil dalam bentuk tersembunyi", () => {
    loginPage.typePassword("admin123");
    loginPage.elements.passwordInput().should("have.attr", "type", "password");
  });

  // TC 009: Navigasi ke Halaman Forgot Password
  it("TC09 - Klik 'Forgot your password?' mengarahkan ke halaman reset password", () => {
    loginPage.elements.forgotPasswordLink().click();
    cy.url().should("include", "requestPasswordResetCode");
    cy.contains("Reset Password").should("be.visible");
  });

  it("TC10 - Setelah logout, user tidak bisa mengakses halaman dashboard", () => {
    cy.intercept("POST", "**/auth/validate").as("loginRequest");
    loginPage.login("Admin", "admin123");
    cy.wait("@loginRequest");
    cy.url().should("include", "dashboard");

    cy.get(".oxd-userdropdown-tab").click();
    cy.contains("Logout").click();
    cy.url().should("include", "auth/login");
    cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");
    cy.url().should("include", "auth/login");
  });

  // TC 011: Input Username Case-Sensitive
  it("TC11 - Login gagal dengan username yang tidak terdaftar di sistem", () => {
    cy.intercept("POST", "**/auth/validate").as("loginFail");
    loginPage.login("AdminXYZ123", "admin123");
    cy.wait("@loginFail");
    cy.url().should("not.include", "dashboard");
    loginPage.getErrorMessage().should("be.visible").and("contain", "Invalid credentials");
  });

  // TC 012: Login dengan Spasi di Awal/Akhir Username
  it("TC12 - Login gagal dengan spasi di awal dan akhir username", () => {
    cy.intercept("POST", "**/auth/validate").as("loginFail");
    loginPage.login("  Admin  ", "admin123");
    cy.wait("@loginFail");
    loginPage.getErrorMessage().should("be.visible").and("contain", "Invalid credentials");
  });
  it("TC13 - Tombol login tidak bisa diklik dua kali saat request sedang berjalan", () => {
    let requestCount = 0;

    cy.intercept("POST", "**/auth/validate", (req) => {
      requestCount++;
      req.on("response", (res) => {
        res.setDelay(3000);
      });
    }).as("loginSlow");

    loginPage.typeUsername("Admin");
    loginPage.typePassword("admin123");
    loginPage.elements.loginButton().click();
    loginPage.elements.loginButton().click();
    loginPage.elements.loginButton().click();

    cy.wait("@loginSlow").then(() => {
      expect(requestCount).to.equal(1);
    });
  });
});
