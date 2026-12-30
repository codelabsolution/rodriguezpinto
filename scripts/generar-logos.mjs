// Logo "La esquina": PINTO sube como torre, RODRÍGUEZ es la avenida
// y ambas palabras comparten la O. Uso: npm run logos
import { readFile, writeFile } from 'node:fs/promises';
import opentype from 'opentype.js';
import wawoff2 from 'wawoff2';

const raiz = new URL('../', import.meta.url);
const GRANATE = '#4B0F22';
const CELESTE = '#A9D0E6';

async function fuente(peso) {
  const ruta = `node_modules/@fontsource/funnel-display/files/funnel-display-latin-${peso}-normal.woff2`;
  const ttf = await wawoff2.decompress(await readFile(new URL(ruta, raiz)));
  return opentype.parse(Uint8Array.from(ttf).buffer);
}
const negrita = await fuente(700);
const media = await fuente(500);

/** Dibuja letra por letra y devuelve cada trazo con su caja. */
function letras(font, texto, x, y, tam, aire = 0) {
  return [...texto].map((l) => {
    const path = font.getPath(l, x, y, tam);
    const salida = { d: path.toPathData(2), caja: path.getBoundingBox() };
    x += font.getAdvanceWidth(l, tam) + aire;
    return salida;
  });
}
const unir = (ls) => ls.map((l) => l.d).join('');
const svg = (x, y, w, h, cuerpo, titulo = 'Edificio Rodríguez Pinto') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${[x, y, w, h].map((n) => +n.toFixed(1)).join(' ')}" role="img"><title>${titulo}</title>${cuerpo}</svg>\n`;

// --- Logo principal
const TAM = 200;
const avenida = letras(negrita, 'RODRÍGUEZ', 0, 0, TAM, 7);
const alto = -negrita.getPath('I', 0, 0, TAM).getBoundingBox().y1;
const paso = alto * 1.24;
const o = avenida[1].caja;
const ejeO = (o.x1 + o.x2) / 2;
const torre = [...'TNIP'].map((l, i) => {
  const b = negrita.getPath(l, 0, 0, TAM).getBoundingBox();
  return { d: negrita.getPath(l, ejeO - (b.x1 + b.x2) / 2, -paso * (i + 1), TAM).toPathData(2) };
});
const edificio = letras(media, 'Edificio', avenida[2].caja.x1 - 4, -paso * 4, 74);
const izq = avenida[0].caja.x1;
const der = avenida.at(-1).caja.x2;
const arriba = -paso * 4 - alto - 3;
const principal = `<path d="${unir(avenida) + unir(torre) + unir(edificio)}"/>`;

// --- Versión horizontal para el menú
const linea = letras(negrita, 'Rodríguez Pinto', 0, 0, 100);
const inicio = linea[0].caja.x1;

// --- Símbolo: torre, avenida y la O en la esquina
const simbolo = (c) =>
  `<g fill="none" stroke="${c}" stroke-width="7"><path d="M24 7V30M35 41H58"/><circle cx="24" cy="41" r="11"/></g>`;

const lado = der - izq + 260;
const archivos = {
  'src/assets/logo/principal.svg': svg(izq, arriba, der - izq, 3 - arriba, `<g fill="currentColor">${principal}</g>`),
  'src/assets/logo/horizontal.svg': svg(inicio, -80, linea.at(-1).caja.x2 - inicio, 104, `<path fill="currentColor" d="${unir(linea)}"/>`),
  'src/assets/logo/perfil.svg': svg(izq - 130, arriba / 2 - lado / 2, lado, lado,
    `<path fill="${CELESTE}" d="M-999-1999H1999V1999H-999Z"/><g fill="${GRANATE}">${principal}</g>`),
  'public/favicon.svg': svg(0, 0, 64, 64, `<rect width="64" height="64" rx="12" fill="${CELESTE}"/>${simbolo(GRANATE)}`, 'Rodríguez Pinto'),
};
await Promise.all(Object.entries(archivos).map(([r, s]) => writeFile(new URL(r, raiz), s)));
console.log(`Listo: ${Object.keys(archivos).length} logos`);
