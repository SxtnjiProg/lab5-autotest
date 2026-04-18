import * as util from './sample.js';

describe('Array functions tests (Variant 24)', () => {

  // Тести для функції some
  describe('some() function', () => {
    test('1. має повертати true, якщо хоча б один елемент відповідає умові', () => {
      expect(util.some([1, 2, 3, 4], (el) => el > 3)).toBe(true);
    });
    test('2. має повертати false, якщо жоден елемент не відповідає умові', () => {
      expect(util.some([1, 2, 3, 4], (el) => el > 10)).toBe(false);
    });
    test('3. має повертати false для порожнього масиву', () => {
      expect(util.some([], (el) => el > 0)).toBe(false);
    });
    test('4. коректно працює з масивом рядків', () => {
      expect(util.some(['apple', 'banana', 'kiwi'], (str) => str.includes('ki'))).toBe(true);
    });
    test('5. коректно працює з масивом об`єктів', () => {
      const users = [{ age: 15 }, { age: 22 }];
      expect(util.some(users, (user) => user.age >= 18)).toBe(true);
    });
  });

  // Тести для функції every
  describe('every() function', () => {
    test('1. має повертати true, якщо всі елементи відповідають умові', () => {
      expect(util.every([2, 4, 6], (el) => el % 2 === 0)).toBe(true);
    });
    test('2. має повертати false, якщо хоча б один елемент порушує умову', () => {
      expect(util.every([2, 4, 5, 6], (el) => el % 2 === 0)).toBe(false);
    });
    test('3. має повертати true для порожнього масиву (особливість JS)', () => {
      expect(util.every([], (el) => el > 10)).toBe(true);
    });
    test('4. перевіряє довжину всіх рядків у масиві', () => {
      expect(util.every(['cat', 'dog', 'rat'], (str) => str.length === 3)).toBe(true);
    });
    test("5. правильно обробляє від'ємні числа", () => {
      expect(util.every([-1, -2, -3], (el) => el < 0)).toBe(true);
    });
  });

  // Тести для функції find
  describe('find() function', () => {
    test('1. має повертати перший елемент, що відповідає умові', () => {
      expect(util.find([5, 12, 8, 130, 44], (el) => el > 10)).toBe(12);
    });
    test('2. має повертати undefined, якщо елемент не знайдено', () => {
      expect(util.find([1, 2, 3], (el) => el === 10)).toBeUndefined();
    });
    test('3. має повертати undefined для порожнього масиву', () => {
      expect(util.find([], (el) => el > 0)).toBeUndefined();
    });
    test('4. знаходить об`єкт за властивістю', () => {
      const inventory = [{ name: 'apples', quantity: 2 }, { name: 'bananas', quantity: 0 }];
      expect(util.find(inventory, (item) => item.name === 'bananas')).toEqual({ name: 'bananas', quantity: 0 });
    });
    test('5. коректно працює з масивом булевих значень', () => {
      expect(util.find([false, false, true, false], (el) => el === true)).toBe(true);
    });
  });

});