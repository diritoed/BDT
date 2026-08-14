import { checkLogin } from './inicio.js';
import { checkAnswer as checkIsla } from './isla.js';
import { checkAnswer as checkPlanicie } from './planicie.js';
import { checkAnswer as checkBosque } from './bosque.js';
import { checkAnswer as checkValle } from './valle.js';
import { checkAnswer as checkParamo } from './paramo.js';
import { checkAnswer as checkBoveda } from './boveda.js';
import { applyDecor } from './decor.js';
import { playScene, toggleMute } from './audio.js';

const ORDEN = ['inicio', 'isla', 'planicie', 'bosque', 'valle', 'paramo', 'boveda'];

const SIGUIENTE = {
  inicio: 'isla',
  isla: 'planicie',
  planicie: 'bosque',
  bosque: 'valle',
  valle: 'paramo',
  paramo: 'boveda',
  boveda: 'final',
};

const VALIDADORES = {
  isla: checkIsla,
  planicie: checkPlanicie,
  bosque: checkBosque,
  valle: checkValle,
  paramo: checkParamo,
  boveda: checkBoveda,
};

const MENSAJE_ERROR = 'Ese recuerdo no corresponde a este lugar. Mira de nuevo.';
const MENSAJE_ERROR_LOGIN = 'El usuario o la clave son incorrectos.';

const decorContainer = document.getElementById('scene-decor');

function getSection(key) {
  return document.getElementById(`stage-${key}`);
}

function showStage(key) {
  ORDEN.concat('final').forEach((otherKey) => {
    const section = getSection(otherKey);
    if (!section) return;
    section.hidden = otherKey !== key;
    section.classList.toggle('is-active', otherKey === key);
  });
  const theme = key === 'final' ? 'boveda' : key;
  document.body.dataset.theme = theme;
  applyDecor(decorContainer, theme);
  playScene(theme);
}

function initSoundToggle() {
  const btn = document.getElementById('sound-toggle');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const muted = toggleMute();
    btn.textContent = muted ? 'Activar sonido' : 'Silenciar';
    btn.setAttribute('aria-pressed', String(muted));
  });
}

function showError(section, message) {
  const error = section.querySelector('.error');
  if (!error) return;
  error.textContent = message;
  section.querySelector('.stage-form')?.classList.add('is-shaking');
  setTimeout(() => section.querySelector('.stage-form')?.classList.remove('is-shaking'), 400);
}

function clearError(section) {
  const error = section.querySelector('.error');
  if (error) error.textContent = '';
}

function initLoginForm() {
  const section = getSection('inicio');
  const form = section.querySelector('#form-inicio');
  const inputClave = form.querySelector('#input-clave');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const usuario = form.querySelector('#input-usuario').value;
    const clave = inputClave.value;
    clearError(section);
    if (checkLogin(usuario, clave)) {
      showStage(SIGUIENTE.inicio);
    } else {
      inputClave.value = '';
      inputClave.focus();
      showError(section, MENSAJE_ERROR_LOGIN);
    }
  });
}

function initStageForm(key) {
  const section = getSection(key);
  const form = section.querySelector('.stage-form');
  const validar = VALIDADORES[key];
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const input = form.querySelector('input[type="text"]');
    clearError(section);
    if (validar(input.value)) {
      showStage(SIGUIENTE[key]);
    } else {
      showError(section, MENSAJE_ERROR);
    }
  });
}

function initGalleries() {
  document.querySelectorAll('.stage-gallery[data-images]').forEach((gallery) => {
    const images = gallery.dataset.images.split(',');
    const img = gallery.querySelector('.gallery-img');
    const dots = gallery.querySelectorAll('.dot');
    let index = 0;

    function render() {
      img.src = images[index];
      img.alt = `${img.alt.replace(/vista \d+/, '')}vista ${index + 1}`;
      dots.forEach((dot, i) => dot.classList.toggle('is-active', i === index));
    }

    gallery.querySelector('.gallery-prev').addEventListener('click', () => {
      index = (index - 1 + images.length) % images.length;
      render();
    });
    gallery.querySelector('.gallery-next').addEventListener('click', () => {
      index = (index + 1) % images.length;
      render();
    });
    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        index = i;
        render();
      });
    });
  });
}

function initFinalStage() {
  const section = getSection('final');
  const secretoBtn = section.querySelector('#boton-secreto');
  const secreto = section.querySelector('#secreto-vangogh');
  secretoBtn.addEventListener('click', () => {
    const abierto = secreto.hidden === false;
    secreto.hidden = abierto;
    secretoBtn.textContent = abierto ? 'Hay algo mas escondido por aqui...' : 'Ocultar';
  });
}

initLoginForm();
Object.keys(VALIDADORES).forEach(initStageForm);
initGalleries();
initFinalStage();
initSoundToggle();
showStage('inicio');
