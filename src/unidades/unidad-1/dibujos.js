import { crear, suave, camino, linea, punto, flecha, lapiz, NEGRO, tabla } from '../../mapa/trazo.js';

/* ------------------------------------------------------------------
   DIBUJOS
   Solo donde una imagen explica algo que la fórmula no muestra. 
   Cada dibujo recibe su capa g y una función rotulo(x, y, texto).
   ------------------------------------------------------------------ */
const LAPIZ = {
  azul: '#3b76d6', rojo: '#e2222c', verde: '#38a92b', amarillo: '#eec21c',
  naranja: '#ef8a26', rosa: '#dd4596', celeste: '#56b3dc', gris: '#a39a92'
};

// Mancha redondeada, para abiertos como U y V
const mancha = (cx, cy, rx, ry, fase = 0) =>
  tabla(26, 0, 2 * Math.PI, t => [cx + rx * Math.cos(t) * (1 + .07 * Math.sin(2 * t + fase)), cy + ry * Math.sin(t) * (1 + .09 * Math.cos(3 * t + fase))]).slice(0, -1);
function abierto(g, P, color) { // un conjunto abierto lleva el borde punteado
  lapiz(g, P, color, { paso: 7, fondo: .14, fuerza: .34 });
  crear('path', { d: camino(P, { cerrado: true }), fill: 'none', stroke: NEGRO, 'stroke-width': 2, 'stroke-dasharray': '8 6', 'stroke-linecap': 'round' }, g);
}

const circulo = (x, y, r, n = 40) => tabla(n, 0, 2 * Math.PI, t => [x + r * Math.cos(t), y + r * Math.sin(t)]);
const punteada = (g, P, color, w = 2) => linea(g, P, color, w, { punteado: '8 6' });
const cerrada = (g, P, color, w = 2.6) => crear('path', { d: camino(P, { cerrado: true }), fill: 'none', stroke: color, 'stroke-width': w }, g);

export const DIBUJOS = {
  // y = αx + z, con z perpendicular a x
  proyeccion(g, rotulo) {
    const O = [30, 150], u = [Math.cos(-.2), Math.sin(-.2)], p = (a, b) => [O[0] + a * u[0] + b * u[1], O[1] + a * u[1] - b * u[0]];
    linea(g, [p(-14, 0), p(330, 0)], LAPIZ.gris, 2, { recto: true, punteado: '4 7' });
    lapiz(g, [O, p(190, 0), p(190, 100)], LAPIZ.amarillo, { paso: 7 });
    flecha(g, [O, p(290, 0)], NEGRO, 3, 12);
    flecha(g, [O, p(190, 0)], LAPIZ.azul, 5, 14);
    flecha(g, [p(190, 0), p(190, 100)], LAPIZ.verde, 4, 12);
    flecha(g, [O, p(190, 100)], LAPIZ.rojo, 4, 13);
    linea(g, [p(176, 0), p(176, 14), p(190, 14)], NEGRO, 2, { recto: true });
    rotulo(...p(300, 12), '$x$'); rotulo(...p(84, 88), '$y$', 'rojo'); rotulo(...p(200, 66), '$z\\perp x$', 'verde'); rotulo(...p(84, -8), '$\\alpha x$', 'azul');
  },
  // Las tres bolas de centro a y radio r, encajadas
  normas(g, rotulo) {
    const O = [96, 104], r = 84, q = [[O[0] - r, O[1] - r], [O[0] + r, O[1] - r], [O[0] + r, O[1] + r], [O[0] - r, O[1] + r]];
    const s = [[O[0], O[1] - r], [O[0] + r, O[1]], [O[0], O[1] + r], [O[0] - r, O[1]]];
    lapiz(g, q, LAPIZ.amarillo, { paso: 7 }); linea(g, [...q, q[0]], LAPIZ.naranja, 3.4, { recto: true });
    lapiz(g, circulo(...O, r), LAPIZ.azul, { paso: 7, fondo: .25 }); cerrada(g, circulo(...O, r), LAPIZ.azul, 3.4);
    lapiz(g, s, LAPIZ.rosa, { paso: 6, fondo: .35 }); linea(g, [...s, s[0]], LAPIZ.rosa, 3.4, { recto: true });
    linea(g, [O, [O[0] + r, O[1]]], NEGRO, 2.2, { recto: true }); punto(g, ...O, 5, NEGRO);
    rotulo(O[0] - 20, O[1] - 14, '$a$'); rotulo(O[0] + 30, O[1] - 28, '$r$');
    rotulo(204, 22, '$B_M$: cuadrado', 'naranja'); rotulo(204, 90, '$B$: círculo', 'azul'); rotulo(204, 158, '$B_S$: rombo', 'rosa');
  },
  convexo(g, rotulo) {
    abierto(g, mancha(88, 66, 80, 52, 1), LAPIZ.verde);
    const c = [[232, 28], [262, 14], [286, 34], [308, 78], [332, 34], [358, 14], [388, 30], [392, 86], [350, 116], [268, 118], [230, 84]];
    abierto(g, suave([...c, c[0]], 6).slice(0, -1), LAPIZ.rosa);
    [[[40, 82], [134, 48], LAPIZ.verde], [[258, 46], [364, 46], LAPIZ.rojo]].forEach(([a, b, k]) => { linea(g, [a, b], k === LAPIZ.verde ? NEGRO : k, 3.2, { recto: true }); punto(g, ...a, 5, NEGRO); punto(g, ...b, 5, NEGRO); });
    rotulo(32, 52, '$a$'); rotulo(138, 44, '$b$'); rotulo(88, 124, 'convexo', 'centro'); rotulo(312, 124, 'no convexo', 'centro');
  },
  // Punto interior: cabe una bola. Punto frontera: toda bola se sale
  interior(g, rotulo) {
    const P = mancha(150, 92, 140, 80, .5);
    lapiz(g, P, LAPIZ.celeste, { paso: 7, fondo: .16, fuerza: .36 }); cerrada(g, P, NEGRO, 2.6);
    const a = [104, 92], x = P[24];
    lapiz(g, circulo(...a, 34), LAPIZ.verde, { paso: 6 }); punteada(g, circulo(...a, 34), LAPIZ.verde, 2.6); punto(g, ...a, 5, NEGRO);
    punteada(g, circulo(...x, 30), LAPIZ.rojo, 2.6); punto(g, ...x, 5.5, LAPIZ.rojo);
    rotulo(a[0] + 8, a[1] - 24, '$a$'); rotulo(152, 112, '$X$'); rotulo(x[0] + 40, x[1] - 28, '$x\\in\\text{fr.}X$', 'rojo'); rotulo(66, 128, '$B(a;r)$', 'verde');
  },
  // Desde cierto k_0, todos los términos caen en la bola
  sucesion(g, rotulo) {
    const a = [270, 86];
    lapiz(g, circulo(...a, 62), LAPIZ.amarillo, { paso: 7 }); punteada(g, circulo(...a, 62), NEGRO, 2.2);
    const x = k => [a[0] - 250 * .74 ** k, a[1] + 92 * .74 ** k * Math.cos(1.25 * k)];
    linea(g, tabla(10, 0, 10, x), LAPIZ.azul, 1.6, { recto: true, punteado: '4 6' });
    tabla(12, 0, 12, x).forEach(q => punto(g, ...q, 5, LAPIZ.azul)); punto(g, ...a, 7, LAPIZ.rojo);
    linea(g, [a, [a[0] + 44, a[1] + 44]], NEGRO, 2, { recto: true });
    rotulo(a[0] + 14, a[1] - 34, '$a$', 'rojo'); rotulo(a[0] + 36, a[1] + 4, '$\\varepsilon$'); rotulo(x(0)[0] + 10, x(0)[1] - 6, '$x_1$', 'azul'); rotulo(x(1)[0] - 8, x(1)[1] - 34, '$x_2$', 'azul'); rotulo(x(2)[0] - 8, x(2)[1] - 34, '$x_3$', 'azul');
  },
  acumulacion(g, rotulo) {
    const a = [118, 74];
    lapiz(g, circulo(...a, 58), LAPIZ.verde, { paso: 7 }); punteada(g, circulo(...a, 58), LAPIZ.verde, 2.6);
    tabla(26, 0, 26, k => { const r = 108 * .87 ** k, t = 2.4 * k; return [a[0] + r * Math.cos(t), a[1] + .64 * r * Math.sin(t)]; }).forEach((q, k) => punto(g, ...q, k < 14 ? 4.2 : 2.8, LAPIZ.azul));
    punto(g, ...a, 6.5, LAPIZ.rojo);
    punteada(g, circulo(330, 74, 34), LAPIZ.naranja, 2.6); punto(g, 330, 74, 5, LAPIZ.azul);
    rotulo(a[0], 138, 'de acumulación', 'centro'); rotulo(330, 138, 'aislado', 'centro');
  },
  // De muchas bolas abiertas bastan unas pocas para cubrir K
  cubrimiento(g, rotulo) {
    const K = mancha(170, 88, 118, 52, .4);
    lapiz(g, K, LAPIZ.amarillo, { paso: 6, fondo: .4 }); cerrada(g, K, NEGRO, 3);
    [[52, 104, 38], [118, 28, 32], [212, 150, 34], [298, 48, 34]].forEach(c => punteada(g, circulo(...c), LAPIZ.gris, 1.8));
    [[92, 86, 60], [174, 62, 58], [172, 116, 56], [254, 84, 60]].forEach((c, i) => { const k = [LAPIZ.azul, LAPIZ.rojo, LAPIZ.verde, LAPIZ.rosa][i]; crear('path', { d: camino(circulo(...c).slice(0, -1), { cerrado: true }), fill: k, opacity: .1 }, g); punteada(g, circulo(...c), k, 3); });
    rotulo(131, 79, '$K$'); rotulo(322, 92, '$A_{\\lambda_i}$', 'rosa');
  },
  continuidad(g, rotulo) {
    abierto(g, mancha(84, 88, 80, 66, 1), LAPIZ.celeste);
    const a = [84, 90], b = [318, 88];
    lapiz(g, circulo(...a, 32), LAPIZ.verde, { paso: 6 }); punteada(g, circulo(...a, 32), LAPIZ.verde, 2.8);
    lapiz(g, circulo(...b, 62), LAPIZ.amarillo, { paso: 7 }); punteada(g, circulo(...b, 62), LAPIZ.naranja, 2.8);
    const m = mancha(b[0], b[1] + 6, 46, 38, 2); lapiz(g, m, LAPIZ.verde, { paso: 6 }); cerrada(g, m, LAPIZ.verde, 2.4);
    punto(g, ...a, 5, NEGRO); punto(g, ...b, 5, NEGRO); flecha(g, [[152, 44], [198, 22], [250, 42]], NEGRO, 2.6, 12);
    rotulo(a[0] + 6, a[1] - 22, '$a$'); rotulo(b[0] - 18, b[1] + 4, '$f(a)$'); rotulo(194, -8, '$f$'); rotulo(8, 0, '$X$'); rotulo(62, 122, '$\\delta$', 'verde'); rotulo(b[0] + 48, b[1] + 38, '$\\varepsilon$', 'naranja');
  },
  // La velocidad es el límite de las secantes
  tangente(g, rotulo) {
    const f = t => [20 + 104 * t, 150 - 120 * Math.sin(.95 * t) * (1 - .1 * t)], d = t => { const h = 1e-3, p = f(t), q = f(t + h); return [(q[0] - p[0]) / h, (q[1] - p[1]) / h]; };
    const t0 = .72, p = f(t0), v = d(t0);
    [1.5, 2.2].forEach(t => { const q = f(t), w = [q[0] - p[0], q[1] - p[1]]; linea(g, [[p[0] - w[0] * .12, p[1] - w[1] * .12], [q[0] + w[0] * .12, q[1] + w[1] * .12]], LAPIZ.gris, 2, { recto: true, punteado: '7 6' }); punto(g, ...q, 4.5, NEGRO); });
    linea(g, tabla(30, 0, 3.1, f), LAPIZ.azul, 4.2);
    linea(g, [-.62, 1.25].map(k => [p[0] + v[0] * k, p[1] + v[1] * k]), LAPIZ.naranja, 2.2, { recto: true });
    flecha(g, [p, [p[0] + v[0] * .85, p[1] + v[1] * .85]], LAPIZ.rojo, 4.4, 14); punto(g, ...p, 6, NEGRO);
    rotulo(p[0] + 6, p[1] + 8, '$f(t_0)$'); rotulo(p[0] + v[0] * .85 - 64, p[1] + v[1] * .85 - 10, "$f'(t_0)$", 'rojo'); rotulo(f(2.2)[0] + 8, f(2.2)[1] - 32, '$f(t_0+h)$');
  },
  // |f| constante: la velocidad es perpendicular a la posición
  esfera(g, rotulo) {
    const O = [104, 104], r = 80, t = -.75, p = [O[0] + r * Math.cos(t), O[1] + r * Math.sin(t)], v = [Math.sin(-t), Math.cos(t)].map((k, i) => i ? -k : -k);
    lapiz(g, circulo(...O, r), LAPIZ.celeste, { paso: 8, fondo: .14, fuerza: .3 }); cerrada(g, circulo(...O, r), LAPIZ.azul, 3.6);
    flecha(g, [O, p], NEGRO, 3.2, 12); flecha(g, [p, [p[0] + v[0] * 78, p[1] + v[1] * 78]], LAPIZ.rojo, 4.2, 13);
    const u = [Math.cos(t), Math.sin(t)]; linea(g, [[p[0] - u[0] * 14, p[1] - u[1] * 14], [p[0] - u[0] * 14 + v[0] * 14, p[1] - u[1] * 14 + v[1] * 14], [p[0] + v[0] * 14, p[1] + v[1] * 14]], NEGRO, 2, { recto: true });
    punto(g, ...O, 5, NEGRO); punto(g, ...p, 5, NEGRO);
    rotulo(O[0] - 18, O[1] + 2, '$0$'); rotulo(O[0] + 34, O[1] - 20, '$f(t)$'); rotulo(p[0] + v[0] * 78 + 24, p[1] + v[1] * 78 - 6, "$f'(t)$", 'rojo');
  },
  poligonal(g, rotulo) {
    const f = t => [16 + 118 * t + 16 * Math.sin(2.4 * t), 92 - 66 * Math.sin(1.9 * t)], T = [0, .55, 1.15, 1.8, 2.5, 3.1];
    linea(g, tabla(50, 0, 3.1, f), LAPIZ.azul, 4.2);
    linea(g, T.map(f), LAPIZ.rojo, 3, { recto: true }); T.forEach(t => punto(g, ...f(t), 5.5, NEGRO));
    rotulo(f(0)[0] - 6, f(0)[1] + 6, '$f(a)$'); rotulo(f(3.1)[0] - 6, f(3.1)[1] + 10, '$f(b)$'); rotulo(f(1.15)[0] + 16, f(1.15)[1] - 34, '$f(t_2)$'); rotulo(f(2.5)[0] - 14, f(2.5)[1] + 8, '');
  }
};
