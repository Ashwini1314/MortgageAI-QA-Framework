import { test, expect } from '@playwright/test';
import path from 'path';
import { pathToFileURL } from 'url';

test('Verify mortgage LTV calculation through UI', async ({ page }) => {

  // Open Mortgage Application
  const filePath = path.resolve('frontend/index.html');
  await page.goto(pathToFileURL(filePath).href);

  // Enter borrower information
  await page.locator('#borrower').fill('John Smith');

  // Select loan purpose
  await page.locator('#purpose').selectOption('purchase');

  // Enter loan details
  await page.locator('#loanAmount').fill('320000');
  await page.locator('#propertyValue').fill('400000');

  // Calculate LTV
  await page.getByRole('button', { name: 'Calculate LTV' }).click();

  // Validate result
  await expect(page.locator('#result'))
    .toHaveText('Calculated LTV: 80.00%');

});
test('Reject zero property value', async ({ page }) => {
  const filePath = path.resolve('frontend/index.html');
  await page.goto(pathToFileURL(filePath).href);

  await page.locator('#loanAmount').fill('320000');
  await page.locator('#propertyValue').fill('0');

  await page.getByRole('button', { name: 'Calculate LTV' }).click();

  await expect(page.locator('#result'))
    .toHaveText('Please enter valid loan and property values.');
});

test('Reject missing loan amount', async ({ page }) => {
  const filePath = path.resolve('frontend/index.html');
  await page.goto(pathToFileURL(filePath).href);

  await page.locator('#loanAmount').fill('');
  await page.locator('#propertyValue').fill('400000');

  await page.getByRole('button', { name: 'Calculate LTV' }).click();

  await expect(page.locator('#result'))
    .toHaveText('Please enter valid loan and property values.');
});