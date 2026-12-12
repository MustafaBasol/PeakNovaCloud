import { test } from 'node:test'
import assert from 'node:assert/strict'
import { gaId, readConsent } from '../libs/analytics.js'

test('analytics stays off without a valid measurement ID', () => {
  assert.equal(gaId({}), '')
  assert.equal(gaId({ GA_MEASUREMENT_ID: 'UA-1234-5' }), '')
  assert.equal(gaId({ GA_MEASUREMENT_ID: 'G-ABC123"><script>' }), '')
  assert.equal(gaId({ GA_MEASUREMENT_ID: ' G-ABC123DEF4 ' }), 'G-ABC123DEF4')
})

test('consent is read only from its own cookie', () => {
  assert.equal(readConsent(''), '')
  assert.equal(readConsent('NEXT_LOCALE=tr; analytics-consent=granted'), 'granted')
  assert.equal(readConsent('analytics-consent=denied; a=1'), 'denied')
  assert.equal(readConsent('x-analytics-consent=granted'), '')
})
