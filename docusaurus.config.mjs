// The editorial: stories/, guides/ and one page per project. The cinematic front page is front/index.html.
import storyBody from './plugins/story-body.mjs';
import { GENRES } from './src/editorial/genres.mjs';
import { OLD, SKILLS } from './src/editorial/skills.mjs';

const home = hash => `pathname:///#${hash}`;                    // the front page is outside Docusaurus, so these are full page loads
const repo = 'https://github.com/Univers42/Univers42.github.io';

export default {
  title: 'Univers42',
  tagline: 'A magazine about students and the software they build together.',
  url: 'https://univers42.github.io',
  baseUrl: '/',
  trailingSlash: true,
  favicon: 'assets/emblem.jpg',
  organizationName: 'Univers42',
  projectName: 'Univers42.github.io',
  onBrokenLinks: 'throw',                                       // a wrong link stops the build, it never reaches the site
  onBrokenAnchors: 'throw',
  onDuplicateRoutes: 'throw',
  markdown: { format: 'detect', hooks: { onBrokenMarkdownLinks: 'throw', onBrokenMarkdownImages: 'throw' } },
  future: { v4: true, faster: true },
  staticDirectories: ['static'],
  headTags: [
    { tagName: 'link', attributes: { rel: 'preconnect', href: 'https://fonts.googleapis.com' } },
    { tagName: 'link', attributes: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous' } },
  ],
  stylesheets: ['https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=DM+Mono:wght@400;500&family=Instrument+Serif:ital@1&display=swap'],
  clientModules: ['./src/client.js'],
  plugins: ['./plugins/editorial.mjs'],
  presets: [['classic', {
    blog: {
      path: 'stories', routeBasePath: 'stories', include: ['**/*.{md,mdx}'], exclude: ['**/_*'],
      blogTitle: 'The magazine', blogDescription: 'What we build, how it works, and what we learned on the way.',
      postsPerPage: 'ALL', blogSidebarCount: 0, archiveBasePath: null, tagsBasePath: 'topics', authorsBasePath: 'by',
      tags: 'topics.yml', onInlineTags: 'throw', onInlineAuthors: 'throw', onUntruncatedBlogPosts: 'ignore', showLastUpdateTime: false,
      beforeDefaultRemarkPlugins: [storyBody],
      processBlogPosts: async ({ blogPosts }) => blogPosts.sort((a, b) => b.metadata.date - a.metadata.date || (+a.metadata.frontMatter.featured || 99) - (+b.metadata.frontMatter.featured || 99)),   // newest first
      feedOptions: { type: 'all', title: 'Univers42 stories', copyright: 'Univers42' },
    },
    docs: { path: 'guides', routeBasePath: 'guides', sidebarPath: './guides/sidebar.mjs', breadcrumbs: false, editUrl: `${repo}/edit/main/` },
    theme: { customCss: './src/css/site.css' },
    sitemap: { createSitemapItems: async ({ defaultCreateSitemapItems, ...rest }) => [{ url: 'https://univers42.github.io/' }, ...await defaultCreateSitemapItems(rest)] },
  }]],
  themeConfig: {
    image: 'assets/share.jpg',
    colorMode: { defaultMode: 'light', disableSwitch: true, respectPrefersColorScheme: false },
    navbar: {
      items: [
        { href: home('wheel'), label: 'Wheel', target: '_self', position: 'right' },
        { to: '/stories/', label: 'Magazine', position: 'right', activeBaseRegex: '^/(stories|issues|logbook)/' },
        { to: '/people/', label: 'People', position: 'right' },
        { to: '/projects/', label: 'Projects', position: 'right' },
        { to: '/guides/', label: 'Guides', position: 'right' },
        { to: '/write/', label: 'Write a story', position: 'right', className: 'nav-write' },
      ],
    },
    footer: {
      copyright: 'Univers42 is independent and is not affiliated with the 42 school.',
      links: [
        { href: 'pathname:///', label: 'Back to the front page', target: '_self' }, { href: 'pathname:///stories/rss.xml', label: 'RSS', target: '_self' },
        { href: 'https://github.com/Univers42', label: 'GitHub' }, { href: 'https://discord.gg/hGDRBpndNu', label: 'Discord' }, { href: repo, label: 'Source of this site' },
      ],
    },
    prism: { theme: { plain: { color: '#fbf3e4', backgroundColor: '#1c0a26' }, styles: [{ types: ['comment'], style: { color: '#c9b6f2' } }, { types: ['string', 'attr-value'], style: { color: '#d2f24b' } }, { types: ['keyword', 'tag', 'title'], style: { color: '#ff9a84' } }] }, additionalLanguages: ['bash'] },
  },
  customFields: { repo, genres: GENRES, skills: SKILLS, old: OLD },
};
