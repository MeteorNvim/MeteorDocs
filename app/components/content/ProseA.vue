<script setup lang="ts">
defineProps<{ href?: string; target?: string }>()
</script>

<template>
  <NuxtLink :href="href" :target="target ?? (href?.startsWith('http') ? '_blank' : undefined)" class="font-medium text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
    <slot />
  </NuxtLink>
</template>
