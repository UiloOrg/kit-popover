import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('popover：点击、停靠、悬停与内联展示', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?coverage=1');
  const scope = page.locator('#coverage');
  await expect(scope).toBeVisible();

  const inlinePanel = scope.locator('#cov-inline .u-popover.is-inline');
  await expect(inlinePanel).toBeVisible();
  await expect(inlinePanel).toContainText('内联内容');
  await captureStep(page, testInfo, '01-entry', { selector: '#coverage' });

  await scope.locator('#cov-basic-trigger').click();
  const basicPanel = page.getByRole('dialog', { name: '基础面板' });
  await expect(basicPanel).toBeVisible();
  await expect(basicPanel).toContainText('基础内容');
  await expect(basicPanel).toContainText('基础标题');
  await captureStep(page, testInfo, '02-basic', {
    selector: 'div.u-popover[aria-label="基础面板"]',
  });
  await scope.locator('#cov-basic-trigger').click();
  await expect(basicPanel).toHaveCount(0);

  await scope.locator('#cov-dock-trigger').click();
  const dockPanel = page.getByRole('dialog', { name: '底部面板' });
  await expect(dockPanel).toBeVisible();
  await expect(dockPanel).toHaveClass(/is-docked/);
  await expect(dockPanel).toHaveCSS('position', 'fixed');
  await expect(dockPanel).toContainText('底部内容');
  await captureStep(page, testInfo, '03-dock', { selector: 'div.u-popover.is-docked' });
  await scope.locator('#cov-dock-trigger').click();
  await expect(dockPanel).toHaveCount(0);

  const hoverTrigger = scope.locator('#cov-hover .u-popover__trigger');
  await hoverTrigger.hover();
  const hoverPanel = page.getByRole('dialog', { name: '悬停面板' });
  await expect(hoverPanel).toBeVisible();
  await expect(hoverPanel).toContainText('悬停内容');
  await scope.locator('#cov-hover-trigger').click();
  await expect(hoverPanel).toBeVisible();
  await captureStep(page, testInfo, '04-hover', {
    selector: 'div.u-popover[aria-label="悬停面板"]',
  });
  await page.mouse.move(2, 2);
  await expect(hoverPanel).toHaveCount(0);
  expect(errors).toEqual([]);
});
