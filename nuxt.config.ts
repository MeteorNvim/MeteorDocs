import tailwindcss from '@tailwindcss/vite'

// GitHub Pages serves the site at https://meteornvim.github.io/MeteorDocs/
const baseURL = process.env.NUXT_APP_BASE_URL ?? '/MeteorDocs/'

const oldRoutes = [
  ...['maps', 'theme', 'plugins', 'discord', 'context-menu', 'lsp'].map((p) => `/getting-started/editor/${p}`),
  ...['cpp', 'css', 'html', 'java', 'javascript', 'json', 'python', 'rust', 'vue', 'zig'].map((p) => `/getting-started/languages/${p}`),
]

export default defineNuxtConfig({
  compatibilityDate: 'latest',
  modules: ['@m3ui-vue/nuxt', '@nuxt/content'],
  css: ['~/assets/main.css'],
  components: [
    { path: '~/components/content', global: true, pathPrefix: false },
    { path: '~/components', pathPrefix: false },
  ],
  vite: { plugins: [tailwindcss()] },

  app: {
    baseURL,
    head: {
      titleTemplate: '%s · MeteorNvim',
      htmlAttrs: { lang: 'en' },
      meta: [
        { name: 'description', content: 'MeteorNvim: a Neovim distribution with LSP autocompletion, a theme switcher, Discord Rich Presence, inlay hints and more.' },
        { property: 'og:title', content: 'MeteorNvim' },
        { property: 'og:image', content: 'https://meteornvim.github.io/MeteorDocs/images/preview.png' },
      ],
      link: [
        { rel: 'icon', href: `${baseURL}favicon.ico` },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&family=Roboto+Mono:wght@400;500&display=swap' },
      ],
    },
  },

  m3ui: {
    palette: 'orange',
  },

  content: {
    // Node 22.5+ ships SQLite: no native module to build
    experimental: { sqliteConnector: 'native' },
    build: {
      markdown: {
        toc: { depth: 3 },
        highlight: {
          theme: { default: 'github-light', dark: 'github-dark' },
          langs: ['lua', 'bash', 'sh', 'json', 'vim', 'ts', 'js', 'vue'],
        },
      },
    },
  },

  // Links to the old Nextra site keep working
  routeRules: {
    '/getting-started/editor/maps': { redirect: '/editor/maps' },
    '/getting-started/editor/theme': { redirect: '/editor/theme' },
    '/getting-started/editor/plugins': { redirect: '/editor/plugins' },
    '/getting-started/editor/discord': { redirect: '/editor/discord' },
    '/getting-started/editor/context-menu': { redirect: '/editor/context-menu' },
    '/getting-started/editor/lsp': { redirect: '/editor/lsp' },
    '/getting-started/languages/cpp': { redirect: '/languages/cpp' },
    '/getting-started/languages/css': { redirect: '/languages/css' },
    '/getting-started/languages/html': { redirect: '/languages/html' },
    '/getting-started/languages/java': { redirect: '/languages/java' },
    '/getting-started/languages/javascript': { redirect: '/languages/javascript' },
    '/getting-started/languages/json': { redirect: '/languages/json' },
    '/getting-started/languages/python': { redirect: '/languages/python' },
    '/getting-started/languages/rust': { redirect: '/languages/rust' },
    '/getting-started/languages/vue': { redirect: '/languages/vue' },
    '/getting-started/languages/zig': { redirect: '/languages/zig' },
  },

  nitro: {
    preset: 'github_pages',
    prerender: { crawlLinks: true, routes: ['/', ...oldRoutes] },
  },
})
