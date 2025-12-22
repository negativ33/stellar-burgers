type TIngredient = { name: string };
const MODAL_SELECTOR = '[data-cy=modal]';

const addIngredient = (name: string) => {
  cy.contains('p', name)
    .parents('li')
    .find('button')
    .contains('Добавить')
    .click();
};

describe('Конструктор бургера', () => {
  beforeEach(() => {
    cy.intercept('GET', '**/ingredients', { fixture: 'ingredients.json' }).as(
      'getIngredients'
    );
    cy.setCookie('accessToken', 'test-access-token');
    cy.window().then((win) => {
      win.localStorage.setItem('refreshToken', 'test-refresh-token');
    });
    cy.visit('/');
    cy.wait('@getIngredients');
  });

  afterEach(() => {
    cy.clearAllCookies();
    cy.window().then((win) => win.localStorage.clear());
  });

  it('добавляет булку и начинку в конструктор', () => {
    cy.fixture<{ data: TIngredient[] }>('ingredients.json').then(({ data }) => {
      const [bun, filling] = data;
      addIngredient(bun.name);
      addIngredient(filling.name);

      cy.get('[data-cy=burger-constructor]').within(() => {
        cy.contains(`${bun.name} (верх)`).should('exist');
        cy.contains(`${bun.name} (низ)`).should('exist');
        cy.contains(filling.name).should('exist');
      });
    });
  });

  it('открывает и закрывает модалку ингредиента', () => {
    cy.fixture<{ data: TIngredient[] }>('ingredients.json').then(({ data }) => {
      const [bun, filling, sauce] = data;

      cy.contains('p', bun.name).click();
      cy.contains('h3', 'Детали ингредиента').should('be.visible');
      cy.contains('h3', bun.name).should('be.visible');
      cy.get('[data-cy=modal-close]').click();
      cy.get(MODAL_SELECTOR).should('not.exist');

      cy.contains('p', sauce.name).click();
      cy.contains('h3', 'Детали ингредиента').should('be.visible');
      cy.get('[data-cy=modal-overlay]').click({ force: true });
      cy.get(MODAL_SELECTOR).should('not.exist');
    });
  });

  it('создает заказ, показывает номер и очищает конструктор', () => {
    cy.intercept('GET', '**/auth/user', { fixture: 'user.json' }).as('getUser');
    cy.intercept('POST', '**/orders', { fixture: 'order.json' }).as(
      'createOrder'
    );

    cy.fixture<{ data: TIngredient[] }>('ingredients.json').then(({ data }) => {
      const [bun, filling, sauce] = data;

      addIngredient(bun.name);
      addIngredient(filling.name);
      addIngredient(sauce.name);

      cy.contains('button', 'Оформить заказ').click();
      cy.wait('@createOrder');
      cy.contains('[data-cy=order-number]', '424242').should('be.visible');

      cy.get('[data-cy=modal-close]').click();
      cy.get(MODAL_SELECTOR).should('not.exist');

      cy.get('[data-cy=burger-constructor]').within(() => {
        cy.contains('Добавьте булку').should('exist');
        cy.contains('Добавьте начинку').should('exist');
      });
    });
  });
});
