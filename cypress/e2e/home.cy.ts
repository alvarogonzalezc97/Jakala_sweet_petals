describe('Home page', () => {
  it('shows the store title and welcome message', () => {
    cy.visit('/');

    cy.get('[data-cy="app-title"]')
      .should('be.visible')
      .and('have.text', 'Dulces Pétalos');
    cy.get('[data-cy="home-welcome"]')
      .should('be.visible')
      .and('have.text', 'Bienvenido a la tienda');
  });
});
