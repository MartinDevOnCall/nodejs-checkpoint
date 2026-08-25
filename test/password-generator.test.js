const { test } = require('node:test');
const assert = require('node:assert/strict');
const { generateRandomPassword } = require('../password-generator');

test('generates a 12-character password with numbers, letters, and symbols', () => {
  const password = generateRandomPassword();
  assert.equal(password.length, 12);
  assert.match(password, /[0-9]/);
  assert.match(password, /[A-Z]/);
  assert.match(password, /[a-z]/);
  assert.match(password, /[^A-Za-z0-9]/);
});

test('produces a different password on each call', () => {
  const a = generateRandomPassword();
  const b = generateRandomPassword();
  assert.notEqual(a, b);
});
