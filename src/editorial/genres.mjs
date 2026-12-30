// The categories of the projects and of the stories. The same list lives in the script of front/index.html; a test checks that the two agree.
// A project finds its category from its GitHub topic (u42-graphics), unless "categories" in data/pages-settings.json says otherwise.
export const GENRES = [
  { id: 'systems', label: 'Systems', tone: 'violet', blurb: 'Shells, compilers, allocators and the C underneath it all.' },
  { id: 'graphics', label: 'Graphics', tone: 'coral', blurb: 'Renderers, drawing engines and ray tracers.' },
  { id: 'gaming', label: 'Gaming', tone: 'lime', blurb: 'Things you can play, alone or against each other.' },
  { id: 'tools', label: 'Automation & scripts', tone: 'lime', blurb: 'Scripts, testers and command-line helpers that do the boring part.' },
  { id: 'apps', label: 'Digital solutions', tone: 'violet', blurb: 'Products you can open, install or host yourself.' },
  { id: 'web', label: 'UI/UX & web design', tone: 'lilac', blurb: 'Design systems, interface kits, sites and what is behind them.' },
  { id: 'ai', label: 'AI & data', tone: 'coral', blurb: 'Agents, harnesses and machine learning written from scratch.' },
  { id: 'security', label: 'Security', tone: 'lilac', blurb: 'Vaults, audits, ciphers and the classic exploitation subjects.' },
  { id: 'networks', label: 'Networks', tone: 'coral', blurb: 'Protocols, scanners and real-time plumbing.' },
  { id: 'infra', label: 'Infrastructure', tone: 'lime', blurb: 'Virtual machines, containers, clouds and a backend of our own.' },
  { id: 'algo', label: 'Algorithms & maths', tone: 'violet', blurb: 'Sorters, solvers, automata and the maths that drives them.' },
  { id: 'learning', label: 'School & community', tone: 'coral', blurb: 'Piscines, exam practice, talks and the places where we meet.' },
  { id: 'unsorted', label: 'Not sorted yet', tone: 'lilac', blurb: 'New on GitHub and waiting for a topic.' },
];
export const genreOf = (topics, chosen) => GENRES.find(g => g.id === chosen) || GENRES.find(g => topics.includes('u42-' + g.id)) || GENRES.at(-1);
