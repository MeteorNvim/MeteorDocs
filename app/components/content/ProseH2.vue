<script setup lang="ts">
defineProps<{ id?: string }>()
</script>

<template>
  <h2 :id="id" class="group scroll-mt-6 mt-12 mb-4 text-headline-small font-medium text-on-surface">
    <a v-if="id" :href="`#${id}`" class="inline-flex items-center gap-2">
      <slot />
      <MIcon name="link" :size="18" class="text-on-surface-variant opacity-0 transition-opacity group-hover:opacity-100" />
    </a>
    <slot v-else />
  </h2>
</template>
