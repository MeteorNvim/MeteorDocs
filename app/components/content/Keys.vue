<script setup lang="ts">
// :keys{k="Ctrl+Shift+P"} is one chord; spaces separate keys pressed one after another (:keys{k="Space s v"})
const props = defineProps<{ k: string }>()
const steps = computed(() => props.k.split(' ').filter(Boolean).map((s) => s.split('+')))
</script>

<template>
  <span class="inline-flex items-center gap-1 align-middle whitespace-nowrap">
    <MKbd v-for="(step, i) in steps" :key="i" :keys="step" size="sm" separator="+" />
  </span>
</template>
