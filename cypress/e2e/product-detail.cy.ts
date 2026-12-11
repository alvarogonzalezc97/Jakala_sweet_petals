const product = {
  id: '1',
  name: 'Orquídea',
  binomialName: 'Ophrys tenthredinifera',
  price: 3.25,
  imgUrl: 'https://example.com/ophrys.jpeg',
  wateringsPerWeek: 1,
  fertilizerType: 'phosphorus',
  heightInCm: 30,
};

describe('Product detail', () => {
  beforeEach(() => {
    cy.intercept('GET', '**/api/v1/product/*', {
      statusCode: 200,
      body: product,
    }).as('getProduct');
  });

  it('shows the breadcrumbs and the product card', () => {
    cy.viewport(1280, 800);
    cy.visit('/products/1');
    cy.wait('@getProduct');

    cy.get('nav a[href="/"]').should('contain', 'Inicio');
    cy.get('nav').should('contain', 'Orquídea');

    cy.get('main h1').should('have.text', 'Orquídea');
    cy.contains('Ophrys tenthredinifera').should('be.visible');
    cy.contains('3,25 €').should('be.visible');
    cy.contains('· Regar 1 vez por semana').should('be.visible');
    cy.contains('· Fertilizar con fósforo').should('be.visible');

    cy.get('.product-detail-image').should('have.attr', 'src', product.imgUrl);

    cy.contains('button', 'Añadir al carrito').should('be.enabled').click();
    cy.url().should('include', '/products/1');
    cy.get('main h1').should('have.text', 'Orquídea');
    cy.get('[data-cy="status-message"]').should('not.exist');
  });

  it('goes back to the list from the breadcrumbs', () => {
    cy.intercept('GET', '**/api/v1/product', {
      statusCode: 200,
      body: [product],
    }).as('getProducts');

    cy.visit('/products/1');
    cy.wait('@getProduct');

    cy.get('nav a[href="/"]').click();
    cy.wait('@getProducts');

    cy.url().should('not.include', '/products/');
    cy.get('[data-cy="product-card"]').should('have.length', 1);
  });

  it('shows the not-found state when the product does not exist', () => {
    cy.intercept('GET', '**/api/v1/product/*', {
      statusCode: 404,
      body: 'not found',
    }).as('getProductNotFound');

    cy.visit('/products/999');
    cy.wait('@getProductNotFound');

    cy.get('[data-cy="status-message"]').should(
      'contain',
      'Producto no encontrado',
    );
    cy.contains('Volver al inicio').should('have.attr', 'href', '/');
  });

  it('shows the error state when the API fails', () => {
    cy.intercept('GET', '**/api/v1/product/*', {
      statusCode: 500,
      body: 'error',
    }).as('getProductFailure');

    cy.visit('/products/1');
    cy.wait('@getProductFailure');

    cy.get('[data-cy="status-message"]').should('contain', 'Error al cargar');
  });
});
