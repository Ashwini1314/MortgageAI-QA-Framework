import { test, expect } from '@playwright/test';

test('Verify mortgage LTV API calculation', async ({ request }) => {

  const response = await request.post(
    'http://localhost:3000/api/mortgage/ltv',
    {
      data: {
        borrowerName: 'John Smith',
        loanAmount: 320000,
        propertyValue: 400000,
        loanPurpose: 'purchase'
      }
    }
  );

  // Validate HTTP status
  expect(response.status()).toBe(200);

  // Validate response body
  const responseBody = await response.json();

  expect(responseBody.ltv).toBe(80);
  expect(responseBody.borrowerName).toBe('John Smith');
  expect(responseBody.loanPurpose).toBe('purchase');

});
test('Reject zero property value through API', async ({ request }) => {

  const response = await request.post(
    'http://localhost:3000/api/mortgage/ltv',
    {
      data: {
        borrowerName: 'John Smith',
        loanAmount: 320000,
        propertyValue: 0,
        loanPurpose: 'purchase'
      }
    }
  );

  expect(response.status()).toBe(400);

  const body = await response.json();

  expect(body.error).toBe('Invalid or missing mortgage details');

});

test('Reject missing loan amount through API', async ({ request }) => {

  const response = await request.post(
    'http://localhost:3000/api/mortgage/ltv',
    {
      data: {
        borrowerName: 'John Smith',
        propertyValue: 400000,
        loanPurpose: 'purchase'
      }
    }
  );

  expect(response.status()).toBe(400);

});

test('Reject negative loan amount through API', async ({ request }) => {

  const response = await request.post(
    'http://localhost:3000/api/mortgage/ltv',
    {
      data: {
        borrowerName: 'John Smith',
        loanAmount: -50000,
        propertyValue: 400000,
        loanPurpose: 'purchase'
      }
    }
  );

  expect(response.status()).toBe(400);

});