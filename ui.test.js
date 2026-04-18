import { Builder, By, Key, until } from 'selenium-webdriver';
import edge from 'selenium-webdriver/edge.js';

// Збільшуємо таймаут для Jest
jest.setTimeout(60000);

describe('UI Testing (Lab 5 - The Internet Full)', () => {
  let driver;

  beforeAll(async () => {
    const options = new edge.Options();
    driver = await new Builder()
      .forBrowser('MicrosoftEdge')
      .setEdgeOptions(options)
      .build();
  });

  afterAll(async () => {
    if (driver) {
      await driver.quit();
    }
  });

  // Тест 1: Перевірка заголовка сторінки
  test('1. Перевірка тексту заголовка на сторінці Add/Remove', async () => {
    await driver.get('https://the-internet.herokuapp.com/add_remove_elements/');
    const header = await driver.wait(until.elementLocated(By.css('h3')), 10000);
    expect(await header.getText()).toBe('Add/Remove Elements');
  });

  // Тест 2: Додавання та видалення елемента (Взаємодія)
  test('2. Додавання та поява кнопки Delete', async () => {
    await driver.get('https://the-internet.herokuapp.com/add_remove_elements/');
    const addBtn = await driver.findElement(By.xpath('//button[text()="Add Element"]'));
    await addBtn.click();
    
    const deleteBtn = await driver.wait(until.elementLocated(By.className('added-manually')), 5000);
    expect(await deleteBtn.isDisplayed()).toBe(true);
  });

  // Тест 3: Робота з чекбоксами
  test('3. Перевірка стану чекбоксів', async () => {
    await driver.get('https://the-internet.herokuapp.com/checkboxes');
    const checkboxes = await driver.findElements(By.css('input[type="checkbox"]'));
    
    // Перевіряємо, що другий чекбокс за замовчуванням вибраний
    expect(await checkboxes[1].isSelected()).toBe(true);
  });

  // Тест 4: Авторизація (негативний кейс)
  test('4. Повідомлення про помилку при неправильному логіні', async () => {
    await driver.get('https://the-internet.herokuapp.com/login');
    
    await driver.findElement(By.id('username')).sendKeys('wrong_user');
    await driver.findElement(By.id('password')).sendKeys('wrong_password', Key.RETURN);
    
    const flashMessage = await driver.wait(until.elementLocated(By.id('flash')), 10000);
    expect(await flashMessage.getText()).toContain('Your username is invalid!');
  });

  // Тест 5: Перевірка випадаючого списку (Dropdown)
  test('5. Вибір опції у випадаючому списку', async () => {
    await driver.get('https://the-internet.herokuapp.com/dropdown');
    
    const dropdown = await driver.findElement(By.id('dropdown'));
    await dropdown.click();
    
    const option2 = await driver.findElement(By.css('option[value="2"]'));
    await option2.click();
    
    expect(await option2.isSelected()).toBe(true);
  });
});