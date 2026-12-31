const test = require('node:test');
const assert = require('node:assert');
const { evaluateProject } = require('./index.js');

test('evaluateProject returns success status', () => {
  const result = evaluateProject();
  assert.strictEqual(result.status, 'success');
  assert.strictEqual(typeof result.timestamp, 'string');
});
