import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'ASCII Diagram',
  customFields: {
    POSTHOG_HOST: process.env.POSTHOG_HOST ?? '',
    POSTHOG_PROJECT_TOKEN: process.env.POSTHOG_PROJECT_TOKEN ?? '',
  },
  clientModules: [require.resolve('./src/posthog-analytics.ts')],
  tagline: 'Your diagrams, your files, your grid',
  favicon: 'img/favicon.svg',

  future: {
    v4: true,
  },

  url: 'https://asciidiagram.com',
  baseUrl: '/',

  organizationName: 'asciidiagram',
  projectName: 'asciidiagram',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/asciidiagram/asciidiagram/tree/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: {
      defaultMode: 'dark',
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'ASCII DIAGRAM',
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docsSidebar',
          position: 'left',
          label: 'Docs',
        },
        {
          to: '/philosophy',
          label: 'Philosophy',
          position: 'left',
        },
        {
          href: 'https://app.asciidiagram.com',
          label: 'Open App',
          position: 'right',
          className: 'navbar-app-link',
        },
        {
          href: 'https://github.com/asciidiagram/asciidiagram',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Product',
          items: [
            {label: 'Launch App', href: 'https://app.asciidiagram.com'},
            {label: 'Documentation', to: '/docs/getting-started/what-is-ascii-diagram'},
          ],
        },
        {
          title: 'Ecosystem',
          items: [
            {label: 'Mermaid', href: 'https://mermaid.js.org'},
            {label: 'PlantUML', href: 'https://plantuml.com'},
            {label: 'Graphviz', href: 'https://graphviz.org'},
          ],
        },
        {
          title: 'More',
          items: [
            {label: 'GitHub', href: 'https://github.com/asciidiagram'},
          ],
        },
      ],
      copyright: `Copyright ${new Date().getFullYear()} ASCII Diagram.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
