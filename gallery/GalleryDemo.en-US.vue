<script setup lang="ts">
import { UButton } from '@uilo/kit-button';

import { UPopover } from '@uilo/kit-popover';
</script>

<template>
  <div class="gallery-demo">
    <UPopover inline>
      <UButton size="sm">Trigger</UButton>
      <template #content><span class="gallery-demo__text">Popover content</span></template>
    </UPopover>
  </div>
</template>

<style scoped>
.gallery-demo {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: calc(200 * var(--uilo-unit));
  padding: var(--uilo-space-2);
  border-radius: var(--uilo-radius-lg);
  background-color: var(--uilo-color-bg-subtle);
}

.gallery-demo :deep(.u-popover__trigger) {
  margin-bottom: var(--uilo-size-6);
}

.gallery-demo :deep(.u-popover__trigger .u-button) {
  height: var(--uilo-size-24);
  padding: 0 var(--uilo-space-2);
  font-size: var(--uilo-font-size-12);
}

.gallery-demo :deep(.u-popover) {
  width: calc(164 * var(--uilo-unit));
  padding: var(--uilo-space-2);
  border-radius: var(--uilo-radius-md);
  box-shadow: var(--uilo-shadow-md);
}

.gallery-demo__text {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
