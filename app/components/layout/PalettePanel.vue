<script setup lang="ts">
defineProps<{
  palette: string
  palettes: readonly { id: string; label: string; seed: string }[]
  seed?: string
  contrastOptions: { value: string; label: string }[]
}>()
defineEmits<{ select: [id: string]; seed: [] }>()
const contrast = defineModel<string>('contrast', { required: true })
</script>

<template>
  <div class="px-4 py-3">
    <p class="mb-3 text-label-large font-medium text-on-surface">Color palette</p>
    <div class="grid grid-cols-5 gap-2">
      <MTooltip v-for="p in palettes" :key="p.id" :text="p.label">
        <button
          type="button"
          class="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-all duration-150 hover:scale-110"
          :class="[
            palette === p.id ? 'ring-2 ring-on-surface ring-offset-2 ring-offset-surface' : '',
            p.id === 'monochrome' ? 'bg-black dark:bg-white' : '',
          ]"
          :style="p.id === 'monochrome' ? {} : { backgroundColor: p.seed }"
          @click="$emit('select', p.id)"
        >
          <MIcon v-if="palette === p.id" name="check" :size="18" :class="p.id === 'monochrome' ? 'text-white dark:text-black' : 'text-white'" />
        </button>
      </MTooltip>
    </div>
    <button
      type="button"
      class="mt-3 flex w-full cursor-pointer items-center gap-3 rounded-lg px-1 py-1.5 text-left text-body-medium text-on-surface transition-colors hover:bg-on-surface/8"
      @click="$emit('seed')"
    >
      <span
        class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
        :class="palette === 'seed' ? 'ring-2 ring-on-surface ring-offset-2 ring-offset-surface' : ''"
        :style="{ background: seed ?? 'conic-gradient(#f44336, #ffeb3b, #4caf50, #00bcd4, #3f51b5, #e91e63, #f44336)' }"
      >
        <MIcon :name="palette === 'seed' ? 'check' : 'colorize'" :size="18" class="text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.5)]" />
      </span>
      <span class="flex-1">Your own color…</span>
    </button>
    <p class="mt-3 mb-2 text-label-large font-medium text-on-surface">Contrast</p>
    <MSegmentedButton v-model="contrast" :options="contrastOptions" density="compact" />
  </div>
</template>
