<script setup lang="ts">
const route = useRoute()
const expanded = ref(true)
const drawerOpen = ref(false)
const searchOpen = ref(false)
const content = ref<HTMLElement>()

watch(() => route.path, () => {
  drawerOpen.value = false
  if (!route.hash) content.value?.closest('main')?.scrollTo(0, 0)
})
</script>

<template>
  <MPageProgress />
  <MAppLayout>
    <template #drawer>
      <SideNav
        :expanded="expanded"
        :drawer-open="drawerOpen"
        @toggle="expanded = !expanded"
        @drawer-close="drawerOpen = false"
      />
    </template>

    <template #header>
      <TopAppBar @menu-click="drawerOpen = true" @search="searchOpen = true" />
    </template>

    <div ref="content">
      <slot />
    </div>
  </MAppLayout>
  <DocsSearch v-model="searchOpen" />
</template>
