import test from 'node:test'
import assert from 'node:assert/strict'
import { assertProductionSecrets, secretProblems } from '../libs/secrets.js'

const strong = { PASSWORD: 'k7Vq-9sLw-Zp3Rt-Hx2m', JWT_SECRET: 'e3f1c0a98b7d46f2a5c1d09e8b7a6f5c4d3e2f1a0b9c8d7e' }

test('accepts strong secrets', () => {
  assert.deepEqual(secretProblems(strong), [])
  assert.doesNotThrow(() => assertProductionSecrets(strong))
})

test('rejects missing, short and placeholder secrets', () => {
  assert.equal(secretProblems({}).length, 2)
  assert.equal(secretProblems({ PASSWORD: 'change-me', JWT_SECRET: 'change-me' }).length, 2)
  assert.equal(secretProblems({ ...strong, PASSWORD: 'short1!' }).length, 1)
  assert.equal(secretProblems({ ...strong, JWT_SECRET: 'tooShortSecret' }).length, 1)
  assert.throws(() => assertProductionSecrets({ PASSWORD: 'change-me', JWT_SECRET: strong.JWT_SECRET }), /Refusing to start/)
})
