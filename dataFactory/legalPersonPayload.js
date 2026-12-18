export const legalPersonRequestPayload = (overrides = {}) => {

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

    // const singleNameRegex = /^[A-Za-z]+(?:['-][A-Za-z]+)*$/;

    const idNumber = Math.floor(1000 + Math.random() * 9000);
    const expectedIdNumber = idNumber;

    const taxNumber = Math.floor(1000 + Math.random() * 9000);
    const taxxNumber = "890-86-" + taxNumber;

    return {
        "personTypeCode": "L", // Mandatory - Use P For Private (Individuals) and L for Legal (Businesses and Corporations)
        "name": `${givenName}`, // Mandatory
        "identificationNumbers": [{
            "idNumber": `${expectedIdNumber}`, // Mandatory - Business/Corporation registration number
            "idCountryCode": "US", // Mandatory - Country ISO-2 Business/Corporation registration country
            "primary": true // Mandatory
        }
        ],
        "taxNumbers": [{
            "taxNumber": `${taxxNumber}`, // Mandatory
            "taxCountryCode": "US", // Mandatory  - Business/Corporation tax number
            "taxNumberTypeCode": "TAX_IDENTIFICATION_NUMBER", // Mandatory - Use TAX_IDENTIFICATION_NUMBER OR VAT_NUMBER
            "primary": true // Mandatory
        }
        ],
        "registrationDate": "1992-01-01", // Mandatory - Registration date of the business/corporation in yyyy-mm-dd date format
        "counterpartySectorCode": "522220", // Mandatory - Use NAICS Codes List for Counterparty Sector, which is the sector that the business is in
        "webAddress": "www.jumbotronmovie.com", // Optional - Business/Corporation Website Address
        "addresses": [
            {
                "addressTypeCode": "C",
                "street1": "Kondapur",
                "street2": "junction",
                "cityCounty": "BI",
                "stateRegion": "US",
                "zip": "500081",
                "countryCode": "US"
            }
            , {
                "addressTypeCode": "R",
                "street1": "Kondapur",
                "street2": "junction",
                "cityCounty": "US",
                "stateRegion": "US",
                "zip": "500081",
                "countryCode": "US"
            }
        ],
        ...overrides,
    };
};