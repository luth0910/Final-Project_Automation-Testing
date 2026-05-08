// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

// cypress/support/commands.js
// Custom commands untuk mempermudah test

// Command untuk login cepat tanpa melalui UI
Cypress.Commands.add("loginViaUI", (username = "Admin", password = "admin123") => {
  cy.visit("/web/index.php/auth/login");
  cy.get('[name="username"]').type(username);
  cy.get('[name="password"]').type(password);
  cy.get('[type="submit"]').click();
  cy.url().should("include", "dashboard");
});
Cypress.Commands.add("waitForPageLoad", () => {
  cy.get(".oxd-loading-spinner", { timeout: 10000 }).should("not.exist");
});
