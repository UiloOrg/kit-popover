<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UPopover } from '@uilo/kit-popover';

const open = ref(false);
</script>

<template>
  <UPopover v-model:open="open" label="Details" title="Additional note">
    <UButton size="sm">Show details</UButton>
    <template #content>Additional details go here.</template>
  </UPopover>
</template>
