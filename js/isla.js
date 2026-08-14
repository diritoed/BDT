import { normalize } from './utils.js';

const RESPUESTA = 'london';

export const stage = {
  key: 'isla',
  theme: 'isla',
};

export function checkAnswer(value) {
  return normalize(value) === RESPUESTA;
}
