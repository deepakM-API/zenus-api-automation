export const privatePersonRequestPayload = (overrides = {}) => {

    const random = Math.random().toString(36).substring(2);
    function generateEnglishName(length = 8) {
        const letters = 'abcdefghijklmnopqrstuvwxyz';
        let name = letters[Math.floor(Math.random() * letters.length)].toUpperCase();

        for (let i = 1; i < length; i++) {
            name += letters[Math.floor(Math.random() * letters.length)];
        }
        return name;
    }

    // Example: "Kmqrtvxp"
    const givenName = generateEnglishName(8);

    const idNumber = Math.floor(1000 + Math.random() * 9000);
    const expectedIdNumber = idNumber;

    const taxNumber = Math.floor(1000 + Math.random() * 9000);
    const taxxNumber = "890-86-" + taxNumber;

    return {
        "sex": "M",
        "pep": true,
        "givenName": `${givenName}`,
        "middleName": "abc",
        "surname": "M",
        "birthDate": "1992-01-10T11:30:00",
        "identificationNumbers": [
            {
                "idCountryCode": "CO",
                "idTypeCode": "ID_CARD",
                "idNumber": `${expectedIdNumber}`,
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
                "taxNumber": `${taxxNumber}`,
                "taxNumberTypeCode": "SSN",
                "taxCountryCode": "US",
                "primary": true
            }
        ],
        "nationality": "US",
        "email": `${givenName}` + "@yopmail.com",
        "phoneCountryCode": "+1",
        "residencyCountryCode": "IN",
        "phoneNumber": "5557890878",
        "countryOfBirth": "US",
        "placeOfBirth": "Hyderabad",
        "pepExplanation": "Yes",
        "usResident": false,

        ...overrides,
    };
};