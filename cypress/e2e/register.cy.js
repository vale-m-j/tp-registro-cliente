/// <reference types="cypress" />

describe('Formulario de Registro de Cliente', () => {

  beforeEach(() => {
    cy.visit('https://ticketazo.com.ar/auth/registerClient');
  });

  it('Debería registrar un cliente con datos válidos', () => {
    cy.fixture('register.ok.json').then((data) => {
      cy.fillInput("razon-social", data.razonSocial);
      cy.fillInput("email", data.email);
      cy.fillInput("telefono", data.telefono);
      cy.fillInput("cuit", data.cuit);
      cy.fillInput("password", data.password);
      cy.fillInput("confirm-password", data.confirmPassword);

      cy.submitForm();

      cy.contains('Registro exitoso').should('exist');
    });
  });

  it('Debería mostrar errores con datos inválidos', () => {
    cy.fixture('register.bad.json').then((data) => {
      cy.fillInput("razon-social", data.razonSocial);
      cy.fillInput("email", data.email);
      cy.fillInput("telefono", data.telefono);
      cy.fillInput("cuit", data.cuit);
      cy.fillInput("password", data.password);
      cy.fillInput("confirm-password", data.confirmPassword);

      cy.submitForm();

      cy.contains('error').should('exist');
    });
  });

});
