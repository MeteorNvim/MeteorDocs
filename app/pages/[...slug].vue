<script setup lang="ts">
const route = useRoute()
const path = computed(() => route.path.replace(/\/$/, '') || '/')

const { data: page } = await useAsyncData(`page-${path.value}`, () => queryCollection('docs').path(path.value).first(), { watch: [path] })
if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

const { flat, sections } = await useDocsNav()
const index = computed(() => flat.value.findIndex((p) => p.path === path.value))
const prev = computed(() => (index.value > 0 ? flat.value[index.value - 1] : undefined))
const next = computed(() => (index.value >= 0 ? flat.value[index.value + 1] : undefined))
const toc = computed(() => page.value?.body?.toc?.links ?? [])
const section = computed(() => {
  const nav = sections.value.find((s) => s.items.some((i) => i.value === path.value))
  return nav?.title
})
const crumbs = computed(() => [
  { label: 'Docs', icon: 'menu_book', to: '/' },
  ...(section.value ? [{ label: section.value }] : []),
  { label: page.value?.title ?? '' },
])
const editUrl = computed(() => `https://github.com/MeteorNvim/MeteorDocs/edit/main/content/${page.value?.stem}.${page.value?.extension}`)

useSeoMeta({
  title: () => page.value?.title,
  description: () => page.value?.description,
  ogTitle: () => `${page.value?.title} · MeteorNvim`,
  ogDescription: () => page.value?.description,
})
</script>

<template>
  <div v-if="page" class="mx-auto flex max-w-6xl gap-10 px-4 py-8 md:px-10">
    <article class="min-w-0 flex-1 pb-16">
      <MBreadcrumbs :items="crumbs" class="mb-4" />
      <h1 class="mb-2 text-headline-large font-medium text-on-surface">{{ page.title }}</h1>
      <p v-if="page.description" class="mb-8 text-body-large text-on-surface-variant">{{ page.description }}</p>
      <ContentRenderer :value="page" class="doc" />

      <MDivider class="mt-12 mb-6" />
      <div class="grid gap-3 sm:grid-cols-2">
        <NuxtLink v-if="prev" :to="prev.path" class="block">
          <MCard variant="outlined" clickable class="h-full">
            <div class="flex items-center gap-3 p-4">
              <MIcon name="arrow_back" class="text-primary" />
              <div>
                <p class="text-label-medium text-on-surface-variant">Previous</p>
                <p class="text-title-medium text-on-surface">{{ prev.title }}</p>
              </div>
            </div>
          </MCard>
        </NuxtLink>
        <div v-else class="hidden sm:block" />
        <NuxtLink v-if="next" :to="next.path" class="block">
          <MCard variant="outlined" clickable class="h-full">
            <div class="flex items-center justify-end gap-3 p-4 text-right">
              <div>
                <p class="text-label-medium text-on-surface-variant">Next</p>
                <p class="text-title-medium text-on-surface">{{ next.title }}</p>
              </div>
              <MIcon name="arrow_forward" class="text-primary" />
            </div>
          </MCard>
        </NuxtLink>
      </div>
    </article>

    <aside v-if="toc.length" class="sticky top-8 hidden max-h-[calc(100dvh-8rem)] w-56 shrink-0 self-start overflow-y-auto xl:block">
      <p class="mb-3 text-label-large text-on-surface">On this page</p>
      <ul class="flex flex-col gap-1 border-l border-outline-variant">
        <template v-for="link in toc" :key="link.id">
          <li><a :href="`#${link.id}`" class="toc-link pl-4">{{ link.text }}</a></li>
          <li v-for="child in link.children ?? []" :key="child.id"><a :href="`#${child.id}`" class="toc-link pl-7">{{ child.text }}</a></li>
        </template>
      </ul>
      <a :href="editUrl" target="_blank" rel="noopener" class="mt-6 inline-block">
        <MButton variant="text" icon="edit" size="sm">Edit this page</MButton>
      </a>
    </aside>
  </div>
</template>

<style scoped>
@reference '../assets/main.css';
.toc-link {
  @apply -ml-px block border-l border-transparent py-1 text-body-medium text-on-surface-variant hover:border-primary hover:text-on-surface;
}
</style>
