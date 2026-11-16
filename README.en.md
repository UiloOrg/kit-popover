# UPopover Popover

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Floating panel triggered by click or hover.

- Category：Overlay
- Since：0.1.0
- Repository：[UiloOrg/kit-popover](https://github.com/UiloOrg/kit-popover)

## Install

```bash
pnpm add @uilo/kit-popover
```

## Usage

```vue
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
```

## Examples

- `BasicDemo.en-US.vue`: Basic usage

## API

### Props

| Prop         | Type             | Default    | Description                                                       |
| ------------ | ---------------- | ---------- | ----------------------------------------------------------------- |
| `appendTo?`  | `OverlayTarget`  | `—`        | Mount target; defaults to the global overlay container.           |
| `inline?`    | `boolean`        | `false`    | Render inline in the document flow for docs or embedded previews. |
| `open?`      | `boolean`        | `false`    | Whether visible.                                                  |
| `placement?` | `Placement`      | `'bottom'` | Placement.                                                        |
| `trigger?`   | `PopoverTrigger` | `'click'`  | Trigger mode.                                                     |
| `label?`     | `string`         | `—`        | Accessible name.                                                  |

### Events

| Event         | Payload           | Description                      |
| ------------- | ----------------- | -------------------------------- |
| `update:open` | `[open: boolean]` | Emitted when visibility changes. |

### Slots

| Slot      | Description      |
| --------- | ---------------- |
| `default` | Trigger element. |
| `content` | Panel content.   |
