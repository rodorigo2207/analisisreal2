import { crear, cifra, camino, linea, punto, flecha, rayado, lapiz, NEGRO, tabla } from '../../mapa/trazo.js';

/* ------------------------------------------------------------------
   DIBUJOS
   Solo donde una imagen explica algo que la fórmula no muestra. Las
   superficies y curvas son funciones de verdad, no garabatos.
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

export const DIBUJOS = {
  // La parcial es la pendiente del corte de la gráfica en la dirección e_i
  parcial(g, rotulo) {
    const a = [1.2, .8], z = (x, y) => 1.02 + .52 * Math.sin(1.25 * x - .9) + .12 * Math.cos(1.6 * (y - .8));
    const p = (x, y, h) => [104 + x * 122 - y * 60, 186 + x * 24 + y * 40 - h * 96];
    const sup = (x, y) => p(x, y, z(x, y)), pend = .52 * 1.25 * Math.cos(1.25 * a[0] - .9);
    abierto(g, [...tabla(8, 0, 1, t => p(2.3 * t, 0, 0)), ...tabla(6, 0, 1, t => p(2.3, 1.6 * t, 0)), ...tabla(8, 1, 0, t => p(2.3 * t, 1.6, 0)), ...tabla(6, 1, 0, t => p(0, 1.6 * t, 0))], LAPIZ.gris);
    lapiz(g, [p(.2, a[1], 0), ...tabla(20, .2, 2.12, x => sup(x, a[1])), p(2.12, a[1], 0)], LAPIZ.rojo, { angulo: 1.45, paso: 9, fondo: .07, fuerza: .3, grosor: 1.8 });
    linea(g, [p(a[0], .12, 0), p(a[0], 1.48, 0)], LAPIZ.azul, 3.4, { recto: true });
    flecha(g, [p(.2, a[1], 0), p(2.12, a[1], 0)], LAPIZ.rojo, 3.4, 12);
    const borde = [...tabla(20, 0, 2.3, x => sup(x, 0)), ...tabla(14, 0, 1.6, y => sup(2.3, y)), ...tabla(20, 2.3, 0, x => sup(x, 1.6)), ...tabla(14, 1.6, 0, y => sup(0, y))];
    lapiz(g, borde, LAPIZ.amarillo, { angulo: .25, paso: 6, fondo: .3, fuerza: .42 });
    [.4, 1.2].forEach(y => linea(g, tabla(20, 0, 2.3, x => sup(x, y)), '#a88412', 1.3, { opacidad: .6 }));
    [.58, 1.15, 1.73].forEach(x => linea(g, tabla(14, 0, 1.6, y => sup(x, y)), '#a88412', 1.3, { opacidad: .6 }));
    linea(g, borde, NEGRO, 2, {});
    linea(g, [p(a[0], a[1], 0), sup(...a)], NEGRO, 2, { recto: true, punteado: '3 7' });
    linea(g, tabla(24, .2, 2.12, x => sup(x, a[1])), LAPIZ.rojo, 4.2, {});
    linea(g, [a[0] - .7, a[0] + .95].map(x => p(x, a[1], z(...a) + pend * (x - a[0]))), NEGRO, 3, { recto: true });
    punto(g, ...sup(...a), 6, NEGRO); punto(g, ...p(a[0], a[1], 0), 6, NEGRO);
    const q = p(a[0], a[1], 0), r = p(2.12, a[1], 0), t = p(a[0] + .95, a[1], z(...a) + pend * .95);
    flecha(g, [[t[0] - 128, t[1] - 24], [t[0] - 104, t[1] - 22], [t[0] - 84, t[1] + 12]], NEGRO, 1.8, 9);
    rotulo(q[0] - 40, q[1] - 8, '$a$'); rotulo(r[0] + 8, r[1] - 14, '$e_i$', 'rojo'); rotulo(t[0] - 306, t[1] - 48, 'pendiente $\\frac{\\partial f}{\\partial x_i}(a)$');
  },

  cadena(g, rotulo) {
    abierto(g, mancha(70, 62, 56, 42, 1), LAPIZ.verde); abierto(g, mancha(236, 62, 60, 44, 2.4), LAPIZ.azul);
    flecha(g, [[404, 118], [404, 8]], NEGRO, 2.4, 11);
    flecha(g, [[118, 34], [150, 20], [182, 32]], NEGRO, 2.6, 11); flecha(g, [[292, 38], [340, 20], [394, 50]], NEGRO, 2.6, 11);
    flecha(g, [[78, 78], [150, 128], [280, 134], [394, 68]], LAPIZ.rojo, 3.6, 13);
    punto(g, 72, 66, 5.5, NEGRO); punto(g, 232, 62, 5.5, NEGRO); punto(g, 404, 59, 5.5, NEGRO);
    rotulo(52, 42, '$a$'); rotulo(204, 68, '$f(a)$'); rotulo(414, 48, '$g(f(a))$'); rotulo(142, -8, '$f$'); rotulo(334, -8, '$g$');
    rotulo(196, 138, '$g\\circ f$', 'rojo'); rotulo(2, 6, '$U$'); rotulo(292, 74, '$V$'); rotulo(412, 0, '$\\R$');
  },

  // El gradiente es perpendicular a la curva de nivel y apunta hacia donde f crece
  gradiente(g, rotulo) {
    const giro = -.34, c = Math.cos(giro), s = Math.sin(giro), O = [128, 150];
    const nivel = k => t => { const x = 44 * k * Math.cos(t), y = 29 * k * Math.sin(t); return [O[0] + x * c - y * s, O[1] + x * s + y * c]; };
    lapiz(g, tabla(40, 0, 2 * Math.PI, nivel(2)), LAPIZ.celeste, { paso: 6, fondo: .2, fuerza: .42 });
    [1, 2, 3].forEach(k => linea(g, tabla(44, 0, 2 * Math.PI, nivel(k)), LAPIZ.azul, k === 2 ? 4 : 2, { opacidad: k === 2 ? 1 : .65 }));
    const f = -.95, a = nivel(2)(f), n = [Math.cos(f) / 44, Math.sin(f) / 29], r = Math.hypot(...n);
    const u = [(n[0] * c - n[1] * s) / r, (n[0] * s + n[1] * c) / r], v = [-u[1], u[0]];
    flecha(g, [a, [a[0] + v[0] * 74, a[1] + v[1] * 74]], LAPIZ.verde, 3.6, 12);
    flecha(g, [a, [a[0] + u[0] * 92, a[1] + u[1] * 92]], LAPIZ.rojo, 4.4, 14);
    linea(g, [[a[0] + u[0] * 14, a[1] + u[1] * 14], [a[0] + (u[0] + v[0]) * 14, a[1] + (u[1] + v[1]) * 14], [a[0] + v[0] * 14, a[1] + v[1] * 14]], NEGRO, 2, { recto: true });
    punto(g, ...a, 6, NEGRO);
    rotulo(a[0] - 22, a[1] - 6, '$a$'); rotulo(a[0] + u[0] * 92 + 8, a[1] + u[1] * 92 - 16, '$w=\\grad f(a)$', 'rojo');
    rotulo(a[0] + v[0] * 74 + 8, a[1] + v[1] * 74 - 12, "$\\lambda'(0)$", 'verde'); rotulo(O[0] - 44, O[1] + 66, '$f^{-1}(c)$', 'azul');
  },

  medio(g, rotulo) {
    abierto(g, mancha(116, 78, 112, 66, .6), LAPIZ.verde);
    const a = [54, 100], b = [184, 50], m = [a[0] + (b[0] - a[0]) * .6, a[1] + (b[1] - a[1]) * .6];
    flecha(g, [a, b], NEGRO, 3, 12); punto(g, ...a, 5.5, NEGRO); punto(g, ...m, 7, LAPIZ.rojo);
    rotulo(a[0] - 20, a[1] - 26, '$a$'); rotulo(b[0] - 62, b[1] - 32, '$a+v$'); rotulo(m[0] + 2, m[1] + 8, '$a+\\theta v$', 'rojo'); rotulo(8, 0, '$U$');
  },

  // Cerca de a, el polinomio de orden 2 se pega a f; r(v) es lo que falta
  taylor(g, rotulo) {
    const f = x => .75 + .5 * Math.sin(1.7 * x - .6), a = 1, p = (x, y) => [34 + x * 82, 178 - y * 122];
    const d1 = .85 * Math.cos(1.7 * a - .6), d2 = -1.445 * Math.sin(1.7 * a - .6), T = x => f(a) + d1 * (x - a) + d2 / 2 * (x - a) ** 2;
    flecha(g, [p(-.15, 0), p(3.45, 0)], NEGRO, 2.2, 11); flecha(g, [p(0, -.12), p(0, 1.42)], NEGRO, 2.2, 11);
    linea(g, tabla(40, .02, 3.25, x => p(x, f(x))), LAPIZ.azul, 4.2, {});
    linea(g, tabla(34, -.08, 2.72, x => p(x, T(x))), LAPIZ.rojo, 3.2, { punteado: '11 8' });
    const b = 2.55;
    linea(g, [p(a, 0), p(a, f(a))], NEGRO, 1.8, { recto: true, punteado: '3 7' }); linea(g, [p(b, 0), p(b, T(b))], NEGRO, 1.8, { recto: true, punteado: '3 7' });
    linea(g, [p(b, T(b)), p(b, f(b))], LAPIZ.naranja, 6, { recto: true });
    punto(g, ...p(a, f(a)), 6, NEGRO);
    rotulo(...p(a, 0).map((v, i) => v + [-6, 4][i]), '$a$'); rotulo(...p(b, 0).map((v, i) => v + [-22, 4][i]), '$a+v$');
    rotulo(...p(b, .3).map((v, i) => v + [-54, -14][i]), '$r(v)$', 'naranja'); rotulo(...p(3.1, f(3.1)).map((v, i) => v + [8, -34][i]), '$f$', 'azul');
    rotulo(...p(1.62, 1.28).map((v, i) => v + [6, -18][i]), 'Taylor', 'rojo');
  },

  minimo(g, rotulo) {
    const O = [130, 150], elipse = (h, t0, t1) => tabla(26, t0, t1, t => [O[0] + 104 * Math.sqrt(h) * Math.cos(t), O[1] - 104 * h + 31 * Math.sqrt(h) * Math.sin(t)]);
    const perfil = tabla(30, -.988, .988, x => [O[0] + 104 * x, O[1] + 2.3 - 104 * x * x]);
    lapiz(g, [...perfil, ...elipse(1, 0, Math.PI)], LAPIZ.azul, { angulo: -.95, paso: 5.5, fondo: .26, fuerza: .5 });
    lapiz(g, elipse(1, 0, 2 * Math.PI), LAPIZ.celeste, { angulo: .2, paso: 6, fondo: .16, fuerza: .35 });
    [.3, .62].forEach(h => linea(g, elipse(h, .12, Math.PI - .12), '#1f4f9f', 1.6, { opacidad: .7 }));
    linea(g, perfil, NEGRO, 2.6, {}); linea(g, elipse(1, 0, 2 * Math.PI), NEGRO, 2.4, {});
    punto(g, O[0], O[1] + 1, 7, LAPIZ.rojo); rotulo(O[0] + 12, O[1] - 4, '$a$');
    rotulo(O[0], O[1] + 26, '$H(a)$ positiva', 'centro');
  },
  maximo(g, rotulo) {
    const O = [130, 46], elipse = (h, t0, t1) => tabla(26, t0, t1, t => [O[0] + 104 * Math.sqrt(h) * Math.cos(t), O[1] + 88 * h + 31 * Math.sqrt(h) * Math.sin(t)]);
    const perfil = tabla(30, -.985, .985, x => [O[0] + 104 * x, O[1] - 2.7 + 88 * x * x]);
    lapiz(g, [...perfil, ...elipse(1, 0, Math.PI)], LAPIZ.naranja, { angulo: .95, paso: 5.5, fondo: .26, fuerza: .5 });
    [.28, .6].forEach(h => linea(g, elipse(h, .1, Math.PI - .1), '#a4530a', 1.6, { opacidad: .7 }));
    linea(g, elipse(1, Math.PI + .16, 2 * Math.PI - .16), NEGRO, 1.7, { punteado: '4 7' });
    linea(g, [...perfil, ...elipse(1, -.16, Math.PI + .16)], NEGRO, 2.6, {});
    punto(g, O[0], O[1] - 1, 7, LAPIZ.rojo); rotulo(O[0] + 10, O[1] - 32, '$a$');
    rotulo(O[0], O[1] + 130, '$H(a)$ negativa', 'centro');
  },
  silla(g, rotulo) {
    const A = .42, E = .52, O = [140, 78], h = (x, y) => .56 * (x * x - y * y);
    const p = (x, y) => [
      O[0] + 92 * (x * Math.cos(A) - y * Math.sin(A)),
      O[1] + 92 * ((x * Math.sin(A) + y * Math.cos(A)) * Math.sin(E) - h(x, y) * Math.cos(E)),
      (x * Math.sin(A) + y * Math.cos(A)) * Math.cos(E) + h(x, y) * Math.sin(E) // cercanía al ojo
    ];
    // qué tan cerca está lo más cercano en cada punto del papel: sirve para no dibujar lo que queda detrás
    const cerca = new Map(), N = 60, clave = (x, y) => Math.round(x / 3) + ',' + Math.round(y / 3), celdas = [];
    for (let i = 0; i < N * 3; i++) for (let j = 0; j < N * 3; j++) {
      const q = p(-1 + 2 * i / (N * 3 - 1), -1 + 2 * j / (N * 3 - 1)), c = clave(q[0], q[1]);
      if (!(cerca.get(c) > q[2])) cerca.set(c, q[2]);
    }
    const visible = L => { // parte una curva en los tramos que se ven
      const tramos = [[]];
      L.forEach(q => { if (q[2] > cerca.get(clave(q[0], q[1])) - .18) tramos[tramos.length - 1].push(q); else if (tramos[tramos.length - 1].length) tramos.push([]); });
      return tramos.filter(t => t.length > 7);
    };
    for (let i = 0; i < 12; i++) for (let j = 0; j < 12; j++) {
      const [x, y, d] = [-1 + i / 6, -1 + j / 6, 1 / 6];
      const q = [p(x, y), p(x + d, y), p(x + d, y + d), p(x, y + d)];
      const giro = q.reduce((t, a, k) => { const b = q[(k + 1) % 4]; return t + a[0] * b[1] - b[0] * a[1]; }, 0);
      celdas.push('M' + (giro < 0 ? q.reverse() : q).map(v => `${cifra(v[0])} ${cifra(v[1])}`).join('L') + 'Z');
    }
    const id = 'recorte-' + document.querySelectorAll('clipPath').length, recorte = crear('clipPath', { id }, g);
    crear('path', { d: celdas.join('') }, recorte);
    crear('path', { d: celdas.join(''), fill: NEGRO, stroke: NEGRO, 'stroke-width': 5.4, 'stroke-linejoin': 'round' }, g); // contorno
    crear('path', { d: celdas.join(''), fill: '#f9dcea', stroke: '#f9dcea', 'stroke-width': .8 }, g);
    crear('path', { d: rayado([[10, 0], [270, 0], [270, 180], [10, 180]], .5, 5.5), fill: 'none', stroke: LAPIZ.rosa, 'stroke-width': 2.4, opacity: .42, 'clip-path': `url(#${id})` }, g);
    const curva = (f, color, grosor, opacidad) => visible(tabla(70, -1, 1, f)).forEach(t => linea(g, t, color, grosor, { opacidad }));
    [-.5, .5].forEach(k => { curva(x => p(x, k), '#8d1f59', 1.4, .55); curva(y => p(k, y), '#8d1f59', 1.4, .55); });
    curva(x => p(x, 0), LAPIZ.azul, 3.8); curva(y => p(0, y), LAPIZ.naranja, 3.8);
    [-1, 1].forEach(k => { curva(x => p(x, k), NEGRO, 2.6); curva(y => p(k, y), NEGRO, 2.6); });
    punto(g, ...p(0, 0).slice(0, 2), 7, LAPIZ.rojo); rotulo(p(0, 0)[0] + 12, p(0, 0)[1] + 1, '$a$');
    rotulo(138, 176, '$H(a)$ indefinida', 'centro');
  },

  // Dentro de la caja B × J, el conjunto de nivel es el gráfico de ξ
  implicita(g, rotulo) {
    const curva = t => [196 + 118 * Math.cos(t), 122 - 88 * Math.sin(t) + 13 * Math.sin(2 * t)];
    const x0 = 262, t0 = Math.acos((x0 - 196) / 118), y0 = curva(t0)[1], B = [x0 - 31, x0 + 31], J = [y0 - 36, y0 + 36];
    const caja = [[B[0], J[0]], [B[1], J[0]], [B[1], J[1]], [B[0], J[1]]];
    lapiz(g, caja, LAPIZ.verde, { paso: 6, fondo: .16, fuerza: .4 });
    flecha(g, [[34, 240], [372, 240]], NEGRO, 2.4, 11); flecha(g, [[48, 254], [48, 6]], NEGRO, 2.4, 11);
    linea(g, tabla(60, 0, 2 * Math.PI, curva), LAPIZ.azul, 3.8, {});
    linea(g, [...caja, caja[0]], NEGRO, 2, { recto: true, punteado: '8 6' });
    const t1 = Math.acos((B[1] - 196) / 118), t2 = Math.acos((B[0] - 196) / 118);
    linea(g, tabla(20, t1, t2, curva), LAPIZ.rojo, 6, {});
    linea(g, [[x0, y0], [x0, 240]], NEGRO, 1.8, { recto: true, punteado: '3 7' }); linea(g, [[x0, y0], [48, y0]], NEGRO, 1.8, { recto: true, punteado: '3 7' });
    linea(g, [[B[0], 240], [B[1], 240]], LAPIZ.verde, 6.5, { recto: true }); linea(g, [[48, J[0]], [48, J[1]]], LAPIZ.verde, 6.5, { recto: true });
    punto(g, x0, y0, 6, NEGRO);
    rotulo(x0 - 10, 246, '$x_0$'); rotulo(B[1] + 4, 244, '$B$', 'verde'); rotulo(16, y0 - 14, '$y_0$'); rotulo(22, J[0] - 20, '$J$', 'verde');
    rotulo(B[1] + 10, J[0] - 12, '$y=\\xi(x)$', 'rojo'); rotulo(108, 150, '$f(x,y)=c$', 'azul'); rotulo(376, 224, '$\\R^n$'); rotulo(56, -8, '$\\R$');
  },

  // f deforma la cuadrícula; f'(a) la lleva al paralelogramo que mejor la aproxima
  derivada(g, rotulo) {
    const A = [66, 92], h = 46, F = [282, 92], M = [[1.02, .4], [-.3, .92]];
    const lin = (u, w) => [F[0] + h * (M[0][0] * u + M[0][1] * w), F[1] + h * (M[1][0] * u + M[1][1] * w)];
    const f = (u, w) => { const q = lin(u, w); return [q[0] + h * (.2 * w * w - .12 * u * w), q[1] + h * (.17 * u * u + .1 * u * w)]; };
    const cuad = [[A[0] - h, A[1] - h], [A[0] + h, A[1] - h], [A[0] + h, A[1] + h], [A[0] - h, A[1] + h]];
    lapiz(g, cuad, LAPIZ.celeste, { paso: 6, fondo: .18, fuerza: .42 });
    [-1, -.5, 0, .5, 1].forEach(k => {
      linea(g, [[A[0] - h, A[1] + k * h], [A[0] + h, A[1] + k * h]], LAPIZ.azul, Math.abs(k) === 1 ? 2.6 : 1.5, { recto: true });
      linea(g, [[A[0] + k * h, A[1] - h], [A[0] + k * h, A[1] + h]], LAPIZ.azul, Math.abs(k) === 1 ? 2.6 : 1.5, { recto: true });
    });
    lapiz(g, [...tabla(12, -1, 1, u => f(u, -1)), ...tabla(12, -1, 1, w => f(1, w)), ...tabla(12, 1, -1, u => f(u, 1)), ...tabla(12, 1, -1, w => f(-1, w))], LAPIZ.celeste, { paso: 6, fondo: .18, fuerza: .42 });
    [-1, -.5, 0, .5, 1].forEach(k => {
      linea(g, tabla(14, -1, 1, u => f(u, k)), LAPIZ.azul, Math.abs(k) === 1 ? 2.6 : 1.5, {});
      linea(g, tabla(14, -1, 1, w => f(k, w)), LAPIZ.azul, Math.abs(k) === 1 ? 2.6 : 1.5, {});
    });
    linea(g, [lin(-1, -1), lin(1, -1), lin(1, 1), lin(-1, 1), lin(-1, -1)], LAPIZ.rojo, 3.2, { recto: true, punteado: '11 7' });
    flecha(g, [A, [A[0] + h * .75, A[1] - h * .6]], NEGRO, 3.2, 11); flecha(g, [F, lin(.75, -.6)], LAPIZ.rojo, 4, 12);
    flecha(g, [[138, 60], [170, 44], [206, 58]], NEGRO, 2.6, 11);
    punto(g, ...A, 5.5, NEGRO); punto(g, ...F, 5.5, NEGRO);
    rotulo(A[0] - 22, A[1] + 2, '$a$'); rotulo(A[0] + h + 5, A[1] - h * .6 - 16, '$v$'); rotulo(166, 14, '$f$');
    rotulo(F[0] - 20, F[1] + 62, '$f(a)$'); rotulo(F[0] + 62, F[1] - 56, "$f'(a)\\cdot v$", 'rojo');
  },

  compleja(g, rotulo) {
    const cuadro = (o, r, t, color) => {
      const u = [r * Math.cos(t), -r * Math.sin(t)], v = [-r * Math.sin(t), -r * Math.cos(t)];
      lapiz(g, [o, [o[0] + u[0], o[1] + u[1]], [o[0] + u[0] + v[0], o[1] + u[1] + v[1]], [o[0] + v[0], o[1] + v[1]]], color, { paso: 6, fondo: .16, fuerza: .42 });
      linea(g, [[o[0] + u[0], o[1] + u[1]], [o[0] + u[0] + v[0], o[1] + u[1] + v[1]], [o[0] + v[0], o[1] + v[1]], o], color, 2.2, { recto: true });
      flecha(g, [o, [o[0] + u[0], o[1] + u[1]]], color, 4, 12); punto(g, ...o, 5.5, NEGRO);
      return [o[0] + u[0], o[1] + u[1]];
    };
    const a = cuadro([26, 108], 56, .16, LAPIZ.azul), b = cuadro([224, 116], 80, .72, LAPIZ.rojo);
    linea(g, tabla(12, .16, .72, t => [224 + 42 * Math.cos(t), 116 - 42 * Math.sin(t)]), NEGRO, 2, {});
    linea(g, [[224, 116], [224 + 62 * Math.cos(.16), 116 - 62 * Math.sin(.16)]], NEGRO, 1.8, { recto: true, punteado: '4 7' });
    flecha(g, [[104, 62], [140, 46], [174, 60]], NEGRO, 2.6, 11);
    rotulo(a[0] - 22, a[1] + 7, '$H$', 'azul'); rotulo(b[0] + 8, b[1] - 14, "$f'(z)\\cdot H$", 'rojo'); rotulo(110, 14, "$\\cdot f'(z)$");
    rotulo(106, 74, 'gira y\\\\ estira');
  }
};
