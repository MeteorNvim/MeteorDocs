<script setup lang="ts">
const props = defineProps<{
  code?: string
  language?: string | null
  filename?: string | null
  highlights?: number[]
  meta?: string | null
  class?: string | null
}>()
const langLabel = computed(() => ({ vim: 'Vim', lua: 'Lua', bash: 'Shell', sh: 'Shell', json: 'JSON' } as Record<string, string>)[props.language ?? ''] ?? props.language)
</script>

<template>
  <div class="code-block my-5 overflow-hidden rounded-2xl border border-outline-variant bg-surface-container-low">
    <div class="flex items-center justify-between gap-2 border-b border-outline-variant py-1 pr-1 pl-4">
      <span class="flex items-center gap-2 text-label-large text-on-surface-variant">
        <MIcon :name="filename ? 'description' : 'terminal'" :size="16" />
        {{ filename || langLabel || 'Code' }}
      </span>
      <MCopyButton :value="code ?? ''" size="sm" label="Copy code" />
    </div>
    <pre :class="props.class" class="overflow-x-auto px-4 py-3 font-mono text-[0.875rem] leading-6"><slot /></pre>
  </div>
</template>

<style>
.code-block pre code .line { display: inline-block; min-width: 100%; }
.code-block pre code .line.highlight { background: color-mix(in srgb, var(--color-primary) 12%, transparent); }
</style>
