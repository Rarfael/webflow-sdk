

import Path from 'node:path'
import * as Fs from 'node:fs'

import { test, describe, afterEach } from 'node:test'
import assert from 'node:assert'
import { createLiveTransport } from '../../live-runner'
import { runLiveEntity } from '../../live-entity'


import { WebflowSDK, BaseFeature, stdutil } from '../../..'

import {
  envOverride,
  liveClientOptions,
  liveDelay,
  loadEnvLocal,
  makeCtrl,
  makeMatch,
  makeReqdata,
  makeStepData,
  makeValid,
  maybeSkipControl,
} from '../../utility'


loadEnvLocal(__dirname + '/../../../.env.local')


describe('SiteActivityEntity', async () => {

  // Per-test live pacing. Delay is read from sdk-test-control.json's
  // `test.live.delayMs`; only sleeps when WEBFLOW_TEST_LIVE=TRUE.
  afterEach(liveDelay('WEBFLOW_TEST_LIVE'))

  test('instance', async () => {
    const testsdk = WebflowSDK.test()
    const ent = testsdk.SiteActivity()
    assert(null != ent)
  })


  test('basic', async (t) => {

    const live = 'TRUE' === process.env.WEBFLOW_TEST_LIVE
    for (const op of ['list']) {
      if (!live && maybeSkipControl(t, 'entityOp', 'site_activity.' + op, live)) return
    }

    
    const setup = basicSetup()
    if (setup.live) {
      return runLiveEntity(setup, {"active":true,"alias":{"field":{}},"fields":{"id":{"a":true,"h":"Id","n":"id","r":false,"t":"`$STRING`","key$":"id","index$":0}},"id":{"field":"id","name":"id"},"name":"site_activity","op":{"list":{"input":"data","name":"list","points":[{"a":true,"co":{"id":"GET /sites/{site_id}/activity_logs","source":"openapi3","version":2},"g":{"params":[{"a":true,"ex":"580e63e98c9a982ac9b8b741","k":"param","n":"id","or":"site_id","r":true,"t":"`$STRING`","index$":0}],"query":[{"a":true,"ex":100,"k":"query","n":"limit","or":"limit","r":false,"t":"`$INTEGER`","index$":0},{"a":true,"ex":0,"k":"query","n":"offset","or":"offset","r":false,"t":"`$INTEGER`","index$":1}]},"k":"http","m":"GET","o":"/sites/{site_id}/activity_logs","q":{"$action":"activity_logs","exist":["id","limit","offset"]},"r":{"param":{"site_id":"id"}},"s":[{"lit":"sites"},{"var":"id"},{"lit":"activity_logs"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"list"}},"relations":{"ancestors":[]},"key$":"site_activity","name__orig":"site_activity","Name":"SiteActivity","name_":"site_activity","name-":"site-activity","NAME":"SITE_ACTIVITY","index$":18}, {"active":true,"entity":"site_activity","key$":"BasicSiteActivityFlow","kind":"basic","name":"BasicSiteActivityFlow","param":{},"step":[{"a":true,"d":{},"i":{},"m":{"site_id":"site01"},"o":"list","s":[],"v":[{"apply":"ItemExists","def":{"ref":"site_activity_ref01"}}],"index$":0}]}, 'SiteActivity', {"GET /sites/{site_id}/activity_logs":{"protocol":"http","parameters":[{"name":"site_id","in":"path","description":"Unique identifier for a Site","example":"580e63e98c9a982ac9b8b741","required":true,"schema":{"type":"string","format":"objectid","default":null},"index$":0},{"in":"query","allowEmptyValue":true,"name":"limit","example":100,"description":"Maximum number of records to be returned (max limit: 100)","required":false,"schema":{"type":"integer"},"index$":1},{"in":"query","example":0,"allowEmptyValue":true,"name":"offset","description":"Offset used for pagination if the results have more than limit records","required":false,"schema":{"type":"integer"},"index$":2}]}})
    }
    const client = setup.client
    const struct = setup.struct

    const isempty = struct.isempty
    const select = struct.select

    let site_activity_ref01_data = Object.values(setup.data.existing.site_activity)[0] as any

    // LIST
    const site_activity_ref01_ent = client.SiteActivity()
    const site_activity_ref01_match: any = {}
    site_activity_ref01_match['site_id'] = setup.idmap['site01']

    const site_activity_ref01_list = (await site_activity_ref01_ent.list(site_activity_ref01_match)).map((e: any) => e.data())


  })
})



function basicSetup(extra?: any) {
  // TODO: fix test def options
  const options: any = {} // null

  // TODO: needs test utility to resolve path
  const entityDataFile =
    Path.resolve(__dirname, 
      '../../../../.sdk/test/entity/site_activity/SiteActivityTestData.json')

  // TODO: file ready util needed?
  const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8')

  // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
  const entityData = JSON.parse(entityDataSource)

  options.entity = entityData.existing

  let client = WebflowSDK.test(options, extra)
  const struct = client.utility().struct
  const merge = struct.merge
  const transform = struct.transform

  let idmap = transform(
    ['site_activity01','site_activity02','site_activity03','site01'],
    {
      '`$PACK`': ['', {
        '`$KEY`': '`$COPY`',
        '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
      }]
    })

  const env = envOverride({
    'WEBFLOW_TEST_SITE_ACTIVITY_ENTID': idmap,
    'WEBFLOW_TEST_LIVE': 'FALSE',
    'WEBFLOW_TEST_EXPLAIN': 'FALSE',
    'WEBFLOW_APIKEY': '',
  })

  idmap = env['WEBFLOW_TEST_SITE_ACTIVITY_ENTID']

  const live = 'TRUE' === env.WEBFLOW_TEST_LIVE

  const transport = createLiveTransport()
  if (live) {
    const rawIds = process.env['WEBFLOW_TEST_SITE_ACTIVITY_ENTID']
    idmap = rawIds && rawIds.trim() ? JSON.parse(rawIds) : {}
    if (!idmap || Array.isArray(idmap) || typeof idmap !== 'object') {
      throw new Error('Live ENTID must be a JSON object')
    }
    client = new WebflowSDK(merge([
      // FIRST, so the generated fields below win: sdk-test-control.json's
      // test.client.options adds to the live client, it does not redirect it.
      liveClientOptions(),
      {
        apikey: env.WEBFLOW_APIKEY,
      },
      // 'extra || {}', not a bare 'extra': struct.merge returns UNDEFINED when the
      // last entry is undefined, and basicSetup is normally called with no
      // argument at all - so a bare 'extra' silently discarded the apikey
      // and server values above and handed the SDK undefined. Harmless
      // while there was nothing in that object; not harmless now.
      extra || {},
      { system: { fetch: transport.fetch } }
    ]))
  }

  const setup = {
    idmap,
    env,
    options,
    client,
    struct,
    data: entityData,
    explain: 'TRUE' === env.WEBFLOW_TEST_EXPLAIN,
    live,
    transport,
    now: Date.now(),
  }

  return setup
}
  
