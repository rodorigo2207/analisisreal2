import { AUTORES } from '../autores.js';
import { UNIDADES } from '../unidades/index.js';
import { componerTexto } from '../mapa/formulas.js';
import { crear, entre, sembrar, NEGRO, TINTAS } from '../mapa/trazo.js';

// Llave hecha a plumón: la punta mira a la izquierda, hacia lo que se divide
function llave(lista) {
  const svg = lista.querySelector(':scope > svg'), h = lista.offsetHeight, w = svg.clientWidth, c = h / 2;
  const color = lista.dataset.tinta ? TINTAS[lista.dataset.tinta].base : NEGRO, g = lista.dataset.grosor;
  const x = w * .48, r = Math.min(w * 1.1, h / 4), v = b => entre(-b, b);
  const forma = b => `M${w - 3} ${4 + v(b)}Q${x + v(b)} 4 ${x + v(b)} ${4 + r}L${x + v(b)} ${c - r}Q${x} ${c - 3} 3 ${c}Q${x} ${c + 3} ${x + v(b)} ${c + r}L${x + v(b)} ${h - 4 - r}Q${x + v(b)} ${h - 4} ${w - 3} ${h - 4 + v(b)}`;
  svg.replaceChildren();
  svg.setAttribute('height', h);
  const trazo = (temblor, grosor, opacity) => crear('path', { d: forma(temblor), fill: 'none', stroke: color, 'stroke-width': grosor, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity }, svg);
  trazo(.5, g);
  trazo(1.4, g * .6, .7);
}

const hoja = u => s => `<li><a href="#/${u.clave}/${s.id}"><span>${s.id}</span> ${componerTexto(s.titulo)}</a></li>`;
const abre = (tinta, grosor) => `<ul class="llave" data-tinta="${tinta}" data-grosor="${grosor}"><svg aria-hidden="true"></svg>`;

const tema = u => t => {
  const tinta = u.CAPITULOS[t.numero];
  return `<li class="tema" style="--tinta: ${TINTAS[tinta].base}; --resaltador: ${TINTAS[tinta].resaltador}">
    <h3><mark>Tema ${t.numero}</mark> ${componerTexto(t.titulo)}</h3>
    ${abre(tinta, 3.4)}${t.secciones.map(hoja(u)).join('')}</ul>
  </li>`;
};

const rama = u => `<li class="opcion">
    <a class="abrir" href="#/${u.clave}">
      <strong>${u.nombre}</strong>
      <span>${componerTexto(u.titulo)}</span>
      <small>${u.temas}<br>${u.total} enunciados</small>
    </a>
    ${abre('', 4)}${u.indice.map(tema(u)).join('')}</ul>
  </li>`;

export function portada(raiz) {
  raiz.innerHTML = `<main class="portada">
    <header>
      <h1>Análisis real</h1>
      <p>Mapas mentales de las unidades 1 y 2</p>
      <h2>Autores</h2>
      <ul>${AUTORES.map(a => `<li>${a.nombre}</li>`).join('')}</ul>
    </header>
    <nav aria-label="Índice">${abre('', 6)}${UNIDADES.map(rama).join('')}</ul></nav>
  </main>`;
  const llaves = [...raiz.querySelectorAll('.llave')];
  const trazar = () => { sembrar(); llaves.forEach(llave); };
  const medidor = new ResizeObserver(trazar); // al cambiar el ancho cambian las alturas
  llaves.forEach(l => medidor.observe(l));
  return { destruir: () => medidor.disconnect() };
}
