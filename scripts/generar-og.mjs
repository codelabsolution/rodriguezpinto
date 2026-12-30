// Imagen que aparece al compartir el enlace (WhatsApp, Facebook). Uso: npm run og
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const r = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));
const svg = (await readFile(r('src/assets/logo/principal.svg'), 'utf8')).replace('currentColor', '#4B0F22');
const logo = await sharp(Buffer.from(svg)).resize(500).toBuffer();
const edificio = await sharp(r('src/assets/fotos/edificio-recorte.png')).resize({ height: 560 }).toBuffer();

await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#A9D0E6' } })
  .composite([{ input: edificio, left: 550, top: 70 }, { input: logo, left: 56, top: 140 }])
  .jpeg({ quality: 88 })
  .toFile(r('public/compartir.jpg'));
console.log('Listo: public/compartir.jpg');
