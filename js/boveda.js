import { normalize } from './utils.js';

const RESPUESTA = 'luna';

export const stage = {
  key: 'boveda',
  theme: 'boveda',
};

export function checkAnswer(value) {
  return normalize(value) === RESPUESTA;
}
