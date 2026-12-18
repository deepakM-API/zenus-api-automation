export const relationShipPayload = (overrides = {}) => {
    return {
        "relationships": [
            {
                "idNumber": `${createdIdNumberOfPrivatePerson}`, // Mandatory - Private Person - ID number
                "idCountryCode": "US", // Mandatory - Private Person - ID country code
                "relationTypeCode": "SHAREHOLDER", // Mandatory - Use "SHAREHOLDER" for UBOs and "REPRESENTATIVE" for Signers
                "statusCode": "ACTIVE", // Mandatory - Standard Value
                "role": "UBO", // Mandatory - Use "UBO" for Shareholders and "SIGNER" for Representatives
                "beneficiary": true, // Mandatory - Use true for UBOs and false for SIGNERS
                "percentageOfShares": 51, // Mandatory - Percentage of ownership from 0-100. Only applicable to UBOs (SHAREHOLDER)
                "representingRange": {
                    "startDate": "2018-02-27" // Mandatory - YYYY-MM-DD
                }
            }
            ,
            {
                "idNumber": `${createdIdNumberOfPrivatePerson}`, // Mandatory - Private Person - ID number
                "idCountryCode": "US", // Mandatory - Private Person - ID country code
                "relationTypeCode": "REPRESENTATIVE", // Mandatory - Use "SHAREHOLDER" for UBOs and "REPRESENTATIVE" for Signers
                "statusCode": "ACTIVE", // Mandatory - Standard Value
                "role": "SIGNER", // Mandatory - Use "SIGNER" for Representatives
                "beneficiary": false, // Mandatory - Use false for SIGNERS
                "representingRange": {
                    "startDate": "2018-02-27" // Mandatory - YYYY-MM-DD
                }
            }
        ],
        ...overrides
    };
};