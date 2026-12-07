import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('https://0xyousef.github.io/');
});

test('has title', async ({ page }) => {
  await expect(page).toHaveTitle(/Yousef Mohamed/);
});

test('shows name and job title', async ({ page }) => {
  await expect(page.getByRole('heading', { level: 1, name: 'Yousef Mohamed' })).toBeVisible();
  await expect(page.getByRole('heading', { level: 2, name: 'Software Test Engineer' })).toBeVisible();
});

test('contact link opens contact page', async ({ page }) => {
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Contact' }).click();

  await expect(page).toHaveURL(/\/contact-me$/);
});
