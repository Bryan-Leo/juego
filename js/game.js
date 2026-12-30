export const MIN_NUMBER = 1;
export const MAX_NUMBER = 100;
export const MAX_ATTEMPTS = 7;

export const Result = Object.freeze({
  INVALID: 'invalid',
  REPEATED: 'repeated',
  TOO_LOW: 'too-low',
  TOO_HIGH: 'too-high',
  WON: 'won',
  LOST: 'lost',
});

function randomSecret() {
  return Math.floor(Math.random() * (MAX_NUMBER - MIN_NUMBER + 1)) + MIN_NUMBER;
}

/** Reglas del juego, sin dependencia del navegador. */
export class Game {
  #secret;
  #guesses = [];
  #isOver = false;

  /** @param {number} [secret] Se puede fijar para las pruebas. */
  constructor(secret = randomSecret()) {
    this.#secret = secret;
  }

  get guesses() {
    return [...this.#guesses];
  }

  get attemptsLeft() {
    return MAX_ATTEMPTS - this.#guesses.length;
  }

  get isOver() {
    return this.#isOver;
  }

  /** El número secreto solo se revela al terminar la partida. */
  get secret() {
    return this.#isOver ? this.#secret : null;
  }

  /**
   * Los números inválidos o repetidos no consumen intentos.
   * @param {number} number
   * @returns {string} Uno de los valores de Result.
   */
  guess(number) {
    if (this.#isOver) {
      throw new Error('La partida ya terminó.');
    }
    if (!Number.isInteger(number) || number < MIN_NUMBER || number > MAX_NUMBER) {
      return Result.INVALID;
    }
    if (this.#guesses.includes(number)) {
      return Result.REPEATED;
    }

    this.#guesses.push(number);

    if (number === this.#secret) {
      this.#isOver = true;
      return Result.WON;
    }
    if (this.attemptsLeft === 0) {
      this.#isOver = true;
      return Result.LOST;
    }
    return number < this.#secret ? Result.TOO_LOW : Result.TOO_HIGH;
  }
}
