# UPopover Popover

English | [简体中文](https://github.com/UiloOrg/kit-popover/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Floating panel triggered by click or hover.

- Category：Overlay
- Since：0.1.0
- Repository：[UiloOrg/kit-popover](https://github.com/UiloOrg/kit-popover)
- Documentation：[uilo.dev/components/popover](https://uilo.dev/components/popover)

## Install

```bash
pnpm add @uilo/kit-popover
```

## Usage

```ts
import { UPopover } from '@uilo/kit-popover';
```

## Examples

```vue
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
```

## API

### Props

| Prop         | Type             | Default    | Description                                              |
| ------------ | ---------------- | ---------- | -------------------------------------------------------- |
| `appendTo?`  | `OverlayTarget`  | `—`        | Mount target; defaults to the global overlay container.  |
| `inline?`    | `boolean`        | `false`    | Render inline in the document flow for docs or previews. |
| `open?`      | `boolean`        | `false`    | Whether visible.                                         |
| `placement?` | `Placement`      | `'bottom'` | Placement.                                               |
| `trigger?`   | `PopoverTrigger` | `'click'`  | Trigger mode.                                            |
| `label?`     | `string`         | `—`        | Accessible name.                                         |
| `title?`     | `string`         | `—`        | Title.                                                   |

### Events

| Event         | Payload           | Description                      |
| ------------- | ----------------- | -------------------------------- |
| `update:open` | `[open: boolean]` | Emitted when visibility changes. |

### Slots

| Slot      | Payload | Description      |
| --------- | ------- | ---------------- |
| `default` | —       | Trigger element. |
| `content` | —       | Panel content.   |
| `title`   | —       | Custom title.    |

### Type definitions

#### `PopoverTrigger`

Trigger mode.

```ts
'click' | 'hover';
```
