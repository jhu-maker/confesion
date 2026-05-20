const bg = document.getElementById('bg');

for (let i = 0; i < 60; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    const sz = Math.random() * 2.5 + 1;
    s.style.cssText = `
    width:${sz}px; height:${sz}px;
    left:${Math.random() * 100}%; top:${Math.random() * 100}%;
    --d:${2 + Math.random() * 4}s;
    --delay:${Math.random() * 5}s;
    --op:${0.3 + Math.random() * 0.7};
  `;
    bg.appendChild(s);
}

const petals = ['🌸', '🌷', '💮', '🌺', '💐', '🍀'];
for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.className = 'petal';
    p.textContent = petals[Math.floor(Math.random() * petals.length)];
    p.style.cssText = `
    left:${Math.random() * 100}%; top:-40px;
    --fs:${12 + Math.random() * 16}px;
    --d:${5 + Math.random() * 9}s;
    --delay:${Math.random() * 9}s;
  `;
    bg.appendChild(p);
}

const orbs = [
    { c: '#c84b8f', x: '15%', y: '20%', sz: '240px', delay: '0s' },
    { c: '#7c3aed', x: '70%', y: '55%', sz: '200px', delay: '1.5s' },
    { c: '#db2777', x: '80%', y: '8%', sz: '160px', delay: '3s' },
];
orbs.forEach(o => {
    const el = document.createElement('div');
    el.className = 'glow-orb';
    el.style.cssText = `
    background:${o.c}; width:${o.sz}; height:${o.sz};
    left:${o.x}; top:${o.y};
    animation-delay:${o.delay};
  `;
    bg.appendChild(el);
});

let escapes = 0;
const hints = [
    'ese botón es muy escurridizo 😄',
    'tiene cardio de sobra 🏃',
    '¡casi lo agarras! 😂',
    'sigue intentando… 😏',
    'quizás la única respuesta es Sí ✨',
    'el No se fue de vacaciones 🌴',
    '¿de verdad quieres ese botón? 🤔',
    'está claro cuál es la respuesta 💕',
];

function runAway() {
    escapes++;
    const btn = document.getElementById('no-btn');
    const area = document.getElementById('btn-area');
    const maxX = Math.max(0, area.offsetWidth - btn.offsetWidth);
    const maxY = Math.max(0, area.offsetHeight - btn.offsetHeight);
    btn.style.left = Math.floor(Math.random() * maxX) + 'px';
    btn.style.top = Math.floor(Math.random() * maxY) + 'px';
    btn.style.right = 'auto';
    btn.style.transform = 'none';
    document.getElementById('hint').textContent = hints[Math.min(escapes - 1, hints.length - 1)];
    if (escapes >= 3) document.querySelector('.btn-yes').style.transform = 'scale(1.1)';
}

function yesClicked() {
    document.getElementById('main-screen').classList.remove('active');
    document.getElementById('yes-screen').classList.add('active');
    launchConfetti();
}

function launchConfetti() {
    const colors = ['#ff6b9d', '#fbbf24', '#a78bfa', '#34d399', '#f472b6', '#60a5fa', '#fb923c', '#fff'];
    const app = document.getElementById('app');
    for (let i = 0; i < 70; i++) {
        const el = document.createElement('div');
        el.className = 'confetti-piece';
        const w = 6 + Math.random() * 10;
        const h = Math.random() > 0.5 ? w : w * 2.5;
        el.style.cssText = `
      width:${w}px; height:${h}px;
      background:${colors[Math.floor(Math.random() * colors.length)]};
      left:${Math.random() * 100}%; top:0;
      border-radius:${Math.random() > 0.5 ? '50%' : '3px'};
      --d:${1.4 + Math.random() * 2}s;
      --delay:${Math.random() * 0.9}s;
    `;
        app.appendChild(el);
    }
}