<script setup lang="ts">
import type { SpotlightResult } from '@m3ui-vue/m3ui-vue'

const open = defineModel<boolean>({ required: true })
const { flat } = await useDocsNav()

// Every heading section of every page, loaded the first time the search opens
const sections = ref<{ id: string; title: string; titles: string[]; content: string }[] | null>(null)
watch(open, async (isOpen) => {
  if (isOpen && !sections.value) sections.value = await queryCollectionSearchSections('docs')
})

const query = ref('')
const results = computed<SpotlightResult[]>(() => {
  const q = query.value.trim().toLowerCase()
  if (!q || !sections.value) return []
  return sections.value
    .map((s) => {
      const title = s.title.toLowerCase()
      const score = title.includes(q) ? 2 : s.content.toLowerCase().includes(q) ? 1 : 0
      return { s, score }
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 20)
    .map(({ s }) => {
      const page = flat.value.find((p) => p.path === s.id.split('#')[0])
      const i = s.content.toLowerCase().indexOf(q)
      const snippet = i >= 0 ? s.content.slice(Math.max(0, i - 40), i + 80).trim() : s.content.slice(0, 100)
      return {
        id: s.id,
        title: s.title,
        description: snippet,
        icon: page?.icon ?? 'article',
        category: [page?.title, ...s.titles].filter(Boolean).filter((t, i, a) => a.indexOf(t) === i && t !== s.title).join(' › ') || undefined,
      }
    })
})

function select(r: SpotlightResult) {
  open.value = false
  navigateTo(String(r.id))
}
</script>

<template>
  <MSpotlightSearch
    v-model="open"
    :results="results"
    hotkey="/"
    :debounce="0"
    placeholder="Search the docs"
    @search="query = $event"
    @select="select"
  />
</template>
