const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

test('creates welcome.txt and the script can read the content back', () => {
  require('../file-system');
  const filePath = path.join(__dirname, '..', 'welcome.txt');
  const content = fs.readFileSync(filePath, 'utf8');
  assert.equal(content, 'Hello Node\n');
});
