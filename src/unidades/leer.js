// Lee enunciados.html y saca de ahí el índice, para no escribirlo dos veces:
// cada <h1> "Capítulo N. Título" es un tema, y cada <section>, una sección suya.
export function leerContenido(html) {
  const plantilla = document.createElement('template');
  plantilla.innerHTML = html;
  const contenido = plantilla.content, indice = [];
  for (const e of contenido.children) {
    if (e.matches('h1')) {
      const [, numero, titulo] = e.textContent.match(/(\d+)\.\s*(.+)/);
      indice.push({ numero, titulo, secciones: [] });
    } else if (e.matches('section')) {
      indice.at(-1).secciones.push({ id: e.dataset.seccion, titulo: e.querySelector('h2').textContent.trim() });
    }
  }
  return { contenido, indice, total: contenido.querySelectorAll('article').length };
}
