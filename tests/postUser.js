const { expect } = require("chai");

describe("Post User", () => {
    it("Create new user", async () => {
        const response = await fetch('https://reqres.in/api/users', {
            method: "POST",
            headers : {
                "x-api-key": "reqres-free-v1",
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                 name: "Cemong",
                 job: "Quality Assurance",
            })
        })
        const responseAPI = await response.json();
        // console.log(responseAPI);
        expect(response.status).to.equal(201);
        expect(responseAPI.name).to.include("Cemong");
    })
})