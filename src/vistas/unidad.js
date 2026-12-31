import { crearMapa } from '../mapa/mapa.js';

// Una unidad: el mapa, los botones de sección, el zoom y la ficha
export function unidad(raiz, u, seccion) {
  raiz.className = 'unidad';
  raiz.style.setProperty('--a3', Math.min(1494 / u.PAPEL.w, 1072 / u.PAPEL.h)); // para imprimirlo en una hoja A3
  raiz.innerHTML = `
    <main id="ventana" tabindex="0" aria-label="Mapa mental de la ${u.nombre}. Arrastra para moverte y usa la rueda para acercarte.">
      <div id="papel"></div>
    </main>
    <p id="pista" hidden>Pulsa un enunciado para leerlo completo. Arrastra para moverte y acércate con la rueda o con dos dedos.</p>
    <nav id="secciones" hidden aria-label="Ir a una sección"></nav>
    <div id="lupa" hidden role="group" aria-label="Zoom">
      <button type="button" data-zoom="mas" aria-label="Acercar">+</button>
      <button type="button" data-zoom="menos" aria-label="Alejar">−</button>
    </div>
    <aside id="ficha" role="dialog" aria-labelledby="ficha-titulo" hidden>
      <header>
        <p id="ficha-lugar"></p>
        <h2 id="ficha-titulo"></h2>
        <button type="button" data-ficha="cerrar" aria-label="Cerrar">×</button>
      </header>
      <div id="ficha-texto" tabindex="0" aria-labelledby="ficha-titulo"></div>
      <footer>
        <button type="button" data-ficha="anterior">Anterior</button>
        <span id="ficha-cuenta"></span>
        <button type="button" data-ficha="siguiente">Siguiente</button>
      </footer>
    </aside>`;
  return crearMapa(raiz, u, seccion);
}
