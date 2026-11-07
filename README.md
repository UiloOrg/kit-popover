# UPopover 气泡卡片

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

点击或悬停触发的浮层。

- 分类：浮层
- 起始版本：0.1.0
- 文档：[popover](../../../docs/components/popover.md)

## 安装

```bash
pnpm add @uilo/kit-popover
```

按需引入样式：

```ts
import '@uilo/kit-popover/style.css';
```

## 使用

```vue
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
```

## API

### 属性

| 属性         | 类型             | 默认值     | 说明                                  |
| ------------ | ---------------- | ---------- | ------------------------------------- |
| `appendTo?`  | `OverlayTarget`  | `—`        | 挂载位置；默认使用全局 overlay 容器。 |
| `open?`      | `boolean`        | `false`    | 是否显示。                            |
| `placement?` | `Placement`      | `'bottom'` | 出现位置。                            |
| `trigger?`   | `PopoverTrigger` | `'click'`  | 触发方式。                            |
| `label?`     | `string`         | `—`        | 可访问名称。                          |

### 事件

| 事件          | 参数              | 说明           |
| ------------- | ----------------- | -------------- |
| `update:open` | `[open: boolean]` | 显示状态变化。 |

### 插槽

| 插槽      | 说明       |
| --------- | ---------- |
| `default` | 触发元素。 |
| `content` | 浮层内容。 |

## 示例

- `BasicDemo.vue`：基础用法
