// The kinds of projects: the slices of the wheel on the front page, the filter of the wall and of /projects/.
// Which project belongs where is written in data/skills.json. A new repository finds its place by itself: first by its GitHub
// topic (u42-web, u42-shell ...), then by its language. Stories have their own sections, in genres.mjs.
export const SKILLS = [
  { id: 'web', label: 'Web', tone: 'violet', blurb: 'Sites, interface kits and what runs behind them.' },
  { id: 'shell', label: 'Shell', tone: 'lime', blurb: 'A shell of our own, its plugins, and scripts that do the boring part.' },
  { id: 'security', label: 'Security', tone: 'coral', blurb: 'Vaults, audits, and attacks we study to stop them.' },
  { id: 'network', label: 'Network & system administration', tone: 'lilac', blurb: 'Protocols, scanners, containers and virtual machines.' },
  { id: 'imperative', label: 'Imperative programming', tone: 'violet', blurb: 'C, one instruction after the other: where everybody at 42 starts.' },
  { id: 'group', label: 'Group & interpersonal', tone: 'lime', blurb: 'Projects made by a team, or made for teams.' },
  { id: 'graphics', label: 'Graphics', tone: 'coral', blurb: 'Renderers, drawing engines, games and pictures.' },
  { id: 'company', label: 'Company experience', tone: 'lilac', blurb: 'Software for real work: a business, a client, a job hunt.' },
  { id: 'data', label: 'DB & data', tone: 'violet', blurb: 'Databases, their views, and what you can learn from the numbers.' },
  { id: 'kernel', label: 'System & kernel', tone: 'lime', blurb: 'Memory, signals, compilers, and a Linux built from source.' },
  { id: 'maths', label: 'Cryptography & maths', tone: 'coral', blurb: 'Ciphers, matrices, equations and machines that compute.' },
  { id: 'dev', label: 'Development', tone: 'lilac', blurb: 'Apps, libraries and testers: the craft of building software.' },
  { id: 'ai', label: 'Algorithms & AI', tone: 'violet', blurb: 'Sorters, solvers, learning machines and well-behaved assistants.' },
];
// older names, still found in GitHub topics, in shared links and in the sections of the magazine
export const OLD = { systems: 'kernel', graphics: 'graphics', gaming: 'graphics', tools: 'dev', apps: 'dev', web: 'web', ai: 'ai', security: 'security', networks: 'network', infra: 'network', algo: 'ai', learning: 'group' };
export const SPOKEN = { C: 'imperative', 'C++': 'dev', Assembly: 'kernel', Rust: 'kernel', Shell: 'shell', TypeScript: 'web', JavaScript: 'web', HTML: 'web', CSS: 'web', Astro: 'web', PHP: 'web', Python: 'ai', PLpgSQL: 'data', 'Jupyter Notebook': 'ai' };
const known = new Set(SKILLS.map(s => s.id));
export const skillsOf = (p, chosen) => {
  const list = (chosen || '').split(' ').filter(Boolean); if (list.length) return list;
  const topic = (p.topics || []).filter(t => t.startsWith('u42-')).map(t => t.slice(4)).map(t => known.has(t) ? t : Object.hasOwn(OLD, t) ? OLD[t] : '').filter(Boolean);
  return [...new Set(topic.length ? topic : [Object.hasOwn(SPOKEN, p.language || '') ? SPOKEN[p.language] : 'dev'])];
};
