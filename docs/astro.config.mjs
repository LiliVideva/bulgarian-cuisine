import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { satteri } from '@astrojs/markdown-satteri';
import { remarkRebaseImages } from './src/plugins/remark-rebase-images.mjs';
import { remarkWrapImages, hastMarkSource } from './src/plugins/remark-recipe-ui.mjs';

const base = process.env.SITE_BASE_PATH ?? '/bulgarian-cuisine';

export default defineConfig({
  site: 'https://lilivideva.github.io',
  base,
  markdown: {
    processor: satteri({
      mdastPlugins: [remarkRebaseImages(base), remarkWrapImages()],
      hastPlugins: [hastMarkSource()],
    }),
  },
  outDir: './dist',
  integrations: [
    starlight({
      title: 'Българска Кухня',
      description: 'Рецепти, събрани с любов',
      favicon: '/favicon.ico',
      social: [],
      customCss: ['./src/styles/custom.css'],
      components: {
        Footer: './src/components/Footer.astro',
        Header: './src/components/Header.astro',
        Hero: './src/components/Hero.astro',
        MarkdownContent: './src/components/MarkdownContent.astro',
        PageTitle: './src/components/PageTitle.astro',
        Sidebar: './src/components/Sidebar.astro',
      },
      lastUpdated: false,
      pagination: false,
      sidebar: [
        {
          label: 'Десерти',
          collapsed: true,
          items: [{ autogenerate: { directory: 'deserti', collapsed: true } }],
        },
        {
          label: 'Хлебни изделия',
          collapsed: true,
          items: [{ autogenerate: { directory: 'hlebni-izdeliya', collapsed: true } }],
        },
        {
          label: 'Основни ястия',
          collapsed: true,
          items: [{ autogenerate: { directory: 'osnovni-yastiya', collapsed: true } }],
        },
        {
          label: 'Салати',
          collapsed: true,
          items: [{ autogenerate: { directory: 'salati', collapsed: true } }],
        },
        {
          label: 'Разядки',
          collapsed: true,
          items: [{ autogenerate: { directory: 'razyadki', collapsed: true } }],
        },
        {
          label: 'Супи',
          collapsed: true,
          items: [{ autogenerate: { directory: 'supi', collapsed: true } }],
        },
        {
          label: 'Напитки',
          collapsed: true,
          items: [{ autogenerate: { directory: 'napitki', collapsed: true } }],
        },
      ],
    }),
  ],
});
