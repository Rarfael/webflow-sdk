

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


describe('WorkspceAuditLogEntity', async () => {

  // Per-test live pacing. Delay is read from sdk-test-control.json's
  // `test.live.delayMs`; only sleeps when WEBFLOW_TEST_LIVE=TRUE.
  afterEach(liveDelay('WEBFLOW_TEST_LIVE'))

  test('instance', async () => {
    const testsdk = WebflowSDK.test()
    const ent = testsdk.WorkspceAuditLog()
    assert(null != ent)
  })


  test('basic', async (t) => {

    const live = 'TRUE' === process.env.WEBFLOW_TEST_LIVE
    for (const op of ['list']) {
      if (!live && maybeSkipControl(t, 'entityOp', 'workspce_audit_log.' + op, live)) return
    }

    
    const setup = basicSetup()
    if (setup.live) {
      return runLiveEntity(setup, {"active":true,"alias":{"field":{}},"fields":{"actor":{"a":true,"h":"Actor","n":"actor","r":false,"t":"`$OBJECT`","key$":"actor","index$":0},"timestamp":{"a":true,"fo":"date-time","h":"Timestamp","n":"timestamp","r":false,"t":"`$STRING`","key$":"timestamp","index$":1},"workspace":{"a":true,"h":"Workspace","n":"workspace","r":false,"t":"`$OBJECT`","key$":"workspace","index$":2}},"name":"workspce_audit_log","op":{"list":{"input":"data","name":"list","points":[{"a":true,"co":{"id":"GET /workspaces/{workspace_id_or_slug}/audit_logs","source":"openapi3","version":2},"g":{"params":[{"a":true,"ex":"hitchhikers-workspace","k":"param","n":"workspace_id_or_slug","or":"workspace_id_or_slug","r":true,"t":"`$STRING`","index$":0}],"query":[{"a":true,"ex":"user_access","k":"query","n":"event_type","or":"event_type","r":false,"t":"`$STRING`","index$":0},{"a":true,"ex":"2025-06-22T16:00:31Z","k":"query","n":"from","or":"from","r":false,"t":"`$STRING`","index$":1},{"a":true,"ex":100,"k":"query","n":"limit","or":"limit","r":false,"t":"`$INTEGER`","index$":2},{"a":true,"ex":0,"k":"query","n":"offset","or":"offset","r":false,"t":"`$INTEGER`","index$":3},{"a":true,"k":"query","n":"sort_order","or":"sort_order","r":false,"t":"`$STRING`","index$":4},{"a":true,"ex":"2025-07-22T16:00:31Z","k":"query","n":"to","or":"to","r":false,"t":"`$STRING`","index$":5}]},"k":"http","m":"GET","o":"/workspaces/{workspace_id_or_slug}/audit_logs","q":{"exist":["event_type","from","limit","offset","sort_order","to","workspace_id_or_slug"]},"r":{},"s":[{"lit":"workspaces"},{"var":"workspace_id_or_slug"},{"lit":"audit_logs"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"list"}},"relations":{"ancestors":[]},"key$":"workspce_audit_log","name__orig":"workspce_audit_log","Name":"WorkspceAuditLog","name_":"workspce_audit_log","name-":"workspce-audit-log","NAME":"WORKSPCE_AUDIT_LOG","index$":20}, {"active":true,"entity":"workspce_audit_log","key$":"BasicWorkspceAuditLogFlow","kind":"basic","name":"BasicWorkspceAuditLogFlow","param":{},"step":[{"a":true,"d":{},"i":{},"m":{"workspace_id_or_slug":"workspace_or_slug01"},"o":"list","s":[],"v":[{"apply":"ItemExists","def":{"ref":"workspce_audit_log_ref01"}}],"index$":0}]}, 'WorkspceAuditLog', {"GET /workspaces/{workspace_id_or_slug}/audit_logs":{"protocol":"http","parameters":[{"name":"workspace_id_or_slug","in":"path","description":"Unique identifier or slug for a Workspace","example":"hitchhikers-workspace","required":true,"schema":{"type":"string","format":"objectid","default":null},"index$":0},{"in":"query","allowEmptyValue":true,"name":"limit","example":100,"description":"Maximum number of records to be returned (max limit: 100)","required":false,"schema":{"type":"integer"},"index$":1},{"in":"query","example":0,"allowEmptyValue":true,"name":"offset","description":"Offset used for pagination if the results have more than limit records","required":false,"schema":{"type":"integer"},"index$":2},{"name":"sortOrder","in":"query","allowEmptyValue":true,"description":"Sorts the results by asc or desc","required":false,"schema":{"type":"string","enum":["asc","desc"]},"index$":3},{"name":"eventType","in":"query","required":false,"allowEmptyValue":true,"description":"The event type to filter by","schema":{"type":"string","enum":["user_access","custom_role","workspace_membership","site_membership","workspace_invitation","workspace_setting"]},"example":"user_access","index$":4},{"name":"from","in":"query","required":false,"allowEmptyValue":true,"description":"The start date to filter by","schema":{"type":"string","format":"date-time"},"example":"2025-06-22T16:00:31Z","index$":5},{"name":"to","in":"query","required":false,"allowEmptyValue":true,"description":"The end date to filter by","schema":{"type":"string","format":"date-time"},"example":"2025-07-22T16:00:31Z","index$":6}]}})
    }
    const client = setup.client
    const struct = setup.struct

    const isempty = struct.isempty
    const select = struct.select

    let workspce_audit_log_ref01_data = Object.values(setup.data.existing.workspce_audit_log)[0] as any

    // LIST
    const workspce_audit_log_ref01_ent = client.WorkspceAuditLog()
    const workspce_audit_log_ref01_match: any = {}
    workspce_audit_log_ref01_match['workspace_id_or_slug'] = setup.idmap['workspace_or_slug01']

    const workspce_audit_log_ref01_list = (await workspce_audit_log_ref01_ent.list(workspce_audit_log_ref01_match)).map((e: any) => e.data())


  })
})



function basicSetup(extra?: any) {
  // TODO: fix test def options
  const options: any = {} // null

  // TODO: needs test utility to resolve path
  const entityDataFile =
    Path.resolve(__dirname, 
      '../../../../.sdk/test/entity/workspce_audit_log/WorkspceAuditLogTestData.json')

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
    ['workspce_audit_log01','workspce_audit_log02','workspce_audit_log03','workspace_or_slug01'],
    {
      '`$PACK`': ['', {
        '`$KEY`': '`$COPY`',
        '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
      }]
    })

  const env = envOverride({
    'WEBFLOW_TEST_WORKSPCE_AUDIT_LOG_ENTID': idmap,
    'WEBFLOW_TEST_LIVE': 'FALSE',
    'WEBFLOW_TEST_EXPLAIN': 'FALSE',
    'WEBFLOW_APIKEY': '',
  })

  idmap = env['WEBFLOW_TEST_WORKSPCE_AUDIT_LOG_ENTID']

  const live = 'TRUE' === env.WEBFLOW_TEST_LIVE

  const transport = createLiveTransport()
  if (live) {
    const rawIds = process.env['WEBFLOW_TEST_WORKSPCE_AUDIT_LOG_ENTID']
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
  
