const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const server = require('../server');

let baseUrl;

before(async () => {
  await new Promise((resolve) => server.listen(0, resolve));
  baseUrl = `http://localhost:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve) => server.close(resolve));
});

test('responds with the exact HTML the brief specifies', async () => {
  const res = await fetch(baseUrl);
  assert.equal(res.status, 200);
  assert.equal(await res.text(), '<h1>Hello Node!!!!</h1>\n');
});
