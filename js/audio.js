let ctx = null;
let master = null;
let muted = false;
let currentNodes = [];
let currentFileEl = null;

function ensureContext() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain();
    master.gain.value = muted ? 0 : 0.5;
    master.connect(ctx.destination);
  }
  return ctx;
}

function stopAll() {
  currentNodes.forEach((node) => {
    try { node.stop && node.stop(); } catch (e) { /* ya detenido */ }
    try { node.disconnect && node.disconnect(); } catch (e) { /* ya desconectado */ }
  });
  currentNodes = [];
  if (currentFileEl) {
    currentFileEl.pause();
    currentFileEl = null;
  }
}

function makeNoiseBuffer(context) {
  const bufferSize = context.sampleRate * 2;
  const buffer = context.createBuffer(1, bufferSize, context.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i += 1) data[i] = Math.random() * 2 - 1;
  return buffer;
}

function playNoiseLayer(context, { filterType = 'lowpass', freq = 800, q = 0.7, gain = 0.15, lfoRate = 0.05, lfoDepth = 200 }) {
  const source = context.createBufferSource();
  source.buffer = makeNoiseBuffer(context);
  source.loop = true;
  const filter = context.createBiquadFilter();
  filter.type = filterType;
  filter.frequency.value = freq;
  filter.Q.value = q;
  const gainNode = context.createGain();
  gainNode.gain.value = gain;
  source.connect(filter).connect(gainNode).connect(master);
  source.start();
  currentNodes.push(source, filter, gainNode);
  if (lfoRate) {
    const lfo = context.createOscillator();
    lfo.frequency.value = lfoRate;
    const lfoGain = context.createGain();
    lfoGain.gain.value = lfoDepth;
    lfo.connect(lfoGain).connect(filter.frequency);
    lfo.start();
    currentNodes.push(lfo, lfoGain);
  }
}

function playToneLayer(context, { freq = 220, gain = 0.05, detune = 0, lfoRate = 0.1, lfoDepth = 0.5 }) {
  const osc = context.createOscillator();
  osc.type = 'sine';
  osc.frequency.value = freq;
  osc.detune.value = detune;
  const gainNode = context.createGain();
  gainNode.gain.value = gain;
  osc.connect(gainNode).connect(master);
  osc.start();
  currentNodes.push(osc, gainNode);
  if (lfoRate) {
    const lfo = context.createOscillator();
    lfo.frequency.value = lfoRate;
    const lfoGain = context.createGain();
    lfoGain.gain.value = gain * lfoDepth;
    lfo.connect(lfoGain).connect(gainNode.gain);
    lfo.start();
    currentNodes.push(lfo, lfoGain);
  }
}

function scheduleCrackle(context) {
  let timeoutId;
  function pop() {
    const now = context.currentTime;
    const source = context.createBufferSource();
    source.buffer = makeNoiseBuffer(context);
    const filter = context.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 2000 + Math.random() * 2000;
    const gainNode = context.createGain();
    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.08 + Math.random() * 0.06, now + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    source.connect(filter).connect(gainNode).connect(master);
    source.start();
    source.stop(now + 0.2);
    timeoutId = setTimeout(pop, 300 + Math.random() * 900);
  }
  pop();
  currentNodes.push({ disconnect() { clearTimeout(timeoutId); } });
}

function scheduleBubbles(context) {
  let timeoutId;
  function bubble() {
    const now = context.currentTime;
    const osc = context.createOscillator();
    osc.type = 'sine';
    const startFreq = 300 + Math.random() * 200;
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(startFreq * 2.2, now + 0.25);
    const gainNode = context.createGain();
    gainNode.gain.setValueAtTime(0.001, now);
    gainNode.gain.linearRampToValueAtTime(0.05, now + 0.02);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    osc.connect(gainNode).connect(master);
    osc.start(now);
    osc.stop(now + 0.35);
    timeoutId = setTimeout(bubble, 800 + Math.random() * 1600);
  }
  bubble();
  currentNodes.push({ disconnect() { clearTimeout(timeoutId); } });
}

const SCENES = {
  inicio(context) {
    playToneLayer(context, { freq: 110, gain: 0.04, lfoRate: 0.06 });
    playToneLayer(context, { freq: 164.8, gain: 0.03, detune: 4, lfoRate: 0.08 });
  },
  isla(context) {
    playNoiseLayer(context, { filterType: 'bandpass', freq: 2200, q: 4, gain: 0.05, lfoRate: 0.15, lfoDepth: 600 });
    playToneLayer(context, { freq: 440, gain: 0.02, lfoRate: 0.2 });
    playToneLayer(context, { freq: 660, gain: 0.015, detune: 6, lfoRate: 0.13 });
  },
  planicie(context) {
    playNoiseLayer(context, { filterType: 'lowpass', freq: 600, q: 0.6, gain: 0.05, lfoRate: 0.04, lfoDepth: 150 });
    playToneLayer(context, { freq: 523, gain: 0.02, lfoRate: 0.25 });
  },
  bosque(context) {
    playNoiseLayer(context, { filterType: 'lowpass', freq: 300, q: 0.5, gain: 0.06, lfoRate: 0.05, lfoDepth: 80 });
    scheduleCrackle(context);
  },
  valle(context) {
    playNoiseLayer(context, { filterType: 'lowpass', freq: 900, q: 0.4, gain: 0.09, lfoRate: 0.08, lfoDepth: 400 });
  },
  paramo(context) {
    playNoiseLayer(context, { filterType: 'lowpass', freq: 250, q: 0.5, gain: 0.07, lfoRate: 0.03, lfoDepth: 60 });
    scheduleBubbles(context);
  },
  boveda(context) {
    playToneLayer(context, { freq: 220, gain: 0.03, lfoRate: 0.05 });
    playToneLayer(context, { freq: 330, gain: 0.02, detune: 5, lfoRate: 0.07 });
    playNoiseLayer(context, { filterType: 'bandpass', freq: 3000, q: 6, gain: 0.02, lfoRate: 0.1, lfoDepth: 800 });
  },
};

const ARCHIVOS = {
  isla: 'assets/Musica/Isla.mpeg',
  planicie: 'assets/Musica/Planicie.mpeg',
  bosque: 'assets/Musica/Bosque.mpeg',
  valle: 'assets/Musica/Valle.mpeg',
  paramo: 'assets/Musica/Paramo.mpeg',
  boveda: 'assets/Musica/Boveda.mpeg',
};

function tryLoadFile(theme) {
  const path = ARCHIVOS[theme];
  if (!path) return Promise.resolve(null);
  return new Promise((resolve) => {
    const audioEl = new Audio(path);
    audioEl.loop = true;
    audioEl.addEventListener('canplaythrough', () => resolve(audioEl), { once: true });
    audioEl.addEventListener('error', () => resolve(null), { once: true });
    audioEl.load();
  });
}

export async function playScene(theme) {
  const context = ensureContext();
  if (context.state === 'suspended') context.resume();
  const requestedTheme = theme;
  const file = await tryLoadFile(theme);
  if (requestedTheme !== theme) return;
  stopAll();
  if (file) {
    const source = context.createMediaElementSource(file);
    source.connect(master);
    file.play().catch(() => { /* el navegador aun no permite reproducir */ });
    currentFileEl = file;
    currentNodes.push(source);
  } else {
    const build = SCENES[theme];
    if (build) build(context);
  }
}

export function toggleMute() {
  muted = !muted;
  if (master) master.gain.value = muted ? 0 : 0.5;
  return muted;
}

export function isMuted() {
  return muted;
}
