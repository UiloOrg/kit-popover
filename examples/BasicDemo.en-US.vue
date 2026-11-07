<script setup lang="ts">
import { ref } from 'vue';

import { UPopover } from '@uilo/kit-popover';

const open = ref(false);
</script>

<template>
  <UPopover v-model:open="open" label="Details">
    <button type="button">Show details</button>
    <template #content>Additional details go here.</template>
  </UPopover>
</template>
