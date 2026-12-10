const random = Math.random().toString(36).substring(2);
export const givenName = "Rohit" + random;

const idNumber = Math.floor(1000 + Math.random() * 9000);
const expectedIdNumber = idNumber;

export const updatePersonPersonlDetails = {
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
    "nationality": "in"
}