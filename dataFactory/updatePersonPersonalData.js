export const updatePersonPersonlDetails = (overrides = {}) => {

    const random = Math.random().toString(36).substring(2);
    const givenName = "Rohit" + random;

    const idNumber = Math.floor(1000 + Math.random() * 9000);
    const expectedIdNumber = idNumber;

    return {
        "givenName": `${givenName}`,
        "middleName": "Hero",
        "surname": "Vamsi",
        "identificationNumbers": [
            {
                "idCountryCode": "IN",
                "idNumber": `${expectedIdNumber}`,
                "primary": "true"
            }
        ],
        //   "name": "Dravid",
        "sex": "M",
        "nationality": "in",

        ...overrides,
    };
};