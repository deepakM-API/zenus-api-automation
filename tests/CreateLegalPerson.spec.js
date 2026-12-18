import { test, expect } from '../fixtures/baseTest.js';
import { legalPersonRequestPayload } from '../dataFactory/legalPersonPayload.js';
import { updatePersonAdditionalDataRequestPayload } from '../dataFactory/updatePersonAdditionalData.js';
import { add_update_customFields } from '../dataFactory/add_update_customFields.js';
import { uploadPersonFiles } from '../dataFactory/uploadFile.js';
import { relationShipPayload } from '../dataFactory/createRelationShipPayload.js';

let legalPersonId;
let receivedAddressId;
let createPersonPayload = null;

test.describe('Test the Legal Person Creation', () => {
    test('Test Create Legal Person endpoint', async ({ client }) => {
        createPersonPayload = legalPersonRequestPayload();
        const response = await client.post('/api/v2/persons', createPersonPayload);
        const createdLegalPersonResponse = await response.json();
        // console.log(JSON.stringify(createdLegalPersonResponse, null, 2));

        legalPersonId = createdLegalPersonResponse.data.personId;
        console.log('Legal Person Id: ', legalPersonId);
    });

    test('Test Find person by ID endpoint', async ({ client }) => {
        const response = await client.get(`/api/v3/persons/${legalPersonId}`);
        const data = await response.json();
        expect(response.status()).toBe(200);
    });

    test('Test Find person addresses by Person Id', async ({ client }) => {
        const response = await client.get(`/api/v1/persons/${legalPersonId}/addresses`);
        const data = await response.json();
        receivedAddressId = data.addresses?.[0]?.addressId ?? data.data?.[0]?.addressId;
        console.log('Received address is: ', receivedAddressId);
    });

    test('Test Update person personal data', {
        annotation: {
            type: 'issue',
            description: 'Issue from dev team:: /api/v1/persons/${personId}/personal (ticket: 123)',
        },
    }, async ({ client }) => {
        test.fixme(true, 'endpoint is failing from dev side');
        console.log('received person Id for updation is: ', legalPersonId);
        const response = await client.put(`/api/v1/persons/${legalPersonId}/personal`, updatePersonPersonlDetails);
        const data = await response.json();
        console.log(JSON.stringify(data, null, 2));
        expect(response.status()).toBe(200);
    });

    test('Test Search persons endpoint1', {
        annotations: {
            type: 'issue',
            description: 'Issue from Development side, (JIRA Id: 5678)'
        },
    },
        async ({ client }) => {
            test.fixme(true, 'Developer need to fix the Issue');
            const params = new URLSearchParams({
                pageNumber: 1,
                pageSize: 10,
                personId: `${legalPersonId}`,
            });
            const response = await client.get(`/api/v1/persons/search?${params}`);
            const data = await response.json();
            expect(response.status()).toBe(200);
        });

    test('Test: Find person accounts by person ID', async ({ client }) => {
        const res = await client.get('/api/v5/persons/ID-1664/accounts?pageNumber=1&pageSize=10');
        const data = await res.json();
        expect(res.status()).toBe(200);
    });

    test('Test Update Person Additional Data', {
        annotation: {
            type: 'issue',
            description: 'Endpoint is failing from Dev Team'
        }
    },
        async ({ client }) => {
            test.fixme(true, 'Dev team need to fix this endpoint failure.');
            console.log('Update add data before execution', updatePersonAdditionalDataRequestPayload());
            const response = await client.put(`/api/v1/persons/${legalPersonId}/additional`, updatePersonAdditionalDataRequestPayload());
            expect(response.status()).toBe(200);
        });

    test('Test adding custom fields to the person', async ({ client }) => {
        const response = await client.put(`api/zv1/persons/${legalPersonId}/custom-fields/value/batch`, add_update_customFields());
        const data = await response.json();
        // console.log(JSON.stringify(data, null, 2));
    });

    test('Test Upload required files to the person', async ({ client }) => {
        const response = await client.put(`/api/zv1/persons/${legalPersonId}/files`, uploadPersonFiles());
        const data = await response.json();
        // console.log(JSON.stringify(data, null, 2));
    });

    test('Test creation of relationship between Private & Legal persons', async ({ client }) => {
        const response = await client.post(`/api/v1/persons/${legalPersonId}/relations`, relationShipPayload());
        const data = response.json();
    });

    test('Test Activate Legal Person endpoint', async ({ client }) => {
        const response = await client.post(`/api/v1/persons/${legalPersonId}/activate`);
        const data = await response.json();
        console.log(JSON.stringify(data, null, 2));
    });
});