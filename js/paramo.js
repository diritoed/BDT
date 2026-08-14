import { normalize } from './utils.js';

const RESPUESTA = 'camaron';

export const stage = {
  key: 'paramo',
  theme: 'paramo',
};

export function checkAnswer(value) {
  return normalize(value) === RESPUESTA;
}
