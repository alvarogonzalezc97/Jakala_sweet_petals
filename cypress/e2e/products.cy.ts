const products = [
  {
    id: '1',
    name: 'Orquídea',
    binomialName: 'Ophrys tenthredinifera',
    price: 4.95,
    imgUrl: 'https://example.com/ophrys.jpeg',
    wateringsPerWeek: 1,
    fertilizerType: 'phosphorus',
    heightInCm: 30,
  },
  {
    id: '2',
    name: 'Rosa',
    binomialName: 'Rosa canina',
    price: 3.5,
    imgUrl: 'https://example.com/rosa.jpeg',
    wateringsPerWeek: 2,
    fertilizerType: 'nitrogen',
    heightInCm: 60,
  },
  {
    id: '3',
    name: 'Lirio',
    binomialName: 'Lilium candidum',
    price: 5.2,
    imgUrl: 'https://example.com/lilium.jpeg',
    wateringsPerWeek: 1,
    fertilizerType: 'phosphorus',
    heightInCm: 45,
  },
  {
    id: '4',
    name: 'Petunia',
    binomialName: 'Petunia axillaris',
    price: 5.45,
    imgUrl: 'https://example.com/Petunia.jpeg',
    wateringsPerWeek: 1,
    fertilizerType: 'phosphorus',
    heightInCm: 25,
  },
  {
    id: '5',
    name: 'Aloe',
    binomialName: 'Aloe vera',
    price: 3.25,
    imgUrl: 'https://example.com/Aloe.jpeg',
    wateringsPerWeek: 1,
    fertilizerType: 'phosphorus',
    heightInCm: 15,
  },
];

function countRows($cards: JQuery<HTMLElement>): number {
  const tops = [...$cards].map((card) => card.getBoundingClientRect().top);
  return new Set(tops).size;
}

describe('Product list', () => {
  beforeEach(() => {
    cy.intercept('GET', '**/api/v1/product', {
      statusCode: 200,
      body: products,
    }).as('getProducts');
  });

  it('shows three products per row on desktop', () => {
    cy.viewport(1280, 800);
    cy.visit('/');
    cy.wait('@getProducts');

    cy.get('[data-cy="product-card"]')
      .should('have.length', 5)
      .should(($cards) => {
        expect(countRows($cards)).to.eq(2);
      });
  });

  it('filters the list with the search bar', () => {
    cy.visit('/');
    cy.wait('@getProducts');

    cy.get('[data-cy="search-bar"]').type('rosa');

    cy.get('[data-cy="product-card"]').should('have.length', 1);
    cy.contains('Rosa').should('be.visible');
    cy.contains('Orquídea').should('not.exist');
  });

  it('shows the no-results state when nothing matches', () => {
    cy.visit('/');
    cy.wait('@getProducts');

    cy.get('[data-cy="search-bar"]').type('tulipán');

    cy.get('[data-cy="status-message"]').should('contain', 'Sin resultados');
  });

  it('navigates to the product detail', () => {
    cy.intercept('GET', '**/api/v1/product/*', {
      statusCode: 200,
      body: products[0],
    }).as('getProduct');

    cy.visit('/');
    cy.wait('@getProducts');

    cy.get('.product-card-go').first().click();
    cy.wait('@getProduct');

    cy.url().should('include', '/products/1');
    cy.get('main h1').should('have.text', 'Orquídea');
  });

  it('shows the error state when the API fails', () => {
    cy.intercept('GET', '**/api/v1/product', {
      statusCode: 500,
      body: 'error',
    }).as('getProductsFailure');
    cy.visit('/');
    cy.wait('@getProductsFailure');

    cy.get('[data-cy="status-message"]').should('contain', 'Error al cargar');
  });

  it('redirects unknown URLs to the product list', () => {
    cy.visit('/no-such-page');
    cy.wait('@getProducts');

    cy.location('pathname').should('eq', '/');
    cy.get('[data-cy="product-card"]').should('have.length', 5);
  });

  it('updates the document language and title when switching to EN', () => {
    cy.visit('/');
    cy.wait('@getProducts');

    cy.title().should('eq', 'Dulces Pétalos');
    cy.get('html').should('have.attr', 'lang', 'es');

    cy.contains('button', 'EN').click();

    cy.get('html').should('have.attr', 'lang', 'en');
    cy.contains('button', 'ES').click();
    cy.get('html').should('have.attr', 'lang', 'es');
  });
});
