// Stories saved as .md are drawn by Univers42/markdown-engine. Stories saved as .mdx are left to Docusaurus.
// Docusaurus calls this for each story before its own steps; here the parsed text is swapped for the engine's HTML.
import { basename } from 'node:path';
import { renderStory } from '../src/editorial/render.mjs';
import { readMedia } from './pictures.mjs';

export default function storyBody() {
  return async (tree, file) => {
    if (!file.path?.endsWith('.md')) return;
    const media = await readMedia(), { pictures } = media; let html, used, toc;
    try { ({ html, used, toc } = renderStory(String(file.value).replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, ''), { ...media, strict: true })); } catch (e) { throw new Error(`${basename(file.path)}: ${e.message}`); }
    for (const { name, alt } of used) {
      if (!pictures[name]) throw new Error(`${basename(file.path)}: the picture "${name}" is not in static/assets/stories/`);
      if (!alt.trim()) throw new Error(`${basename(file.path)}: the picture "${name}" needs a description, like ![what it shows](${name})`);
    }
    tree.children = [{ type: 'mdxJsxFlowElement', name: 'StoryBody', attributes: [{ type: 'mdxJsxAttribute', name: 'html', value: html }, { type: 'mdxJsxAttribute', name: 'toc', value: JSON.stringify(toc) }], children: [] }];
  };
}
