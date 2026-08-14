import { normalize } from './utils.js';

const RESPUESTA = 'hogar';

export const stage = {
  key: 'bosque',
  theme: 'bosque',
};

export function checkAnswer(value) {
  return normalize(value) === RESPUESTA;
}
