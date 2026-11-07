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
