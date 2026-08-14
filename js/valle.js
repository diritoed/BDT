import { normalize } from './utils.js';

const RESPUESTA = 'regalo';

export const stage = {
  key: 'valle',
  theme: 'valle',
};

export function checkAnswer(value) {
  return normalize(value) === RESPUESTA;
}
