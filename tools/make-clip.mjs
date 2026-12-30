// Prepares a video for a story:  npm run clip -- recording.mov my-clip [start second] [length in seconds]
// Makes my-clip.mp4 (no sound, plays everywhere, starts fast) and my-clip.webp, the picture shown before it plays. Needs ffmpeg.
import { execFileSync as run } from 'node:child_process';
import { existsSync, statSync } from 'node:fs';

const [file, name, start = '0', length = '20'] = process.argv.slice(2), stop = m => { console.error(m); process.exit(1); };
if (!file || !/^[a-z0-9-]+$/.test(name || '') || !(+start >= 0) || !(+length > 0)) stop('Use it like this: npm run clip -- recording.mov my-clip 0 12');
if (!existsSync(file)) stop(`There is no file ${file}`);
const out = e => new URL(`../static/assets/clips/${name}.${e}`, import.meta.url).pathname; if (existsSync(out('mp4'))) stop(`There is already a clip called ${name}. Choose another name.`);
const ff = a => run('ffmpeg', ['-loglevel', 'error', '-y', ...a], { stdio: ['ignore', 'inherit', 'inherit'] }), fit = "scale='trunc(min(1600,iw)/2)*2':-2:flags=lanczos";
ff(['-ss', start, '-t', length, '-i', file, '-an', '-map_metadata', '-1', '-vf', `${fit},fps=30`, '-c:v', 'libx264', '-preset', 'slow', '-crf', '25', '-pix_fmt', 'yuv420p', '-g', '30', '-movflags', '+faststart', out('mp4')]);
ff(['-i', out('mp4'), '-frames:v', '1', out('png')]);
const { default: sharp } = await import('sharp'); await sharp(out('png')).webp({ quality: 82 }).toFile(out('webp')); (await import('node:fs')).unlinkSync(out('png'));
const mb = statSync(out('mp4')).size / 1e6; console.log(`Made ${name}.mp4 (${mb.toFixed(1)} MB) and ${name}.webp.${mb > 4 ? ' That is heavy: make it shorter if you can.' : ''}`);
