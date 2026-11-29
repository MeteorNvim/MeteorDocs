import type { DrawerSection } from '@m3ui-vue/m3ui-vue'

const groupIcons: Record<string, string> = { editor: 'edit_note', languages: 'code' }

const languageIcons: Record<string, string> = {
  cpp: 'memory', css: 'format_paint', html: 'html', java: 'coffee', javascript: 'javascript',
  json: 'data_object', python: 'terminal', rust: 'settings', vue: 'view_quilt', zig: 'bolt',
}

/** The content tree as MNavigationDrawer sections, plus a flat page list for prev/next. */
export async function useDocsNav() {
  const { data: tree } = await useAsyncData('docs-nav', () => queryCollectionNavigation('docs', ['icon']))

  const sections = computed<DrawerSection[]>(() => {
    const nodes = tree.value ?? []
    const pages = nodes.filter((n) => !n.children?.length)
    const groups = nodes.filter((n) => n.children?.length)
    return [
      {
        title: 'Getting Started',
        icon: 'rocket_launch',
        collapsible: true,
        items: [
          { value: '/', label: 'Introduction', icon: 'home', to: '/' },
          ...pages.map((p) => ({ value: p.path, label: p.title, icon: (p.icon as string) || 'article', to: p.path })),
        ],
      },
      ...groups.map((g) => ({
        title: g.title,
        icon: (g.icon as string) || groupIcons[g.path.split('/').pop()!] || 'folder',
        collapsible: true,
        items: g.children!.map((p) => ({
          value: p.path,
          label: p.title,
          icon: (p.icon as string) || languageIcons[p.path.split('/').pop()!] || 'article',
          to: p.path,
        })),
      })),
    ]
  })

  const flat = computed(() => sections.value.flatMap((s) => s.items.map((i) => ({ path: i.value as string, title: i.label, icon: i.icon }))))

  return { sections, flat }
}
