import { Game, MAX_ATTEMPTS, MAX_NUMBER, MIN_NUMBER, Result } from './game.js';

const form = document.querySelector('#guess-form');
const input = document.querySelector('#guess-input');
const guessButton = document.querySelector('#guess-button');
const restartButton = document.querySelector('#restart-button');
const message = document.querySelector('#message');
const attemptsLeft = document.querySelector('#attempts-left');
const history = document.querySelector('#history');
const instructions = document.querySelector('#instructions');

let game;

function messageFor(result, number) {
  switch (result) {
    case Result.INVALID:
      return `Escribe un número entero del ${MIN_NUMBER} al ${MAX_NUMBER}.`;
    case Result.REPEATED:
      return `Ya probaste el ${number}.`;
    case Result.TOO_LOW:
      return `El número es mayor que ${number}.`;
    case Result.TOO_HIGH:
      return `El número es menor que ${number}.`;
    case Result.WON:
      return `¡Ganaste! Era el ${game.secret}.`;
    case Result.LOST:
      return `Perdiste. Era el ${game.secret}.`;
    default:
      throw new Error(`Resultado desconocido: ${result}`);
  }
}

function render() {
  attemptsLeft.textContent = game.attemptsLeft;
  history.textContent = game.guesses.join(', ') || 'ninguno';
  input.disabled = game.isOver;
  guessButton.disabled = game.isOver;
  restartButton.hidden = !game.isOver;
}

function startGame() {
  game = new Game();
  message.textContent = '';
  form.reset();
  render();
  input.focus();
}

function handleGuess(event) {
  event.preventDefault();

  // Un campo vacío da NaN, que el juego trata como inválido.
  const number = input.valueAsNumber;
  const result = game.guess(number);

  message.textContent = messageFor(result, number);
  form.reset();
  render();

  if (game.isOver) {
    restartButton.focus();
  } else {
    input.focus();
  }
}

instructions.textContent =
  `Pensé un número del ${MIN_NUMBER} al ${MAX_NUMBER}. Tienes ${MAX_ATTEMPTS} intentos.`;
form.addEventListener('submit', handleGuess);
restartButton.addEventListener('click', startGame);
startGame();
