// Моковые данные для ингредиентов
Cypress.Commands.add('mockIngredients', () => {
  cy.intercept('GET', '**/api/ingredients', { fixture: 'ingredients.json' }).as('getIngredients');
});

// Моковые данные для пользователя
Cypress.Commands.add('mockUser', () => {
  cy.intercept('GET', '**/api/auth/user', { fixture: 'user.json' }).as('getUser');
});

// Моковые данные для заказа
Cypress.Commands.add('mockOrder', () => {
  cy.intercept('POST', '**/api/orders', { fixture: 'order.json' }).as('orderBurger');
});

// Устанавливаем фейковые токены для авторизации
Cypress.Commands.add('setToken', () => {
  cy.window().then((window) => {
    window.localStorage.setItem('accessToken', 'mock-access-token');
    window.localStorage.setItem('refreshToken', 'mock-refresh-token');
  });
  cy.setCookie('accessToken', 'mock-access-token');
  cy.setCookie('refreshToken', 'mock-refresh-token');
});

// Перезаписываем стандартную команду для очистки localStorage
Cypress.Commands.overwrite('clearLocalStorage', () => {
  cy.window().then((window) => {
    window.localStorage.clear();
  });
});

// Дополнительная команда для очистки куки
Cypress.Commands.add('clearAuthCookies', () => {
  cy.clearCookie('accessToken');
  cy.clearCookie('refreshToken');
});
