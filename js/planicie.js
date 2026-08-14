import { normalize } from './utils.js';

const RESPUESTA = 'opalo';

export const stage = {
  key: 'planicie',
  theme: 'planicie',
};

export function checkAnswer(value) {
  return normalize(value) === RESPUESTA;
}
