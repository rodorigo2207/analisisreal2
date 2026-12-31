import './estilos/base.css';
import './estilos/formulas.css';
import './estilos/mapa.css';
import './estilos/portada.css';
import './estilos/autores.css';
import { UNIDADES } from './unidades/index.js';
import { portada } from './vistas/portada.js';
import { autores } from './vistas/autores.js';
import { unidad } from './vistas/unidad.js';

/* Cada pestaña tiene su dirección: #/, #/unidad-1, #/unidad-2, #/autores.
   #/unidad-1/1.5 abre la unidad ya acercada a esa sección. */
const PESTANAS = [
  { clave: '', nombre: 'Presentación', montar: portada },
  ...UNIDADES.map(u => ({ clave: u.clave, nombre: u.nombre, montar: (raiz, seccion) => unidad(raiz, u, seccion) })),
  { clave: 'autores', nombre: 'Autores', montar: autores }
];

const vista = document.querySelector('#vista'), pestanas = document.querySelector('#pestanas');
pestanas.innerHTML = PESTANAS.map(p => `<a href="#/${p.clave}">${p.nombre}</a>`).join('');

let actual, abierta; // abierta: { destruir, irA? } de la pestaña que se ve

function navegar() {
  const [clave, seccion] = location.hash.replace(/^#\/?/, '').split('/');
  const p = PESTANAS.find(p => p.clave === clave) || PESTANAS[0];
  if (p === actual) return abierta.irA?.(seccion);
  abierta?.destruir();
  actual = p;
  [...pestanas.children].forEach((a, i) => {
    if (PESTANAS[i] === p) { a.setAttribute('aria-current', 'page'); a.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
    else a.removeAttribute('aria-current');
  });
  document.title = p.clave ? `${p.nombre} | Análisis real` : 'Análisis real';
  scrollTo(0, 0);
  const raiz = document.createElement('div');
  vista.replaceChildren(raiz);
  abierta = p.montar(raiz, seccion);
}

addEventListener('hashchange', navegar);
navegar();
