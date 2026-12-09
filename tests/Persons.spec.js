import { test, expect } from '../fixtures/baseTest.js';
import { privatePersonRequestPayload, givenName } from '../dataFactory/privatePersonPayload.js';

test.describe('Regression Run', () => {
    test('Test: Find person accounts by person ID', async ({ client }) => {
        const res = await client.get('https://api.dev.zenus.io/api/v5/persons/ID-1664/accounts?pageNumber=1&pageSize=10');
        const data = await res.json();
        console.log(JSON.stringify(data, null, 2));
        expect(res.status()).toBe(200);
    });

    test('Create private Person - P', async ({ client }) => {
        const response = await client.post('https://api.dev.zenus.io/api/zv1/persons/private', privatePersonRequestPayload);
        const privatePersonResponse = await response.json();
        console.log(JSON.stringify(privatePersonResponse, null, 2));
        expect(privatePersonResponse.data.fullName).toContain(givenName);
    });
});

