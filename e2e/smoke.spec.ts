import { test, expect } from '@playwright/test';

test.describe('Homepage', () => {
  test('loads and shows the hero headline', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Rent A Drive/);
    await expect(page.getByRole('heading', { name: /Experience Quality, Consistently/i })).toBeVisible();
  });

  test('has a canonical link tag', async ({ page }) => {
    await page.goto('/');
    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical).toHaveAttribute('href', /.+/);
  });
});

test.describe('Navigation', () => {
  test('navbar links route to the right pages', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('link', { name: 'About', exact: true }).click();
    await expect(page).toHaveURL(/\/about$/);
    await expect(page.getByRole('heading', { name: 'Rent A Drive' })).toBeVisible();

    await page.getByRole('link', { name: 'Our Vehicles', exact: true }).click();
    await expect(page).toHaveURL(/\/fleet$/);
    await expect(page.getByRole('heading', { name: 'Our Vehicles' })).toBeVisible();

    await page.getByRole('link', { name: 'Contact', exact: true }).click();
    await expect(page).toHaveURL(/\/contact$/);
  });
});

test.describe('Fleet tabs', () => {
  test('switching category shows different vehicles', async ({ page }) => {
    await page.goto('/fleet');

    // Standard tab is active by default
    await expect(page.getByRole('button', { name: 'Standard' })).toHaveClass(/active/);
    await expect(page.getByText('Toyota Etios')).toBeVisible();

    await page.getByRole('button', { name: 'Luxury' }).click();
    await expect(page.getByRole('button', { name: 'Luxury' })).toHaveClass(/active/);
    await expect(page.getByText('Mercedes S Class')).toBeVisible();
    await expect(page.getByText('Toyota Etios')).not.toBeVisible();
  });
});

test.describe('Contact form', () => {
  test('shows validation errors on empty submit', async ({ page }) => {
    await page.goto('/contact');

    const submit = page.getByRole('button', { name: /Send Request/i });
    await submit.click();

    await expect(page.getByText('Please enter your name.')).toBeVisible();
    await expect(page.getByText('Please enter a valid email.')).toBeVisible();
  });

  test('accepts valid input and attempts submission', async ({ page }) => {
    await page.goto('/contact');

    await page.getByLabel('Name *').fill('Test User');
    await page.getByLabel('Email *').fill('test.user@example.com');
    await page.getByLabel('Contact Number *').fill('9900010356');
    await page.getByLabel('Your Message *').fill('Testing the contact form via Playwright.');

    await page.getByRole('button', { name: /Send Request/i }).click();

    // Either a success message or the WhatsApp fallback (if the API isn't running)
    // should appear — either way the form must respond, not hang silently.
    await expect(page.locator('.form-msg.show')).toBeVisible({ timeout: 10_000 });
  });
});

test.describe('WhatsApp CTA', () => {
  test('hero WhatsApp button points to wa.me with a prefilled message', async ({ page }) => {
    await page.goto('/');
    const whatsappLink = page.getByRole('link', { name: /WhatsApp Us/i });
    await expect(whatsappLink).toHaveAttribute('href', /^https:\/\/wa\.me\/919900010356\?text=/);
  });
});
