<script setup lang="ts">
import { resolveOverlayContainer, useAnchorStyle, useDismiss } from '@uilo/kit-overlay';
import { computed, ref, watch } from 'vue';

import type { Emits, Props, Slots } from './popover.types';

const props = withDefaults(defineProps<Props & { inline?: boolean }>(), {
  open: false,
  placement: 'bottom',
  trigger: 'click',
  label: '',
  inline: false,
});
const emit = defineEmits<Emits>();
const targetVersion = ref(0);
const to = computed(() => {
  void targetVersion.value;
  return resolveOverlayContainer('popover', props.appendTo);
});
defineSlots<Slots>();

const triggerEl = ref<HTMLElement | null>(null);
const panelEl = ref<HTMLElement | null>(null);
const open = computed(() => props.open);
watch(open, (value) => {
  if (value) targetVersion.value += 1;
});
const placement = computed(() => props.placement);
const style = useAnchorStyle(triggerEl, placement, { version: targetVersion });

const setOpen = (next: boolean): void => emit('update:open', next);
const close = (): void => setOpen(false);

const active = computed(() => open.value && !props.inline);
useDismiss({ active, onDismiss: close, ignore: [triggerEl, panelEl] });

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
    :class="{ 'is-inline': inline }"
    @click="onClick"
    @mouseenter="onEnter"
    @mouseleave="onLeave"
  >
    <slot />
  </span>
  <Teleport :to="to" :disabled="inline === true">
    <div
      v-if="open || inline"
      ref="panelEl"
      class="u-popover"
      :class="{ 'is-inline': inline }"
      :style="inline ? undefined : style"
      role="dialog"
      v-bind="label ? { 'aria-label': label } : {}"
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

.u-popover__trigger.is-inline {
  display: flex;
  justify-content: center;
  width: 100%;
  margin-bottom: 8px;
}

.u-popover.is-inline {
  position: static;
  max-width: none;
  margin-inline: auto;
  box-shadow: none;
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
