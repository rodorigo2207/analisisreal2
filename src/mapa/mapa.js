/* ------------------------------------------------------------------
   MAPA
   crearMapa dibuja una unidad dentro de "raiz" y se ocupa de moverla,
   acercarla y abrir las fichas. Sirve para cualquier unidad: lo propio de
   cada una (enunciados, medidas y dibujos) está en src/unidades/.
   ------------------------------------------------------------------ */
import { crear, sembrar, entre, cifra, suave, camino, linea, punto, rayado, lapiz, rama, banda, recuadro, NEGRO, tabla, TINTAS } from './trazo.js';
import { componerTexto } from './formulas.js';

const buscar = (s, en) => en.querySelector(s);
const TIPOS = { definicion: 'Definición', propiedad: 'Propiedad', teorema: 'Teorema', corolario: 'Corolario', lema: 'Lema', observacion: 'Observación' };

export function crearMapa(raiz, unidad, seccion) {
  const { contenido, PAPEL, CAPITULOS, SECCIONES, SOMA, RAMAS, LETREROS, VAINAS, LAMINAS, FIGURAS, RAMITAS, LEYENDA, DIBUJOS } = unidad;
  let pendiente = seccion; // sección a la que hay que ir en cuanto el mapa esté dibujado

  // Lee los enunciados del .html
  const ENUNCIADOS = [...contenido.querySelectorAll('article')].map(a => ({
    id: a.id,
    tipo: a.dataset.tipo,
    numero: a.dataset.numero,
    pagina: a.dataset.pagina,
    seccion: a.parentElement.dataset.seccion,
    nombre: buscar('h3', a).textContent.trim(),
    corto: buscar('.corto', a).textContent.trim(),
    completo: buscar('.completo', a).textContent.trim()
  }));
  const porId = Object.fromEntries(ENUNCIADOS.map(e => [e.id, e]));
  const tituloSeccion = Object.fromEntries([...contenido.querySelectorAll('section')].map(s => [s.dataset.seccion, buscar('h2', s).textContent.trim()]));

  const tintaDe = seccion => TINTAS[CAPITULOS[seccion[0]]]; // "3.2" → la del capítulo 3

  const papel = buscar('#papel', raiz);
  const nodos = {}; // id → { boton, caja: [x, y, w, h] }
  let capas;

  function poner(etiqueta, clase, x, y, contenido) {
    const e = document.createElement(etiqueta);
    e.className = clase;
    e.style.left = x + 'px';
    e.style.top = y + 'px';
    e.innerHTML = contenido;
    papel.append(e);
    return e;
  }

  function encabezado(e) {
    if (e.tipo === 'observacion') return '<b class="obs">Obs.</b> ';
    if (e.tipo === 'propiedad') return '<i class="palomita">✓</i>';
    if (e.tipo === 'definicion') return '';
    const nombre = e.tipo === 'teorema' ? e.nombre.replace(/^Teorema de(?: la|l) /, '') : e.nombre;
    return `<b class="rotulo-caja">${TIPOS[e.tipo]}${e.numero ? ' ' + e.numero : ''}${nombre ? ': ' + componerTexto(nombre) : ':'}</b> `;
  }

  // Si el texto bajó de línea, ajusta el ancho a su línea más larga
  function cenir(b) {
    if (b.offsetWidth < parseFloat(b.style.maxWidth) - 1) return;
    const textos = document.createTreeWalker(b, NodeFilter.SHOW_TEXT), r = document.createRange();
    let fin = 0;
    while (textos.nextNode()) {
      r.selectNodeContents(textos.currentNode);
      for (const q of r.getClientRects()) fin = Math.max(fin, q.right);
    }
    b.style.width = Math.ceil(fin - b.getBoundingClientRect().left + parseFloat(getComputedStyle(b).paddingRight) + 5) + 'px';
  }

  // Coloca un grupo: apila sus enunciados y los une a la línea de color
  function colocarGrupo(grupo, tinta) {
    const { x, y, w, items, sep = 15 } = grupo;
    if (grupo.rotulo) {
      const r = poner('h3', 'grupo', x + 20, y, componerTexto(grupo.rotulo));
      r.style.top = y - r.offsetHeight - 1 + 'px';
    }
    let v = y + (grupo.baja || 20);
    const destinos = [];
    items.forEach(it => {
      if (it.dibujo) { dibujar(it.dibujo, x + 26 + (it.dx || 0), v + (it.dy || 0), it.escala); v += it.alto + sep; return; }
      const { id, seguido: enLinea, dx = 0, dy = 0, w: ancho = w } = typeof it === 'string' ? { id: it } : it;
      const e = porId[id], conCaja = ['teorema', 'corolario', 'lema'].includes(e.tipo);
      const b = poner('button', `nodo ${e.tipo}${enLinea ? ' seguido' : ''}`, x + 26 + dx, v + dy, encabezado(e) + componerTexto(e.corto));
      b.type = 'button';
      b.dataset.id = id;
      b.style.maxWidth = ancho - 26 + 'px';
      b.style.setProperty('--resaltador', tinta.resaltador);
      b.style.setProperty('--tinta', tinta.oscuro);
      cenir(b);
      const caja = [x + 26 + dx, v + dy, b.offsetWidth, b.offsetHeight];
      nodos[id] = { boton: b, caja };
      if (e.tipo === 'teorema') recuadro(capas.cajas, ...caja, { color: tinta.base, grosor: 4.5, relleno: tinta.resaltador });
      if (e.tipo === 'corolario') recuadro(capas.cajas, ...caja, { color: NEGRO, grosor: 2.2 });
      if (e.tipo === 'lema') recuadro(capas.cajas, ...caja, { color: NEGRO, grosor: 2.2, trazos: '10 8' });
      // el hilo llega al centro del recuadro o de la primera línea
      const inicio = conCaja ? null : buscar('mark, .palomita, .obs', b).getClientRects()[0];
      destinos.push([caja[0] - (conCaja ? 1 : 8), conCaja ? v + dy + caja[3] / 2 : inicio.top + inicio.height / 2 - papel.getBoundingClientRect().top]);
      v += caja[3] + dy + sep;
    });
    // cada enunciado cuelga de la línea con su propio hilo y termina en un botón sináptico
    destinos.forEach(([xf, yf]) => {
      const e = x + 5 + entre(-1.5, 1.5);
      linea(capas.ramas, [[e + 2, y + 1], [e, y + 14], ...(yf - y > 60 ? [[e, (y + yf) / 2]] : []), [e + 1, yf - 14], [xf - 3, yf]], tinta.base, 3.4, {});
      punto(capas.ramas, xf - 2, yf, 4.6, tinta.base);
    });
  }

  function colocarSeccion(s) {
    const tinta = tintaDe(s.id), [x, y] = s.titulo;
    const t = poner('h2', 'seccion', x, y, `${s.id} ${componerTexto(tituloSeccion[s.id])}`);
    if (s.tituloAncho) t.style.maxWidth = s.tituloAncho + 'px';
    t.style.top = y - t.offsetHeight - 3 + 'px';
    s.grupos.forEach(g => colocarGrupo(g, tinta));
  }

  function dibujar(nombre, x, y, escala = 1) {
    const g = crear('g', { transform: `translate(${x} ${y}) scale(${escala})` }, capas.dibujos);
    DIBUJOS[nombre](g, (lx, ly, texto, clase = '') => poner('span', `rotulo ${clase}`, x + lx * escala, y + ly * escala, componerTexto(texto)));
  }

  // Dendrita corta y ramificada, sin texto
  function ramita(capa, tinta, x, y, angulo, largo, grosor, nivel) {
    const P = [[x, y]];
    let t = angulo;
    for (let k = 0; k < 4; k++) { t += entre(-.2, .2); x += Math.cos(t) * largo / 4; y += Math.sin(t) * largo / 4; P.push([x, y]); }
    rama(capa, P, [grosor, grosor * .5], tinta);
    if (!nivel) { punto(capa, x, y, 3.4, tinta.base); return; }
    [-1, 1].forEach(s => ramita(capa, tinta, x, y, t + s * entre(.28, .62), largo * entre(.6, .8), grosor * .52, nivel - 1));
  }

  // Cuerpo de la neurona: estrella de bordes hundidos, con el título adentro
  function dibujarSoma() {
    const { x: cx, y: cy, rx, ry } = SOMA, g = capas.cuerpo;
    const puntas = [2, 25, 47, 70, 92, 114, 136, 158, 181, 203, 226, 248, 270, 292, 314, 337].map(a => a * Math.PI / 180);
    const P = [];
    puntas.forEach((t, i) => {
      const r = i % 2 ? .97 : 1.08, sig = i + 1 < puntas.length ? puntas[i + 1] : puntas[0] + 2 * Math.PI, m = (t + sig) / 2;
      P.push({ p: [cx + rx * r * Math.cos(t), cy + ry * r * Math.sin(t)], c: [cx + rx * .8 * Math.cos(m), cy + ry * .8 * Math.sin(m)] });
    });
    const contorno = (dx = 0, dy = 0, b = 0) => 'M' + P.map(({ p }) => p).slice(0, 1).map(p => `${p[0] + dx} ${p[1] + dy}`)[0] +
      P.map(({ c }, i) => { const q = P[(i + 1) % P.length].p; return `Q${cifra(c[0] + dx + entre(-b, b))} ${cifra(c[1] + dy + entre(-b, b))} ${cifra(q[0] + dx)} ${cifra(q[1] + dy)}`; }).join('') + 'Z';
    crear('path', { d: contorno(-3, 5), fill: '#fff', stroke: '#cfc0ba', 'stroke-width': 26, 'stroke-linejoin': 'round' }, g);
    crear('path', { d: contorno(), fill: '#fffbd6' }, g);
    const poligono = [];
    P.forEach(({ p, c }, i) => { const q = P[(i + 1) % P.length].p; for (let k = 0; k < 8; k++) { const t = k / 8; poligono.push([0, 1].map(j => (1 - t) ** 2 * p[j] + 2 * t * (1 - t) * c[j] + t * t * q[j])); } });
    crear('path', { d: rayado(poligono, -.6, 9), fill: 'none', stroke: '#f6e65c', 'stroke-width': 8, 'stroke-linecap': 'round', opacity: .42 }, g);
    crear('path', { d: rayado(poligono, -.45, 23), fill: 'none', stroke: '#f3da3c', 'stroke-width': 7, 'stroke-linecap': 'round', opacity: .3 }, g);
    crear('path', { d: contorno(), fill: 'none', stroke: '#111', 'stroke-width': 10, 'stroke-linejoin': 'round' }, g);
    crear('path', { d: contorno(0, 0, 5), fill: 'none', stroke: '#111', 'stroke-width': 6, 'stroke-linejoin': 'round' }, g);

    const texto = (y, tam, color, grosor, contenido, aire = 1) => {
      const t = crear('text', { x: cx + aire / 2, y, 'letter-spacing': aire, 'text-anchor': 'middle', 'font-size': tam, fill: color, stroke: color, 'stroke-width': grosor, 'stroke-linejoin': 'round' }, g);
      t.textContent = contenido;
    };
    texto(cy - 53, 89, '#111', 4, 'ANÁLISIS', 4);
    texto(cy + 38, 89, '#111', 4, 'REAL', 4);
    [[-172, -80, -34], [-160, -100, -22], [82, 172, -34], [100, 160, -22]].forEach(([a, b, d]) => linea(g, [[cx + a, cy + d], [cx + b, cy + d - 1]], '#111', 4.5, { recto: true }));
    linea(g, [[cx - 92, cy + 58], [cx + 96, cy + 56]], '#111', 4.5, { recto: true });
    // cinta con los capítulos
    const c = [[-158, 78], [150, 72], [172, 84], [160, 104], [176, 124], [150, 142], [-150, 146], [-172, 132], [-160, 112], [-176, 92]].map(([a, b]) => [cx + a, cy + b]);
    crear('path', { d: 'M' + c.map(p => p.join(' ')).join('L') + 'Z', fill: '#fff', stroke: '#8cc6e4', 'stroke-width': 9, 'stroke-linejoin': 'round' }, g);
    crear('path', { d: camino(c, { cerrado: true, temblor: 3 }), fill: 'none', stroke: '#5aa7d0', 'stroke-width': 2.5, opacity: .8 }, g);
    texto(cy + 128, 54, '#dd1f28', 3, unidad.cinta);
    const e = [cx - 118, cy + 150, 236, 40];
    crear('rect', { x: e[0], y: e[1], width: e[2], height: e[3], rx: 14, fill: '#fff', stroke: '#c9b5ad', 'stroke-width': 9 }, g);
    crear('rect', { x: e[0], y: e[1], width: e[2], height: e[3], rx: 14, fill: '#fff', stroke: '#222', 'stroke-width': 2.4 }, g);
    texto(cy + 179, 29, '#111', .6, 'ELON LAGES LIMA');
  }

  function ponerLetreros() {
    LETREROS.forEach(({ tinta, texto, p }, i) => {
      banda(capas.resaltado, p, 50, TINTAS[tinta].resaltador);
      crear('path', { id: 'curva-' + i, d: camino(suave(p, 24)), fill: 'none' }, capas.letreros);
      const t = crear('text', { 'font-size': 32, fill: NEGRO, 'letter-spacing': 1.5, 'text-anchor': 'middle', dy: 11, stroke: NEGRO, 'stroke-width': .5 }, capas.letreros);
      const tp = crear('textPath', { href: '#curva-' + i, startOffset: '50%' }, t);
      texto.forEach((s, k) => { crear('tspan', {}, tp).textContent = k % 2 ? s : s.toUpperCase(); }); // las variables quedan en minúscula
    });
  }

  // Vainas de mielina del axón, con el nombre del capítulo
  function ponerVainas() {
    VAINAS.palabras.forEach(([palabra, x, y, w]) => {
      const t = TINTAS[VAINAS.tinta], h = 58, r = h / 2;
      const P = [...tabla(10, Math.PI / 2, 3 * Math.PI / 2, a => [x - w / 2 + r + r * Math.cos(a), y + r * Math.sin(a)]), ...tabla(10, -Math.PI / 2, Math.PI / 2, a => [x + w / 2 - r + r * Math.cos(a), y + r * Math.sin(a)])];
      crear('path', { d: 'M' + P.map(p => p.map(cifra).join(' ')).join('L') + 'Z', fill: '#fff' }, capas.letreros);
      lapiz(capas.letreros, P, t.resaltador, { angulo: -.35, paso: 8, fondo: .75, fuerza: .8, grosor: 7 });
      crear('path', { d: camino(P, { cerrado: true }), fill: 'none', stroke: t.base, 'stroke-width': 5 }, capas.letreros);
      crear('text', { x, y: y + 11, 'font-size': 33, fill: NEGRO, 'letter-spacing': 1.6, 'text-anchor': 'middle', stroke: NEGRO, 'stroke-width': .5 }, capas.letreros);
      const t2 = capas.letreros.lastChild, [base, exp] = palabra.split('^'); // "ℝ^n": la n va arriba
      crear('tspan', {}, t2).textContent = base.toUpperCase();
      if (exp) crear('tspan', { dy: -12, 'font-size': 23 }, t2).textContent = exp;
    });
  }

  // Leyenda: qué significa cada marca y cuántos enunciados hay de cada tipo
  function ponerLeyenda() {
    const [x, y] = LEYENDA;
    const cuenta = t => ENUNCIADOS.filter(e => e.tipo === t).length;
    const filas = [['teorema', 'Teoremas'], ['corolario', 'Corolarios'], ['lema', 'Lemas'], ['definicion', 'Definiciones'], ['propiedad', 'Propiedades'], ['observacion', 'Observaciones']];
    filas.forEach(([tipo, nombre], i) => {
      const fx = x + (i > 2 ? 255 : 0), fy = y + (i % 3) * 42, m = [fx, fy + 3, 46, 26];
      if (tipo === 'teorema') recuadro(capas.cajas, ...m, { color: TINTAS.verde.base, grosor: 4, relleno: TINTAS.verde.resaltador });
      if (tipo === 'corolario') recuadro(capas.cajas, ...m, { color: NEGRO, grosor: 2.2 });
      if (tipo === 'lema') recuadro(capas.cajas, ...m, { color: NEGRO, grosor: 2.2, trazos: '8 6' });
      if (tipo === 'definicion') linea(capas.cajas, [[fx + 6, fy + 17], [fx + 42, fy + 16]], TINTAS.verde.resaltador, 20, { recto: true });
      if (tipo === 'propiedad') poner('span', 'leyenda', fx + 14, fy, '<i class="palomita suelta">✓</i>');
      if (tipo === 'observacion') poner('span', 'leyenda', fx - 4, fy, '<b class="obs suelta">Obs.</b>');
      poner('span', 'leyenda', fx + 60, fy, `${nombre}: ${cuenta(tipo)}`);
    });
  }

  function armar() {
    sembrar();
    papel.style.width = PAPEL.w + 'px';
    papel.style.height = PAPEL.h + 'px';
    const lienzo = crear('svg', { viewBox: `0 0 ${PAPEL.w} ${PAPEL.h}`, width: PAPEL.w, height: PAPEL.h, 'aria-hidden': 'true' }, papel);
    capas = Object.fromEntries(['resaltado', 'neuritas', 'ramas', 'letreros', 'cajas', 'dibujos', 'cuerpo'].map(c => [c, crear('g', { class: c }, lienzo)]));
    [...RAMAS].reverse().forEach(r => rama(capas.ramas, r.p, r.grosor, TINTAS[r.tinta]));
    ponerLetreros();
    ponerVainas();
    SECCIONES.forEach(colocarSeccion);
    LAMINAS.forEach(l => dibujar(...l));
    RAMITAS.forEach(({ tinta, desde }) => ramita(capas.neuritas, TINTAS[tinta], ...desde));
    dibujarSoma();
    ponerLeyenda();
  }

  /* ---------- Recorrido ---------- */
  const [ventana, ficha, pista, nav, lupa] = ['#ventana', '#ficha', '#pista', '#secciones', '#lupa'].map(s => buscar(s, raiz));
  const fin = new AbortController(), global = { signal: fin.signal }; // al salir de la unidad se quitan los avisos globales
  const ancho = () => ventana.clientWidth, alto = () => ventana.clientHeight;
  const enVentana = e => { const v = ventana.getBoundingClientRect(); return [e.clientX - v.left, e.clientY - v.top]; };
  const vista = { x: 0, y: 0, k: 1 };
  const quieto = matchMedia('(prefers-reduced-motion: reduce)');
  let reposo;

  // Mientras se mueve va como imagen (fluido); al parar se vuelve a dibujar nítido
  function aplicar(suave = false) {
    papel.classList.toggle('viajando', suave && !quieto.matches);
    papel.style.willChange = 'transform';
    papel.style.transform = `translate(${vista.x}px, ${vista.y}px) scale(${vista.k})`;
    clearTimeout(reposo);
    reposo = setTimeout(() => { papel.style.willChange = 'auto'; papel.classList.remove('viajando'); }, suave ? 620 : 200);
  }

  const escalaTotal = () => Math.min(ancho() / PAPEL.w, (alto() - 64) / PAPEL.h);

  // Parte de la pantalla que la ficha no tapa
  function zonaLibre() {
    const z = { x: 0, y: 0, w: ancho(), h: alto() - 64 };
    if (!ficha.hidden) {
      const f = ficha.getBoundingClientRect();
      if (f.width > ancho() * .8) z.h = f.top - ventana.getBoundingClientRect().top; else z.w = f.left;
    }
    return z;
  }

  function limitar() {
    const margen = 160;
    vista.x = Math.min(ancho() - margen, Math.max(margen - PAPEL.w * vista.k, vista.x));
    vista.y = Math.min(alto() - margen, Math.max(margen - PAPEL.h * vista.k, vista.y));
  }

  function acercar(factor, px, py, suave) {
    const k = Math.min(3, Math.max(escalaTotal() * .85, vista.k * factor));
    vista.x = px - (px - vista.x) * k / vista.k;
    vista.y = py - (py - vista.y) * k / vista.k;
    vista.k = k;
    limitar();
    aplicar(suave);
  }

  // Lleva a la pantalla un rectángulo del papel. minimo: la letra no baja de ese tamaño
  function encuadrar([x, y, w, h], { minimo = 0, maximo = 1.5, suave = true } = {}) {
    const z = zonaLibre(), k = Math.min(maximo, Math.max(minimo, Math.min((z.w - 24) / w, (z.h - 24) / h)));
    vista.k = k;
    vista.x = w * k <= z.w ? z.x + (z.w - w * k) / 2 - x * k : 12 - x * k;
    vista.y = h * k <= z.h ? z.y + (z.h - h * k) / 2 - y * k : 12 - y * k;
    aplicar(suave);
  }
  const verTodo = suave => encuadrar([0, 0, PAPEL.w, PAPEL.h], { suave });

  // Mueve lo justo para que un enunciado quede a la vista
  function asomar([x, y, w, h]) {
    const z = zonaLibre(), a = [vista.x + x * vista.k, vista.y + y * vista.k], b = [a[0] + w * vista.k, a[1] + h * vista.k], m = 28;
    if (a[0] < m || b[0] > z.w - m) vista.x += Math.max(m, (z.w - w * vista.k) / 2) - a[0];
    if (a[1] < m || b[1] > z.h - m) vista.y += Math.max(m, (z.h - h * vista.k) / 2) - a[1];
    aplicar(true);
  }

  /* ---------- Ratón, dedos y teclado ---------- */
  const dedos = new Map();
  let arrastre = false;

  ventana.addEventListener('wheel', e => {
    e.preventDefault();
    const paso = e.deltaY * (e.deltaMode === 1 ? 16 : 1);
    acercar(Math.exp(-paso * (e.ctrlKey ? .01 : .0016)), ...enVentana(e));
  }, { passive: false });

  ventana.addEventListener('pointerdown', e => {
    if (e.button) return;
    dedos.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY });
    if (dedos.size === 1) arrastre = false;
  });
  addEventListener('pointermove', e => {
    const d = dedos.get(e.pointerId);
    if (!d) return;
    const otro = [...dedos].find(([id]) => id !== e.pointerId)?.[1];
    if (otro) { // dos dedos: acercar o alejar
      const antes = Math.hypot(d.x - otro.x, d.y - otro.y), ahora = Math.hypot(e.clientX - otro.x, e.clientY - otro.y);
      arrastre = true;
      vista.x += (e.clientX - d.x) / 2;
      vista.y += (e.clientY - d.y) / 2;
      if (antes > 0) acercar(ahora / antes, ...enVentana({ clientX: (e.clientX + otro.x) / 2, clientY: (e.clientY + otro.y) / 2 }));
    } else if (arrastre || Math.hypot(e.clientX - d.x0, e.clientY - d.y0) > 5) {
      if (!arrastre) { arrastre = true; ventana.classList.add('arrastrando'); }
      vista.x += e.clientX - d.x;
      vista.y += e.clientY - d.y;
      limitar();
      aplicar();
    }
    d.x = e.clientX;
    d.y = e.clientY;
  }, global);
  const soltar = e => { dedos.delete(e.pointerId); if (!dedos.size) ventana.classList.remove('arrastrando'); };
  addEventListener('pointerup', soltar, global);
  addEventListener('pointercancel', soltar, global);

  addEventListener('keydown', e => {
    if (e.key === 'Escape' && !ficha.hidden) return cerrarFicha();
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const centro = [ancho() / 2, alto() / 2], paso = 90;
    if (!ficha.hidden && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { e.preventDefault(); return saltar(e.key === 'ArrowLeft' ? -1 : 1); }
    const teclas = {
      '+': () => acercar(1.25, ...centro, true), '-': () => acercar(.8, ...centro, true), 0: () => verTodo(true),
      ArrowLeft: () => { vista.x += paso; }, ArrowRight: () => { vista.x -= paso; }, ArrowUp: () => { vista.y += paso; }, ArrowDown: () => { vista.y -= paso; }
    };
    if (!teclas[e.key] || ficha.contains(document.activeElement)) return;
    e.preventDefault();
    teclas[e.key]();
    if (e.key.startsWith('Arrow')) { limitar(); aplicar(); }
  }, global);

  /* ---------- Fichas ---------- */
  let abierta = null, marca;

  // Encierra con plumón el enunciado que se está leyendo
  function encerrar([x, y, w, h]) {
    marca?.remove();
    const cx = x + w / 2, cy = y + h / 2, a = w / 2 + 26, b = h / 2 + 20, f = 3.4;
    // una elipse "cuadrada" que rodea el texto sin pisarlo, y se cierra pasándose un poco
    const P = tabla(46, -2.2, 4.35, t => {
      const c = Math.cos(t), s = Math.sin(t), r = (Math.abs(c) ** f + Math.abs(s) ** f) ** (-1 / f), d = 1 + .022 * (t + 2.2) / 6.5;
      return [cx + a * r * c * d, cy + b * r * s * d];
    });
    marca = crear('path', { d: camino(P), class: 'marca', pathLength: 1 }, capas.cuerpo);
  }

  // Repite en la ficha el dibujo del mapa, recortado a su tamaño
  function ponerFigura(nombre, destino, porFila) {
    const caja = document.createElement('div'), hoja = document.createElement('div');
    caja.className = 'figura';
    caja.append(hoja);
    destino.append(caja);
    const lienzo = crear('svg', { width: 1, height: 1, 'aria-hidden': 'true' }, hoja), g = crear('g', {}, lienzo);
    DIBUJOS[nombre](g, (x, y, texto, clase = '') => {
      const r = document.createElement('span');
      r.className = `rotulo ${clase}`;
      r.style.left = x + 'px';
      r.style.top = y + 'px';
      r.innerHTML = componerTexto(texto);
      hoja.append(r);
    });
    const o = hoja.getBoundingClientRect(), b = g.getBBox();
    let [x0, y0, x1, y1] = [b.x, b.y, b.x + b.width, b.y + b.height];
    hoja.querySelectorAll('.rotulo').forEach(r => {
      const q = r.getBoundingClientRect();
      x0 = Math.min(x0, q.left - o.left); y0 = Math.min(y0, q.top - o.top);
      x1 = Math.max(x1, q.right - o.left); y1 = Math.max(y1, q.bottom - o.top);
    });
    const ancho = x1 - x0 + 8, alto = y1 - y0 + 8, k = Math.min(1, (destino.clientWidth - 22 * (porFila - 1) - 1) / porFila / ancho);
    caja.style.width = ancho * k + 'px';
    caja.style.height = alto * k + 'px';
    hoja.style.transform = `scale(${k}) translate(${4 - x0}px, ${4 - y0}px)`;
  }

  function abrirFicha(id) {
    const e = porId[id], i = ENUNCIADOS.indexOf(e), tinta = tintaDe(e.seccion);
    abierta = id;
    const nombre = e.nombre && componerTexto(e.nombre);
    buscar('#ficha-lugar', raiz).innerHTML = `${e.seccion} ${componerTexto(tituloSeccion[e.seccion])}, p. ${e.pagina} ${unidad.fuente}`;
    buscar('#ficha-titulo', raiz).innerHTML = `${TIPOS[e.tipo]}${e.numero ? ' ' + e.numero : ''}${nombre ? ': ' + nombre : ''}`;
    buscar('#ficha-texto', raiz).innerHTML = `<p>${componerTexto(e.completo)}</p>`.replace(/<p>\s*<\/p>/g, '');
    buscar('#ficha-cuenta', raiz).textContent = `${i + 1} de ${ENUNCIADOS.length}`;
    buscar('[data-ficha=anterior]', raiz).disabled = i === 0;
    buscar('[data-ficha=siguiente]', raiz).disabled = i === ENUNCIADOS.length - 1;
    ficha.style.setProperty('--tinta', tinta.base);
    ficha.style.setProperty('--resaltador', tinta.resaltador);
    ficha.hidden = false;
    pista.hidden = true;
    if (FIGURAS[id]) {
      const f = document.createElement('div');
      f.className = 'figuras';
      buscar('#ficha-texto', raiz).append(f);
      FIGURAS[id].forEach(n => ponerFigura(n, f, Math.min(2, FIGURAS[id].length)));
    }
    buscar('#ficha-texto', raiz).scrollTop = 0;
    buscar('#ficha-texto', raiz).focus({ preventScroll: true });
    const { caja } = nodos[id];
    encerrar(caja);
    asomar([caja[0] - 30, caja[1] - 24, caja[2] + 60, caja[3] + 48]);
  }
  function cerrarFicha() {
    ficha.hidden = true;
    marca?.remove();
    nodos[abierta]?.boton.focus({ preventScroll: true });
    abierta = null;
  }
  function saltar(paso) {
    const e = ENUNCIADOS[ENUNCIADOS.findIndex(x => x.id === abierta) + paso];
    if (e) abrirFicha(e.id);
  }

  papel.addEventListener('click', e => {
    const nodo = e.target.closest('.nodo');
    if (nodo && !(arrastre && e.detail)) abrirFicha(nodo.dataset.id); // e.detail 0: vino del teclado
  });
  papel.addEventListener('focusin', e => {
    const n = nodos[e.target.dataset?.id];
    if (n && e.target.matches(':focus-visible')) asomar(n.caja);
    ventana.scrollTo(0, 0); // el navegador no debe desplazar la ventana por su cuenta
  });
  ficha.addEventListener('click', e => {
    const b = e.target.closest('[data-ficha]');
    if (b) ({ anterior: () => saltar(-1), siguiente: () => saltar(1), cerrar: cerrarFicha })[b.dataset.ficha]();
  });

  /* ---------- Botones ---------- */
  lupa.addEventListener('click', e => {
    const b = e.target.closest('[data-zoom]');
    if (b) acercar(b.dataset.zoom === 'mas' ? 1.4 : 1 / 1.4, ancho() / 2, alto() / 2, true);
  });
  function irA(id, suave = true) {
    const s = SECCIONES.find(s => s.id === id);
    if (!s) return verTodo(suave);
    if (!ficha.hidden) cerrarFicha();
    pista.hidden = true;
    encuadrar(s.marco, { minimo: .62, suave });
  }
  function ponerBotones() {
    const boton = (texto, nombre, tinta, alPulsar) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = texto;
      b.title = nombre;
      b.setAttribute('aria-label', nombre);
      b.style.setProperty('--tinta', tinta);
      b.addEventListener('click', alPulsar);
      nav.append(b);
    };
    boton('Todo', 'Ver todo el mapa', NEGRO, () => verTodo(true));
    SECCIONES.forEach(s => boton(s.id, `${s.id} ${tituloSeccion[s.id].replace(/\\R/g, 'R').replace(/\$|\^/g, '')}`, tintaDe(s.id).base, () => irA(s.id)));
  }

  /* ---------- Inicio ---------- */
  document.fonts.load('22px Plumon').catch(() => {}).then(() => {
    if (fin.signal.aborted) return; // se cambió de pestaña antes de terminar
    armar();
    ponerBotones();
    [pista, lupa, nav].forEach(e => { e.hidden = false; });
    if (pendiente) irA(pendiente, false);
    else if (escalaTotal() < .2) encuadrar([SOMA.x - 420, SOMA.y - 420, 840, 1000], { suave: false }); // en el teléfono se empieza por el centro
    else verTodo(false);
    raiz.classList.add('listo');
    addEventListener('resize', () => { if (vista.k < escalaTotal() * 1.05) verTodo(false); else { limitar(); aplicar(); } }, global);
  });

  return {
    irA: id => { if (raiz.classList.contains('listo')) irA(id); else pendiente = id; },
    destruir: () => { fin.abort(); clearTimeout(reposo); }
  };
}
