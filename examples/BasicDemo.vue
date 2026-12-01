<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UPopover } from '@uilo/kit-popover';

const open = ref(false);
</script>

<template>
  <UPopover v-model:open="open" label="说明" title="补充说明">
    <UButton size="sm">查看说明</UButton>
    <template #content>这是一段补充说明。</template>
  </UPopover>
</template>
