Cypress.Commands.add('openAuthPopup', () => {
  cy.contains('header a, header button', /შესვლა|Login|ავტორიზაცი/i)
    .first()
    .click({ force: true });
});

Cypress.Commands.add('openRegistration', () => {
  cy.openAuthPopup();
  cy.contains('a, button', /რეგისტრაცი|Register|Sign up/i)
    .first()
    .click({ force: true });
});

Cypress.Commands.add('register', (user) => {
  cy.contains('button, [role="button"], input[type="submit"]', /რეგისტრაცი|Register|Sign up/i)
    .first()
    .closest('form')
    .first()
    .within(() => {
      cy.get('input[name="fullName"], input[name="name"], input[placeholder*="სახელი"], input[placeholder*="Name"]')
        .first()
        .clear({ force: true })
        .type(user.fullName, { force: true });

      cy.get('input[type="email"], input[name*="mail"], input[placeholder*="mail"]')
        .first()
        .clear({ force: true })
        .type(user.email, { force: true });

      cy.get('input[type="password"]').then(($passwordInputs) => {
        cy.wrap($passwordInputs.first()).clear({ force: true }).type(user.password, { force: true });
        if ($passwordInputs.length > 1) {
          cy.wrap($passwordInputs.eq(1)).clear({ force: true }).type(user.password, { force: true });
        }
      });

      cy.get('input[type="tel"], input[name*="phone"]')
        .first()
        .clear({ force: true })
        .type(user.phone, { force: true });

      cy.get('input[name*="personal"], input[name*="pid"]')
        .first()
        .clear({ force: true })
        .type(user.personalId, { force: true });

      cy.get('input[type="checkbox"]').first().check({ force: true });

      cy.contains('button, [role="button"], input[type="submit"]', /რეგისტრაცი|Register|Sign up/i)
        .first()
        .click({ force: true });
    });
});

Cypress.Commands.add('login', (email, password) => {
  cy.contains('button, [role="button"], input[type="submit"]', /ავტორიზაცია|Login|Sign in/i)
    .first()
    .closest('form')
    .first()
    .within(() => {
      cy.get('input[type="email"], input[name*="mail"], input[placeholder*="mail"]')
        .first()
        .clear({ force: true })
        .type(email, { force: true });

      cy.get('input[type="password"]').first().clear({ force: true }).type(password, { force: true });

      cy.contains('button, [role="button"], input[type="submit"]', /ავტორიზაცია|Login|Sign in/i)
        .first()
        .click({ force: true });
    });
});

Cypress.Commands.add('search', (query) => {
  cy.get('header')
    .find('input[type="search"], input[placeholder*="Search"], input[placeholder*="ძებ"]')
    .first()
    .clear({ force: true })
    .type(`${query}{enter}`, { force: true });
});

Cypress.Commands.add('addFirstProductToCart', () => {
  cy.get('div.product-cart').first().click({ force: true });
});

Cypress.Commands.add('openCart', () => {
  cy.contains('header a, header button', /კალათ|Cart|Basket/i)
    .first()
    .click({ force: true });
});
