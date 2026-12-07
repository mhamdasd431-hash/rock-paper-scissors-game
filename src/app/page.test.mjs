import test from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';

test('project files exist', () => {
  assert.strictEqual(fs.existsSync('./package.json'), true);
});
