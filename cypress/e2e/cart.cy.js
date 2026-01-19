const qtySelector = 'input[type="text"][readonly="readonly"]';
const totalSelector = '[data-testid*="total"], [class*="total"]';

describe('Cart', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('TC-4: Cart – Add product from product listing/search', () => {
    cy.fixture('search').then(({ query }) => {
      cy.search(query);
      cy.addFirstProductToCart();
      cy.openCart();
    });

    cy.get(qtySelector).should('exist');
    cy.get(qtySelector).first().invoke('val').should('not.eq', '0');
  });

  it('TC-5: Cart – Increase quantity from cart page', () => {
    cy.fixture('search').then(({ query }) => {
      cy.search(query);
      cy.addFirstProductToCart();
      cy.openCart();
    });

    cy.get(qtySelector)
      .first()
      .invoke('val')
      .then((qtyBefore) => {
        cy.get('button.change-qty-by-one')
          .first()
          .click()
        cy.get(qtySelector).first().invoke('val').should('not.equal', qtyBefore)
      });
  });
});
