import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import { UPopover } from '../src';

describe('UPopover', () => {
  it('默认关闭时不渲染浮层', () => {
    const wrapper = mount(UPopover, { slots: { default: '触发', content: '内容' } });
    expect(document.body.querySelector('.u-popover')).toBeNull();
    wrapper.unmount();
  });

  it('点击触发打开', async () => {
    const wrapper = mount(UPopover, { slots: { default: '触发', content: '内容' } });
    await wrapper.find('.u-popover__trigger').trigger('click');
    expect(wrapper.emitted('update:open')?.[0]).toEqual([true]);
    wrapper.unmount();
  });
});

describe('inline 预览', () => {
  it('同时渲染触发元素与浮层内容', () => {
    const wrapper = mount(UPopover, {
      props: { inline: true },
      slots: { content: '内容' },
    });
    expect(wrapper.find('.u-popover.is-inline').exists()).toBe(true);
    expect(wrapper.find('.u-popover__trigger.is-inline').exists()).toBe(true);
    wrapper.unmount();
  });
});
