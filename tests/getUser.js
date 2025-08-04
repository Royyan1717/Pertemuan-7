const assert = require('assert');
const { expect } = require('chai');

describe("Get List User", function () {
    it('Get user success with id 2', async function () {
        const response = await fetch('https://reqres.in/api/users/2')
        const responseAPI = await response.json();
        // console.log(responseAPI);

        //bawaan node.js
        // assert.strictEqual(response.status, 200);
        // assert.strictEqual(responseAPI.data.id, 2, 'Id should be 2');

        //chai
        // expect(response.status).to.equal(200);
        expect(responseAPI.data.first_name).to.equal("Janet");
    })
})