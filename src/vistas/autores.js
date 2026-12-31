import { AUTORES } from '../autores.js';
import { crear, camino, entre, lapiz, rama, sembrar, TINTAS, NEGRO } from '../mapa/trazo.js';

// Cuerpo de la neurona: una estrella de bordes hundidos
function cuerpo(svg, cx, cy, rx, ry) {
  const n = 11, en = (a, k) => [cx + rx * k * Math.cos(a), cy + ry * k * Math.sin(a)], paso = 2 * Math.PI / n;
  let d = 'M' + en(-Math.PI / 2, 1).join(' ');
  const borde = [];
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + i * paso, m = en(a + paso / 2, .76), q = en(a + paso, 1);
    d += `Q${m.join(' ')} ${q.join(' ')}`;
    borde.push(en(a, .97), en(a + paso / 2, .87));
  }
  crear('path', { d: d + 'Z', fill: '#fffbd6' }, svg);
  lapiz(svg, borde, '#f4df48', { angulo: -.5, paso: 9, fondo: .25, fuerza: .45, grosor: 7 });
  crear('path', { d: d + 'Z', fill: 'none', stroke: NEGRO, 'stroke-width': 8, 'stroke-linejoin': 'round' }, svg);
}

export function autores(raiz) {
  raiz.innerHTML = `<main class="autores">
    <svg aria-hidden="true"></svg>
    <h1>Autores</h1>
    <ul>${AUTORES.map(a => `<li${a.ia ? ' class="ia"' : ''}><b>${a.nombre}</b>${a.detalle ? `<span>${a.detalle}</span>` : ''}</li>`).join('')}</ul>
  </main>`;
  const caja = raiz.firstChild, svg = caja.querySelector('svg'), titulo = caja.querySelector('h1'), filas = [...caja.querySelectorAll('li')];

  // Pone un nombre sobre su rama: (x, y) es donde empieza la línea, w lo que mide
  const nombrar = (li, x, y, w) => {
    li.style.width = w + 'px';
    li.style.left = x + 'px';
    li.style.top = y - li.querySelector('b').offsetHeight - 8 + 'px';
  };

  function trazar() {
    const W = caja.clientWidth, ancho = W >= 860;
    sembrar();
    svg.replaceChildren();
    caja.classList.toggle('angosta', !ancho);
    const deIA = filas.filter(f => f.matches('.ia')), otros = filas.filter(f => !f.matches('.ia'));
    let H, cx, cy, rx, ry;
    if (ancho) { // la mitad de los nombres a cada lado; el axón baja
      const porLado = Math.ceil(otros.length / 2), alto = Math.max(150, 440 / porLado), w = Math.min(330, W / 2 - 260);
      rx = 170; ry = 128; cx = W / 2; cy = 50 + Math.max(alto * porLado / 2, ry + 20);
      otros.forEach((li, i) => {
        const izq = i < porLado, k = izq ? i : i - porLado, n = izq ? porLado : otros.length - porLado, s = izq ? -1 : 1;
        const y = cy + (k - (n - 1) / 2) * alto + 12, x0 = cx + s * (rx + 90), dy = y - cy;
        const inicio = [cx + s * rx * .62, cy + Math.sign(Math.round(dy / 40)) * ry * .5];
        rama(svg, [inicio, [cx + s * (rx + 8), cy + dy * .72], [x0, y - 2], [x0 + s * w * .5, y + entre(-3, 3)], [x0 + s * w, y]], [26, 6], TINTAS.verde);
        nombrar(li, izq ? x0 - w : x0, y, w);
      });
      H = cy + Math.max(alto * porLado / 2, ry) + 20;
      deIA.forEach((li, i) => {
        const y = H + 60 + i * 110, w = 400;
        rama(svg, [[cx, cy + ry * .6], [cx + 6, (cy + ry + y) / 2], [cx + 34, y - 14], [cx + 120, y], [cx + 120 + w * .5, y + 2], [cx + 100 + w, y]], [34, 7], TINTAS.rojo);
        nombrar(li, cx + 80, y, w);
        H = Math.max(H, y + 70);
      });
    } else { // en el teléfono todo cuelga de un tronco
      rx = 132; ry = 92; cx = Math.min(160, W / 2); cy = 122;
      const alto = 88, x = 26, y0 = cy + ry + 96, fin = y0 + (otros.length - 1) * alto;
      if (otros.length) rama(svg, [[cx - 60, cy + ry * .5], [x + 14, cy + ry + 24], [x, y0], [x, (y0 + fin) / 2], [x, fin - 26]], [24, 8], TINTAS.verde);
      const fila = (li, y, tinta) => {
        rama(svg, [[x, y - 30], [x + 10, y - 6], [x + 50, y], [W / 2, y + entre(-2, 2)], [W - 24, y]], [11, 5], tinta);
        nombrar(li, x + 34, y, W - x - 58);
      };
      otros.forEach((li, i) => fila(li, y0 + i * alto, TINTAS.verde));
      deIA.forEach((li, i) => {
        const y = fin + 100 + i * 120;
        rama(svg, [[cx + 40, cy + ry * .5], [W - 40, cy + ry + 30], [W - 16, y0 + 20], [W - 14, y - 60], [W - 40, y - 6], [W / 2, y], [x + 20, y]], [22, 6], TINTAS.rojo);
        nombrar(li, x + 34, y, W - x - 90);
      });
      H = fin + (deIA.length ? 180 : 60);
    }
    cuerpo(svg, cx, cy, rx, ry);
    titulo.style.left = cx + 'px';
    titulo.style.top = cy + 'px';
    svg.setAttribute('width', W);
    svg.setAttribute('height', H);
    caja.style.height = H + 'px';
  }
  let ancho = 0;
  const medidor = new ResizeObserver(() => { if (caja.clientWidth !== ancho) { ancho = caja.clientWidth; trazar(); } });
  document.fonts.load('22px Plumon').catch(() => {}).then(() => medidor.observe(caja));
  return { destruir: () => medidor.disconnect() };
}
