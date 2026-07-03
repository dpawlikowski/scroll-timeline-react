import { test, expect } from '@playwright/test';

test('debug crash', async ({ page }) => {
  await page.goto('/');
  await page.waitForTimeout(2000);
  const bodyHeight = await page.evaluate(() => document.body.scrollHeight);
  const scrollY = await page.evaluate(() => window.scrollY);
  console.log('BODY HEIGHT:', bodyHeight);
  console.log('SCROLL Y before:', scrollY);
  await page.evaluate(() => window.scrollTo({ top: 500, behavior: 'instant' }));
  await page.waitForTimeout(1000);
  const scrollYAfter = await page.evaluate(() => window.scrollY);
  console.log('SCROLL Y after:', scrollYAfter);
});
