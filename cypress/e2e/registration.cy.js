describe('Registration', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('TC-1: Registration – Happy Path', () => {
    cy.fixture('user').then((user) => {
      cy.openRegistration();
      cy.register(user);
    });

    cy.contains(/წარმატ|Success/i).should('be.visible');
    cy.url().should('include', '/ka');
  });

  it('TC-2: Registration – Invalid Email', () => {
    cy.fixture('invalidUser').then((user) => {
      cy.openRegistration();
      cy.register(user)
    });

    cy.contains(/წარმატ|Success/i).should('not.be.visible');
  });
});
