// HM Confeitaria – peças comuns dos flyers + modo vídeo (?video).
// data-crop="foto x y w h": recorta esse retângulo da foto (em px da imagem original) e preenche o elemento.
// No .flyer: data-slam, data-ring-y, data-sway, data-sweeps (iguais aos flyers do Tá na Chapa).
(function () {
  const IMG = { post01: [585, 640], post05: [640, 611], post06: [480, 640], post07: [640, 635], post11: [512, 640],
    'hl-copos': [150, 150], 'hl-salgados': [150, 150], 'hl-salgmini': [150, 150], 'hl-festacaixa': [150, 150],
    'hl-brigadeiros': [150, 150], 'hl-tortas': [150, 150] };
  const fl = document.querySelector('.flyer');
  const mk = (cls, parent, tag) => { const e = document.createElement(tag || 'div'); e.className = cls; (parent || fl).appendChild(e); return e; };
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // recortes das fotos do Instagram
  document.querySelectorAll('[data-crop]').forEach(el => {
    const [n, x, y, w, h] = el.dataset.crop.split(/\s+/).map((v, i) => i ? +v : v);
    const [W, H] = IMG[n], ew = el.offsetWidth, eh = el.offsetHeight, s = Math.max(ew / w, eh / h);
    el.style.backgroundImage = `url(fotos/${n}.jpg)`;
    el.style.backgroundSize = `${W * s}px ${H * s}px`;
    el.style.backgroundPosition = `${-(x * s - (ew - w * s) / 2)}px ${-(y * s - (eh - h * s) / 2)}px`;
  });

  // calda de chocolate no topo
  const drip = document.createElement('div'); drip.className = 'drip'; fl.insertBefore(drip, fl.children[2] || null);
  let d = '';
  for (let x = 0; x < 1140; x += 34 + rnd() * 22) d += `<circle cx="${x}" cy="58" r="${18 + rnd() * 12}"/>`;
  for (let x = 20 + rnd() * 40; x < 1100; x += 70 + rnd() * 90) {
    const w = 22 + rnd() * 22, len = 25 + rnd() * (rnd() > .55 ? 75 : 35);
    d += `<rect x="${x}" y="50" width="${w}" height="${len + 20}" rx="${w / 2}"/>`;
  }
  drip.innerHTML = `<svg viewBox="0 0 1120 170" preserveAspectRatio="none"><defs>
    <linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b170e"/><stop offset=".55" stop-color="#6b3220"/><stop offset="1" stop-color="#4a1f12"/></linearGradient></defs>
    <g fill="url(#cg)"><rect x="0" y="0" width="1120" height="58"/>${d}</g>
    <path d="M0 18 H1120" stroke="rgba(255,255,255,.18)" stroke-width="6"/></svg>`;

  // corações espalhados no fundo
  const hearts = document.createElement('div'); hearts.className = 'hearts'; fl.insertBefore(hearts, drip);
  [[40, 300, 46, -18], [960, 330, 40, 16], [70, 640, 30, 10], [990, 700, 52, -12], [30, 1180, 38, 14], [1010, 1240, 34, -20],
   [60, 1560, 44, -8], [990, 1600, 40, 18], [880, 520, 26, 8], [170, 470, 24, -24]]
    .forEach(([x, y, s, r]) => { const i = mk('', hearts, 'i'); i.style.cssText = `left:${x}px;top:${y}px;--s:${s}px;--r:${r}deg`; });

  // contato (mesmo em todos os flyers)
  document.querySelectorAll('.contact').forEach(c => c.innerHTML =
    `<span><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#25d366"/><path fill="#fff" d="M12 5.2a6.7 6.7 0 0 0-5.8 10.1L5.3 18.8l3.6-.9A6.7 6.7 0 1 0 12 5.2zm3.9 9.4c-.2.5-1 .9-1.4.9-.4.1-.8.1-1.3-.1-.3-.1-.7-.2-1.2-.5-2.1-.9-3.5-3-3.6-3.2-.1-.1-.9-1.1-.9-2.2s.6-1.5.8-1.8c.2-.2.4-.3.6-.3h.4c.1 0 .3 0 .5.4l.7 1.6c.1.1.1.3 0 .4l-.2.4-.3.3c-.1.1-.2.2-.1.4.1.2.6 1 1.3 1.6.9.8 1.6 1 1.8 1.1.2.1.4.1.5-.1l.7-.8c.2-.2.3-.2.5-.1l1.5.7c.2.1.4.2.4.3.1.1.1.6-.1 1z"/></svg>51 99724-4981</span>` +
    `<span><svg viewBox="0 0 24 24"><defs><linearGradient id="ig" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#fdc95b"/><stop offset=".5" stop-color="#e8336b"/><stop offset="1" stop-color="#8a3ab9"/></linearGradient></defs><rect width="24" height="24" rx="7" fill="url(#ig)"/><rect x="5" y="5" width="14" height="14" rx="4.5" fill="none" stroke="#fff" stroke-width="2"/><circle cx="12" cy="12" r="3.3" fill="none" stroke="#fff" stroke-width="2"/><circle cx="16.6" cy="7.4" r="1.1" fill="#fff"/></svg>@hm.confeitaria1428</span>`);

  if (!location.search.includes('video')) { window.setT = () => {}; return; }

  // ---------- modo vídeo ----------
  document.documentElement.classList.add('video');
  const ds = fl.dataset;
  if (ds.slam) fl.style.setProperty('--slam', ds.slam + 's');
  if (ds.ringY) fl.style.setProperty('--ringY', ds.ringY + 'px');
  if (ds.sway) fl.style.setProperty('--sway', ds.sway + 's');

  const content = [...fl.children].filter(c => !c.matches('.rays,.dots-bg,.hearts,.drip'));
  const cam = mk('cam'), shake = mk('shake', cam);
  content.forEach(c => shake.appendChild(c));

  // granulado caindo + corações subindo (semente fixa: o vídeo sai sempre igual)
  const box = mk('particles');
  const cores = ['#ec6189', '#ff9ab5', '#fff', '#6b3220', '#f2c46d', '#8fd3f4'];
  for (let i = 0; i < 60; i++) {
    const e = mk('sprk', box), dur = 4 + rnd() * 4;
    e.style.cssText = `left:${rnd() * 100}%;--dx:${(rnd() - .5) * 200}px;--rot:${rnd() * 900 - 450}deg;` +
      `background:${cores[i % cores.length]};animation-duration:${dur}s;animation-delay:${-rnd() * dur}s`;
  }
  for (let i = 0; i < 14; i++) {
    const e = mk('fheart', box), dur = 5 + rnd() * 4, s = 18 + rnd() * 26;
    e.style.cssText = `left:${rnd() * 100}%;--s:${s}px;--dx:${(rnd() - .5) * 220}px;animation-duration:${dur}s;animation-delay:${-rnd() * dur}s`;
  }
  mk('fx-ring'); mk('fx-ring r2'); mk('fx-flash');
  (ds.sweeps || '').split(',').filter(Boolean).forEach(t => mk('fx-sweep').style.setProperty('--t', t + 's'));

  window.setT = t => document.getAnimations().forEach(a => { a.pause(); a.currentTime = t * 1000; });
})();
