// Punto de entrada: expone window.G3D para el resto de la app.
import { createTray } from './tray.js';
import { createBottle } from './bottle.js';
import { createOcaBoard } from './ocaboard.js';
import { createTrivialBoard } from './trivialboard.js';

function supported() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; }
}
window.G3D = { supported, createTray, createBottle, createOcaBoard, createTrivialBoard };
