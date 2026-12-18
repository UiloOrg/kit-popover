import { mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import { describe, expect, it, vi } from 'vitest';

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

  it('展开时同步面板尺寸并更新定位，收起后重置', async () => {
    const widthSpy = vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(120);
    const heightSpy = vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(40);
    const wrapper = mount(UPopover, {
      props: { open: false, label: '说明', panelClass: 'custom-popover' },
      slots: { default: '触发', content: '内容' },
      attachTo: document.body,
    });
    try {
      await wrapper.setProps({ open: true });
      await nextTick();
      const panel = document.body.querySelector('.u-popover.custom-popover') as HTMLElement;
      expect(panel).not.toBeNull();
      expect(panel.getAttribute('aria-label')).toBe('说明');
      expect(panel.style.position).toBe('fixed');
      await wrapper.setProps({ open: false });
      await nextTick();
      expect(document.body.querySelector('.u-popover.custom-popover')).toBeNull();
    } finally {
      wrapper.unmount();
      widthSpy.mockRestore();
      heightSpy.mockRestore();
    }
  });

  it('支持底部停靠与面板样式覆盖', async () => {
    const wrapper = mount(UPopover, {
      props: {
        open: true,
        dock: 'bottom',
        panelStyle: { width: '320px', zIndex: 2100 },
        panelClass: 'dock-popover',
      },
      slots: { default: '触发', content: '内容' },
      attachTo: document.body,
    });
    try {
      await nextTick();
      const panel = document.body.querySelector('.u-popover.dock-popover') as HTMLElement;
      expect(panel).not.toBeNull();
      expect(panel.classList.contains('is-docked')).toBe(true);
      expect(panel.style.position).toBe('fixed');
      expect(panel.style.bottom).toBe('0px');
      expect(panel.style.width).toBe('320px');
      expect(panel.style.zIndex).toBe('2100');
    } finally {
      wrapper.unmount();
    }
  });

  it('hover 触发模式移入打开、移出关闭', async () => {
    const previous = document.documentElement.dataset.uiloMobile;
    document.documentElement.dataset.uiloMobile = 'off';
    const wrapper = mount(UPopover, {
      props: { trigger: 'hover' },
      slots: { default: '触发', content: '内容' },
    });
    try {
      const trigger = wrapper.find('.u-popover__trigger');
      await trigger.trigger('mouseenter');
      expect(wrapper.emitted('update:open')?.at(-1)).toEqual([true]);
      await trigger.trigger('mouseleave');
      expect(wrapper.emitted('update:open')?.at(-1)).toEqual([false]);
    } finally {
      wrapper.unmount();
      if (previous === undefined) delete document.documentElement.dataset.uiloMobile;
      else document.documentElement.dataset.uiloMobile = previous;
    }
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

  it('渲染标题且插槽优先', () => {
    const wrapper = mount(UPopover, {
      props: { inline: true, title: '说明标题' },
      slots: { content: '内容' },
    });
    expect(wrapper.find('.u-popover__title').text()).toBe('说明标题');
    wrapper.unmount();

    const custom = mount(UPopover, {
      props: { inline: true },
      slots: { content: '内容', title: '自定义标题' },
    });
    expect(custom.find('.u-popover__title').text()).toBe('自定义标题');
    custom.unmount();
  });
});
