import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Game, MAX_ATTEMPTS, MAX_NUMBER, MIN_NUMBER, Result } from '../js/game.js';

test('indica si el número secreto es mayor o menor', () => {
  const game = new Game(50);
  assert.equal(game.guess(20), Result.TOO_LOW);
  assert.equal(game.guess(80), Result.TOO_HIGH);
  assert.deepEqual(game.guesses, [20, 80]);
});

test('se gana al acertar y solo entonces se revela el secreto', () => {
  const game = new Game(50);
  assert.equal(game.secret, null);
  assert.equal(game.guess(50), Result.WON);
  assert.equal(game.isOver, true);
  assert.equal(game.secret, 50);
  assert.throws(() => game.guess(10));
});

test('se pierde al agotar los intentos', () => {
  const game = new Game(100);
  for (let number = 1; number < MAX_ATTEMPTS; number += 1) {
    assert.equal(game.guess(number), Result.TOO_LOW);
  }
  assert.equal(game.guess(MAX_ATTEMPTS), Result.LOST);
  assert.equal(game.isOver, true);
});

test('se puede ganar en el último intento', () => {
  const game = new Game(100);
  for (let number = 1; number < MAX_ATTEMPTS; number += 1) {
    game.guess(number);
  }
  assert.equal(game.guess(100), Result.WON);
});

test('los números inválidos o repetidos no gastan intentos', () => {
  const game = new Game(50);
  for (const value of [NaN, 1.5, MIN_NUMBER - 1, MAX_NUMBER + 1]) {
    assert.equal(game.guess(value), Result.INVALID);
  }
  game.guess(10);
  assert.equal(game.guess(10), Result.REPEATED);
  assert.equal(game.attemptsLeft, MAX_ATTEMPTS - 1);
});
