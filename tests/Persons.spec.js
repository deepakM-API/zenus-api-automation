import { test, expect } from '../fixtures/baseTest.js';
import { privatePersonRequestPayload, givenName } from '../dataFactory/privatePersonPayload.js';
import { updatePersonPersonlDetails } from '../dataFactory/updatePersonPersonalData.js';

let personId;
let address;

test.describe('Regression Run', () => {

    test('Test: Find person accounts by person ID', async ({ client }) => {
        const res = await client.get('/api/v5/persons/ID-1664/accounts?pageNumber=1&pageSize=10');
        const data = await res.json();
        console.log(JSON.stringify(data, null, 2));
        expect(res.status()).toBe(200);
    });

    test('Test Create private Person endpoint', async ({ client }) => {
        const response = await client.post('/api/zv1/persons/private', privatePersonRequestPayload);
        const privatePersonResponse = await response.json();
        console.log(JSON.stringify(privatePersonResponse, null, 2));
        expect(privatePersonResponse.data.fullName).toContain(givenName);

        personId = privatePersonResponse.data.personId;
        console.log('Person Id: ', personId);
        expect(privatePersonResponse.data.statusCode).toContain('PENDING');

        address = privatePersonResponse.data.addresses[0].addressId
    });

    test('Test Find person by ID endpoint', async ({ client }) => {
        const response = await client.get(`/api/v3/persons/${personId}`);
        const data = await response.json();
        console.log(JSON.stringify(data, null, 2));
        expect(response.status()).toBe(200);
        expect(data.data.givenName).toContain(givenName);
    });

    test('Test Find person addresses by Person Id', async ({ client }) => {
        const response = await client.get(`/api/v1/persons/${personId}/addresses`);
        const data = await response.json();
        console.log(JSON.stringify(data, null, 2));
        console.log('Received address is: ', address);
        expect(data.data[0].addressId).toContain(address);
    });

    test('Test Update person personal data', {
        annotation: {
            type: 'issue',
            description: 'Issue from dev team:: /api/v1/persons/${personId}/personal (ticket: 123)',
        },
    }, async ({ client }) => {
        test.fixme(true, 'endpoint is failing from dev side');
        console.log('received person Id for updation is: ', personId);
        const response = await client.put(`/api/v1/persons/${personId}/personal`, updatePersonPersonlDetails);
        // const data = await response.json();
        // console.log(JSON.stringify(data, null, 2));
        expect(response.status()).toBe(200);
    });

    test('Test Search persons endpoint', async ({ client }) => {
        const response = await client.get(`/api/v1/persons/search?pageNumber=1&pageSize=10&personId=${personId}`);
        const data = await response.json()
        console.log(JSON.stringify(data, null, 2));
        expect(response.status()).toBe(200);
    });
});

