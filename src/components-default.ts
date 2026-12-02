import type {
  Props as UPopoverProps,
  Emits as UPopoverEmits,
  Slots as UPopoverSlots,
} from './UPopover.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UPopover?: UiloComponentDefault<UPopoverProps, UPopoverEmits, UPopoverSlots>;
  }
}
