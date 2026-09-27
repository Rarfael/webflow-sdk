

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


describe('AssetEntity', async () => {

  // Per-test live pacing. Delay is read from sdk-test-control.json's
  // `test.live.delayMs`; only sleeps when WEBFLOW_TEST_LIVE=TRUE.
  afterEach(liveDelay('WEBFLOW_TEST_LIVE'))

  test('instance', async () => {
    const testsdk = WebflowSDK.test()
    const ent = testsdk.Asset()
    assert(null != ent)
  })


  test('basic', async (t) => {

    const live = 'TRUE' === process.env.WEBFLOW_TEST_LIVE
    for (const op of ['create', 'list', 'update', 'load', 'remove']) {
      if (!live && maybeSkipControl(t, 'entityOp', 'asset.' + op, live)) return
    }

    
    const setup = basicSetup()
    if (setup.live) {
      return runLiveEntity(setup, {"active":true,"alias":{"field":{}},"fields":{"CacheControl":{"a":true,"h":"Cache Control","n":"CacheControl","r":false,"t":"`$STRING`","key$":"CacheControl","index$":0},"Policy":{"a":true,"h":"Policy","n":"Policy","r":false,"t":"`$STRING`","key$":"Policy","index$":1},"XAmzAlgorithm":{"a":true,"h":"X Amz Algorithm","n":"XAmzAlgorithm","r":false,"t":"`$STRING`","key$":"XAmzAlgorithm","index$":2},"XAmzCredential":{"a":true,"h":"X Amz Credential","n":"XAmzCredential","r":false,"t":"`$STRING`","key$":"XAmzCredential","index$":3},"XAmzDate":{"a":true,"h":"X Amz Date","n":"XAmzDate","r":false,"t":"`$STRING`","key$":"XAmzDate","index$":4},"XAmzSignature":{"a":true,"h":"X Amz Signature","n":"XAmzSignature","r":false,"t":"`$STRING`","key$":"XAmzSignature","index$":5},"acl":{"a":true,"h":"Acl","n":"acl","r":false,"t":"`$STRING`","key$":"acl","index$":6},"altText":{"a":true,"h":"Alt Text","n":"altText","op":{"update":{"req":false,"type":"`$STRING`"}},"r":true,"sh":"The visual description of the asset","t":"`$STRING`","key$":"altText","index$":7},"bucket":{"a":true,"h":"Bucket","n":"bucket","r":false,"t":"`$STRING`","key$":"bucket","index$":8},"contentType":{"a":true,"fo":"mime-type","h":"Content Type","n":"contentType","r":true,"ro":true,"sh":"File format type","t":"`$STRING`","key$":"contentType","index$":9},"contenttype":{"a":true,"fo":"mime-type","h":"Contenttype","n":"contenttype","r":false,"t":"`$STRING`","key$":"contenttype","index$":10},"createdOn":{"a":true,"fo":"date-time","h":"Created On","n":"createdOn","r":true,"ro":true,"sh":"Date the asset metadata was created","t":"`$STRING`","key$":"createdOn","index$":11},"displayName":{"a":true,"h":"Display Name","n":"displayName","op":{"update":{"req":false,"type":"`$STRING`"}},"r":true,"sh":"Display name of the asset","t":"`$STRING`","key$":"displayName","index$":12},"fileHash":{"a":true,"h":"File Hash","n":"fileHash","r":true,"sh":"MD5 hash of the file","t":"`$STRING`","key$":"fileHash","index$":13},"fileName":{"a":true,"h":"File Name","n":"fileName","r":true,"sh":"File name including file extension.","t":"`$STRING`","key$":"fileName","index$":14},"folderId":{"a":true,"fo":"objectid","h":"Folder Id","n":"folderId","r":false,"sh":"The ID of the folder the asset belongs to, or `null` if the asset is at the site root.","t":"`$STRING`","key$":"folderId","index$":15},"hostedUrl":{"a":true,"fo":"uri","h":"Hosted Url","n":"hostedUrl","r":true,"ro":true,"sh":"Link to the asset","t":"`$STRING`","key$":"hostedUrl","index$":16},"id":{"a":true,"fo":"objectid","h":"Id","n":"id","r":true,"ro":true,"sh":"Unique identifier for this asset","t":"`$STRING`","key$":"id","index$":17},"key":{"a":true,"h":"Key","n":"key","r":false,"t":"`$STRING`","key$":"key","index$":18},"lastUpdated":{"a":true,"fo":"date-time","h":"Last Updated","n":"lastUpdated","r":true,"ro":true,"sh":"Date the asset metadata was last updated","t":"`$STRING`","key$":"lastUpdated","index$":19},"originalFileName":{"a":true,"h":"Original File Name","n":"originalFileName","r":true,"ro":true,"sh":"Original file name at the time of upload","t":"`$STRING`","key$":"originalFileName","index$":20},"parentFolder":{"a":true,"h":"Parent Folder","n":"parentFolder","r":false,"sh":"ID of the Asset folder (optional)","t":"`$STRING`","key$":"parentFolder","index$":21},"siteId":{"a":true,"fo":"objectid","h":"Site Id","n":"siteId","r":true,"ro":true,"sh":"Unique identifier for the site that hosts this asset","t":"`$STRING`","key$":"siteId","index$":22},"size":{"a":true,"h":"Size","n":"size","r":true,"ro":true,"sh":"size in bytes","t":"`$INTEGER`","key$":"size","index$":23},"success_action_status":{"a":true,"h":"Success Action Status","n":"success_action_status","r":false,"t":"`$STRING`","key$":"success_action_status","index$":24},"variants":{"a":true,"h":"Variants","n":"variants","r":true,"sh":"A list of [asset variants](https://help.webflow.com/hc/en-us/articles/33961378697107-Responsive-images) created by Webflow to serve your site responsively.","t":"`$ARRAY`","key$":"variants","index$":25}},"id":{"field":"id","name":"id"},"name":"asset","op":{"create":{"input":"data","name":"create","points":[{"a":true,"co":{"id":"POST /sites/{site_id}/assets","source":"openapi3","version":2},"g":{"params":[{"a":true,"ex":"580e63e98c9a982ac9b8b741","k":"param","n":"site_id","or":"site_id","r":true,"t":"`$STRING`","index$":0}]},"k":"http","m":"POST","o":"/sites/{site_id}/assets","q":{"exist":["site_id"]},"r":{},"s":[{"lit":"sites"},{"var":"site_id"},{"lit":"assets"}],"t":{"req":"`reqdata`","res":"`body.uploadDetails`"},"index$":0}],"key$":"create"},"list":{"input":"data","name":"list","points":[{"a":true,"co":{"id":"GET /sites/{site_id}/assets","source":"openapi3","version":2},"g":{"params":[{"a":true,"ex":"580e63e98c9a982ac9b8b741","k":"param","n":"site_id","or":"site_id","r":true,"t":"`$STRING`","index$":0}],"query":[{"a":true,"k":"query","n":"folder_id","or":"folder_id","r":false,"t":"`$STRING`","index$":0},{"a":true,"ex":100,"k":"query","n":"limit","or":"limit","r":false,"t":"`$INTEGER`","index$":1},{"a":true,"ex":"65427cf400e02b306eaa04a0","k":"query","n":"locale_id","or":"locale_id","r":false,"t":"`$STRING`","index$":2},{"a":true,"ex":0,"k":"query","n":"offset","or":"offset","r":false,"t":"`$INTEGER`","index$":3}]},"k":"http","m":"GET","o":"/sites/{site_id}/assets","q":{"exist":["folder_id","limit","locale_id","offset","site_id"]},"r":{},"s":[{"lit":"sites"},{"var":"site_id"},{"lit":"assets"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"list"},"load":{"input":"data","name":"load","points":[{"a":true,"co":{"id":"GET /assets/{asset_id}","source":"openapi3","version":2},"g":{"params":[{"a":true,"ex":"580e63fc8c9a982ac9b8b745","k":"param","n":"id","or":"asset_id","r":true,"t":"`$STRING`","index$":0}],"query":[{"a":true,"ex":"65427cf400e02b306eaa04a0","k":"query","n":"locale_id","or":"locale_id","r":false,"t":"`$STRING`","index$":0}]},"k":"http","m":"GET","o":"/assets/{asset_id}","q":{"exist":["id","locale_id"]},"r":{"param":{"asset_id":"id"}},"s":[{"lit":"assets"},{"var":"id"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"load"},"remove":{"input":"data","name":"remove","points":[{"a":true,"co":{"id":"DELETE /assets/{asset_id}","source":"openapi3","version":2},"g":{"params":[{"a":true,"ex":"580e63fc8c9a982ac9b8b745","k":"param","n":"id","or":"asset_id","r":true,"t":"`$STRING`","index$":0}]},"k":"http","m":"DELETE","o":"/assets/{asset_id}","q":{"exist":["id"]},"r":{"param":{"asset_id":"id"}},"s":[{"lit":"assets"},{"var":"id"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"remove"},"update":{"input":"data","name":"update","points":[{"a":true,"co":{"id":"PATCH /assets/{asset_id}","source":"openapi3","version":2},"g":{"params":[{"a":true,"ex":"580e63fc8c9a982ac9b8b745","k":"param","n":"id","or":"asset_id","r":true,"t":"`$STRING`","index$":0}],"query":[{"a":true,"ex":"65427cf400e02b306eaa04a0","k":"query","n":"locale_id","or":"locale_id","r":false,"t":"`$STRING`","index$":0}]},"k":"http","m":"PATCH","o":"/assets/{asset_id}","q":{"exist":["id","locale_id"]},"r":{"param":{"asset_id":"id"}},"s":[{"lit":"assets"},{"var":"id"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"update"}},"relations":{"ancestors":[["$.main.kit.entity.site"]]},"key$":"asset","name__orig":"asset","Name":"Asset","name_":"asset","name-":"asset","NAME":"ASSET","index$":1}, {"active":true,"entity":"asset","key$":"BasicAssetFlow","kind":"basic","name":"BasicAssetFlow","param":{},"step":[{"a":true,"d":{},"i":{"ref":"asset_ref01"},"m":{"site_id":"site01"},"o":"create","s":[],"v":[],"index$":0},{"a":true,"d":{},"i":{},"m":{"site_id":"site01"},"o":"list","s":[],"v":[{"apply":"ItemExists","def":{"ref":"asset_ref01"}}],"index$":1},{"a":true,"d":{},"i":{"ref":"asset_ref01","srcdatavar":"asset_ref01_data","suffix":"_up0","textfield":"CacheControl"},"m":{},"o":"update","s":[{"apply":"TextFieldMark","def":{"mark":"Mark01-asset_ref01"}}],"v":[],"index$":2},{"a":true,"d":{},"i":{"ref":"asset_ref01","srcdatavar":"asset_ref01_data","suffix":"_dt0"},"m":{"id":"asset01"},"o":"load","s":[],"v":[{"apply":"TextFieldMark","def":{"mark":"Mark01-asset_ref01"}}],"index$":3},{"a":true,"d":{},"i":{"ref":"asset_ref01","suffix":"_rm0"},"m":{"id":"asset01"},"o":"remove","s":[],"v":[],"index$":4},{"a":true,"d":{},"i":{"suffix":"_rt0"},"m":{"site_id":"site01"},"o":"list","s":[],"v":[{"apply":"ItemNotExists","def":{"ref":"asset_ref01"}}],"index$":5}]}, 'Asset', {"POST /sites/{site_id}/assets":{"protocol":"http","requestBody":{"description":"Information about the asset to create","required":true,"content":{"application/json":{"schema":{"description":"The request to create an asset","required":["fileName","fileHash"],"properties":{"fileName":{"type":"string","example":"file.png","description":"File name including file extension. File names must be less than 100 characters.","key$":"fileName"},"fileHash":{"type":"string","example":"3c7d87c9575702bc3b1e991f4d3c638e","description":"MD5 hash of the file","key$":"fileHash"},"parentFolder":{"type":"string","example":"6436b1ce5281cace05b65aea","description":"ID of the Asset folder (optional)","key$":"parentFolder"}},"index$":1}}}},"parameters":[{"name":"site_id","in":"path","description":"Unique identifier for a Site","example":"580e63e98c9a982ac9b8b741","required":true,"schema":{"type":"string","format":"objectid","default":null},"index$":0}]},"GET /sites/{site_id}/assets":{"protocol":"http","parameters":[{"name":"site_id","in":"path","description":"Unique identifier for a Site","example":"580e63e98c9a982ac9b8b741","required":true,"schema":{"type":"string","format":"objectid","default":null},"index$":0},{"name":"localeId","in":"query","allowEmptyValue":true,"example":"65427cf400e02b306eaa04a0","description":"Unique identifier for a specific Locale.\n\n[Learn more about localization.](/data/v2.0.0/docs/working-with-localization)\n","schema":{"type":"string"},"index$":1},{"in":"query","example":0,"allowEmptyValue":true,"name":"offset","description":"Offset used for pagination if the results have more than limit records","required":false,"schema":{"type":"integer"},"index$":2},{"in":"query","allowEmptyValue":true,"name":"limit","example":100,"description":"Maximum number of records to be returned (max limit: 100)","required":false,"schema":{"type":"integer"},"index$":3},{"name":"folderId","in":"query","allowEmptyValue":true,"description":"Filter assets to those in the specified folder and all descendant folders.\nMust be a 24-character hex ObjectId.\n","required":false,"schema":{"type":"string","format":"objectid"},"index$":4}]},"GET /assets/{asset_id}":{"protocol":"http","parameters":[{"name":"asset_id","in":"path","description":"Unique identifier for an Asset on a site","example":"580e63fc8c9a982ac9b8b745","required":true,"schema":{"type":"string","format":"objectid"},"index$":0},{"name":"localeId","in":"query","allowEmptyValue":true,"example":"65427cf400e02b306eaa04a0","description":"Unique identifier for a specific Locale.\n\n[Learn more about localization.](/data/v2.0.0/docs/working-with-localization)\n","schema":{"type":"string"},"index$":1}]},"DELETE /assets/{asset_id}":{"protocol":"http","parameters":[{"name":"asset_id","in":"path","description":"Unique identifier for an Asset on a site","example":"580e63fc8c9a982ac9b8b745","required":true,"schema":{"type":"string","format":"objectid"},"index$":0}]},"PATCH /assets/{asset_id}":{"protocol":"http","requestBody":{"description":"Information about the asset to update","required":true,"content":{"application/json":{"schema":{"description":"The request to update an asset","properties":{"displayName":{"type":"string","example":"dog.png","description":"A human readable name for the asset. This value is not localizable.","key$":"displayName"},"altText":{"type":"string","example":"A golden retriever playing with a red ball in the park","description":"Alternate text describing the image","key$":"altText"}},"index$":1}}}},"parameters":[{"name":"asset_id","in":"path","description":"Unique identifier for an Asset on a site","example":"580e63fc8c9a982ac9b8b745","required":true,"schema":{"type":"string","format":"objectid"},"index$":0},{"name":"localeId","in":"query","allowEmptyValue":true,"example":"65427cf400e02b306eaa04a0","description":"Unique identifier for a specific Locale.\n\n[Learn more about localization.](/data/v2.0.0/docs/working-with-localization)\n","schema":{"type":"string"},"index$":1}]}})
    }
    const client = setup.client
    const struct = setup.struct

    const isempty = struct.isempty
    const select = struct.select


    // CREATE
    const asset_ref01_ent = client.Asset()
    let asset_ref01_data = setup.data.new.asset['asset_ref01']
    asset_ref01_data['site_id'] = setup.idmap['site01']

    asset_ref01_data = (await asset_ref01_ent.create(asset_ref01_data)).data()
    assert(null != asset_ref01_data.id)


    // LIST
    const asset_ref01_match: any = {}
    asset_ref01_match['site_id'] = setup.idmap['site01']

    const asset_ref01_list = (await asset_ref01_ent.list(asset_ref01_match)).map((e: any) => e.data())

    assert(!isempty(select(asset_ref01_list, { id: asset_ref01_data.id })))


    // UPDATE
    const asset_ref01_data_up0: any = {}
    asset_ref01_data_up0.id = asset_ref01_data.id

    const asset_ref01_markdef_up0 = { name: 'CacheControl', value: 'Mark01-asset_ref01_' + setup.now }
    ;(asset_ref01_data_up0 as any)[asset_ref01_markdef_up0.name] = asset_ref01_markdef_up0.value

    const asset_ref01_resdata_up0 = (await asset_ref01_ent.update(asset_ref01_data_up0)).data()
    assert(asset_ref01_resdata_up0.id === asset_ref01_data_up0.id)

    assert((asset_ref01_resdata_up0 as any)[asset_ref01_markdef_up0.name] === asset_ref01_markdef_up0.value)


    // LOAD
    const asset_ref01_match_dt0: any = {}
    asset_ref01_match_dt0.id = asset_ref01_data.id
    const asset_ref01_data_dt0 = (await asset_ref01_ent.load(asset_ref01_match_dt0)).data()
    assert(asset_ref01_data_dt0.id === asset_ref01_data.id)


    // REMOVE
    const asset_ref01_match_rm0: any = { id: asset_ref01_data.id }
    await asset_ref01_ent.remove(asset_ref01_match_rm0)
  

    // LIST
    const asset_ref01_match_rt0: any = {}
    asset_ref01_match_rt0['site_id'] = setup.idmap['site01']

    const asset_ref01_list_rt0 = (await asset_ref01_ent.list(asset_ref01_match_rt0)).map((e: any) => e.data())

    assert(isempty(select(asset_ref01_list_rt0, { id: asset_ref01_data.id })))


  })
})



function basicSetup(extra?: any) {
  // TODO: fix test def options
  const options: any = {} // null

  // TODO: needs test utility to resolve path
  const entityDataFile =
    Path.resolve(__dirname, 
      '../../../../.sdk/test/entity/asset/AssetTestData.json')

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
    ['asset01','asset02','asset03','site01','site02','site03'],
    {
      '`$PACK`': ['', {
        '`$KEY`': '`$COPY`',
        '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
      }]
    })

  const env = envOverride({
    'WEBFLOW_TEST_ASSET_ENTID': idmap,
    'WEBFLOW_TEST_LIVE': 'FALSE',
    'WEBFLOW_TEST_EXPLAIN': 'FALSE',
    'WEBFLOW_APIKEY': '',
  })

  idmap = env['WEBFLOW_TEST_ASSET_ENTID']

  const live = 'TRUE' === env.WEBFLOW_TEST_LIVE

  const transport = createLiveTransport()
  if (live) {
    const rawIds = process.env['WEBFLOW_TEST_ASSET_ENTID']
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
  
