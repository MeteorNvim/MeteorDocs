<script setup lang="ts">
defineProps<{ expanded?: boolean; drawerOpen?: boolean }>()
defineEmits<{ toggle: []; drawerClose: [] }>()

const route = useRoute()
const { sections } = await useDocsNav()
const selected = computed(() => route.path.replace(/\/$/, '') || '/')
const logo = useLogo()
</script>

<template>
  <!-- Desktop sidebar -->
  <div class="hidden h-full md:flex">
    <MNavigationDrawer
      :model-value="true"
      :modal="false"
      :collapsed="!expanded"
      :selected="selected"
      :sections="sections"
      expand-selected
      width="17rem"
    >
      <template #toggle>
        <MIconButton
          :icon="expanded ? 'menu_open' : 'menu'"
          :label="expanded ? 'Collapse' : 'Expand'"
          @click="$emit('toggle')"
        />
      </template>
    </MNavigationDrawer>
  </div>

  <!-- Mobile drawer -->
  <MNavigationDrawer
    :model-value="drawerOpen ?? false"
    :sections="sections"
    :selected="selected"
    expand-selected
    width="17rem"
    @update:model-value="!$event && $emit('drawerClose')"
  >
    <template #header>
      <div class="flex items-center justify-between px-4 pt-5 pb-2">
        <div class="flex items-center gap-2">
          <img :src="logo" alt="" class="h-8 w-8">
          <span class="text-title-medium font-medium text-on-surface">MeteorNvim Docs</span>
        </div>
        <MIconButton icon="close" label="Close menu" @click="$emit('drawerClose')" />
      </div>
    </template>
  </MNavigationDrawer>
</template>
