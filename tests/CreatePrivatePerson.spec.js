import { test, expect } from '../fixtures/baseTest.js';
import { privatePersonRequestPayload } from '../dataFactory/privatePersonPayload.js';
import { updatePersonAdditionalDataRequestPayload } from '../dataFactory/updatePersonAdditionalData.js';
import { add_update_customFields } from '../dataFactory/add_update_customFields.js';
import { uploadPersonFiles } from '../dataFactory/uploadFile.js';

let personId;
let receivedAddressId;
let createPersonPayload = null;
export let createdIdNumberOfPrivatePerson;

test.describe('Test the Private Person Endpoints', () => {
    test('Test Create private Person endpoint', async ({ client }) => {
        createPersonPayload = privatePersonRequestPayload();
        const response = await client.post('/api/zv1/persons/private', createPersonPayload);
        const createdPrivatePersonResponse = await response.json();
        console.log(JSON.stringify(createdPrivatePersonResponse, null, 2));
        // expect(privatePersonResponse.data.fullName).toContain(givenName);

        personId = createdPrivatePersonResponse.data.personId;
        console.log('Person Id: ', personId);
        createdIdNumberOfPrivatePerson = createdPrivatePersonResponse.data.identificationNumbers[0].idNumber;
        console.log('created IdNumber Of Private Person: ', createdIdNumberOfPrivatePerson);
        // expect(response.data.statusCode).toContain('PENDING');
    });

    test('Verify the givenName field validation', async ({ client }) => {
        const emptyGivenName = privatePersonRequestPayload({
            givenName: ''
        });
        // console.log('payload with empty given name: ', emptyGivenName);
        const response = await client.post('/api/zv1/persons/private', emptyGivenName);
        expect(response.status()).toBe(400);
    });

    test('Test surname field validation', async ({ client }) => {
        const emptySurName = privatePersonRequestPayload({
            surname: ''
        });
        const response = await client.post('/api/zv1/persons/private', emptySurName);
        const data = await response.json();
        expect(response.status()).toBe(400);
    });

    test('Test the Birthdate field validation', async ({ client }) => {
        const emptyBirthDate = privatePersonRequestPayload({
            birthDate: ''
        });
        const response = await client.post('/api/zv1/persons/private', emptyBirthDate);
        expect(response.status()).toBe(200);
    });

    test('Test Find person by ID endpoint', async ({ client }) => {
        const response = await client.get(`/api/v3/persons/${personId}`);
        const data = await response.json();
        expect(response.status()).toBe(200);
        // expect(data.givenName).toContain(createPersonPayload.givenName);
    });

    test('Test Find person addresses by Person Id', async ({ client }) => {
        const response = await client.get(`/api/v1/persons/${personId}/addresses`);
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
        console.log('received person Id for updation is: ', personId);
        const response = await client.put(`/api/v1/persons/${personId}/personal`, updatePersonPersonlDetails);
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
                personId: `${personId}`,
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
            const response = await client.put(`/api/v1/persons/${personId}/additional`, updatePersonAdditionalDataRequestPayload());
            expect(response.status()).toBe(200);
        });

    test('Test adding custom fields to the person', async ({ client }) => {
        const response = await client.put(`api/zv1/persons/${personId}/custom-fields/value/batch`, add_update_customFields());
        const data = await response.json();
        // console.log(JSON.stringify(data, null, 2));
    });

    test('Test Upload required files to the person', async ({ client }) => {
        const response = await client.put(`/api/zv1/persons/${personId}/files`, uploadPersonFiles());
        const data = await response.json();
        // console.log(JSON.stringify(data, null, 2));
    });

    test('Test Activate Person endpoint', async ({ client }) => {
        const response = await client.post(`/api/v1/persons/${personId}/activate`);
        const data = await response.json();
        // console.log(JSON.stringify(data, null, 2));
    });
});