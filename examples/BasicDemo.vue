<script setup lang="ts">
import { ref } from 'vue';

import { UPopover } from '@uilo/kit-popover';

const open = ref(false);
</script>

<template>
  <UPopover v-model:open="open" label="说明">
    <button type="button">查看说明</button>
    <template #content>这是一段补充说明。</template>
  </UPopover>
</template>
