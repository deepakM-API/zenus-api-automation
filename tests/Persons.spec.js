import { test, expect } from '../fixtures/baseTest.js';

test('Test: Find person accounts by person ID', async ({ client }) => {
    // const res = await client.get(`${process.env.BASE_URL}/api/v5/persons/ID-1664/accounts?pageNumber=1&pageSize=10`);
    const res = await client.get('https://api.dev.zenus.io/api/v5/persons/ID-1664/accounts?pageNumber=1&pageSize=10');
    const data = await res.json();
    console.log(JSON.stringify(data, null, 2));
    // console.log(data);
    expect(res.status()).toBe(200);
});