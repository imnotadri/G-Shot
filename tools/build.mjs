// Construye js/3d.js a partir de src3d/ (three.js + cannon-es en un solo archivo).
import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const here = path.dirname(fileURLToPath(import.meta.url));
await build({
  entryPoints: [path.join(here, '../src3d/index.js')],
  outfile: path.join(here, '../js/3d.js'),
  bundle: true, minify: true, format: 'iife', target: 'es2019',
  nodePaths: [path.join(here, 'node_modules')],
  legalComments: 'none',
  logLevel: 'info'
});
