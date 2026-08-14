import { normalize } from './utils.js';

const USUARIO = 'chiclosa';

export const stage = {
  key: 'inicio',
  theme: 'inicio',
};

function esFechaValida(valor) {
  const tokens = normalize(valor)
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .filter((t) => t !== 'de')
    .map((t) => t.replace(/^0+(?=\d)/, ''));
  return tokens.includes('15') && (tokens.includes('marzo') || tokens.includes('3'));
}

export function checkLogin(usuario, clave) {
  return normalize(usuario) === normalize(USUARIO) && esFechaValida(clave);
}
