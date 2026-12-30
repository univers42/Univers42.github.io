// Makes the three files of a story picture from one photo:
//   npm run picture -- photo.jpg my-picture           violet on cream, like most of the site
//   npm run picture -- photo.jpg my-picture ink,lime  other colours, from the darkest to the lightest
//   npm run picture -- screen.png my-picture plain    its own colours, for a screenshot
// The place, the camera and everything else a phone hides in a photo are removed.
import sharp from 'sharp';
import { existsSync } from 'node:fs';

const INKS = { ink: '#1c0a26', violet: '#713fce', lilac: '#c9b6f2', coral: '#ff6a4d', lime: '#d2f24b', paper: '#fbf3e4' };
const [file, name, colours = 'ink,violet,paper'] = process.argv.slice(2), stop = m => { console.error(m); process.exit(1); };
if (!file || !/^[a-z0-9-]+$/.test(name || '')) stop('Use it like this: npm run picture -- photo.jpg my-picture\nThe name can hold small letters, digits and dashes.');
if (!existsSync(file)) stop(`There is no file ${file}`);
if (/-(real|s)$/.test(name)) stop('A name cannot end in -real or -s: the site adds those itself.');
const plain = colours === 'plain', inks = plain ? [INKS.ink, INKS.paper] : colours.split(',').map(c => INKS[c] || stop(`Unknown colour "${c}". Choose from ${Object.keys(INKS).join(', ')}.`)); if (inks.length < 2) stop('Choose at least two colours.');
const out = n => new URL(`../static/assets/stories/${n}.webp`, import.meta.url).pathname; if (existsSync(out(name))) stop(`There is already a picture called ${name}. Choose another name.`);

const photo = await sharp(file).rotate().resize({ width: 2880, withoutEnlargement: true }).toColourspace('srgb').flatten({ background: INKS.paper }).png().toBuffer();
if (plain) {
  const m = await sharp(photo).metadata(); await Promise.all([sharp(photo).webp({ quality: 86 }).toFile(out(name)), sharp(photo).resize({ width: 1100, withoutEnlargement: true }).webp({ quality: 82 }).toFile(out(name + '-s'))]);
  console.log(`Made ${name}.webp and ${name}-s.webp (${m.width} × ${m.height}), in their own colours.`); process.exit(0);
}
const { data, info } = await sharp(photo).greyscale().normalise().raw().toBuffer({ resolveWithObject: true });
const rgb = inks.map(h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))), table = Array.from({ length: 256 }, (_, v) => { const t = v / 255 * (rgb.length - 1), i = Math.min(Math.floor(t), rgb.length - 2); return rgb[i].map((c, k) => Math.round(c + (rgb[i + 1][k] - c) * (t - i))); });
const toned = Buffer.alloc(info.width * info.height * 3); for (let p = 0, q = 0; q < toned.length; p += info.channels) for (const c of table[data[p]]) toned[q++] = c;
const print = () => sharp(toned, { raw: { width: info.width, height: info.height, channels: 3 } });
await Promise.all([sharp(photo).webp({ quality: 84 }).toFile(out(name + '-real')), print().webp({ quality: 84 }).toFile(out(name)), print().resize({ width: 1100, withoutEnlargement: true }).webp({ quality: 80 }).toFile(out(name + '-s'))]);
console.log(`Made ${name}.webp, ${name}-real.webp and ${name}-s.webp (${info.width} × ${info.height}).${info.width < 1600 ? ' The photo is small: it may look soft on large screens.' : ''}\nUse it in a story:  ![what it shows](${name}.webp "a caption")`);
