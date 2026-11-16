import type { OverlayTarget } from '@uilo/kit-overlay';
import type { Placement } from '@uilo/kit-overlay';

/** 触发方式。 */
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
}
