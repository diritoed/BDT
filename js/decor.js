const AREA = { w: 1200, h: 600 };

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

function svg(inner) {
  return `<svg viewBox="0 0 ${AREA.w} ${AREA.h}" preserveAspectRatio="xMidYMax slice">${inner}</svg>`;
}

function stars(count, { yMax = AREA.h * 0.5, color = '#ffffff' } = {}) {
  let out = '';
  for (let i = 0; i < count; i += 1) {
    const cx = rand(20, AREA.w - 20).toFixed(0);
    const cy = rand(15, yMax).toFixed(0);
    const r = rand(1.2, 2.6).toFixed(1);
    const delay = rand(0, 4).toFixed(2);
    const dur = rand(2.5, 5).toFixed(2);
    out += `<circle class="decor-star" cx="${cx}" cy="${cy}" r="${r}" fill="${color}" style="--delay:${delay}s;--dur:${dur}s"/>`;
  }
  return out;
}

function particles(count, colors, { yMin = AREA.h * 0.55, yMax = AREA.h - 10 } = {}) {
  let out = '';
  for (let i = 0; i < count; i += 1) {
    const cx = rand(30, AREA.w - 30).toFixed(0);
    const cy = rand(yMin, yMax).toFixed(0);
    const r = rand(2, 4.5).toFixed(1);
    const color = colors[Math.floor(Math.random() * colors.length)];
    const delay = rand(0, 6).toFixed(2);
    const dur = rand(5, 9).toFixed(2);
    const drift = rand(-30, 30).toFixed(0);
    out += `<circle class="decor-particle" cx="${cx}" cy="${cy}" r="${r}" fill="${color}" style="--delay:${delay}s;--dur:${dur}s;--drift:${drift}px"/>`;
  }
  return out;
}

const DECOR = {
  inicio() {
    return svg(`
      ${stars(18, { yMax: AREA.h * 0.7, color: '#c9d4ff' })}
      ${particles(6, ['#8ea6ff', '#c9d4ff'])}
    `);
  },

  isla() {
    return svg(`
      <g fill="none" stroke-width="14" stroke-linecap="round">
        <path class="decor-pulse" d="M 100 520 A 500 500 0 0 1 1100 520" stroke="#ff5fd1" style="--delay:0s" opacity="0.4"/>
        <path class="decor-pulse" d="M 160 520 A 440 440 0 0 1 1040 520" stroke="#3ad6ff" style="--delay:0.8s" opacity="0.4"/>
        <path class="decor-pulse" d="M 220 520 A 380 380 0 0 1 980 520" stroke="#b98bff" style="--delay:1.6s" opacity="0.35"/>
      </g>
      ${stars(24, { yMax: AREA.h * 0.55 })}
      ${particles(10, ['#ff5fd1', '#3ad6ff', '#b98bff'])}
    `);
  },

  planicie() {
    return svg(`
      <g>
        <polygon class="decor-pulse" style="--delay:0s" fill="#7be0c9" opacity="0.3" points="80,600 140,380 200,600"/>
        <polygon class="decor-pulse" style="--delay:0.5s" fill="#7be0c9" opacity="0.3" points="220,600 260,320 320,600"/>
        <polygon class="decor-pulse" style="--delay:1s" fill="#b98bff" opacity="0.28" points="380,600 420,440 470,600"/>
        <polygon class="decor-pulse" style="--delay:1.5s" fill="#b98bff" opacity="0.28" points="760,600 800,400 850,600"/>
        <polygon class="decor-pulse" style="--delay:0.3s" fill="#7be0c9" opacity="0.3" points="950,600 1000,360 1060,600"/>
        <polygon class="decor-pulse" style="--delay:0.9s" fill="#7be0c9" opacity="0.3" points="1080,600 1120,420 1160,600"/>
      </g>
      ${stars(16, { yMax: AREA.h * 0.6, color: '#e8fff7' })}
      ${particles(14, ['#7be0c9', '#b98bff', '#ffffff'])}
    `);
  },

  bosque() {
    let smoke = '';
    for (let i = 0; i < 5; i += 1) {
      const delay = (i * 0.8).toFixed(2);
      const dx = rand(-10, 10).toFixed(0);
      smoke += `<circle class="decor-smoke" style="--delay:${delay}s;--dx:${dx}px" cx="600" cy="555" r="10" fill="#cfd8c9"/>`;
    }
    let fireflies = '';
    for (let i = 0; i < 10; i += 1) {
      const cx = rand(100, 1100).toFixed(0);
      const cy = rand(300, 590).toFixed(0);
      const delay = rand(0, 5).toFixed(2);
      const dur = rand(4, 7).toFixed(2);
      const drift = rand(-40, 40).toFixed(0);
      fireflies += `<circle class="decor-particle" style="--delay:${delay}s;--dur:${dur}s;--drift:${drift}px" cx="${cx}" cy="${cy}" r="2.6" fill="#ffcf7a"/>`;
    }
    return svg(`
      <g fill="#0d1a0c" opacity="0.55">
        <polygon points="60,600 120,430 180,600"/>
        <polygon points="90,600 150,380 210,600"/>
        <polygon points="1000,600 1060,420 1120,600"/>
        <polygon points="1030,600 1090,370 1150,600"/>
        <polygon points="500,600 550,470 600,600"/>
        <polygon points="650,600 700,440 750,600"/>
      </g>
      <circle class="decor-ember" cx="600" cy="565" r="6" fill="#ff9d4d"/>
      <g opacity="0.35">${smoke}</g>
      ${fireflies}
    `);
  },

  valle() {
    let clouds = '';
    for (let i = 0; i < 3; i += 1) {
      const cy = 90 + i * 60;
      const delay = (-i * 14).toFixed(0);
      clouds += `<ellipse class="decor-cloud" style="animation-delay:${delay}s" cx="0" cy="${cy}" rx="90" ry="26" fill="#dff2ff" opacity="0.18"/>`;
    }
    let flags = '';
    const flagX = [150, 300, 450, 600, 750, 900, 1050];
    flagX.forEach((x, i) => {
      const delay = (i * 0.2).toFixed(2);
      flags += `<polygon class="decor-flag" style="--delay:${delay}s" fill="#bfe9ff" opacity="0.55" points="${x},55 ${x + 20},55 ${x + 10},90"/>`;
    });
    let snow = '';
    for (let i = 0; i < 14; i += 1) {
      const cx = rand(20, 1180).toFixed(0);
      const delay = rand(0, 8).toFixed(2);
      const dur = rand(6, 11).toFixed(2);
      const drift = rand(-40, 40).toFixed(0);
      snow += `<circle class="decor-snow" style="--delay:${delay}s;--dur:${dur}s;--drift:${drift}px" cx="${cx}" cy="-10" r="2.2" fill="#eef6ff" opacity="0.7"/>`;
    }
    return svg(`
      <polygon points="0,600 150,320 300,600" fill="#16283e" opacity="0.5"/>
      <polygon points="200,600 380,260 560,600" fill="#1c3350" opacity="0.55"/>
      <polygon points="500,600 700,300 900,600" fill="#16283e" opacity="0.5"/>
      <polygon points="820,600 1000,340 1200,600" fill="#1c3350" opacity="0.55"/>
      <path d="M 60 60 Q 600 20 1140 70" fill="none" stroke="#bfe9ff" stroke-width="2" opacity="0.5"/>
      ${flags}
      <g>${clouds}</g>
      ${snow}
    `);
  },

  paramo() {
    let fish = '';
    for (let i = 0; i < 4; i += 1) {
      const cy = rand(150, 380).toFixed(0);
      const delay = (-i * 6).toFixed(0);
      const dur = rand(16, 24).toFixed(0);
      fish += `<path class="decor-fish" style="animation-delay:${delay}s;animation-duration:${dur}s" d="M0 ${cy} q10 -10 20 0 q-10 10 -20 0 M20 ${cy} l10 -6 v12 z" fill="#3ad6c8" opacity="0.4"/>`;
    }
    let bubbles = '';
    for (let i = 0; i < 8; i += 1) {
      const cx = rand(80, 1120).toFixed(0);
      const delay = rand(0, 5).toFixed(2);
      const r = rand(3, 6).toFixed(1);
      bubbles += `<circle class="decor-bubble" style="animation-delay:${delay}s" cx="${cx}" cy="480" r="${r}" fill="#3ad6c8" opacity="0.4"/>`;
    }
    return svg(`
      <path d="M0 500 Q 150 470 300 500 T 600 500 T 900 500 T 1200 500 V600 H0 Z" fill="#0f5b6b" opacity="0.4"/>
      <path d="M0 540 Q 150 515 300 540 T 600 540 T 900 540 T 1200 540 V600 H0 Z" fill="#052733" opacity="0.6"/>
      ${fish}
      ${bubbles}
    `);
  },

  boveda() {
    return svg(`
      <g fill="#3a2a63" opacity="0.5">
        <rect x="60" y="520" width="18" height="80"/>
        <rect x="84" y="500" width="18" height="100"/>
        <rect x="108" y="530" width="18" height="70"/>
        <rect x="132" y="510" width="18" height="90"/>
        <rect x="1000" y="520" width="18" height="80"/>
        <rect x="1024" y="500" width="18" height="100"/>
        <rect x="1048" y="530" width="18" height="70"/>
        <rect x="1072" y="510" width="18" height="90"/>
      </g>
      <circle class="decor-pulse" style="--delay:0s" cx="1000" cy="120" r="50" fill="#f1e9ff" opacity="0.18"/>
      <circle cx="985" cy="105" r="42" fill="#1a0f34"/>
      ${stars(26, { yMax: AREA.h * 0.55, color: '#f1e9ff' })}
      <line class="decor-shootingstar" x1="120" y1="90" x2="220" y2="140" stroke="#ffffff" stroke-width="2" opacity="0"/>
      ${particles(8, ['#c9a8ff', '#f1e9ff'])}
    `);
  },
};

export function applyDecor(container, theme) {
  const build = DECOR[theme];
  container.innerHTML = build ? build() : '';
}
