// Genera las nubes del cielo (src/assets/cielo/) a partir de ruido fractal.
import sharp from 'sharp';

const mezcla = (a, b, t) => a + (b - a) * t;
const suave = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const azar = (x, y, s) => { const n = Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453; return n - Math.floor(n); };
const ruido = (x, y, s) => {
  const i = Math.floor(x), j = Math.floor(y), u = suave(0, 1, x - i), v = suave(0, 1, y - j);
  return mezcla(mezcla(azar(i, j, s), azar(i + 1, j, s), u), mezcla(azar(i, j + 1, s), azar(i + 1, j + 1, s), u), v);
};
const fractal = (x, y, s) => { let t = 0, a = 0.5; for (let o = 0; o < 6; o++) { t += a * ruido(x, y, s + o); x = x * 2.03 + 3.1; y = y * 2.03 + 1.7; a *= 0.5; } return t; };

// Cada copo es [x, y, ancho, alto], de 0 a 1.
const nubes = [
  { nombre: 'nube-1', semilla: 11, ancho: 1100, alto: 420, fx: 7, fy: 3.4, copos: [[.3, .62, .17, .2], [.45, .46, .16, .28], [.6, .55, .17, .24], [.75, .67, .14, .15], [.18, .7, .11, .11]] },
  { nombre: 'nube-2', semilla: 37, ancho: 900, alto: 320, fx: 6, fy: 2.8, copos: [[.35, .56, .19, .22], [.55, .5, .17, .26], [.71, .62, .15, .15]] },
  { nombre: 'velo', semilla: 71, ancho: 1300, alto: 360, fx: 3, fy: 9, fuerza: 0.55, copos: [[.35, .55, .26, .2], [.62, .42, .26, .2]] },
];

for (const { nombre, semilla, ancho, alto, fx, fy, copos, fuerza = 0.95 } of nubes) {
  const densidad = (x, y) => {
    const forma = copos.reduce((m, [cx, cy, rx, ry]) => m + Math.exp(-(((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2)), 0);
    return Math.min(forma, 1.25) * 0.75 + (fractal(x * fx, y * fy + x * (fy > fx ? 2 : 0), semilla) - 0.5) * 1.25;
  };
  const px = Buffer.alloc(ancho * alto * 4);
  for (let j = 0; j < alto; j++) for (let i = 0; i < ancho; i++) {
    const x = i / ancho, y = j / alto, d = densidad(x, y), k = (j * ancho + i) * 4;
    const borde = suave(0, .1, x) * suave(1, .9, x) * suave(0, .12, y) * suave(1, .86, y);
    const luz = Math.min(1, Math.max(0, 0.72 + (d - densidad(x - .018, y - .05)) * 1.1 - suave(.5, .9, y) * .35));
    px[k] = mezcla(190, 255, luz); px[k + 1] = mezcla(208, 254, luz); px[k + 2] = mezcla(226, 251, luz);
    px[k + 3] = 255 * fuerza * borde * suave(.28, .95, d);
  }
  await sharp(px, { raw: { width: ancho, height: alto, channels: 4 } }).blur(1.1).webp({ quality: 72, alphaQuality: 80 }).toFile(`src/assets/cielo/${nombre}.webp`);
}
