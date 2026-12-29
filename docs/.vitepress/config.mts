import { defineConfig, type DefaultTheme } from 'vitepress'
import { sections } from './sections'

// Subcarpeta en la que se publica el sitio. GitHub Pages usa "/nombre-del-repositorio/";
// un dominio propio o Cloudflare Pages usan "/".
const raw = process.env.DOCS_BASE || '/'
const base = `/${raw.replace(/^\/|\/$/g, '')}/`.replace('//', '/')

const sidebar = (lang: 'es' | 'en'): DefaultTheme.SidebarItem[] =>
  sections.map((section) => ({
    text: section[lang],
    collapsed: section.id !== 'guide',
    items: section.pages.map((page) => ({
      text: page[lang],
      link: `${lang === 'en' ? '/en' : ''}/${section.id}/${page.slug}`
    }))
  }))

const nav = (lang: 'es' | 'en'): DefaultTheme.NavItem[] => {
  const p = lang === 'en' ? '/en' : ''
  const t = lang === 'en'
    ? ['Get started', 'Employees', 'Team leads', 'Human Resources', 'Payroll', 'Troubleshooting']
    : ['Primeros pasos', 'Colaboradores', 'Jefes', 'Talento Humano', 'Nómina', 'Solución de problemas']
  return [
    { text: t[0], link: `${p}/guide/introduction` },
    { text: t[1], link: `${p}/me/clock` },
    { text: t[2], link: `${p}/team/attendance` },
    { text: t[3], link: `${p}/hr/employees` },
    { text: t[4], link: `${p}/payroll/monthly` },
    { text: t[5], link: `${p}/help/troubleshooting` }
  ]
}

// Permite buscar sin escribir las tildes.
const plain = (term: string) => term.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

export default defineConfig({
  base,
  title: 'Nora ERP',
  cleanUrls: true,
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: `${base}favicon.png` }],
    ['meta', { name: 'theme-color', content: '#0f1a2e' }]
  ],
  markdown: {
    image: { lazyLoading: true },
    // Muestra {{variables}} tal cual en vez de evaluarlas.
    config: (md) => {
      const code = md.renderer.rules.code_inline!
      md.renderer.rules.code_inline = (...args) => code(...args).replace('<code', '<code v-pre')
      // Las capturas se amplían con clic o con Enter.
      const image = md.renderer.rules.image!
      md.renderer.rules.image = (...args) => image(...args).replace('<img', '<img tabindex="0" role="button"')
    }
  },
  locales: {
    root: {
      label: 'Español',
      lang: 'es',
      description: 'Manual de uso y administración de Nora ERP',
      themeConfig: {
        nav: nav('es'),
        sidebar: sidebar('es'),
        outline: { label: 'En esta página', level: [2, 3] },
        docFooter: { prev: 'Anterior', next: 'Siguiente' },
        returnToTopLabel: 'Volver arriba',
        sidebarMenuLabel: 'Menú',
        darkModeSwitchLabel: 'Tema',
        lightModeSwitchTitle: 'Cambiar a tema claro',
        darkModeSwitchTitle: 'Cambiar a tema oscuro',
        langMenuLabel: 'Cambiar idioma',
        skipToContentLabel: 'Ir al contenido',
        notFound: {
          title: 'Página no encontrada',
          quote: 'Usa el menú o el buscador para encontrar lo que necesitas.',
          linkText: 'Ir al inicio',
          linkLabel: 'Ir al inicio'
        }
      }
    },
    en: {
      label: 'English',
      lang: 'en',
      description: 'Nora ERP user and administration manual',
      themeConfig: {
        nav: nav('en'),
        sidebar: sidebar('en'),
        outline: { label: 'On this page', level: [2, 3] }
      }
    }
  },
  themeConfig: {
    logo: { src: '/logo.webp', alt: '' },
    search: {
      provider: 'local',
      options: {
        miniSearch: { options: { processTerm: plain } },
        locales: {
          root: {
            translations: {
              button: { buttonText: 'Buscar', buttonAriaLabel: 'Buscar' },
              modal: {
                displayDetails: 'Mostrar detalles',
                resetButtonTitle: 'Borrar búsqueda',
                backButtonTitle: 'Cerrar búsqueda',
                noResultsText: 'Sin resultados para',
                footer: { selectText: 'abrir', navigateText: 'moverse', closeText: 'cerrar' }
              }
            }
          }
        }
      }
    }
  }
})
