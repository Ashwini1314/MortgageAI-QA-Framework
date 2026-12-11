import { test, expect } from '@playwright/test';

test('Validate mortgage LTV calculation', async () => {

  // Mortgage loan details
  const loanAmount = 320000;
  const propertyValue = 400000;

  // Calculate Loan-to-Value
  const ltv = (loanAmount / propertyValue) * 100;

  // Verify expected LTV
  expect(ltv).toBe(80);

});
