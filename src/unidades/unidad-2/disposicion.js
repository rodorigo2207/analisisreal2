/* ------------------------------------------------------------------
   DISPOSICIÓN
   El papel mide 3200 × 2300. En cada grupo, (x, y) es el punto de la
   línea de color del que cuelgan los enunciados, y w el ancho máximo.
   Los enunciados se apilan solos; "baja" deja sitio arriba para un dibujo.
   Los nombres de "items" son los id de los <article> de enunciados.html.
   ------------------------------------------------------------------ */
export const PAPEL = { w: 3200, h: 2300 };

export const CAPITULOS = { 3: 'verde', 4: 'azul', 5: 'rojo' };

const seguido = id => ({ id, seguido: true }); // recuadro de una sola línea

export const SECCIONES = [
  {
    id: '3.1', titulo: [622, 92], marco: [40, 10, 1070, 410],
    grupos: [
      { x: 600, y: 92, w: 500, items: ['parcial', 'parcial-camino', 'parcial-signo', 'parcial-aplicacion'] },
      { x: 60, y: 92, baja: 262, w: 500, items: ['parcial-continuidad'] }
    ]
  },
  {
    id: '3.2', titulo: [622, 500], marco: [40, 440, 1070, 1330],
    grupos: [
      { x: 600, y: 500, w: 500, items: ['clase-c1', 'aplicacion-c1', seguido('teorema-3-1'), seguido('corolario-3-1')] },
      { x: 60, y: 500, w: 500, items: ['diferenciable', 'dif-continua', 'dif-una-variable', 'dif-otra-forma'] },
      { x: 600, y: 870, w: 500, rotulo: 'Composición', items: ['teorema-3-2', 'cadena-diferenciable'] },
      { x: 60, y: 870, w: 500, rotulo: 'Valor medio', items: ['corolario-3-3', 'corolario-3-4', 'convexo', 'corolario-3-5'] },
      { x: 600, y: 1330, w: 500, rotulo: 'Gradiente', items: ['gradiente', 'direccional', 'corolario-3-2', 'punto-critico'] },
      { x: 60, y: 1330, w: 500, rotulo: 'Conjuntos de nivel', items: ['nivel', 'gradiente-propiedades'] }
    ]
  },
  {
    id: '3.3', titulo: [2190, 92], marco: [2090, 10, 1080, 660],
    grupos: [
      { x: 2130, y: 92, w: 510, items: ['segundo-orden', 'clase-c2', 'mixtas', 'teorema-3-4', 'teorema-3-3'] },
      { x: 2680, y: 92, w: 480, items: ['hessiana', 'clase-ck', 'orden-no-importa', 'lema-3-1'] }
    ]
  },
  {
    id: '3.4', titulo: [2190, 760], marco: [2090, 690, 1080, 410],
    grupos: [
      { x: 2130, y: 760, w: 520, items: ['teorema-3-5', 'lema-3-2'] },
      { x: 2680, y: 760, baja: 262, w: 470, items: ['taylor-rho'] }
    ]
  },
  {
    id: '3.5', titulo: [2190, 1180], marco: [2090, 1110, 1080, 1180],
    grupos: [
      { x: 2130, y: 1180, w: 510, items: ['extremo-local', 'extremo-critico', 'teorema-3-6', 'corolario-3-6', 'extremo-estricto', 'hessiana-estricto', 'silla'] },
      { x: 2680, y: 1180, w: 480, rotulo: 'Formas cuadráticas', items: ['forma-cuadratica', 'homogeneidad', 'signo-forma', 'autoadjunto', 'forma-hessiana', 'completar-cuadrado'] }
    ]
  },
  {
    id: '4.1', titulo: [622, 1832], marco: [40, 1770, 1090, 520],
    grupos: [
      { x: 500, y: 1832, w: 610, items: ['teorema-4-1', 'grafico-local', 'despejar', 'grafico-gradiente'] }
    ]
  },
  {
    id: '5.1', titulo: [1222, 1226], tituloAncho: 430, marco: [1200, 1120, 880, 750],
    grupos: [
      { x: 1222, y: 1226, w: 412, items: ['aplicacion-diferenciable', 'dif-coordenadas', 'aproximacion-lineal', 'unicidad'] },
      { x: 1702, y: 1184, w: 392, rotulo: "Derivada $f'(a)$", items: ['jacobiana', 'derivada', 'derivada-vector', 'direccional-aplicacion', 'direccional-derivada'] },
      { x: 1702, y: 1668, w: 392, rotulo: 'Derivada en todo $U$', items: ['aplicacion-derivada', 'derivada-continua', 'aplicacion-ck'] }
    ]
  },
  {
    id: '5.2', titulo: [1212, 1940], marco: [1200, 1880, 880, 410],
    grupos: [
      { x: 1222, y: 1940, w: 412, items: ['diferencial', 'derivada-compleja'] },
      { x: 1702, y: 1940, w: 392, items: ['compleja-real', 'cauchy-riemann'] }
    ]
  }
];

/* Cuerpo de la neurona y sus ramas: puntos por donde pasa cada una,
   con el grosor al salir del cuerpo y al llegar a la punta (el tercer
   número, si está, dice qué tan rápido adelgaza). */
export const SOMA = { x: 1640, y: 640, rx: 262, ry: 222 };

export const RAMAS = [
  // capítulo 3, dendritas de la izquierda
  { tinta: 'verde', grosor: [86, 8, 2.5], p: [[1430, 610], [1345, 390], [1232, 190], [1080, 106], [860, 95], [600, 92], [66, 92]] },
  { tinta: 'verde', grosor: [48, 7], p: [[1430, 640], [1290, 570], [1120, 510], [900, 501], [500, 499], [66, 500]] },
  { tinta: 'verde', grosor: [32, 7], p: [[1430, 660], [1270, 632], [1168, 700], [1124, 812], [1050, 864], [800, 870], [66, 870]] },
  { tinta: 'verde', grosor: [26, 7], p: [[1430, 675], [1258, 690], [1152, 830], [1120, 1060], [1104, 1240], [1036, 1322], [800, 1330], [66, 1330]] },
  // capítulo 3, dendritas de la derecha
  { tinta: 'verde', grosor: [80, 8], p: [[1850, 610], [1926, 390], [2010, 200], [2092, 112], [2160, 94], [2400, 92], [3130, 92]] },
  { tinta: 'verde', grosor: [40, 7], p: [[1850, 640], [1978, 648], [2060, 716], [2130, 752], [2280, 761], [3130, 760]] },
  { tinta: 'verde', grosor: [34, 7], p: [[1850, 660], [1984, 716], [2046, 880], [2066, 1050], [2098, 1138], [2160, 1174], [2320, 1181], [3130, 1180]] },
  // capítulo 4
  { tinta: 'azul', grosor: [52, 8], p: [[1500, 790], [1312, 926], [1194, 1130], [1166, 1440], [1150, 1700], [1072, 1822], [900, 1832], [500, 1832]] },
  // capítulo 5: el axón y sus terminales
  { tinta: 'rojo', grosor: [30, 16], p: [[1640, 830], [1650, 950], [1656, 1150], [1668, 1550], [1670, 1925]] },
  { tinta: 'rojo', grosor: [18, 7], p: [[1656, 1135], [1650, 1195], [1600, 1224], [1450, 1227], [1226, 1226]] },
  { tinta: 'rojo', grosor: [18, 7], p: [[1656, 1110], [1667, 1160], [1718, 1182], [1850, 1185], [2078, 1184]] },
  { tinta: 'rojo', grosor: [16, 7], p: [[1668, 1593], [1674, 1642], [1722, 1666], [1850, 1669], [2078, 1668]] },
  { tinta: 'rojo', grosor: [16, 7], p: [[1670, 1880], [1664, 1922], [1616, 1939], [1450, 1941], [1216, 1940]] },
  { tinta: 'rojo', grosor: [16, 7], p: [[1670, 1880], [1677, 1922], [1726, 1939], [1850, 1941], [2078, 1940]] }
];

/* Nombre de cada capítulo escrito a lo largo de su rama */
export const LETREROS = [
  { tinta: 'verde', texto: ['Cap. 3: funciones reales de ', 'n', ' variables'], p: [[1050, 36], [1190, 66], [1325, 160], [1425, 310], [1500, 490]] },
  { tinta: 'verde', texto: ['Cap. 3 (continúa)'], p: [[1842, 420], [1890, 290], [1972, 156], [2085, 58]] },
  { tinta: 'azul', texto: ['Cap. 4: funciones implícitas'], p: [[1140, 1204], [1164, 1052], [1250, 902], [1418, 776]] }
];
export const VAINAS = { tinta: 'rojo', palabras: [['Cap. 5:', 1650, 918, 150], ['aplicaciones', 1653, 990, 246], ['diferenciables', 1655, 1062, 280]] };

/* Dibujos: nombre, x, y, escala */
export const LAMINAS = [
  ['parcial', 80, 66, .92],
  ['cadena', 612, 1126, .95],
  ['medio', 372, 1000, .82],
  ['gradiente', 128, 1562, .86],
  ['taylor', 2700, 778, .95],
  ['minimo', 2140, 1950, 1.2],
  ['maximo', 2490, 1950, 1.2],
  ['silla', 2830, 1950, 1.2],
  ['implicita', 40, 1836, 1.12],
  ['derivada', 1240, 1700, .95],
  ['compleja', 1300, 2150, .92]
];

/* Dibujo que acompaña a cada enunciado en su ficha */
export const FIGURAS = {
  'parcial': ['parcial'], 'parcial-continuidad': ['parcial'], 'teorema-3-2': ['cadena'], 'corolario-3-3': ['medio'],
  'gradiente-propiedades': ['gradiente'], 'teorema-3-5': ['taylor'], 'teorema-3-6': ['minimo', 'maximo', 'silla'], 'silla': ['silla'],
  'teorema-4-1': ['implicita'], 'grafico-local': ['implicita'], 'aproximacion-lineal': ['derivada'], 'compleja-real': ['compleja']
};

/* Dendritas sueltas: x, y, ángulo, largo, grosor, bifurcaciones */
export const RAMITAS = [
  { tinta: 'negra', desde: [1572, 440, -1.75, 92, 15, 3] },
  { tinta: 'negra', desde: [1706, 440, -1.5, 86, 15, 3] },
  { tinta: 'negra', desde: [1822, 780, .8, 78, 13, 3] },
  { tinta: 'verde', desde: [1268, 262, 2.75, 46, 10, 2] },
  { tinta: 'verde', desde: [1352, 452, 2.95, 50, 10, 2] },
  { tinta: 'verde', desde: [1994, 300, .45, 46, 10, 2] },
  { tinta: 'verde', desde: [1922, 470, .2, 50, 10, 2] }
];

/* Leyenda con la cuenta de enunciados por tipo: esquina superior izquierda */
export const LEYENDA = [2690, 1760];
