// const fetch = require('node-fetch');
const { expect } = require('chai');

describe('PATCH Request user', () => {
  it('should return 200 and updated job field', async function () {
    const response = await fetch('https://reqres.in/api/users/2', {
      method: 'PATCH',
            headers : {
                "x-api-key": "reqres-free-v1",
                "Content-Type": "application/json",
            },
      body: JSON.stringify({ job: 'zion resident' })
    });

    const responseAPI = await response.json();

    expect(response.status).to.equal(200);
    expect(responseAPI.job).to.include('zion resident');
  });
});
