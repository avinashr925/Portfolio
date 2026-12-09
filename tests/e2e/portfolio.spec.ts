import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const VIEWPORTS = [
  { name: 'mobile-375', width: 375, height: 812 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'desktop-1440', width: 1440, height: 900 },
];

test.describe('Portfolio smoke & accessibility checks', () => {
  test('home renders hero immediately, navigates anchors, project pages, and recruiter summary', async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    await page.goto('/');
    const h1 = page.locator('h1');
    await expect(h1).toBeVisible();
    await expect(h1).toHaveCSS('opacity', '1');

    // Primary and secondary CTAs
    await expect(page.getByRole('link', { name: 'View work' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Resume' })).toBeVisible();

    // Navigate to a project case study page and back
    await page.getByRole('link', { name: 'Case study' }).first().click();
    await expect(page).toHaveURL(/\/projects\/staysmart$/);
    await expect(page.getByRole('heading', { name: 'StaySmart' })).toBeVisible();
    await expect(page.getByText('Verification Breakdown')).toBeVisible();

    await page.getByRole('link', { name: /Back to Selected Work/i }).click();
    await expect(page).toHaveURL(/\/#work$/);

    // Recruiter summary route
    await page.goto('/recruiter');
    await expect(page.getByText('Candidate Summary · Printable One-Pager')).toBeVisible();

    // Assert zero console errors on valid routes before testing 404
    expect(consoleErrors).toEqual([]);

    // 404 page
    await page.goto('/non-existent-route-check');
    await expect(page.getByText('Route Not Found')).toBeVisible();
  });

  test('keyboard command palette opens, filters, and closes with Escape', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    const trigger = page.getByRole('button', { name: /Search/i });
    await trigger.click();
    const dialog = page.getByRole('dialog', { name: /Command palette/i });
    await expect(dialog).toBeVisible();

    await page.getByLabel('Search commands').fill('Simplex');
    await expect(page.getByRole('option', { name: /Simplex Assembler & Emulator/i })).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
  });

  test('contact form validates bad input and handles valid submission', async ({ page }) => {
    await page.goto('/#contact');

    await page.getByRole('textbox', { name: 'Name' }).fill('A');
    await page.getByRole('textbox', { name: 'Email' }).fill('bad-email');
    await page.getByRole('textbox', { name: 'Message' }).fill('Short');
    await page.getByRole('button', { name: /Send message/i }).click();
    await expect(page.getByText(/Name must be between 2 and 100 characters/i)).toBeVisible();

    await page.getByRole('textbox', { name: 'Name' }).fill('Ada Lovelace');
    await page.getByRole('textbox', { name: 'Email' }).fill('ada@analytical.org');
    await page.getByRole('textbox', { name: 'Message' }).fill('Interested in your systems and backend engineering work.');
    await page.getByRole('button', { name: /Send message/i }).click();
    await expect(page.getByText(/received/i)).toBeVisible();
  });

  for (const vp of VIEWPORTS) {
    test(`axe-core audit passes with zero serious/critical issues at ${vp.name}`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/');

      const results = await new AxeBuilder({ page }).analyze();
      const seriousOrCritical = results.violations.filter(
        (v) => v.impact === 'serious' || v.impact === 'critical'
      );
      expect(seriousOrCritical, JSON.stringify(seriousOrCritical, null, 2)).toEqual([]);
    });
  }

  test('prefers-reduced-motion renders cleanly with zero serious axe issues', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await expect(page.locator('h1')).toBeVisible();

    const results = await new AxeBuilder({ page }).analyze();
    const seriousOrCritical = results.violations.filter(
      (v) => v.impact === 'serious' || v.impact === 'critical'
    );
    expect(seriousOrCritical).toEqual([]);
  });
});
