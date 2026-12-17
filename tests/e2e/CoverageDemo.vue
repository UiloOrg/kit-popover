<script setup lang="ts">
import { ref } from 'vue';

import { UPopover } from '@uilo/kit-popover';

const basicOpen = ref(false);
const dockOpen = ref(false);
const hoverOpen = ref(false);
</script>

<template>
  <section id="coverage" class="popover-coverage">
    <div id="cov-basic">
      <UPopover v-model:open="basicOpen" label="基础面板" title="基础标题">
        <button id="cov-basic-trigger" type="button">打开基础面板</button>
        <template #content>
          <p id="cov-basic-content">基础内容</p>
        </template>
      </UPopover>
    </div>
    <div id="cov-dock">
      <UPopover
        v-model:open="dockOpen"
        dock="bottom"
        label="底部面板"
        title="底部标题"
        :panel-style="{ color: 'var(--uilo-color-text-primary)' }"
      >
        <button id="cov-dock-trigger" type="button">打开底部面板</button>
        <template #content>
          <p id="cov-dock-content">底部内容</p>
        </template>
      </UPopover>
    </div>
    <div id="cov-hover">
      <UPopover v-model:open="hoverOpen" trigger="hover" label="悬停面板" title="悬停标题">
        <button id="cov-hover-trigger" type="button">悬停触发</button>
        <template #content>
          <p id="cov-hover-content">悬停内容</p>
        </template>
      </UPopover>
    </div>
    <div id="cov-inline">
      <UPopover
        inline
        label="内联面板"
        title="内联标题"
        :panel-style="{ color: 'var(--uilo-color-text-primary)' }"
      >
        <span>内联展示</span>
        <template #content>
          <p id="cov-inline-content">内联内容</p>
        </template>
      </UPopover>
    </div>
  </section>
</template>

<style scoped>
.popover-coverage {
  display: grid;
  gap: var(--uilo-space-4);
}
</style>
