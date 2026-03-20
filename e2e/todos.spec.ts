import { test, expect, request } from '@playwright/test';

test.beforeEach(async () => {
  const ctx = await request.newContext();
  await ctx.delete('http://localhost:3001/api/todos/all');
  await ctx.dispose();
});

test('shows empty state', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText(/no todos yet/i)).toBeVisible();
});

test('adds a todo', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('textbox').fill('Buy groceries');
  await page.getByRole('button', { name: /add/i }).click();
  await expect(page.getByText('Buy groceries')).toBeVisible();
});

test('toggles a todo', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('textbox').fill('Task to toggle');
  await page.getByRole('button', { name: /add/i }).click();
  await expect(page.getByText('Task to toggle')).toBeVisible();

  const checkbox = page.getByRole('checkbox');
  await expect(checkbox).not.toBeChecked();
  await checkbox.click();
  await expect(checkbox).toBeChecked();
});

test('deletes a todo', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('textbox').fill('Task to delete');
  await page.getByRole('button', { name: /add/i }).click();
  await expect(page.getByText('Task to delete')).toBeVisible();

  await page.getByRole('button', { name: /delete/i }).click();
  await expect(page.getByText('Task to delete')).not.toBeVisible();
  await expect(page.getByText(/no todos yet/i)).toBeVisible();
});

test('multiple todos', async ({ page }) => {
  await page.goto('/');

  for (const title of ['First', 'Second', 'Third']) {
    await page.getByRole('textbox').fill(title);
    await page.getByRole('button', { name: /add/i }).click();
    await expect(page.getByText(title)).toBeVisible();
  }

  expect(await page.getByRole('checkbox').count()).toBe(3);
});

test('persists across reload', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('textbox').fill('Persistent task');
  await page.getByRole('button', { name: /add/i }).click();
  await expect(page.getByText('Persistent task')).toBeVisible();

  await page.reload();
  await expect(page.getByText('Persistent task')).toBeVisible();
});
