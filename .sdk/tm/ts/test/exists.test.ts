
import { test, describe } from 'node:test'
import { equal } from 'node:assert'


import { WebflowSDK } from '..'


describe('exists', async () => {

  test('test-mode', () => {
    const testsdk = WebflowSDK.test()
    equal(testsdk instanceof WebflowSDK, true,
      'WebflowSDK.test() must return a client synchronously')
  })

})
