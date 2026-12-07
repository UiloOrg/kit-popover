<script lang="ts">
import type { OverlayTarget } from '@uilo/kit-overlay';
import type { Placement } from '@uilo/kit-overlay';

/**
 * 触发方式。
 * @en Trigger mode.
 */
export type PopoverTrigger = 'click' | 'hover';

/** 气泡卡片属性。 */
export interface Props {
  /** 挂载位置；默认使用全局 overlay 容器。 */
  appendTo?: OverlayTarget;
  /** 内联渲染在文档流中，用于文档或嵌入式预览。
   * @default false
   * @en Render inline in the document flow for docs or embedded previews. */
  inline?: boolean;
  /**
   * 是否显示。
   * @default false
   */
  open?: boolean;
  /**
   * 出现位置。
   * @default 'bottom'
   */
  placement?: Placement;
  /**
   * 触发方式。
   * @default 'click'
   */
  trigger?: PopoverTrigger;
  /** 可访问名称。 */
  label?: string;
  /**
   * 标题。
   * @en Title.
   */
  title?: string;
}

/** 气泡卡片事件。 */
export interface Emits {
  /** 显示状态变化。 */
  'update:open': [open: boolean];
}

/** 气泡卡片插槽。 */
export interface Slots {
  /** 触发元素。 */
  default: () => unknown;
  /** 浮层内容。 */
  content: () => unknown;
  /** 自定义标题。 */
  title: () => unknown;
}
</script>

<script setup lang="ts">
import { useAnchorStyle, useDismiss, useOverlayContainer } from '@uilo/kit-overlay';
import { computed, ref, watch } from 'vue';
import { useComponentProps } from '@uilo/kit-config';
const rawProps = withDefaults(defineProps<Props & { inline?: boolean }>(), {
  open: false,
  placement: 'bottom',
  trigger: 'click',
  label: '',
  title: '',
  inline: false,
});
const emit = defineEmits<Emits>();
const props = useComponentProps('UPopover', rawProps);
const targetVersion = ref(0);
const to = useOverlayContainer('popover', () => props.appendTo);
defineSlots<Slots>();

const triggerEl = ref<HTMLElement | null>(null);
const panelEl = ref<HTMLElement | null>(null);
const resolvedOpen = computed(() => props.open);
watch(resolvedOpen, (value) => {
  if (value) targetVersion.value += 1;
});
const resolvedPlacement = computed(() => props.placement);
const panelSize = ref({ width: 0, height: 0 });
watch(
  panelEl,
  (element) => {
    if (!element) {
      panelSize.value = { width: 0, height: 0 };
      return;
    }
    const next = { width: element.offsetWidth, height: element.offsetHeight };
    if (next.width !== panelSize.value.width || next.height !== panelSize.value.height) {
      panelSize.value = next;
    }
  },
  { flush: 'post' },
);
const style = useAnchorStyle(triggerEl, resolvedPlacement, { version: targetVersion, panelSize });

const setOpen = (next: boolean): void => emit('update:open', next);
const close = (): void => setOpen(false);

const active = computed(() => resolvedOpen.value && !props.inline);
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
      v-if="resolvedOpen || inline"
      ref="panelEl"
      class="u-popover"
      :class="{ 'is-inline': inline }"
      :style="inline ? undefined : style"
      role="dialog"
      v-bind="label ? { 'aria-label': label } : {}"
      @mouseenter="onEnter"
      @mouseleave="onLeave"
    >
      <p v-if="title || $slots.title" class="u-popover__title">
        <slot name="title">{{ title }}</slot>
      </p>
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
  margin-bottom: var(--uilo-size-8);
}

.u-popover.is-inline {
  position: static;
  max-width: none;
  margin-inline: auto;
  box-shadow: none;
}

.u-popover {
  max-width: var(--uilo-size-320);
  padding: var(--uilo-space-3) var(--uilo-space-4);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  box-shadow: var(--uilo-shadow-md);
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-13);
}

.u-popover__title {
  margin: 0 0 var(--uilo-space-2);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
