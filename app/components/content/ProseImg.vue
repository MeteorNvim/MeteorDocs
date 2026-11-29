<script setup lang="ts">
const props = defineProps<{ src?: string; alt?: string; width?: string | number; height?: string | number }>()
const src = computed(() => withBase(props.src ?? ''))
</script>

<template>
  <img :src="src" :alt="alt" :width="width" :height="height" loading="lazy" class="mx-auto my-6 block max-w-full rounded-2xl border border-outline-variant shadow-sm">
</template>
