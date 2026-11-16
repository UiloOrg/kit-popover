<script setup lang="ts">
import { UPopover } from '@uilo/kit-popover';
</script>

<template>
  <UPopover inline label="版本说明">
    <span class="gallery-trigger">版本</span>
    <template #content>当前版本 0.1.0，已是最新。</template>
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
