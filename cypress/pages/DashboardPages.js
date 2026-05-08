// cypress/pages/DashboardPages.js
// Page Object Model untuk halaman Dashboard & Menu Directory

class DashboardPage {
  // Elemen Dashboard
  elements = {
    dashboardTitle: () => cy.get(".oxd-topbar-header-breadcrumb h6"),
    userDropdown: () => cy.get(".oxd-userdropdown-tab"),
    logoutButton: () => cy.get(".oxd-userdropdown-menu .oxd-userdropdown-link").contains("Logout"),
    sidebarMenu: () => cy.get(".oxd-main-menu"),
    searchInput: () => cy.get('[placeholder="Search"]'),

    // Widget dashboard
    timeAtWork: () => cy.get(".orangehrm-dashboard-widget").first(),
    myActions: () => cy.get(".orangehrm-dashboard-widget").eq(1),

    // Menu navigasi
    menuDashboard: () => cy.get(".oxd-main-menu-item--name").contains("Dashboard"),
    menuDirectory: () => cy.get(".oxd-main-menu-item--name").contains("Directory"),
  };

  // Elemen halaman Directory
  directoryElements = {
    pageTitle: () => cy.get(".oxd-topbar-header-breadcrumb h6"),
    searchNameInput: () => cy.get(".oxd-autocomplete-text-input input").first(),
    jobTitleDropdown: () => cy.get(".oxd-select-text").eq(0),
    locationDropdown: () => cy.get(".oxd-select-text").eq(1),
    searchButton: () => cy.get('button[type="submit"]'),
    resetButton: () => cy.get('button[type="reset"]'),
    employeeCards: () => cy.get(".orangehrm-directory-card"),
    noRecordsText: () => cy.get(".orangehrm-horizontal-padding span"),
    totalRecords: () => cy.get(".orangehrm-directory-result span"),
  };

  visit() {
    cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");
  }

  visitDirectory() {
    cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/directory/viewDirectory");
  }

  clickDirectory() {
    this.elements.menuDirectory().click();
    cy.url().should("include", "directory");
  }

  clickDashboard() {
    this.elements.menuDashboard().click();
    cy.url().should("include", "dashboard");
  }

  searchByName(name) {
    this.directoryElements.searchNameInput().clear().type(name);
  }

  clickSearch() {
    this.directoryElements.searchButton().click();
  }

  clickReset() {
    this.directoryElements.resetButton().click();
  }

  logout() {
    this.elements.userDropdown().click();
    cy.get(".oxd-userdropdown-menu").should("be.visible");
    this.elements.logoutButton().click();
  }
}

module.exports = new DashboardPage();
