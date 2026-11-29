<script setup lang="ts">
defineEmits<{ menuClick: []; search: [] }>()

const { theme, cycle } = useM3Theme()
const { palette, palettes: paletteList, set: setPalette, seed, setSeed, contrast, setContrast } = useM3ColorPalette()
const logo = useLogo()

const contrastOptions = [
  { value: 'standard', label: 'Default' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
]
const contrastModel = computed({
  get: () => (contrast.value === 'system' ? 'standard' : contrast.value),
  set: (v: string) => setContrast(v as 'standard' | 'medium' | 'high'),
})

// "Your own color": the whole site's scheme generated from a seed (dynamic color)
const seedPickerOpen = ref(false)
const seedDraft = ref('#ef9421')
function openSeedPicker() {
  if (seed.value) seedDraft.value = seed.value.seed
  seedPickerOpen.value = true
}

const themeIcon = computed(() => (theme.value === 'dark' ? 'dark_mode' : theme.value === 'light' ? 'light_mode' : 'brightness_auto'))
const themeLabel = computed(() => (theme.value === 'dark' ? 'Dark' : theme.value === 'light' ? 'Light' : 'System'))

const github = 'https://github.com/MeteorNvim/MeteorNvim'
const menuRow = 'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-body-medium text-on-surface transition-colors hover:bg-on-surface/8'
</script>

<template>
  <MTopAppBar bordered>
    <!-- The drawer is permanent from md (768px) up; CSS, not JS, so the static HTML matches every screen -->
    <template #navigation>
      <MIconButton icon="menu" label="Open menu" class="md:hidden" @click="$emit('menuClick')" />
    </template>
    <template #title>
      <NuxtLink to="/" class="flex items-center gap-3">
        <img :src="logo" alt="" class="h-10 w-10">
        <div class="leading-tight">
          <span class="text-title-medium font-medium text-on-surface">MeteorNvim</span>
          <p class="text-label-small text-on-surface-variant">Documentation</p>
        </div>
      </NuxtLink>
    </template>

    <template #actions>
      <!-- Search -->
      <button
        type="button"
        class="mr-1 hidden w-64 items-center justify-between gap-2 rounded-full border border-outline-variant bg-surface-container px-3 py-1.5 text-label-medium text-on-surface-variant transition-colors hover:bg-surface-container-high sm:flex"
        @click="$emit('search')"
      >
        <span class="flex items-center gap-2">
          <MIcon name="search" :size="18" />
          <span>Search…</span>
        </span>
        <kbd class="rounded border border-outline-variant bg-surface px-1.5 py-0.5 font-mono text-label-small">/</kbd>
      </button>
      <MIconButton icon="search" label="Search" class="sm:hidden" @click="$emit('search')" />

      <!-- Desktop actions -->
      <div class="hidden items-center sm:flex">
        <!-- The theme lives in the browser: the static HTML can't know it -->
        <ClientOnly>
          <MTooltip :text="`Theme: ${themeLabel}`">
            <MIconButton :icon="themeIcon" label="Toggle theme" @click="cycle" />
          </MTooltip>
          <template #fallback>
            <MIconButton icon="brightness_auto" label="Toggle theme" />
          </template>
        </ClientOnly>

        <MMenu>
          <template #trigger="{ open }">
            <MIconButton icon="palette" label="Color palette" :class="open && 'bg-on-surface/8'" />
          </template>
          <PalettePanel
            v-model:contrast="contrastModel"
            :palette="palette"
            :palettes="paletteList"
            :seed="seed?.seed"
            :contrast-options="contrastOptions"
            @select="setPalette"
            @seed="openSeedPicker"
          />
        </MMenu>

        <MTooltip text="GitHub">
          <a :href="github" target="_blank" rel="noopener" aria-label="GitHub" class="flex h-10 w-10 items-center justify-center rounded-full text-on-surface-variant transition-colors hover:bg-on-surface/8">
            <GithubIcon :size="22" />
          </a>
        </MTooltip>
      </div>

      <!-- Mobile overflow menu -->
      <div class="sm:hidden">
        <MMenu>
          <template #trigger="{ open }">
            <MIconButton icon="more_vert" label="More options" :class="open && 'bg-on-surface/8'" />
          </template>
          <div class="flex min-w-64 flex-col px-2 py-2">
            <button type="button" :class="menuRow" @click="cycle">
              <MIcon :name="themeIcon" :size="20" />
              <span class="flex-1">Theme</span>
              <span class="text-label-medium text-on-surface-variant">{{ themeLabel }}</span>
            </button>
            <MMenu>
              <template #trigger="{ open }">
                <button type="button" :class="[menuRow, open && 'bg-on-surface/8']">
                  <MIcon name="palette" :size="20" />
                  <span class="flex-1">Color palette</span>
                  <MIcon name="chevron_right" :size="18" class="text-on-surface-variant" />
                </button>
              </template>
              <PalettePanel
                v-model:contrast="contrastModel"
                :palette="palette"
                :palettes="paletteList"
                :seed="seed?.seed"
                :contrast-options="contrastOptions"
                @select="setPalette"
                @seed="openSeedPicker"
              />
            </MMenu>
            <div class="my-1 h-px bg-outline-variant" />
            <a :href="github" target="_blank" rel="noopener" :class="menuRow">
              <GithubIcon :size="20" />
              <span class="flex-1">GitHub</span>
              <MIcon name="open_in_new" :size="18" class="text-on-surface-variant" />
            </a>
          </div>
        </MMenu>
      </div>

      <MColorPickerModal
        v-model="seedDraft"
        v-model:show="seedPickerOpen"
        title="Your own color"
        @update:model-value="setSeed($event)"
      />
    </template>
  </MTopAppBar>
</template>
