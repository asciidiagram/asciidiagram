import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docsSidebar: [
    {
      type: 'category',
      label: 'Getting Started',
      items: ['introduction', 'install', 'concepts', 'quickstart'],
    },
    {
      type: 'category',
      label: 'Guides',
      items: ['features', 'vaults', 'alternatives'],
    },
    {
      type: 'category',
      label: 'Using ASCII Diagram',
      items: ['editor', 'analysis', 'plugins'],
    },
    {
      type: 'category',
      label: 'File Format Reference',
      items: ['asciid-format', 'object-model'],
    },
  ],
};

export default sidebars;
