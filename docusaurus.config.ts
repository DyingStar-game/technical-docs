import type * as Preset from '@docusaurus/preset-classic';
import type { Config } from '@docusaurus/types';
import { themes as prismThemes } from 'prism-react-renderer';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

// Directories (relative to the docs folder) whose sidebar entries are sorted
// by the page title (first "# ..." heading) instead of the file name.
const SORT_BY_TITLE_DIRS = new Set([
  'project/3_GDD/4_worldbuilding/5_01_geographie/biome',
]);

const config: Config = {
  title: 'DyingStar - Docs',
  tagline: 'Technical Documentation for DyingStar',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://developper.dyingstar-game.com/',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'DyingStar-game',
  projectName: 'technical-docs',
  trailingSlash: true,

  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  themes: [
    '@docusaurus/theme-mermaid',
    // Offline / build-time full-text search (no external service). Adds a search bar to the navbar.
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        indexDocs: true,
        indexBlog: false,
        docsRouteBasePath: '/docs',
        language: ['en'],
        // Show each result's full breadcrumb (root section › page › heading) instead of the tree icons,
        // so every role instantly sees WHICH section a hit belongs to. The custom module below then
        // tints the first segment (the root section) a distinct colour.
        explicitSearchResultPath: true,
      },
    ],
  ],
  // The website's font, Poppins, for titles and labels; JetBrains Mono for code. Text uses the system font.
  stylesheets: [
    {
      href: 'https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap',
      type: 'text/css',
    },
  ],
  headTags: [
    { tagName: 'link', attributes: { rel: 'preconnect', href: 'https://fonts.googleapis.com' } },
    { tagName: 'link', attributes: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous' } },
  ],
  clientModules: ['./src/clientModules/searchEnhancements.js'],
  markdown: {
    mermaid: true,
  },

  plugins: [
    [
      '@docusaurus/plugin-pwa',
      {
        debug: true,
        offlineModeActivationStrategies: [
          'appInstalled',
          'standalone',
          'queryString',
        ],
        pwaHead: [
          {
            tagName: 'link',
            rel: 'icon',
            href: '/img/logo.png',
          },
          {
            tagName: 'link',
            rel: 'manifest',
            href: '/manifest.json', // your PWA manifest
          },
          {
            tagName: 'meta',
            name: 'theme-color',
            content: '#ffba08',
          },
        ],
      },
    ],
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/DyingStar-game/technical-docs/tree/main/',
          // The date of a page's last change, read from git (the deploy checks out the whole history).
          showLastUpdateTime: true,
          sidebarItemsGenerator: async ({
            defaultSidebarItemsGenerator,
            ...args
          }) => {
            const sidebarItems = await defaultSidebarItemsGenerator(args);
            const docById = new Map(args.docs.map((doc) => [doc.id, doc]));

            type SidebarItem = (typeof sidebarItems)[number];

            const titleOf = (item: SidebarItem): string => {
              if (item.type === 'doc') {
                const doc = docById.get(item.id);
                return item.label ?? doc?.title ?? item.id;
              }
              return 'label' in item && item.label ? item.label : '';
            };

            const isInSortedDir = (item: SidebarItem): boolean =>
              item.type === 'doc' &&
              SORT_BY_TITLE_DIRS.has(docById.get(item.id)?.sourceDirName ?? '');

            const sortByTitle = (items: SidebarItem[]): SidebarItem[] => {
              const result = items.map((item) =>
                item.type === 'category'
                  ? { ...item, items: sortByTitle(item.items) }
                  : item,
              );
              if (result.some(isInSortedDir)) {
                result.sort((a, b) =>
                  titleOf(a).localeCompare(titleOf(b), 'fr', {
                    sensitivity: 'base',
                    numeric: true,
                  }),
                );
              }
              return result;
            };

            return sortByTitle(sidebarItems);
          },
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    // image: 'img/docusaurus-social-card.jpg',
    metadata: [
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:image', content: 'img/logo.png' },
      { name: 'twitter:title', content: 'DyingStar - Technical Docs' },
      {
        name: 'twitter:description',
        content: 'Technical Documentation for DyingStar',
      },
      { name: 'twitter:url', content: 'https://docs.dyingstar-game.com' },
      { name: 'twitter:creator', content: '@DyingStar-game' },
      { name: 'twitter:site', content: '@DyingStar-game' },
      { name: 'twitter:domain', content: 'docs.dyingstar-game.com' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:image', content: 'img/logo.png' },
      { name: 'twitter:title', content: 'DyingStar - Technical Docs' },
      {
        name: 'twitter:description',
        content: 'Technical Documentation for DyingStar',
      },
      { name: 'twitter:url', content: 'https://docs.dyingstar-game.com' },
      { name: 'twitter:creator', content: '@DyingStar-game' },
      { name: 'twitter:site', content: '@DyingStar-game' },
      { name: 'twitter:domain', content: 'docs.dyingstar-game.com' },
      { name: 'og:image', content: 'img/logo.png' },
      { name: 'og:title', content: 'DyingStar - Technical Docs' },
      {
        name: 'og:description',
        content: 'Technical Documentation for DyingStar',
      },
      { name: 'og:url', content: 'https://docs.dyingstar-game.com' },
      { name: 'og:site_name', content: 'DyingStar - Technical Docs' },
      { name: 'og:type', content: 'website' },
      { name: 'og:locale', content: 'en_US' },
      { name: 'og:locale:alternate', content: 'en_US' },
    ],
    // announcementBar: {
    //   content:
    //     'We are looking to revamp our docs, please fill <a target="_blank" rel="noopener noreferrer" href="#">this survey</a>',
    //   backgroundColor: '#fafbfc',
    //   textColor: '#091E42',
    //   isCloseable: false,
    // },
    image: 'img/logo.png',
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    docs: {
      sidebar: {
        // Opening a section folds the others, so the twelve names stay readable.
        autoCollapseCategories: true,
      },
    },
    navbar: {
      hideOnScroll: false,
      title: 'DyingStar - Technical Docs',
      logo: {
        alt: 'DyingStar - Technical Docs Logo',
        src: 'img/logo.svg',
        href: '/docs/',
      },
      // The sections live in the left menu (sidebars.ts); the bar on top keeps the way out and the search.
      items: [
        {
          href: 'https://dyingstar-game.com',
          label: 'Website',
          position: 'right',
        },
        {
          href: 'https://github.com/DyingStar-game',
          label: 'GitHub',
          position: 'right',
        },
        {
          type: 'search',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {
              label: 'Project',
              to: '/docs/project/usage_wiki/intro/',
            },
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'Discord',
              href: 'https://discord.gg/t4ybBPwHaH  ',
            },
            {
              label: 'Twitter',
              href: 'https://x.com/DyingStar_Game',
            },
            {
              label: 'Youtube',
              href: 'https://youtube.com/@dyingstar-game',
            },
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'Website',
              href: 'https://dyingstar-game.com',
            },
            {
              label: 'GitHub',
              href: 'https://github.com/DyingStar-game',
            },
          ],
        },
      ],
      copyright: `Technical Documentation for DyingStar from 2025-07 to ${new Date().getFullYear()}-${
        new Date().getMonth() + 1
      }`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
