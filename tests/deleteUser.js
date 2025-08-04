const { expect } = require('chai');

describe('DELETE Request user', () => {
  it('should return 204 and no content', async function () {
    // URL untuk DELETE user dengan ID 2
    const response = await fetch('https://reqres.in/api/users/2', {
      method: 'DELETE',
            headers : {
                "x-api-key": "reqres-free-v1",
                "Content-Type": "application/json",
            },
    });

    // Pastikan statusnya adalah 204 (No Content)
    expect(response.status).to.equal(204);

    // Body response seharusnya kosong (tidak ada konten)
    const responseAPI = await response.text();
    expect(responseAPI).to.be.empty;
  });
});
