/* ------------------------------------------------------------------
   TRAZO A MANO
   Plumones, lápices de color, recuadros y flechas, todo en SVG.
   ------------------------------------------------------------------ */
export const crear = (tipo, atributos, padre) => {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tipo);
  for (const k in atributos) if (atributos[k] !== undefined) e.setAttribute(k, atributos[k]);
  if (padre) padre.append(e);
  return e;
};

// Azar con semilla: el dibujo sale igual cada vez que se abre
let semilla = 11;
export const azar = () => {
  semilla = semilla + 0x6D2B79F5 | 0;
  let t = Math.imul(semilla ^ semilla >>> 15, 1 | semilla);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
  return ((t ^ t >>> 14) >>> 0) / 4294967296;
};
// Vuelve al principio: cada mapa se dibuja siempre igual
export const sembrar = (n = 11) => { semilla = n; };
export const entre = (a, b) => a + (b - a) * azar();
export const cifra = v => Math.round(v * 10) / 10;

// Curva suave que pasa por los puntos P (Catmull-Rom), con n pasos por tramo
export function suave(P, n = 16) {
  const Q = [P[0], ...P, P[P.length - 1]], L = [];
  for (let i = 1; i < Q.length - 2; i++) {
    const [a, b, c, d] = [Q[i - 1], Q[i], Q[i + 1], Q[i + 2]];
    for (let k = 0; k < n; k++) {
      const t = k / n;
      L.push([0, 1].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3)));
    }
  }
  L.push(P[P.length - 1]);
  return L;
}

// Dirección perpendicular a la curva en su punto i
function normal(L, i) {
  const a = L[Math.max(0, i - 1)], b = L[Math.min(L.length - 1, i + 1)];
  const dx = b[0] - a[0], dy = b[1] - a[1], r = Math.hypot(dx, dy) || 1;
  return [-dy / r, dx / r];
}
const correr = (L, d) => L.map((p, i) => { const n = normal(L, i); return [p[0] + n[0] * d, p[1] + n[1] * d]; });

// Lista de puntos → atributo d de un <path>, redondeando las esquinas
export function camino(L, { temblor = 0, cerrado = false } = {}) {
  const p = temblor ? L.map(([x, y]) => [x + entre(-temblor, temblor), y + entre(-temblor, temblor)]) : L;
  const medio = (a, b) => `${cifra((a[0] + b[0]) / 2)} ${cifra((a[1] + b[1]) / 2)}`;
  if (cerrado) {
    let d = 'M' + medio(p[p.length - 1], p[0]);
    p.forEach((a, i) => { d += `Q${cifra(a[0])} ${cifra(a[1])} ${medio(a, p[(i + 1) % p.length])}`; });
    return d + 'Z';
  }
  let d = `M${cifra(p[0][0])} ${cifra(p[0][1])}`;
  for (let i = 1; i < p.length - 1; i++) d += `Q${cifra(p[i][0])} ${cifra(p[i][1])} ${medio(p[i], p[i + 1])}`;
  const u = p[p.length - 1];
  return d + `L${cifra(u[0])} ${cifra(u[1])}`;
}

export function linea(capa, P, color, grosor, { temblor = 0, punteado, opacidad, recto } = {}) {
  let d;
  if (recto) { // una recta hecha a pulso se comba apenas
    d = `M${cifra(P[0][0])} ${cifra(P[0][1])}`;
    P.slice(1).forEach((b, i) => {
      const a = P[i], n = [a[1] - b[1], b[0] - a[0]], r = Math.hypot(...n) || 1, c = entre(-1, 1) * Math.min(4, r / 45);
      d += `Q${cifra((a[0] + b[0]) / 2 + n[0] / r * c)} ${cifra((a[1] + b[1]) / 2 + n[1] / r * c)} ${cifra(b[0])} ${cifra(b[1])}`;
    });
  } else d = camino(P.length < 9 ? suave(P, 10) : P, { temblor }); // con pocos puntos, primero se suaviza
  return crear('path', {
    d, fill: 'none', stroke: color, 'stroke-width': grosor,
    'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-dasharray': punteado, opacity: opacidad
  }, capa);
}

export const punto = (capa, x, y, r, color) => crear('circle', { cx: cifra(x), cy: cifra(y), r, fill: color }, capa);

export function flecha(capa, P, color, grosor, largo = 11, opciones = {}) {
  linea(capa, P, color, grosor, P.length === 2 ? { recto: true, ...opciones } : opciones);
  const L = P.length === 2 ? P : suave(P), b = L[L.length - 1], a = L[Math.max(0, L.length - 4)];
  const t = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const lado = s => [b[0] - largo * Math.cos(t + s), b[1] - largo * Math.sin(t + s)];
  linea(capa, [lado(.46), b, lado(-.46)], color, grosor, { recto: true });
}

// Rayado de lápiz dentro de un polígono
export function rayado(poligono, angulo = -.7, paso = 5) {
  const c = Math.cos(angulo), s = Math.sin(angulo);
  const G = poligono.map(([x, y]) => [x * c + y * s, y * c - x * s]);
  const ys = G.map(p => p[1]), fin = Math.max(...ys);
  let d = '';
  for (let y = Math.min(...ys) + paso / 2; y < fin; y += paso * entre(.72, 1.28)) {
    const cortes = [];
    G.forEach((p, i) => {
      const q = G[(i + 1) % G.length];
      if (p[1] > y !== q[1] > y) cortes.push(p[0] + (y - p[1]) / (q[1] - p[1]) * (q[0] - p[0]));
    });
    cortes.sort((a, b) => a - b);
    for (let i = 0; i + 1 < cortes.length; i += 2) {
      const a = cortes[i] + entre(-1, 2), b = cortes[i + 1] + entre(-2, 1);
      if (b - a < 1) continue;
      const giro = (u, v) => `${cifra(u * c - v * s)} ${cifra(u * s + v * c)}`;
      d += `M${giro(a, y + entre(-1, 1))}Q${giro((a + b) / 2, y + entre(-1.5, 1.5))} ${giro(b, y + entre(-1, 1))}`;
    }
  }
  return d;
}
export function lapiz(capa, poligono, color, { angulo = -.7, paso = 5, fondo = .2, fuerza = .5, grosor = 2.4 } = {}) {
  crear('path', { d: 'M' + poligono.map(p => p.map(cifra).join(' ')).join('L') + 'Z', fill: color, opacity: fondo }, capa);
  crear('path', { d: rayado(poligono, angulo, paso), fill: 'none', stroke: color, 'stroke-width': grosor, 'stroke-linecap': 'round', opacity: fuerza }, capa);
}

// Rama de neurona a plumón: gruesa al salir, fina en la punta, con las vetas de la tinta
export function rama(capa, P, [desde, hasta, caida = 1.7], tinta) {
  const L = suave(P, 20), n = L.length - 1;
  const f1 = entre(0, 6), f2 = entre(0, 6);
  const medio = i => {
    const t = i / n, w = hasta + (desde - hasta) * (1 - t) ** caida;
    return w / 2 * (1 + .05 * Math.sin(i * .55 + f1) + .035 * Math.sin(i * 1.3 + f2));
  };
  const borde = s => L.map((p, i) => { const v = normal(L, i), w = medio(i) * s; return [p[0] + v[0] * w, p[1] + v[1] * w]; });
  const contorno = [...borde(1), ...borde(-1).reverse()];
  crear('path', {
    d: camino(contorno, { cerrado: true }),
    fill: tinta.base, stroke: tinta.base, 'stroke-width': 1.5, 'stroke-linejoin': 'round'
  }, capa);
  const vetas = Math.round(desde / 3.2);
  for (let k = 0; k < vetas; k++) {
    const u = entre(-.86, .86), i0 = Math.floor(entre(0, n * .72)), i1 = Math.min(n - 1, i0 + Math.floor(entre(n * .12, n * .4)));
    const tramo = [];
    for (let i = i0; i <= i1; i++) { const v = normal(L, i), w = medio(i) * u; tramo.push([L[i][0] + v[0] * w, L[i][1] + v[1] * w]); }
    if (tramo.length > 3) linea(capa, tramo, azar() < .62 ? tinta.oscuro : tinta.claro, cifra(entre(1.4, Math.max(2, medio(i0) * .2))), { opacidad: cifra(entre(.12, .34)) });
  }
}

// Banda de resaltador que sigue una curva, con los extremos desparejos
export function banda(capa, P, ancho, color) {
  const L = suave(P, 24), filas = Math.round(ancho / 7);
  for (let k = 0; k < filas; k++) {
    const d = -ancho / 2 + ancho * (k + .5) / filas, M = correr(L, d);
    const q = Math.floor(entre(0, 5)), r = Math.floor(entre(0, 5));
    linea(capa, M.slice(q, M.length - r), color, ancho / filas * 1.9, {});
  }
}

// Recuadro a pulso. relleno: color de resaltador; trazos: '9 8' para los lemas
export function recuadro(capa, x, y, w, h, { color, grosor, relleno, trazos }) {
  if (relleno) {
    crear('path', { d: `M${x + 3} ${y + 3}H${x + w - 3}V${y + h - 3}H${x + 3}Z`, fill: relleno, opacity: .62 }, capa);
    for (let v = y + 8; v < y + h - 4; v += 10.5) {
      linea(capa, [[x + entre(4, 11), v + entre(-1, 1)], [x + w - entre(4, 11), v + entre(-1, 1)]], relleno, 10, { recto: true, opacidad: .75 });
    }
  }
  const r = 9, b = () => entre(-1.7, 1.7);
  const d = () => `M${x + r} ${cifra(y + b())}Q${x + w / 2} ${cifra(y + b())} ${x + w - r} ${cifra(y + b())}Q${x + w} ${y} ${cifra(x + w + b())} ${y + r}` +
    `Q${cifra(x + w + b())} ${y + h / 2} ${cifra(x + w + b())} ${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${cifra(y + h + b())}` +
    `Q${x + w / 2} ${cifra(y + h + b())} ${x + r} ${cifra(y + h + b())}Q${x} ${y + h} ${cifra(x + b())} ${y + h - r}Q${cifra(x + b())} ${y + h / 2} ${cifra(x + b())} ${y + r}Q${x} ${y} ${x + r + 5} ${cifra(y + b())}`;
  const atr = { fill: 'none', stroke: color, 'stroke-width': grosor, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-dasharray': trazos };
  crear('path', { d: d(), ...atr }, capa);
  if (!trazos && grosor > 3) crear('path', { d: d(), ...atr, 'stroke-width': grosor * .55, opacity: .6 }, capa);
}

// Reparte n + 1 puntos entre a y b
export const tabla = (n, a, b, f) => Array.from({ length: n + 1 }, (_, i) => f(a + (b - a) * i / n));

/* ---------- Tintas ---------- */
export const NEGRO = '#1a1a1a';
export const TINTAS = {
  verde: { base: '#2fb31f', oscuro: '#1b8a12', claro: '#83e56c', resaltador: '#cdf293' },
  azul: { base: '#2340cf', oscuro: '#152a94', claro: '#6f88f2', resaltador: '#c2e6f7' },
  rojo: { base: '#e2222c', oscuro: '#a9131c', claro: '#ff7d7d', resaltador: '#ffd3d8' },
  negra: { base: '#1a1a1a', oscuro: '#000', claro: '#555', resaltador: '#ddd' }
};
