// cypress/e2e/dashboard_directory.cy.js

import dashboardPage from "../pages/DashboardPages";

// ─────────────────────────────────────────────
// Login langsung setiap test — paling reliable
// untuk OrangeHRM demo yang session-nya unstable
// ─────────────────────────────────────────────
const doLogin = () => {
  cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
  cy.get('[name="username"]').should("be.visible").clear().type("Admin");
  cy.get('[name="password"]').clear().type("admin123");
  cy.get('[type="submit"]').click();
  cy.url().should("include", "dashboard", { timeout: 15000 });
  cy.get(".oxd-topbar-header-breadcrumb h6", { timeout: 15000 }).should("be.visible");
};

describe("Dashboard & Directory Feature - OrangeHRM", () => {
  beforeEach(() => {
    // Login fresh tiap test — hindari masalah session
    doLogin();
  });

  // TC-0001
  it("TC-0001 - Dashboard tampil setelah login berhasil", () => {
    cy.url().should("include", "dashboard");
    dashboardPage.elements.dashboardTitle().should("be.visible").and("contain", "Dashboard");
  });

  // TC-0002
  it("TC-0002 - Sidebar dan menu navigasi tampil di halaman dashboard", () => {
    dashboardPage.elements.sidebarMenu().should("be.visible");
    dashboardPage.elements.menuDashboard().should("be.visible");
    dashboardPage.elements.menuDirectory().should("be.visible");
  });

  // TC-0003
  it("TC-0003 - API dashboard dipanggil saat halaman dimuat", () => {
    cy.intercept("GET", "**/api/v2/dashboard/**").as("dashboardData");
    dashboardPage.visit();
    cy.wait("@dashboardData", { timeout: 20000 }).then((interception) => {
      expect(interception.response.statusCode).to.equal(200);
    });
  });

  // TC-0004
  it("TC-0004 - Widget-widget dashboard tampil di halaman", () => {
    cy.get(".orangehrm-dashboard-widget", { timeout: 15000 }).should("have.length.at.least", 1);
  });

  // TC-0005
  it("TC-0005 - Berhasil navigasi ke halaman Directory dari sidebar", () => {
    dashboardPage.clickDirectory();
    cy.url().should("include", "directory");
    dashboardPage.directoryElements.pageTitle().should("contain", "Directory");
  });

  // TC-0006
  it("TC-0006 - API directory dipanggil dan daftar karyawan tampil", () => {
    cy.intercept("GET", "**/api/v2/directory/employees**").as("directoryAPI");
    dashboardPage.clickDirectory();
    cy.wait("@directoryAPI", { timeout: 15000 }).then((interception) => {
      expect(interception.response.statusCode).to.equal(200);
      expect(interception.response.body).to.have.property("data");
      expect(interception.response.body.data.length).to.be.greaterThan(0);
    });
    dashboardPage.directoryElements.employeeCards().should("have.length.at.least", 1);
  });

  // TC-0007
  it("TC-0007 - Search karyawan berdasarkan nama berhasil", () => {
    cy.intercept("GET", "**/api/v2/directory/employees**").as("initialLoad");
    dashboardPage.clickDirectory();
    cy.wait("@initialLoad", { timeout: 15000 });

    cy.intercept("GET", "**/api/v2/directory/employees**").as("searchResult");
    dashboardPage.searchByName("Admin");
    dashboardPage.clickSearch();
    cy.wait("@searchResult", { timeout: 15000 }).then((interception) => {
      expect(interception.response.statusCode).to.equal(200);
    });
  });
  // TC-0008
  it("TC-0008 - Mock data karyawan di directory menggunakan intercept", () => {
    cy.intercept("GET", "**/api/v2/directory/employees**", {
      statusCode: 200,
      body: {
        data: [
          {
            empNumber: 1,
            firstName: "Test",
            lastName: "User",
            jobTitle: { name: "Software Engineer" },
            location: { name: "Jakarta" },
          },
        ],
        meta: { total: 1 },
      },
    }).as("mockDirectory");
    dashboardPage.clickDirectory();
    cy.wait("@mockDirectory", { timeout: 15000 }).then((interception) => {
      expect(interception.response.body.data).to.have.length(1);
      expect(interception.response.body.data[0].firstName).to.equal("Test");
    });
  });

  // TC-009
  it("TC-009 - Berhasil kembali ke dashboard dari halaman directory", () => {
    dashboardPage.clickDirectory();
    cy.url().should("include", "directory");
    dashboardPage.clickDashboard();
    cy.url().should("include", "dashboard");
    dashboardPage.elements.dashboardTitle().should("contain", "Dashboard");
  });
});
