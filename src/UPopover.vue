<script setup lang="ts">
import { resolveOverlayContainer, useAnchorStyle, useDismiss } from '@uilo/kit-overlay';
import { computed, ref } from 'vue';

import type { Emits, Props, Slots } from './popover.types';

const props = withDefaults(defineProps<Props>(), {
  open: false,
  placement: 'bottom',
  trigger: 'click',
  label: '',
});
const emit = defineEmits<Emits>();
const to = computed(() => resolveOverlayContainer('popover', props.appendTo));
defineSlots<Slots>();

const triggerEl = ref<HTMLElement | null>(null);
const panelEl = ref<HTMLElement | null>(null);
const open = computed(() => props.open);
const placement = computed(() => props.placement);
const style = useAnchorStyle(triggerEl, placement);

const setOpen = (next: boolean): void => emit('update:open', next);
const close = (): void => setOpen(false);

useDismiss({ active: open, onDismiss: close, ignore: [triggerEl, panelEl] });

const onClick = (): void => {
  if (props.trigger !== 'click') return;
  setOpen(!props.open);
};
const onEnter = (): void => {
  if (props.trigger === 'hover') setOpen(true);
};
const onLeave = (): void => {
  if (props.trigger === 'hover') setOpen(false);
};
</script>

<template>
  <span
    ref="triggerEl"
    class="u-popover__trigger"
    @click="onClick"
    @mouseenter="onEnter"
    @mouseleave="onLeave"
  >
    <slot />
  </span>
  <Teleport :to="to">
    <div
      v-if="open"
      ref="panelEl"
      class="u-popover"
      :style="style"
      role="dialog"
      :aria-label="label || undefined"
      @mouseenter="onEnter"
      @mouseleave="onLeave"
    >
      <slot name="content" />
    </div>
  </Teleport>
</template>

<style scoped>
.u-popover__trigger {
  display: inline-flex;
}

.u-popover {
  max-width: 320px;
  padding: var(--uilo-space-3) var(--uilo-space-4);
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  box-shadow: var(--uilo-shadow-md);
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-13);
}
</style>
