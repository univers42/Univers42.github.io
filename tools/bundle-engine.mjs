// Univers42/markdown-engine is published as TypeScript source. This turns the parts the site uses into one plain file,
// .generated/engine.mjs, which both Node (while building) and the browser (on the Write page) can read.
import { build } from 'esbuild';

await build({
  stdin: {
    contents: `export { parse, renderHtml, serializeInlineNodes, sanitizeImageSrc } from 'markdown-engine';`,
    resolveDir: new URL('../', import.meta.url).pathname,
  },
  outfile: new URL('../.generated/engine.mjs', import.meta.url).pathname,
  bundle: true, format: 'esm', platform: 'neutral', target: 'es2022', treeShaking: true, legalComments: 'none', logLevel: 'warning',
  external: ['node:*'],
  banner: { js: '/* Univers42/markdown-engine, MIT. Made by tools/bundle-engine.mjs: do not edit. */' },
});
