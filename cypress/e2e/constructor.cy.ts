beforeEach(() => {
  cy.mockIngredients();
  cy.visit('/');
  cy.wait('@getIngredients');
});

afterEach(() => {
  cy.clearCookies();
  cy.clearLocalStorage();
});

describe('Добавление ингредиентов в конструктор', () => {
  it('добавляет мясо (Говяжий метеорит) в конструктор', () => {
    cy.get('[data-testid="643d69a5c3f7b9001cfa0940"]').find('button').click(); // Мясо (Говяжий метеорит)

    cy.get('[data-cy="burger-constructor"]').within(() => {
      cy.get('[data-testid="constructor-643d69a5c3f7b9001cfa0940"]').should('exist'); // Проверяем, что мясо добавилось
    });
  });

  it('добавляет булку в конструктор', () => {
    cy.get('[data-testid="643d69a5c3f7b9001cfa093d"]').find('button').click(); // Булка (Флюоресцентная булка R2-D3)

    cy.get('[data-cy="burger-constructor"]').within(() => {
      cy.contains('Флюоресцентная булка R2-D3 (верх)').should('exist'); // Проверяем наличие булки
      cy.contains('Флюоресцентная булка R2-D3 (низ)').should('exist');   // Проверяем наличие нижней части булки
    });
  });
});

describe('Работа модального окна ингредиента', () => {
  it('открывает модальное окно для мяса (Говяжий метеорит) и проверяет отображаемые данные', () => {
  cy.get('[data-testid="643d69a5c3f7b9001cfa0940"]').find('a').click(); // Мясо (Говяжий метеорит)

  // Ожидаем появления модального окна
  cy.get('[data-testid="modal"]').should('be.visible');

  // Проверяем, что данные отображаются в соответствующих элементах
  cy.get('[data-testid="ingredient-name"]').should('contain.text', 'Говяжий метеорит (отбивная)');
  cy.get('[data-testid="calories"]').should('contain.text', '2674');
  cy.get('[data-testid="proteins"]').should('contain.text', '800');
  cy.get('[data-testid="fats"]').should('contain.text', '800');
  cy.get('[data-testid="carbs"]').should('contain.text', '300');
});

  it('закрывает модальное окно по крестику', () => {
    cy.get('[data-testid="643d69a5c3f7b9001cfa0940"]').find('a').click(); // Мясо (Говяжий метеорит)
    cy.get('[data-testid="modal"]')
      .first()
      .within(() => {
        cy.get('[data-testid="modal-close"]').click(); // Закрытие по крестику
      });
    cy.get('[data-testid="modal"]').should('not.exist');
  });

  it('закрытие модального окна при клике на оверлей', () => {
    cy.get('[data-testid="643d69a5c3f7b9001cfa093d"]').click(); // Булка (Флюоресцентная булка R2-D3)
    cy.get('[data-testid="modal-overlay"]').click({ force: true }); // Клик по оверлею

    cy.get('[data-testid="modal"]').should('not.exist');
  });
});

describe('Создание заказа', () => {
  beforeEach(() => {
    cy.mockUser();
    cy.setToken();
    cy.mockOrder();
    cy.reload();
    cy.wait('@getUser');
  });

  it('создает заказ и показывает номер', () => {
    cy.get('[data-testid="643d69a5c3f7b9001cfa093d"]').find('button').click(); // Булка
    cy.get('[data-testid="643d69a5c3f7b9001cfa0940"]').find('button').click(); // Мясо

    cy.get('[data-cy="burger-constructor"]').within(() => {
      cy.get('[data-testid="constructor-orderButton"]').click(); // Клик по кнопке для заказа
    });

    cy.wait('@orderBurger');
    cy.get('[data-testid="modal"]').should('be.visible').contains('534534'); // Проверка номера заказа
  });

  it('закрывает модальное окно заказа и очищает конструктор', () => {
    cy.get('[data-testid="643d69a5c3f7b9001cfa093d"]').find('button').click(); // Булка
    cy.get('[data-testid="643d69a5c3f7b9001cfa0940"]').find('button').click(); // Мясо

    cy.get('[data-cy="burger-constructor"]').within(() => {
      cy.get('[data-testid="constructor-orderButton"]').click(); // Клик по кнопке для заказа
    });

    cy.wait('@orderBurger');

    cy.get('[data-testid="modal"]')
      .first()
      .within(() => {
        cy.get('[data-testid="modal-close"]').click(); // Закрытие модального окна
      });

    cy.get('[data-testid="modal"]').should('not.exist');

    cy.get('[data-cy="burger-constructor"]').within(() => {
      cy.contains('Выберите булки').should('exist');
      cy.contains('Выберите начинку').should('exist');
    });
  });
});
