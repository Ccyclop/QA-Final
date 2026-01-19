describe('Authorization (Login)', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('TC-3: Authorization – Login with valid credentials', () => {
    cy.fixture('user').then((user) => {
      cy.openAuthPopup();
      cy.login(user.email, user.password);
    });

    cy.contains('header', /გასვლა|Logout|Profile|პროფილ/i).should('be.visible');
    cy.url().should('include', '/ka');
  });
});
