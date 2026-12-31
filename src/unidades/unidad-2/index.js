import enunciados from './enunciados.html?raw';
import * as disposicion from './disposicion.js';
import { DIBUJOS } from './dibujos.js';
import { leerContenido } from '../leer.js';

export default {
  clave: 'unidad-2', // también es su dirección: #/unidad-2
  nombre: 'Unidad 2',
  titulo: 'Funciones de varias variables',
  temas: 'Temas 3, 4 y 5',
  cinta: 'CAP. 3, 4 y 5', // lo que dice la cinta del centro del mapa
  fuente: 'del libro', // "p. 8 del libro" en las fichas
  ...leerContenido(enunciados),
  ...disposicion,
  DIBUJOS
};
