Cypress.Commands.add('fillInput', (selector, value) => {
  cy.get(`[data-cy="${selector}"]`).type(value);
});

Cypress.Commands.add('submitForm', () => {
  cy.get('form').submit();
});
