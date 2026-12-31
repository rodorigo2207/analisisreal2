import enunciados from './enunciados.html?raw';
import * as disposicion from './disposicion.js';
import { DIBUJOS } from './dibujos.js';
import { leerContenido } from '../leer.js';

export default {
  clave: 'unidad-1', // también es su dirección: #/unidad-1
  nombre: 'Unidad 1',
  titulo: 'Topología de $\\R^n$ y caminos',
  temas: 'Temas 1 y 2',
  cinta: 'CAP. 1 y 2', // lo que dice la cinta del centro del mapa
  fuente: 'del PDF', // "p. 8 del PDF" en las fichas
  ...leerContenido(enunciados),
  ...disposicion,
  DIBUJOS
};
