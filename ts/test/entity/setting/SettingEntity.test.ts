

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


// AFTER the imports on purpose: TypeScript hoists `import` above any
// statement in the emitted CommonJS, so a loader placed above them would
// run only after every imported module had already been evaluated - and
// anything reading process.env at module scope would miss these values.
loadEnvLocal(__dirname + '/../../../.env.local')


describe('SettingEntity', async () => {

  // Per-test live pacing. Delay is read from sdk-test-control.json's
  // `test.live.delayMs`; only sleeps when WEBFLOW_TEST_LIVE=TRUE.
  afterEach(liveDelay('WEBFLOW_TEST_LIVE'))

  test('instance', async () => {
    const testsdk = WebflowSDK.test()
    const ent = testsdk.Setting()
    assert(null != ent)
  })


  test('basic', async (t) => {

    const live = 'TRUE' === process.env.WEBFLOW_TEST_LIVE
    for (const op of ['load']) {
      if (!live && maybeSkipControl(t, 'entityOp', 'setting.' + op, live)) return
    }

    
    const setup = basicSetup()
    if (setup.live) {
      return runLiveEntity(setup, {"active":true,"alias":{"field":{}},"fields":[{"active":true,"format":"date-time","name":"createdOn","readOnly":true,"req":false,"short":"Date that the Site was created on","type":"`$STRING`","index$":0},{"active":true,"name":"defaultCurrency","req":false,"short":"The three-letter ISO currency code for the Site","type":"`$STRING`","index$":1},{"active":true,"format":"objectid","name":"siteId","readOnly":true,"req":false,"short":"The identifier of the Site","type":"`$STRING`","index$":2}],"name":"setting","op":{"load":{"input":"data","name":"load","points":[{"active":true,"args":{"params":[{"active":true,"example":"580e63e98c9a982ac9b8b741","kind":"param","name":"site_id","orig":"site_id","reqd":true,"type":"`$STRING`","index$":0}]},"contract":{"id":"GET /sites/{site_id}/ecommerce/settings","json":"{\"operationId\":\"ecommerce-settings\",\"parameters\":[{\"description\":\"Unique identifier for a Site\",\"example\":\"580e63e98c9a982ac9b8b741\",\"in\":\"path\",\"name\":\"site_id\",\"required\":true,\"schema\":{\"default\":null,\"format\":\"objectid\",\"type\":\"string\"}}],\"protocol\":\"http\",\"responses\":{\"200\":{\"content\":{\"application/json\":{\"schema\":{\"description\":\"Ecommerce settings for a Webflow Site\",\"properties\":{\"createdOn\":{\"description\":\"Date that the Site was created on\",\"example\":\"2018-10-04T15:21:02.042Z\",\"format\":\"date-time\",\"readOnly\":true,\"type\":\"string\"},\"defaultCurrency\":{\"description\":\"The three-letter ISO currency code for the Site\",\"example\":\"USD\",\"type\":\"string\"},\"siteId\":{\"description\":\"The identifier of the Site\",\"example\":\"5eb0b5583bf24e2d3a488969\",\"format\":\"objectid\",\"readOnly\":true,\"type\":\"string\"}}}}},\"description\":\"Request was successful\"},\"400\":{\"content\":{\"application/json\":{\"example\":{\"code\":\"bad_request\",\"details\":[],\"externalReference\":null,\"message\":\"Bad Request: Request is malformed\"},\"schema\":{\"example\":{\"code\":\"not_authorized\",\"details\":[],\"externalReference\":null,\"message\":\"Request not authorized\"},\"properties\":{\"code\":{\"description\":\"Error code\",\"enum\":[\"analyze_filter_conflict\",\"analyze_input_validation\",\"analyze_unsupported_filter\",\"bad_request\",\"before_historical_floor\",\"collection_not_found\",\"conflict\",\"duplicate_collection\",\"duplicate_user_email\",\"ecommerce_not_enabled\",\"forbidden\",\"forms_require_republish\",\"incompatible_webhook_filter\",\"internal_error\",\"invalid_auth_version\",\"invalid_credentials\",\"invalid_domain\",\"invalid_time_range\",\"invalid_user_email\",\"item_not_found\",\"missing_scopes\",\"no_domains\",\"not_authorized\",\"not_enterprise_plan_site\",\"not_enterprise_plan_workspace\",\"order_not_found\",\"resource_not_found\",\"service_unavailable\",\"time_range_too_wide\",\"too_many_requests\",\"unsupported_version\",\"unsupported_webhook_trigger_type\",\"user_limit_reached\",\"user_not_found\",\"users_not_enabled\",\"validation_error\"],\"example\":\"not_authorized\",\"type\":\"string\"},\"details\":{\"description\":\"Array of errors\",\"example\":[],\"items\":[{\"description\":\"Error message\",\"example\":\"Invalid email address\",\"type\":\"string\"},{\"description\":\"Error message\",\"example\":{\"field\":\"email\",\"message\":\"Invalid email address\"},\"type\":\"object\"}],\"type\":\"array\"},\"externalReference\":{\"description\":\"Link to more information\",\"example\":\"\",\"type\":\"string\"},\"message\":{\"description\":\"Error message\",\"example\":\"Request not authorized\",\"type\":\"string\"}},\"type\":\"object\"}}},\"description\":\"Request body was incorrectly formatted.\"},\"401\":{\"content\":{\"application/json\":{\"example\":{\"code\":\"not_authorized\",\"details\":[],\"externalReference\":null,\"message\":\"Request not authorized\"},\"schema\":{\"example\":{\"code\":\"not_authorized\",\"details\":[],\"externalReference\":null,\"message\":\"Request not authorized\"},\"properties\":{\"code\":{\"description\":\"Error code\",\"enum\":[\"analyze_filter_conflict\",\"analyze_input_validation\",\"analyze_unsupported_filter\",\"bad_request\",\"before_historical_floor\",\"collection_not_found\",\"conflict\",\"duplicate_collection\",\"duplicate_user_email\",\"ecommerce_not_enabled\",\"forbidden\",\"forms_require_republish\",\"incompatible_webhook_filter\",\"internal_error\",\"invalid_auth_version\",\"invalid_credentials\",\"invalid_domain\",\"invalid_time_range\",\"invalid_user_email\",\"item_not_found\",\"missing_scopes\",\"no_domains\",\"not_authorized\",\"not_enterprise_plan_site\",\"not_enterprise_plan_workspace\",\"order_not_found\",\"resource_not_found\",\"service_unavailable\",\"time_range_too_wide\",\"too_many_requests\",\"unsupported_version\",\"unsupported_webhook_trigger_type\",\"user_limit_reached\",\"user_not_found\",\"users_not_enabled\",\"validation_error\"],\"example\":\"not_authorized\",\"type\":\"string\"},\"details\":{\"description\":\"Array of errors\",\"example\":[],\"items\":[{\"description\":\"Error message\",\"example\":\"Invalid email address\",\"type\":\"string\"},{\"description\":\"Error message\",\"example\":{\"field\":\"email\",\"message\":\"Invalid email address\"},\"type\":\"object\"}],\"type\":\"array\"},\"externalReference\":{\"description\":\"Link to more information\",\"example\":\"\",\"type\":\"string\"},\"message\":{\"description\":\"Error message\",\"example\":\"Request not authorized\",\"type\":\"string\"}},\"type\":\"object\"}}},\"description\":\"Provided access token is invalid or does not have access to requested resource\"},\"403\":{\"content\":{\"application/json\":{\"example\":{\"code\":\"missing_scopes\",\"details\":[],\"externalReference\":null,\"message\":\"OAuthForbidden: You are missing the following scopes - components:write\"},\"schema\":{\"example\":{\"code\":\"not_authorized\",\"details\":[],\"externalReference\":null,\"message\":\"Request not authorized\"},\"properties\":{\"code\":{\"description\":\"Error code\",\"enum\":[\"analyze_filter_conflict\",\"analyze_input_validation\",\"analyze_unsupported_filter\",\"bad_request\",\"before_historical_floor\",\"collection_not_found\",\"conflict\",\"duplicate_collection\",\"duplicate_user_email\",\"ecommerce_not_enabled\",\"forbidden\",\"forms_require_republish\",\"incompatible_webhook_filter\",\"internal_error\",\"invalid_auth_version\",\"invalid_credentials\",\"invalid_domain\",\"invalid_time_range\",\"invalid_user_email\",\"item_not_found\",\"missing_scopes\",\"no_domains\",\"not_authorized\",\"not_enterprise_plan_site\",\"not_enterprise_plan_workspace\",\"order_not_found\",\"resource_not_found\",\"service_unavailable\",\"time_range_too_wide\",\"too_many_requests\",\"unsupported_version\",\"unsupported_webhook_trigger_type\",\"user_limit_reached\",\"user_not_found\",\"users_not_enabled\",\"validation_error\"],\"example\":\"not_authorized\",\"type\":\"string\"},\"details\":{\"description\":\"Array of errors\",\"example\":[],\"items\":[{\"description\":\"Error message\",\"example\":\"Invalid email address\",\"type\":\"string\"},{\"description\":\"Error message\",\"example\":{\"field\":\"email\",\"message\":\"Invalid email address\"},\"type\":\"object\"}],\"type\":\"array\"},\"externalReference\":{\"description\":\"Link to more information\",\"example\":\"\",\"type\":\"string\"},\"message\":{\"description\":\"Error message\",\"example\":\"Request not authorized\",\"type\":\"string\"}},\"type\":\"object\"}}},\"description\":\"Provided access token is valid, but is missing the required scopes.\"},\"404\":{\"content\":{\"application/json\":{\"example\":{\"code\":\"resource_not_found\",\"details\":[],\"externalReference\":null,\"message\":\"Requested resource not found: The site cannot be found\"},\"schema\":{\"example\":{\"code\":\"not_authorized\",\"details\":[],\"externalReference\":null,\"message\":\"Request not authorized\"},\"properties\":{\"code\":{\"description\":\"Error code\",\"enum\":[\"analyze_filter_conflict\",\"analyze_input_validation\",\"analyze_unsupported_filter\",\"bad_request\",\"before_historical_floor\",\"collection_not_found\",\"conflict\",\"duplicate_collection\",\"duplicate_user_email\",\"ecommerce_not_enabled\",\"forbidden\",\"forms_require_republish\",\"incompatible_webhook_filter\",\"internal_error\",\"invalid_auth_version\",\"invalid_credentials\",\"invalid_domain\",\"invalid_time_range\",\"invalid_user_email\",\"item_not_found\",\"missing_scopes\",\"no_domains\",\"not_authorized\",\"not_enterprise_plan_site\",\"not_enterprise_plan_workspace\",\"order_not_found\",\"resource_not_found\",\"service_unavailable\",\"time_range_too_wide\",\"too_many_requests\",\"unsupported_version\",\"unsupported_webhook_trigger_type\",\"user_limit_reached\",\"user_not_found\",\"users_not_enabled\",\"validation_error\"],\"example\":\"not_authorized\",\"type\":\"string\"},\"details\":{\"description\":\"Array of errors\",\"example\":[],\"items\":[{\"description\":\"Error message\",\"example\":\"Invalid email address\",\"type\":\"string\"},{\"description\":\"Error message\",\"example\":{\"field\":\"email\",\"message\":\"Invalid email address\"},\"type\":\"object\"}],\"type\":\"array\"},\"externalReference\":{\"description\":\"Link to more information\",\"example\":\"\",\"type\":\"string\"},\"message\":{\"description\":\"Error message\",\"example\":\"Request not authorized\",\"type\":\"string\"}},\"type\":\"object\"}}},\"description\":\"Requested resource not found\"},\"409\":{\"content\":{\"application/json\":{\"example\":{\"code\":\"ecommerce_not_enabled\",\"details\":[],\"externalReference\":null,\"message\":\"Ecommerce is not yet initialized\"},\"schema\":{\"example\":{\"code\":\"not_authorized\",\"details\":[],\"externalReference\":null,\"message\":\"Request not authorized\"},\"properties\":{\"code\":{\"description\":\"Error code\",\"enum\":[\"analyze_filter_conflict\",\"analyze_input_validation\",\"analyze_unsupported_filter\",\"bad_request\",\"before_historical_floor\",\"collection_not_found\",\"conflict\",\"duplicate_collection\",\"duplicate_user_email\",\"ecommerce_not_enabled\",\"forbidden\",\"forms_require_republish\",\"incompatible_webhook_filter\",\"internal_error\",\"invalid_auth_version\",\"invalid_credentials\",\"invalid_domain\",\"invalid_time_range\",\"invalid_user_email\",\"item_not_found\",\"missing_scopes\",\"no_domains\",\"not_authorized\",\"not_enterprise_plan_site\",\"not_enterprise_plan_workspace\",\"order_not_found\",\"resource_not_found\",\"service_unavailable\",\"time_range_too_wide\",\"too_many_requests\",\"unsupported_version\",\"unsupported_webhook_trigger_type\",\"user_limit_reached\",\"user_not_found\",\"users_not_enabled\",\"validation_error\"],\"example\":\"not_authorized\",\"type\":\"string\"},\"details\":{\"description\":\"Array of errors\",\"example\":[],\"items\":[{\"description\":\"Error message\",\"example\":\"Invalid email address\",\"type\":\"string\"},{\"description\":\"Error message\",\"example\":{\"field\":\"email\",\"message\":\"Invalid email address\"},\"type\":\"object\"}],\"type\":\"array\"},\"externalReference\":{\"description\":\"Link to more information\",\"example\":\"\",\"type\":\"string\"},\"message\":{\"description\":\"Error message\",\"example\":\"Request not authorized\",\"type\":\"string\"}},\"type\":\"object\"}}},\"description\":\"The site does not have ecommerce enabled.\"},\"429\":{\"content\":{\"application/json\":{\"example\":{\"code\":\"too_many_requests\",\"details\":[],\"externalReference\":null,\"message\":\"Too many requests\"},\"schema\":{\"example\":{\"code\":\"not_authorized\",\"details\":[],\"externalReference\":null,\"message\":\"Request not authorized\"},\"properties\":{\"code\":{\"description\":\"Error code\",\"enum\":[\"analyze_filter_conflict\",\"analyze_input_validation\",\"analyze_unsupported_filter\",\"bad_request\",\"before_historical_floor\",\"collection_not_found\",\"conflict\",\"duplicate_collection\",\"duplicate_user_email\",\"ecommerce_not_enabled\",\"forbidden\",\"forms_require_republish\",\"incompatible_webhook_filter\",\"internal_error\",\"invalid_auth_version\",\"invalid_credentials\",\"invalid_domain\",\"invalid_time_range\",\"invalid_user_email\",\"item_not_found\",\"missing_scopes\",\"no_domains\",\"not_authorized\",\"not_enterprise_plan_site\",\"not_enterprise_plan_workspace\",\"order_not_found\",\"resource_not_found\",\"service_unavailable\",\"time_range_too_wide\",\"too_many_requests\",\"unsupported_version\",\"unsupported_webhook_trigger_type\",\"user_limit_reached\",\"user_not_found\",\"users_not_enabled\",\"validation_error\"],\"example\":\"not_authorized\",\"type\":\"string\"},\"details\":{\"description\":\"Array of errors\",\"example\":[],\"items\":[{\"description\":\"Error message\",\"example\":\"Invalid email address\",\"type\":\"string\"},{\"description\":\"Error message\",\"example\":{\"field\":\"email\",\"message\":\"Invalid email address\"},\"type\":\"object\"}],\"type\":\"array\"},\"externalReference\":{\"description\":\"Link to more information\",\"example\":\"\",\"type\":\"string\"},\"message\":{\"description\":\"Error message\",\"example\":\"Request not authorized\",\"type\":\"string\"}},\"type\":\"object\"}}},\"description\":\"The rate limit of the provided access_token has been reached. Please have your application respect the X-RateLimit-Remaining header we include on API responses.\",\"headers\":{\"X-RateLimit-Limit\":{\"description\":\"Contains your current overall rate limit per minute\",\"schema\":{\"type\":\"number\"}},\"X-RateLimit-Remaining\":{\"description\":\"Contains the number of available requests remaining in the current minute\",\"schema\":{\"type\":\"number\"}}}},\"500\":{\"content\":{\"application/json\":{\"example\":{\"code\":\"internal_error\",\"details\":[],\"externalReference\":null,\"message\":\"An Internal Error occurred\"},\"schema\":{\"example\":{\"code\":\"not_authorized\",\"details\":[],\"externalReference\":null,\"message\":\"Request not authorized\"},\"properties\":{\"code\":{\"description\":\"Error code\",\"enum\":[\"analyze_filter_conflict\",\"analyze_input_validation\",\"analyze_unsupported_filter\",\"bad_request\",\"before_historical_floor\",\"collection_not_found\",\"conflict\",\"duplicate_collection\",\"duplicate_user_email\",\"ecommerce_not_enabled\",\"forbidden\",\"forms_require_republish\",\"incompatible_webhook_filter\",\"internal_error\",\"invalid_auth_version\",\"invalid_credentials\",\"invalid_domain\",\"invalid_time_range\",\"invalid_user_email\",\"item_not_found\",\"missing_scopes\",\"no_domains\",\"not_authorized\",\"not_enterprise_plan_site\",\"not_enterprise_plan_workspace\",\"order_not_found\",\"resource_not_found\",\"service_unavailable\",\"time_range_too_wide\",\"too_many_requests\",\"unsupported_version\",\"unsupported_webhook_trigger_type\",\"user_limit_reached\",\"user_not_found\",\"users_not_enabled\",\"validation_error\"],\"example\":\"not_authorized\",\"type\":\"string\"},\"details\":{\"description\":\"Array of errors\",\"example\":[],\"items\":[{\"description\":\"Error message\",\"example\":\"Invalid email address\",\"type\":\"string\"},{\"description\":\"Error message\",\"example\":{\"field\":\"email\",\"message\":\"Invalid email address\"},\"type\":\"object\"}],\"type\":\"array\"},\"externalReference\":{\"description\":\"Link to more information\",\"example\":\"\",\"type\":\"string\"},\"message\":{\"description\":\"Error message\",\"example\":\"Request not authorized\",\"type\":\"string\"}},\"type\":\"object\"}}},\"description\":\"We had a problem with our server. Try again later.\"}},\"security\":[{\"OAuth2\":[\"ecommerce:read\"]}],\"securitySchemes\":{\"ApiKey\":{\"scheme\":\"bearer\",\"type\":\"http\"},\"OAuth2\":{\"flows\":{\"authorizationCode\":{\"authorizationUrl\":\"https://webflow.com/oauth/authorize\",\"scopes\":{\"assets:read\":\"read assets on the site\",\"assets:write\":\"write assets on a site\",\"authorized_user:read\":\"read details about the authorized user\",\"cms:read\":\"read collections and items for a site\",\"cms:write\":\"write to collections and items for a site\",\"comments:read\":\"read comments on the site\",\"comments:write\":\"write comments on the site\",\"components:read\":\"read component data\",\"components:write\":\"write component data\",\"custom_code:read\":\"read custom code on the site\",\"custom_code:write\":\"modify custom code on the site\",\"ecommerce:read\":\"read ecommerce data\",\"ecommerce:write\":\"edit ecommerce data\",\"forms:read\":\"read form data\",\"forms:write\":\"write form data\",\"pages:read\":\"read pages on the site\",\"pages:write\":\"write to pages on the site\",\"site_activity:read\":\"read site activity logs\",\"site_config:read\":\"read site configuration data\",\"site_config:write\":\"write site configuration data\",\"sites:read\":\"read sites on the site\",\"sites:write\":\"modify pages on the site\",\"users:read\":\"read users on the site\",\"users:write\":\"modify users on the site\",\"workspace:read\":\"read workspace resource data\",\"workspace:write\":\"write workspace resource data\"},\"tokenUrl\":\"https://api.webflow.com/oauth/token\"}},\"type\":\"oauth2\"}},\"securitySource\":\"operation\"}","source":"openapi3","version":1},"kind":"http","method":"GET","orig":"/sites/{site_id}/ecommerce/settings","segments":[{"lit":"sites"},{"var":"site_id"},{"lit":"ecommerce"},{"lit":"settings"}],"select":{"exist":["site_id"]},"transform":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"load"}},"relations":{"ancestors":[["site"]]},"key$":"setting","name__orig":"setting","Name":"Setting","name_":"setting","name-":"setting","NAME":"SETTING","index$":16}, {"active":true,"entity":"setting","key$":"BasicSettingFlow","kind":"basic","name":"BasicSettingFlow","param":{},"step":[{"active":true,"data":{},"input":{"ref":"setting_ref01","srcdatavar":"setting_ref01_data","suffix":"_dt0"},"match":{"id":"setting01"},"op":"load","spec":[],"valid":[{"apply":"TextFieldMark","def":{"mark":"Mark01-setting_ref01"}}],"index$":0}]}, 'Setting')
    }
    const client = setup.client
    const struct = setup.struct

    const isempty = struct.isempty
    const select = struct.select

    let setting_ref01_data = Object.values(setup.data.existing.setting)[0] as any

    // LOAD: skipped — no entity id field and load requires path params.
    // Entity-var is declared here so later flow steps still compile.
    const setting_ref01_ent = client.Setting()


  })
})



function basicSetup(extra?: any) {
  // TODO: fix test def options
  const options: any = {} // null

  // TODO: needs test utility to resolve path
  const entityDataFile =
    Path.resolve(__dirname, 
      '../../../../.sdk/test/entity/setting/SettingTestData.json')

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
    ['setting01','setting02','setting03','site01','site02','site03'],
    {
      '`$PACK`': ['', {
        '`$KEY`': '`$COPY`',
        '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
      }]
    })

  const env = envOverride({
    'WEBFLOW_TEST_SETTING_ENTID': idmap,
    'WEBFLOW_TEST_LIVE': 'FALSE',
    'WEBFLOW_TEST_EXPLAIN': 'FALSE',
    'WEBFLOW_APIKEY': '',
  })

  idmap = env['WEBFLOW_TEST_SETTING_ENTID']

  const live = 'TRUE' === env.WEBFLOW_TEST_LIVE

  const transport = createLiveTransport()
  if (live) {
    const rawIds = process.env['WEBFLOW_TEST_SETTING_ENTID']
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
  
