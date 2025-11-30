

export default class Validator {
  static validateUsername(username) {
    // Первая проверка: допустимый набор символов
    const allowedCharactersRegex = /^([A-Za-z0-9_-])+$/;

    // Вторая проверка: не более 3 последовательных цифр подряд
    const noThreeDigitsInARowRegex = /\d{4,}/;

    // Третья проверка: начало и конец строки не содержат число, подчёркивание или тире
    const startsAndEndsProperlyRegex = /^[^0-9_-](.*?)[^0-9_-]$/;

    // Проверяем каждую регулярку отдельно
    if (!allowedCharactersRegex.test(username)) {
      throw new Error(`Недопустимые символы в имени пользователя "${username}"`);
      //return false;
    }

    if (noThreeDigitsInARowRegex.test(username)) {
      throw new Error(`Имя пользователя "${username}" содержит более 3 цифры подряд`);
      //return false
    }

    if (!startsAndEndsProperlyRegex.test(username)) {
      throw new Error(`Имя пользователя "${username}" начинается или заканчивается запрещённым символом`);
      //return false
    }

    return true;
  }
}