<script setup lang="ts">
const props = defineProps<{ src: string }>()
const src = computed(() => withBase(props.src))
</script>

<template>
  <video :src="src" autoplay muted loop playsinline class="mx-auto my-6 block max-w-full rounded-2xl border border-outline-variant shadow-sm" />
</template>
