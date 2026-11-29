<script setup lang="ts">
/**
 * "What it feels like": real moments in MeteorNvim, each with the key that triggers it, shown in a terminal
 * frame. Advances by itself, pauses while hovered, and any step can be picked.
 */
interface Step {
  keys: string[][] // one MKbd per chord; several chords are typed one after the other
  title: string
  text: string
  media: string
  video?: boolean
  file: string
  to: string
}

const steps: Step[] = [
  {
    keys: [['Ctrl', 'Space']],
    title: 'Start typing',
    text: 'Suggestions from the language server, with the docs beside them. No setup per language.',
    media: '/images/javascript.png',
    file: '~/test/typescript — main.ts',
    to: '/editor/completion',
  },
  {
    keys: [['Space'], ['t']],
    title: 'Change the mood',
    text: 'Scroll through a dozen colorschemes and watch your code change live. The one you pick sticks.',
    media: '/images/themes.mp4',
    video: true,
    file: 'Telescope — Set theme',
    to: '/editor/theme',
  },
  {
    keys: [['Right click']],
    title: 'Everything one click away',
    text: 'Go to definition, references, rename, code actions, a color picker and formatting, at the cursor.',
    media: '/images/contextmenu.png',
    file: '~/test/rust — main.rs',
    to: '/editor/context-menu',
  },
  {
    keys: [[':Mason']],
    title: 'Add a language in one line',
    text: 'Install a server or formatter and it starts by itself on the next file. Nothing to wire up.',
    media: '/images/mason.png',
    file: 'mason.nvim',
    to: '/editor/lsp',
  },
  {
    keys: [['Ctrl', 'Space']],
    title: 'Knows your stack',
    text: 'Tailwind classes with their colors, Emmet, Vue, JSX tags that close themselves.',
    media: '/images/tailwind.png',
    file: '~/test/web — index.html',
    to: '/languages/html',
  },
]

const DURATION = 6000
const active = ref(0)
const elapsed = ref(0)
const paused = ref(false)
let last = 0
let raf = 0

function tick(now: number) {
  if (last && !paused.value) {
    elapsed.value += now - last
    if (elapsed.value >= DURATION) go(active.value + 1)
  }
  last = now
  raf = requestAnimationFrame(tick)
}

function go(i: number) {
  active.value = (i + steps.length) % steps.length
  elapsed.value = 0
}

onMounted(() => {
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) raf = requestAnimationFrame(tick)
})
onBeforeUnmount(() => cancelAnimationFrame(raf))

const current = computed(() => steps[active.value]!)
</script>

<template>
  <div class="grid items-start gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]" @mouseenter="paused = true" @mouseleave="paused = false">
    <!-- Steps -->
    <ol class="flex flex-col gap-1">
      <li v-for="(s, i) in steps" :key="s.title">
        <button
          type="button"
          class="w-full rounded-2xl px-5 py-4 text-left transition-colors"
          :class="i === active ? 'bg-surface-container-high' : 'hover:bg-surface-container-low'"
          :aria-current="i === active"
          @click="go(i)"
        >
          <span class="flex flex-wrap items-center gap-1.5">
            <MKbd v-for="(chord, j) in s.keys" :key="j" :keys="chord" size="sm" separator="+" />
          </span>
          <span class="mt-2 block text-title-medium font-medium" :class="i === active ? 'text-on-surface' : 'text-on-surface-variant'">
            {{ s.title }}
          </span>
          <span v-show="i === active" class="mt-1 block text-body-medium text-on-surface-variant">
            {{ s.text }}
            <NuxtLink :to="s.to" class="ml-1 whitespace-nowrap text-primary underline underline-offset-2" @click.stop>Read more</NuxtLink>
          </span>
          <MProgressBar v-if="i === active" :value="(elapsed / DURATION) * 100" class="mt-3" />
        </button>
      </li>
    </ol>

    <!-- Terminal frame -->
    <div class="overflow-hidden rounded-3xl border border-outline-variant bg-[#272421] shadow-xl lg:sticky lg:top-6">
      <div class="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span class="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span class="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span class="h-3 w-3 rounded-full bg-[#28c840]" />
        <span class="ml-3 truncate font-mono text-label-medium text-white/60">nvim · {{ current.file }}</span>
      </div>
      <div class="relative aspect-[1335/717] bg-[#272421]">
        <Transition name="tour" mode="out-in">
          <video
            v-if="current.video"
            :key="current.media"
            :src="withBase(current.media)"
            autoplay
            muted
            loop
            playsinline
            class="absolute inset-0 h-full w-full object-contain"
          />
          <img
            v-else
            :key="current.media"
            :src="withBase(current.media)"
            :alt="current.title"
            class="absolute inset-0 h-full w-full object-contain object-left-top"
          >
        </Transition>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tour-enter-active,
.tour-leave-active {
  transition: opacity 200ms ease, transform 200ms ease;
}
.tour-enter-from {
  opacity: 0;
  transform: scale(0.985);
}
.tour-leave-to {
  opacity: 0;
}
</style>
