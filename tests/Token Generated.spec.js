import { test, expect } from '../fixtures/baseTest.js';

test('token is issued', async ({ token }) => {
    expect(token).toBeTruthy();
});

test('Test: Find person accounts by person ID', async ({ client }) => {
    const res = await client.get('/api/v5/persons/ID-1664/accounts?pageNumber=1&pageSize=10');
    expect(res.status()).toBe(200);
});