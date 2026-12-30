// What a card needs to know about a story, read from Docusaurus.
export const storyOf = ({ metadata: m, frontMatter: f }) => ({ url: m.permalink.replace(/\/?$/, '/'), date: +new Date(m.date), title: m.title, summary: f.description, label: f.label || f.project || m.tags[0]?.label || 'Univers42', minutes: Math.max(1, Math.round(m.readingTime || 1)), clip: f.clip, cover: f.cover, alt: f.alt, tone: f.tone || 'violet', number: f.number, project: f.project });
export { day } from '../editorial/dates.mjs';
