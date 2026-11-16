<script setup lang="ts">
import { UPopover } from '@uilo/kit-popover';
</script>

<template>
  <UPopover inline label="Release note">
    <span class="gallery-trigger">Version</span>
    <template #content>Version 0.1.0 is up to date.</template>
  </UPopover>
</template>

<style scoped>
.gallery-trigger {
  padding: calc(var(--uilo-space-1) - 1px) calc(var(--uilo-space-2) + 2px);
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
