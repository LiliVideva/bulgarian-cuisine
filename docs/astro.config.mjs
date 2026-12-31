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
          label: 'Салати',
          collapsed: true,
          items: [
            { label: 'Класически',                collapsed: true, items: [{ autogenerate: { directory: 'salati/klasicheski' } }] },
            { label: 'Капрезе',                   collapsed: true, items: [{ autogenerate: { directory: 'salati/kapreze' } }] },
            { label: 'Зелени',                    collapsed: true, items: [{ autogenerate: { directory: 'salati/zeleni' } }] },
            { label: 'Салати с плодове и сирене', collapsed: true, items: [{ autogenerate: { directory: 'salati/plodove-i-sirene' } }] },
            { label: 'Салати с авокадо',          collapsed: true, items: [{ autogenerate: { directory: 'salati/avokado' } }] },
            { label: 'Салати с риба',             collapsed: true, items: [{ autogenerate: { directory: 'salati/s-riba' } }] },
            { label: 'Други салати',              collapsed: true, items: [{ autogenerate: { directory: 'salati/drugi' } }] },
          ],
        },
        {
          label: 'Разядки',
          collapsed: true,
          items: [
            { label: 'Разядки и дипове', collapsed: true, items: [{ autogenerate: { directory: 'razyadki/razyadki-i-dipove' } }] },
            { label: 'Гарнитури',        collapsed: true, items: [{ autogenerate: { directory: 'razyadki/garnituri' } }] },
          ],
        },
        {
          label: 'Супи',
          collapsed: true,
          items: [
            { label: 'Безмесни супи',    collapsed: true, items: [{ autogenerate: { directory: 'supi/bezmesni-supi' } }] },
            { label: 'Супи с пилешко',   collapsed: true, items: [{ autogenerate: { directory: 'supi/pileshko' } }] },
            { label: 'Супи със свинско', collapsed: true, items: [{ autogenerate: { directory: 'supi/svinsko' } }] },
            { label: 'Супи с телешко',   collapsed: true, items: [{ autogenerate: { directory: 'supi/teleshko' } }] },
            { label: 'Супи с агнешко',   collapsed: true, items: [{ autogenerate: { directory: 'supi/agneshko' } }] },
            { label: 'Супи с риба',      collapsed: true, items: [{ autogenerate: { directory: 'supi/riba' } }] },
          ],
        },
        {
          label: 'Основни ястия',
          collapsed: true,
          items: [
            { label: 'Безмесни ястия',       collapsed: true, items: [{ autogenerate: { directory: 'osnovni-yastiya/bezmesni-yastiya' } }] },
            { label: 'Паста и ориз',         collapsed: true, items: [{ autogenerate: { directory: 'osnovni-yastiya/pasta-i-oriz' } }] },
            { label: 'Ястия с пилешко',      collapsed: true, items: [{ autogenerate: { directory: 'osnovni-yastiya/yastiya-s-pileshko-meso' } }] },
            { label: 'Ястия със свинско',    collapsed: true, items: [{ autogenerate: { directory: 'osnovni-yastiya/yastiya-sas-svinsko-meso' } }] },
            { label: 'Телешко и дивеч',      collapsed: true, items: [{ autogenerate: { directory: 'osnovni-yastiya/teleshko-i-divech' } }] },
            { label: 'Ястия с кайма',        collapsed: true, items: [{ autogenerate: { directory: 'osnovni-yastiya/yastiya-s-kayma' } }] },
            { label: 'Карантия и дробове',   collapsed: true, items: [{ autogenerate: { directory: 'osnovni-yastiya/karantiya-i-drobove' } }] },
            { label: 'Риба и морски дарове', collapsed: true, items: [{ autogenerate: { directory: 'osnovni-yastiya/riba-i-morski-darove' } }] },
          ],
        },
        {
          label: 'Хлебни изделия',
          collapsed: true,
          items: [
            { label: 'Закуски',               collapsed: true, items: [{ autogenerate: { directory: 'hlebni-izdeliya/zakuski' } }] },
            { label: 'Питки и хляб',          collapsed: true, items: [{ autogenerate: { directory: 'hlebni-izdeliya/pitki-i-hlyab' } }] },
            { label: 'Баници и солени теста', collapsed: true, items: [{ autogenerate: { directory: 'hlebni-izdeliya/banitsi-i-soleni-testeni' } }] },
          ],
        },
        {
          label: 'Десерти',
          collapsed: true,
          items: [
            { label: 'Бисквити и сладки', collapsed: true, items: [{ autogenerate: { directory: 'deserti/biskviti-i-sladki' } }] },
            { label: 'Кексове и мъфини',  collapsed: true, items: [{ autogenerate: { directory: 'deserti/keksove-i-mafini' } }] },
            { label: 'Пайове и тартове',  collapsed: true, items: [{ autogenerate: { directory: 'deserti/payove-i-tartove' } }] },
            { label: 'Чийзкейкове',       collapsed: true, items: [{ autogenerate: { directory: 'deserti/chiyzkeykove' } }] },
            { label: 'Торти',             collapsed: true, items: [{ autogenerate: { directory: 'deserti/torti' } }] },
            { label: 'Други десерти',     collapsed: true, items: [{ autogenerate: { directory: 'deserti/drugi-deserti' } }] },
          ],
        },
        {
          label: 'Напитки',
          collapsed: true,
          items: [
            { label: 'Безалкохолни напитки', collapsed: true, items: [{ autogenerate: { directory: 'napitki/bezalkoholni-napitki' } }] },
            { label: 'Алкохолни напитки',    collapsed: true, items: [{ autogenerate: { directory: 'napitki/alkoholni-napitki' } }] },
          ],
        },
      ],
    }),
  ],
});