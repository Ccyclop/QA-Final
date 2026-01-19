Cypress.Commands.add('openAuthPopup', () => {
  // Simple approach: click the login/auth button in header by text.
  cy.contains('header a, header button', /შესვლა|Login|ავტორიზაცი/i)
    .first()
    .click({ force: true });
});

Cypress.Commands.add('openRegistration', () => {
  // Simple approach: open auth popup first, then switch to registration.
  cy.openAuthPopup();
  cy.contains('a, button', /რეგისტრაცი|Register|Sign up/i)
    .first()
    .click({ force: true });
});

Cypress.Commands.add('register', (user) => {
  // Simple approach: find the form that has the Register submit button and fill common fields.
  // NOTE: Cypress uses jQuery selectors; CSS4 case-insensitive flags like `[attr*="x" i]` are not supported.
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
  // Simple approach: type into a search input in the header.
  cy.get('header')
    .find('input[type="search"], input[placeholder*="Search"], input[placeholder*="ძებ"]')
    .first()
    .clear({ force: true })
    .type(`${query}{enter}`, { force: true });
});

Cypress.Commands.add('addFirstProductToCart', () => {
  // Simple approach: click first Add-to-cart button/link on the page.
  cy.get('div.product-cart').first().click({ force: true });
});

Cypress.Commands.add('openCart', () => {
  // Simple approach: click cart in header by text.
  cy.contains('header a, header button', /კალათ|Cart|Basket/i)
    .first()
    .click({ force: true });
});
