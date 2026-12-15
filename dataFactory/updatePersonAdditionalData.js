export const updatePersonAdditionalDataRequestPayload = (overrides = {}) => {

    return {
        "birthDate": "2025-11-04T13:03:02+00:00",
        "countryOfBirth": "US",
        "placeOfBirth": "US",
        "language": "en",
        "educationCode": "SECONDARY",
        "maritalStatusCode": "SINGLE",
        "usResident": true,
        "pep": true,
        "counterpartySectorCode": "ID-111160",
        "statusCodeReason": "null",

        ...overrides,
    };
};