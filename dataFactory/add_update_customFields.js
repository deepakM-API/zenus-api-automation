export const add_update_customFields = (overrides = {}) => {
return{
"fieldValues": [
     {
      "fieldId": "bOccupation", //standard field for Occupation
      "fieldValue": "131022"  // Occupation SOC  (see list https://docs.zenus.io/docs/occupation-soc-list)
    }
  ],

  ...overrides
}  
}