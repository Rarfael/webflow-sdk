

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


describe('AssetFolderEntity', async () => {

  // Per-test live pacing. Delay is read from sdk-test-control.json's
  // `test.live.delayMs`; only sleeps when WEBFLOW_TEST_LIVE=TRUE.
  afterEach(liveDelay('WEBFLOW_TEST_LIVE'))

  test('instance', async () => {
    const testsdk = WebflowSDK.test()
    const ent = testsdk.AssetFolder()
    assert(null != ent)
  })


  test('basic', async (t) => {

    const live = 'TRUE' === process.env.WEBFLOW_TEST_LIVE
    for (const op of ['create', 'list', 'load']) {
      if (!live && maybeSkipControl(t, 'entityOp', 'asset_folder.' + op, live)) return
    }

    
    const setup = basicSetup()
    if (setup.live) {
      return runLiveEntity(setup, {"active":true,"alias":{"field":{}},"fields":{"assets":{"a":true,"h":"Assets","n":"assets","r":false,"sh":"Array of Asset instances in the folder","t":"`$ARRAY`","key$":"assets","index$":0},"createdOn":{"a":true,"fo":"date-time","h":"Created On","n":"createdOn","r":false,"sh":"Date that the Asset Folder was created on","t":"`$STRING`","key$":"createdOn","index$":1},"displayName":{"a":true,"h":"Display Name","n":"displayName","op":{"create":{"req":true,"type":"`$STRING`"}},"r":false,"sh":"User visible name for the Asset Folder","t":"`$STRING`","key$":"displayName","index$":2},"id":{"a":true,"fo":"objectid","h":"Id","n":"id","r":false,"sh":"Unique identifier for the Asset Folder","t":"`$STRING`","key$":"id","index$":3},"lastUpdated":{"a":true,"fo":"date-time","h":"Last Updated","n":"lastUpdated","r":false,"sh":"Date that the Asset Folder was last updated on","t":"`$STRING`","key$":"lastUpdated","index$":4},"parentFolder":{"a":true,"h":"Parent Folder","n":"parentFolder","r":false,"sh":"Pointer to parent Asset Folder (or null if root)","t":"`$STRING`","key$":"parentFolder","index$":5},"siteId":{"a":true,"fo":"objectid","h":"Site Id","n":"siteId","r":false,"sh":"The unique ID of the site the Asset Folder belongs to","t":"`$STRING`","key$":"siteId","index$":6}},"id":{"field":"id","name":"id"},"name":"asset_folder","op":{"create":{"input":"data","name":"create","points":[{"a":true,"co":{"id":"POST /sites/{site_id}/asset_folders","source":"openapi3","version":2},"g":{"params":[{"a":true,"ex":"580e63e98c9a982ac9b8b741","k":"param","n":"site_id","or":"site_id","r":true,"t":"`$STRING`","index$":0}]},"k":"http","m":"POST","o":"/sites/{site_id}/asset_folders","q":{"exist":["site_id"]},"r":{},"s":[{"lit":"sites"},{"var":"site_id"},{"lit":"asset_folders"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"create"},"list":{"input":"data","name":"list","points":[{"a":true,"co":{"id":"GET /sites/{site_id}/asset_folders","source":"openapi3","version":2},"g":{"params":[{"a":true,"ex":"580e63e98c9a982ac9b8b741","k":"param","n":"site_id","or":"site_id","r":true,"t":"`$STRING`","index$":0}]},"k":"http","m":"GET","o":"/sites/{site_id}/asset_folders","q":{"exist":["site_id"]},"r":{},"s":[{"lit":"sites"},{"var":"site_id"},{"lit":"asset_folders"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"list"},"load":{"input":"data","name":"load","points":[{"a":true,"co":{"id":"GET /asset_folders/{asset_folder_id}","source":"openapi3","version":2},"g":{"params":[{"a":true,"ex":"6390c49774a71f0e3c1a08ee","k":"param","n":"id","or":"asset_folder_id","r":true,"t":"`$STRING`","index$":0}]},"k":"http","m":"GET","o":"/asset_folders/{asset_folder_id}","q":{"exist":["id"]},"r":{"param":{"asset_folder_id":"id"}},"s":[{"lit":"asset_folders"},{"var":"id"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"load"}},"relations":{"ancestors":[["$.main.kit.entity.site"]]},"key$":"asset_folder","name__orig":"asset_folder","Name":"AssetFolder","name_":"asset_folder","name-":"asset-folder","NAME":"ASSET_FOLDER","index$":2}, {"active":true,"entity":"asset_folder","key$":"BasicAssetFolderFlow","kind":"basic","name":"BasicAssetFolderFlow","param":{},"step":[{"a":true,"d":{},"i":{"ref":"asset_folder_ref01"},"m":{"site_id":"site01"},"o":"create","s":[],"v":[],"index$":0},{"a":true,"d":{},"i":{},"m":{"site_id":"site01"},"o":"list","s":[],"v":[{"apply":"ItemExists","def":{"ref":"asset_folder_ref01"}}],"index$":1},{"a":true,"d":{},"i":{"ref":"asset_folder_ref01","srcdatavar":"asset_folder_ref01_data","suffix":"_dt0"},"m":{"id":"asset_folder01"},"o":"load","s":[],"v":[{"apply":"TextFieldMark","def":{"mark":"Mark01-asset_folder_ref01"}}],"index$":2}]}, 'AssetFolder', {"POST /sites/{site_id}/asset_folders":{"protocol":"http","requestBody":{"required":true,"content":{"application/json":{"schema":{"required":["displayName"],"properties":{"displayName":{"type":"string","example":"my asset folder","description":"A human readable name for the Asset Folder","key$":"displayName"},"parentFolder":{"type":"string","example":"6390c49774a71f99f21a08eb","default":null,"description":"An (optional) pointer to a parent Asset Folder (or null for root)","key$":"parentFolder"}},"index$":1}}}},"parameters":[{"name":"site_id","in":"path","description":"Unique identifier for a Site","example":"580e63e98c9a982ac9b8b741","required":true,"schema":{"type":"string","format":"objectid","default":null},"index$":0}]},"GET /sites/{site_id}/asset_folders":{"protocol":"http","parameters":[{"name":"site_id","in":"path","description":"Unique identifier for a Site","example":"580e63e98c9a982ac9b8b741","required":true,"schema":{"type":"string","format":"objectid","default":null},"index$":0}]},"GET /asset_folders/{asset_folder_id}":{"protocol":"http","parameters":[{"name":"asset_folder_id","in":"path","description":"Unique identifier for an Asset Folder","example":"6390c49774a71f0e3c1a08ee","required":true,"schema":{"type":"string","format":"objectid"},"index$":0}]}})
    }
    const client = setup.client
    const struct = setup.struct

    const isempty = struct.isempty
    const select = struct.select


    // CREATE
    const asset_folder_ref01_ent = client.AssetFolder()
    let asset_folder_ref01_data = setup.data.new.asset_folder['asset_folder_ref01']
    asset_folder_ref01_data['site_id'] = setup.idmap['site01']

    asset_folder_ref01_data = (await asset_folder_ref01_ent.create(asset_folder_ref01_data)).data()
    assert(null != asset_folder_ref01_data.id)


    // LIST
    const asset_folder_ref01_match: any = {}
    asset_folder_ref01_match['site_id'] = setup.idmap['site01']

    const asset_folder_ref01_list = (await asset_folder_ref01_ent.list(asset_folder_ref01_match)).map((e: any) => e.data())

    assert(!isempty(select(asset_folder_ref01_list, { id: asset_folder_ref01_data.id })))


    // LOAD
    const asset_folder_ref01_match_dt0: any = {}
    asset_folder_ref01_match_dt0.id = asset_folder_ref01_data.id
    const asset_folder_ref01_data_dt0 = (await asset_folder_ref01_ent.load(asset_folder_ref01_match_dt0)).data()
    assert(asset_folder_ref01_data_dt0.id === asset_folder_ref01_data.id)


  })
})



function basicSetup(extra?: any) {
  // TODO: fix test def options
  const options: any = {} // null

  // TODO: needs test utility to resolve path
  const entityDataFile =
    Path.resolve(__dirname, 
      '../../../../.sdk/test/entity/asset_folder/AssetFolderTestData.json')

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
    ['asset_folder01','asset_folder02','asset_folder03','site01','site02','site03'],
    {
      '`$PACK`': ['', {
        '`$KEY`': '`$COPY`',
        '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
      }]
    })

  const env = envOverride({
    'WEBFLOW_TEST_ASSET_FOLDER_ENTID': idmap,
    'WEBFLOW_TEST_LIVE': 'FALSE',
    'WEBFLOW_TEST_EXPLAIN': 'FALSE',
    'WEBFLOW_APIKEY': '',
  })

  idmap = env['WEBFLOW_TEST_ASSET_FOLDER_ENTID']

  const live = 'TRUE' === env.WEBFLOW_TEST_LIVE

  const transport = createLiveTransport()
  if (live) {
    const rawIds = process.env['WEBFLOW_TEST_ASSET_FOLDER_ENTID']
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
  
