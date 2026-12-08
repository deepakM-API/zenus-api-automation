import { test, expect } from '../fixtures/baseTest.js';

test('Test: Find person accounts by person ID', async ({ client }) => {
    const res = await client.get('https://api.dev.zenus.io/api/v5/persons/ID-1664/accounts?pageNumber=1&pageSize=10');
    const data = await res.json();
    console.log(JSON.stringify(data, null, 2));
    // console.log(data);
    expect(res.status()).toBe(200);
});

test('Create private Person - P', async ({ client }) => {

    const response = await client.post('https://api.dev.zenus.io/api/zv1/persons/private',
        {
            "sex": "M",
            "pep": true,
            "givenName": "Sanjay",
            "middleName": "abc",
            "surname": "mtdtinptzm",
            "birthDate": "1992-01-10T11:30:00",
            "identificationNumbers": [
                {
                    "idCountryCode": "CO",
                    "idTypeCode": "ID_CARD",
                    "idNumber": "N00005554",
                    "primary": true,
                    "issuingDate": "2026-02-19T09:30:00",
                    "expiryDate": "2027-05-20T10:30:00"
                }
            ],
            "addresses": [
                {
                    "addressTypeCode": "R",
                    "street1": "Banjara hills",
                    "street2": "rd no 12",
                    "cityCounty": "New York",
                    "stateRegion": "NY",
                    "zip": "500034",
                    "countryCode": "US",
                    "moveInDate": "2024-03-20T10:30:00"
                }
            ],
            "taxNumbers": [
                {
                    "taxNumber": "811-86-7810",
                    "taxNumberTypeCode": "SSN",
                    "taxCountryCode": "US",
                    "primary": true
                }
            ],
            "nationality": "US",
            "email": "testuser@yopmail.com",
            "phoneCountryCode": "+1",
            "residencyCountryCode": "IN",
            "phoneNumber": "5557890878",
            "countryOfBirth": "US",
            "placeOfBirth": "Hyderabad",
            "pepExplanation": "Yes",
            "usResident": false
        });

    const privatePersonResponse = await response.json();
    console.log(JSON.stringify(privatePersonResponse, null, 2));
});