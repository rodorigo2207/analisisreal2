/* ------------------------------------------------------------------
   DISPOSICIÓN
   Medidas del papel, en píxeles. En cada grupo, (x, y) es el punto de la
   línea de color del que cuelgan los enunciados, y w el ancho máximo.
   Los enunciados se apilan solos; un "dibujo" ocupa su lugar en la pila.
   Los nombres de "items" son los id de los <article> de enunciados.html.
   ------------------------------------------------------------------ */
export const PAPEL = { w: 4120, h: 3006 };

export const CAPITULOS = { 1: 'verde', 2: 'rojo' };

export const SECCIONES = [
  {"id": "1.1", "titulo": [1092, 92], "marco": [30, 22, 1550, 815], "grupos": [
    {"x": 1070, "y": 92, "w": 490, "items": ["espacio", "suma", "origen", "operaciones", "base", "distancia", "distancia-propiedades"]},
    {"x": 560, "y": 92, "w": 490, "rotulo": "Producto interno", "items": ["interno", "interno-propiedades", "ortogonales", "teorema-1-1-1", "descomposicion", "proyeccion", {"dibujo": "proyeccion", "alto": 172, "escala": 0.95, "dx": 20, "dy": 0}]},
    {"x": 50, "y": 92, "w": 490, "rotulo": "Norma", "items": ["norma", "unitario", "teorema-1-1-2", "teorema-1-1-3", "norma-propiedades", "norma-general", "normas", "normas-comparacion", "normas-diferencia"]}
  ]},
  {"id": "1.2", "titulo": [1018, 909], "marco": [30, 839, 1550, 492], "grupos": [
    {"x": 1070, "y": 909, "w": 490, "items": ["bola-abierta", "bola-cerrada", "esfera", "esfera-unitaria", "bola-origen"]},
    {"x": 560, "y": 909, "w": 490, "rotulo": "Según la norma", "items": ["bola-forma", "bola-inclusion", {"dibujo": "normas", "alto": 190, "escala": 0.92, "dx": 10, "dy": 0}]},
    {"x": 50, "y": 909, "w": 490, "rotulo": "Acotados y convexos", "items": ["acotado", "aplicacion-acotada", "recta", "convexo", {"dibujo": "convexo", "alto": 150, "escala": 1, "dx": 0, "dy": 0}]}
  ]},
  {"id": "1.3", "titulo": [1092, 1403], "marco": [30, 1333, 1550, 465], "grupos": [
    {"x": 1070, "y": 1403, "w": 490, "items": ["interior", "vecindad", "abierto", "frontera"]},
    {"x": 560, "y": 1403, "w": 490, "rotulo": "Uniones e intersecciones", "items": ["teorema-1-1", "abiertos-interseccion", "abierto-en", "abierto-en-caracterizacion"]},
    {"x": 50, "y": 1403, "w": 490, "rotulo": "Interior y frontera", "items": [{"dibujo": "interior", "alto": 190, "escala": 1, "dx": 20, "dy": 6}]}
  ]},
  {"id": "1.4", "titulo": [1092, 1870], "marco": [30, 1800, 1550, 655], "grupos": [
    {"x": 1070, "y": 1870, "w": 490, "items": ["sucesion", "sucesion-acotada", "sucesion-coordenadas", "subsucesion", "teorema-1-3"]},
    {"x": 560, "y": 1870, "w": 490, "rotulo": "Límite", "items": ["limite", "limite-formas", "convergente", "convergente-propiedades", "teorema-1-2", "corolario-1-1", "limite-interno"]},
    {"x": 50, "y": 1870, "w": 490, "rotulo": "Sucesiones de Cauchy", "items": ["cauchy", "cauchy-acotada", "teorema-1-4", {"dibujo": "sucesion", "alto": 170, "escala": 1, "dx": 20, "dy": 10}]}
  ]},
  {"id": "1.5", "titulo": [2632, 92], "marco": [2590, 22, 1540, 850], "grupos": [
    {"x": 2610, "y": 92, "w": 490, "items": ["adherente", "cierre", "cerrado", "cierre-propiedades", "teorema-1-5", "teorema-1-9", "cerrados-union"]},
    {"x": 3120, "y": 92, "w": 490, "rotulo": "Acumulación", "items": ["acumulacion", "aislado", {"dibujo": "acumulacion", "alto": 176, "escala": 1, "dx": 10, "dy": 6}, "teorema-1-7", "teorema-1-8", "cierre-acumulacion", "denso"]},
    {"x": 3630, "y": 92, "w": 480, "rotulo": "Distancia y cerrados en $X$", "items": ["distancia-conjunto", "distancia-cierre", "teorema-1-6", "cerrado-en", "cerrado-en-caracterizacion"]}
  ]},
  {"id": "1.6", "titulo": [2656, 959], "marco": [2590, 889, 1540, 790], "grupos": [
    {"x": 2610, "y": 959, "w": 490, "items": ["compacto", "teorema-1-10", "distancia-dos", "teorema-1-11", "corolario-1-2", "teorema-1-12"]},
    {"x": 3120, "y": 959, "w": 490, "rotulo": "Cubrimientos", "items": ["cubrimiento", "subcubrimiento", "teorema-1-13", {"dibujo": "cubrimiento", "alto": 186, "escala": 1, "dx": 20, "dy": 0}]},
    {"x": 3630, "y": 959, "w": 480, "rotulo": "Diámetro y cubos", "items": ["diametro", "cubo", "cubos", "lema-1-1"]}
  ]},
  {"id": "1.7", "titulo": [2656, 1766], "marco": [2590, 1696, 1540, 759], "grupos": [
    {"x": 2610, "y": 1766, "w": 490, "items": ["coordenadas", "continua-punto", {"dibujo": "continuidad", "alto": 164, "escala": 1, "dx": 10, "dy": 10}, "continua", "teorema-1-15"]},
    {"x": 3120, "y": 1766, "w": 490, "rotulo": "Operaciones y compactos", "items": ["teorema-1-14", "teorema-1-16", "teorema-1-17", "corolario-1-3", "teorema-1-20", "imagenes-inversas"]},
    {"x": 3630, "y": 1766, "w": 480, "rotulo": "Imágenes inversas", "items": ["teorema-1-18", "teorema-1-19", "continua-obs", "corolario-1-4", "corolario-1-5", "corolario-5-caso"]}
  ]},
  {"id": "2.1", "titulo": [1652, 1290], "marco": [1620, 1220, 460, 984], "tituloAncho": 430, "grupos": [
    {"x": 1640, "y": 1290, "w": 420, "sep": 26, "items": ["camino", "velocidad", "derivada-coordenadas", "tangente", {"dibujo": "tangente", "alto": 190, "escala": 0.98, "dx": 0, "dy": 8}, "clase", "clase-coordenadas", "laterales", "laterales-iguales"]}
  ]},
  {"id": "2.2", "titulo": [2152, 1290], "marco": [2120, 1220, 470, 925], "tituloAncho": 430, "grupos": [
    {"x": 2140, "y": 1290, "w": 430, "sep": 26, "items": ["reglas", "perpendicular", {"dibujo": "esfera", "alto": 196, "escala": 1, "dx": 20, "dy": 0}, "teorema-2-1", "corolario-2-1", "teorema-2-2"]}
  ]},
  {"id": "2.3", "titulo": [1572, 2535], "marco": [30, 2465, 2060, 541], "grupos": [
    {"x": 1580, "y": 2535, "w": 490, "items": ["particion", "punteada", "riemann"]},
    {"x": 1070, "y": 2535, "w": 490, "rotulo": "Integral", "items": ["riemann-limite", "integral", "integral-propiedades"]},
    {"x": 560, "y": 2535, "w": 490, "rotulo": "Teorema Fundamental", "items": ["teorema-2-3", "cambio-variable", "fundamental-otra"]},
    {"x": 50, "y": 2535, "w": 490, "rotulo": "Diferenciabilidad uniforme", "items": ["uniforme", "teorema-2-4", "uniforme-reciproca"]}
  ]},
  {"id": "2.4", "titulo": [2152, 2535], "marco": [2120, 2465, 2010, 541], "grupos": [
    {"x": 2140, "y": 2535, "w": 450, "items": ["poligonal", {"dibujo": "poligonal", "alto": 176, "escala": 1, "dx": 20, "dy": 8}, "rectificable", "refinar"]},
    {"x": 2620, "y": 2535, "w": 490, "rotulo": "Cálculo de la longitud", "items": ["longitud-limite", "teorema-2-5", "longitud-reciproca", "teorema-2-6"]},
    {"x": 3130, "y": 2535, "w": 490, "rotulo": "Reparametrización", "items": ["reparametrizacion", "corolario-2-2", "regular"]},
    {"x": 3640, "y": 2535, "w": 470, "rotulo": "Longitud de arco", "items": ["arco", "arco-propiedades"]}
  ]},
];

/* Cuerpo de la neurona y sus ramas: puntos por donde pasa cada una,
   con el grosor al salir del cuerpo y al llegar a la punta (el tercer
   número, si está, dice qué tan rápido adelgaza). */
export const SOMA = { x: 2090, y: 700, rx: 262, ry: 222 };
export const RAMAS = [
  {"tinta": "verde", "grosor": [90, 8, 2.6], "p": [[1880, 670], [1798, 430], [1695, 260], [1600, 144], [1490, 102], [1340, 93], [1050, 92], [560, 92], [56, 92]]},
  {"tinta": "verde", "grosor": [50, 7], "p": [[1880, 700], [1750, 704.18], [1642, 804.5], [1610, 839], [1570, 895], [1472, 909], [1222, 909], [722, 909], [56, 909]]},
  {"tinta": "verde", "grosor": [36, 7], "p": [[1880, 716], [1750, 726.06], [1626, 890], [1606, 1103], [1594, 1333], [1554, 1389], [1456, 1403], [1206, 1403], [706, 1403], [56, 1403]]},
  {"tinta": "verde", "grosor": [28, 7], "p": [[1880, 732], [1750, 747.4], [1610, 850], [1590, 1570], [1578, 1800], [1538, 1856], [1440, 1870], [1190, 1870], [690, 1870], [56, 1870]]},
  {"tinta": "verde", "grosor": [84, 8, 2.2], "p": [[2300, 670], [2374, 430], [2458, 260], [2530, 144], [2604, 100], [2740, 93], [3050, 92], [3560, 92], [4060, 92]]},
  {"tinta": "verde", "grosor": [46, 7], "p": [[2300, 700], [2440, 750], [2534, 840], [2578, 889], [2610, 945], [2698, 959], [2968, 959], [3468, 959], [4060, 959]]},
  {"tinta": "verde", "grosor": [34, 7], "p": [[2300, 720], [2440, 770], [2568, 940], [2576, 1536], [2586, 1696], [2618, 1752], [2706, 1766], [2976, 1766], [3476, 1766], [4060, 1766]]},
  {"tinta": "rojo", "grosor": [32, 17], "p": [[2090, 890], [2090, 960], [2094, 1300], [2096, 1600], [2094, 2521]]},
  {"tinta": "rojo", "grosor": [18, 7], "p": [[2094, 1200], [2088, 1258], [2038, 1287], [1944, 1290], [1744, 1290], [1646, 1290]]},
  {"tinta": "rojo", "grosor": [18, 7], "p": [[2094, 1200], [2100, 1258], [2150, 1287], [2244, 1290], [2444, 1290], [2560, 1290]]},
  {"tinta": "rojo", "grosor": [18, 7], "p": [[2094, 2445], [2088, 2503], [2038, 2532], [1944, 2535], [1744, 2535], [1294, 2535], [56, 2535]]},
  {"tinta": "rojo", "grosor": [18, 7], "p": [[2094, 2445], [2100, 2503], [2150, 2532], [2244, 2535], [2444, 2535], [2894, 2535], [4080, 2535]]}
];

/* Nombre de cada capítulo a lo largo de su rama; el segundo va en las vainas del axón */
export const LETREROS = [
  {"tinta": "verde", "texto": ["Cap. 1: topología del espacio euclidiano"], "p": [[1500, 46], [1645, 76], [1775, 176], [1880, 345], [1945, 520]]},
  {"tinta": "verde", "texto": ["Cap. 1 (continúa)"], "p": [[2286, 460], [2334, 315], [2418, 166], [2530, 58]]}
];
export const VAINAS = { tinta: 'rojo', palabras: [['Cap. 2:', 2092, 986, 150], ['caminos en ℝ^n', 2093, 1060, 270]] };

/* Dibujo que acompaña a cada enunciado en su ficha */
export const FIGURAS = {"descomposicion": ["proyeccion"], "proyeccion": ["proyeccion"], "normas": ["normas"], "bola-forma": ["normas"], "bola-inclusion": ["normas"], "convexo": ["convexo"], "interior": ["interior"], "frontera": ["interior"], "limite": ["sucesion"], "acumulacion": ["acumulacion"], "aislado": ["acumulacion"], "teorema-1-13": ["cubrimiento"], "continua-punto": ["continuidad"], "velocidad": ["tangente"], "tangente": ["tangente"], "perpendicular": ["esfera"], "poligonal": ["poligonal"]};
export const LAMINAS = [];

/* Dendritas sueltas: x, y, ángulo, largo, grosor, bifurcaciones */
export const RAMITAS = [
  { tinta: 'negra', desde: [2022, 500, -1.75, 92, 15, 3] },
  { tinta: 'negra', desde: [2156, 500, -1.5, 86, 15, 3] },
  { tinta: 'negra', desde: [2270, 840, .8, 72, 13, 3] },
  { tinta: 'negra', desde: [1910, 840, 2.4, 72, 13, 3] }
];

/* Leyenda con la cuenta de enunciados por tipo: esquina superior izquierda */
export const LEYENDA = [1590, 2836];
