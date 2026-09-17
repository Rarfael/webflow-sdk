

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
      return runLiveEntity(setup, {"active":true,"alias":{"field":{}},"fields":[{"active":true,"name":"id","req":false,"type":"`$STRING`","index$":0}],"id":{"field":"id","name":"id"},"name":"site_activity","op":{"list":{"input":"data","name":"list","points":[{"active":true,"args":{"params":[{"active":true,"example":"580e63e98c9a982ac9b8b741","kind":"param","name":"id","orig":"site_id","reqd":true,"type":"`$STRING`","index$":0}],"query":[{"active":true,"example":100,"kind":"query","name":"limit","orig":"limit","reqd":false,"type":"`$INTEGER`","index$":0},{"active":true,"example":0,"kind":"query","name":"offset","orig":"offset","reqd":false,"type":"`$INTEGER`","index$":1}]},"contract":{"id":"GET /sites/{site_id}/activity_logs","json":"{\"operationId\":\"get-site-activity-logs\",\"parameters\":[{\"description\":\"Unique identifier for a Site\",\"example\":\"580e63e98c9a982ac9b8b741\",\"in\":\"path\",\"name\":\"site_id\",\"required\":true,\"schema\":{\"default\":null,\"format\":\"objectid\",\"type\":\"string\"}},{\"allowEmptyValue\":true,\"description\":\"Maximum number of records to be returned (max limit: 100)\",\"example\":100,\"in\":\"query\",\"name\":\"limit\",\"required\":false,\"schema\":{\"type\":\"integer\"}},{\"allowEmptyValue\":true,\"description\":\"Offset used for pagination if the results have more than limit records\",\"example\":0,\"in\":\"query\",\"name\":\"offset\",\"required\":false,\"schema\":{\"type\":\"integer\"}}],\"protocol\":\"http\",\"responses\":{\"200\":{\"content\":{\"application/json\":{\"schema\":{\"example\":{\"items\":[{\"actorId\":null,\"actorName\":null,\"actorType\":\"user\",\"createdOn\":\"2023-11-08T23:16:23.496Z\",\"event\":\"cms_collection\",\"id\":\"654c16c7b229e56bcf26872d\",\"lastUpdated\":\"2023-11-08T23:16:23.496Z\",\"newValue\":null,\"payload\":null,\"previousValue\":null,\"resourceId\":\"654c16c7b229e56bcf26870c\",\"resourceName\":\"foo-bar\",\"resourceOperation\":\"CREATED\",\"source\":\"DESIGNER\",\"user\":{\"displayName\":\"John Doe\",\"id\":\"6509cd56e90eec668b009712\"}},{\"actorId\":null,\"actorName\":null,\"actorType\":\"user\",\"createdOn\":\"2026-06-12T00:58:45.429Z\",\"event\":\"page_dom_modified\",\"id\":\"6a2b59c5e2f5e75d3b7e6588\",\"lastUpdated\":\"2026-06-12T00:58:56.186Z\",\"newValue\":null,\"payload\":{\"branchId\":null,\"branchName\":null,\"count\":2,\"pageId\":\"6785866e9dc60263a82cd380\",\"pageTitle\":\"Home\"},\"previousValue\":null,\"resourceId\":null,\"resourceName\":\"Home\",\"resourceOperation\":\"MODIFIED\",\"source\":\"WEBFLOW_AI\",\"user\":{\"displayName\":\"John Doe\",\"id\":\"6509cd56e90eec668b009712\"}}],\"pagination\":{\"limit\":25,\"offset\":0,\"total\":2}},\"properties\":{\"items\":{\"items\":{\"properties\":{\"actorId\":{\"description\":\"Unique identifier of the actor that originated the event. `null` when not available.\",\"nullable\":true,\"type\":\"string\"},\"actorName\":{\"description\":\"Display name of the actor that originated the event. `null` when not available.\",\"nullable\":true,\"type\":\"string\"},\"actorType\":{\"description\":\"The type of actor responsible for the event. `user` for a human who directly triggered or accepted the action, `agent` for a fully autonomous AI agent, `workflow` for a user-created workflow that ran autonomously, and `rule` for an autonomous rule that fired on a trigger. `null` for legacy events.\",\"enum\":[\"user\",\"agent\",\"workflow\",\"rule\"],\"nullable\":true,\"type\":\"string\"},\"createdOn\":{\"format\":\"date-time\",\"type\":\"string\"},\"event\":{\"enum\":[\"styles_modified\",\"site_published\",\"ix2_modified_on_page\",\"page_dom_modified\",\"cms_item\",\"backup_created\",\"page_custom_code_modified\",\"symbols_modified\",\"variable_modified\",\"variables_modified\",\"cms_collection\",\"page_settings_modified\",\"page_settings_custom_code_modified\",\"ix2_modified_on_component\",\"ix2_modified_on_class\",\"site_custom_code_modified\",\"page_duplicated\",\"secondary_locale_page_content_modified\",\"page_renamed\",\"page_created\",\"page_deleted\",\"site_unpublished\",\"backup_restored\",\"locale_added\",\"branch_created\",\"locale_display_name_updated\",\"locale_subdirectory_updated\",\"branch_merged\",\"locale_tag_updated\",\"branch_deleted\",\"locale_enabled\",\"locale_removed\",\"locale_disabled\",\"library_shared\",\"library_unshared\",\"library_installed\",\"library_uninstalled\",\"library_update_shared\",\"library_update_accepted\",\"branch_review_created\",\"branch_review_approved\",\"branch_review_canceled\"],\"type\":\"string\"},\"id\":{\"type\":\"string\"},\"lastUpdated\":{\"format\":\"date-time\",\"type\":\"string\"},\"newValue\":{\"nullable\":true,\"type\":\"string\"},\"payload\":{\"nullable\":true,\"type\":\"object\"},\"previousValue\":{\"nullable\":true,\"type\":\"string\"},\"resourceId\":{\"nullable\":true,\"type\":\"string\"},\"resourceName\":{\"nullable\":true,\"type\":\"string\"},\"resourceOperation\":{\"enum\":[\"CREATED\",\"MODIFIED\",\"PUBLISHED\",\"UNPUBLISHED\",\"DELETED\",\"GROUP_REORDERED\",\"GROUP_CREATED\",\"GROUP_DELETED\",\"REORDERED\"],\"type\":\"string\"},\"source\":{\"description\":\"The system that originated the event. `WEBFLOW_AI` for Webflow AI features, `WEBFLOW_MCP` for an external MCP server or Bridge App, `DESIGNER` for human writes from the Designer, and `SYSTEM` for automated Webflow processes such as backups or migrations. `null` for legacy events recorded before attribution was available.\",\"enum\":[\"WEBFLOW_AI\",\"WEBFLOW_MCP\",\"DESIGNER\",\"SYSTEM\"],\"nullable\":true,\"type\":\"string\"},\"user\":{\"nullable\":true,\"properties\":{\"displayName\":{\"type\":\"string\"},\"id\":{\"type\":\"string\"}},\"type\":\"object\"}},\"type\":\"object\"},\"type\":\"array\"},\"pagination\":{\"description\":\"Pagination object\",\"properties\":{\"limit\":{\"description\":\"The limit used for pagination\",\"example\":100,\"readOnly\":true,\"type\":\"integer\"},\"offset\":{\"description\":\"The offset used for pagination\",\"example\":0,\"readOnly\":true,\"type\":\"integer\"},\"total\":{\"description\":\"The total number of records\",\"example\":100,\"readOnly\":true,\"type\":\"integer\"}},\"required\":[\"limit\",\"offset\",\"total\"],\"type\":\"object\"}},\"type\":\"object\"}}},\"description\":\"A list of site activity logs\"},\"403\":{\"content\":{\"application/json\":{\"schema\":{\"oneOf\":[{\"content\":{\"application/json\":{\"example\":{\"code\":\"missing_scopes\",\"details\":[],\"externalReference\":null,\"message\":\"OAuthForbidden: You are missing the following scopes - components:write\"},\"schema\":{\"example\":{\"code\":\"not_authorized\",\"details\":[],\"externalReference\":null,\"message\":\"Request not authorized\"},\"properties\":{\"code\":{\"description\":\"Error code\",\"enum\":[\"analyze_filter_conflict\",\"analyze_input_validation\",\"analyze_unsupported_filter\",\"bad_request\",\"before_historical_floor\",\"collection_not_found\",\"conflict\",\"duplicate_collection\",\"duplicate_user_email\",\"ecommerce_not_enabled\",\"forbidden\",\"forms_require_republish\",\"incompatible_webhook_filter\",\"internal_error\",\"invalid_auth_version\",\"invalid_credentials\",\"invalid_domain\",\"invalid_time_range\",\"invalid_user_email\",\"item_not_found\",\"missing_scopes\",\"no_domains\",\"not_authorized\",\"not_enterprise_plan_site\",\"not_enterprise_plan_workspace\",\"order_not_found\",\"resource_not_found\",\"service_unavailable\",\"time_range_too_wide\",\"too_many_requests\",\"unsupported_version\",\"unsupported_webhook_trigger_type\",\"user_limit_reached\",\"user_not_found\",\"users_not_enabled\",\"validation_error\"],\"example\":\"not_authorized\",\"type\":\"string\"},\"details\":{\"description\":\"Array of errors\",\"example\":[],\"items\":[{\"description\":\"Error message\",\"example\":\"Invalid email address\",\"type\":\"string\"},{\"description\":\"Error message\",\"example\":{\"field\":\"email\",\"message\":\"Invalid email address\"},\"type\":\"object\"}],\"type\":\"array\"},\"externalReference\":{\"description\":\"Link to more information\",\"example\":\"\",\"type\":\"string\"},\"message\":{\"description\":\"Error message\",\"example\":\"Request not authorized\",\"type\":\"string\"}},\"type\":\"object\"}}},\"description\":\"Provided access token is valid, but is missing the required scopes.\"},{\"content\":{\"application/json\":{\"example\":{\"code\":\"not_enterprise_plan_site\",\"details\":[],\"externalReference\":null,\"message\":\"This site is not associated with an Enterprise plan\"},\"schema\":{\"example\":{\"code\":\"not_authorized\",\"details\":[],\"externalReference\":null,\"message\":\"Request not authorized\"},\"properties\":{\"code\":{\"description\":\"Error code\",\"enum\":[\"analyze_filter_conflict\",\"analyze_input_validation\",\"analyze_unsupported_filter\",\"bad_request\",\"before_historical_floor\",\"collection_not_found\",\"conflict\",\"duplicate_collection\",\"duplicate_user_email\",\"ecommerce_not_enabled\",\"forbidden\",\"forms_require_republish\",\"incompatible_webhook_filter\",\"internal_error\",\"invalid_auth_version\",\"invalid_credentials\",\"invalid_domain\",\"invalid_time_range\",\"invalid_user_email\",\"item_not_found\",\"missing_scopes\",\"no_domains\",\"not_authorized\",\"not_enterprise_plan_site\",\"not_enterprise_plan_workspace\",\"order_not_found\",\"resource_not_found\",\"service_unavailable\",\"time_range_too_wide\",\"too_many_requests\",\"unsupported_version\",\"unsupported_webhook_trigger_type\",\"user_limit_reached\",\"user_not_found\",\"users_not_enabled\",\"validation_error\"],\"example\":\"not_authorized\",\"type\":\"string\"},\"details\":{\"description\":\"Array of errors\",\"example\":[],\"items\":[{\"description\":\"Error message\",\"example\":\"Invalid email address\",\"type\":\"string\"},{\"description\":\"Error message\",\"example\":{\"field\":\"email\",\"message\":\"Invalid email address\"},\"type\":\"object\"}],\"type\":\"array\"},\"externalReference\":{\"description\":\"Link to more information\",\"example\":\"\",\"type\":\"string\"},\"message\":{\"description\":\"Error message\",\"example\":\"Request not authorized\",\"type\":\"string\"}},\"type\":\"object\"}}},\"description\":\"Error response for non-enterprise plan sites.\"}]}}},\"description\":\"Forbidden request\"},\"404\":{\"content\":{\"application/json\":{\"example\":{\"code\":\"resource_not_found\",\"details\":[],\"externalReference\":null,\"message\":\"Requested resource not found: The site cannot be found\"},\"schema\":{\"example\":{\"code\":\"not_authorized\",\"details\":[],\"externalReference\":null,\"message\":\"Request not authorized\"},\"properties\":{\"code\":{\"description\":\"Error code\",\"enum\":[\"analyze_filter_conflict\",\"analyze_input_validation\",\"analyze_unsupported_filter\",\"bad_request\",\"before_historical_floor\",\"collection_not_found\",\"conflict\",\"duplicate_collection\",\"duplicate_user_email\",\"ecommerce_not_enabled\",\"forbidden\",\"forms_require_republish\",\"incompatible_webhook_filter\",\"internal_error\",\"invalid_auth_version\",\"invalid_credentials\",\"invalid_domain\",\"invalid_time_range\",\"invalid_user_email\",\"item_not_found\",\"missing_scopes\",\"no_domains\",\"not_authorized\",\"not_enterprise_plan_site\",\"not_enterprise_plan_workspace\",\"order_not_found\",\"resource_not_found\",\"service_unavailable\",\"time_range_too_wide\",\"too_many_requests\",\"unsupported_version\",\"unsupported_webhook_trigger_type\",\"user_limit_reached\",\"user_not_found\",\"users_not_enabled\",\"validation_error\"],\"example\":\"not_authorized\",\"type\":\"string\"},\"details\":{\"description\":\"Array of errors\",\"example\":[],\"items\":[{\"description\":\"Error message\",\"example\":\"Invalid email address\",\"type\":\"string\"},{\"description\":\"Error message\",\"example\":{\"field\":\"email\",\"message\":\"Invalid email address\"},\"type\":\"object\"}],\"type\":\"array\"},\"externalReference\":{\"description\":\"Link to more information\",\"example\":\"\",\"type\":\"string\"},\"message\":{\"description\":\"Error message\",\"example\":\"Request not authorized\",\"type\":\"string\"}},\"type\":\"object\"}}},\"description\":\"Requested resource not found\"},\"429\":{\"content\":{\"application/json\":{\"example\":{\"code\":\"too_many_requests\",\"details\":[],\"externalReference\":null,\"message\":\"Too many requests\"},\"schema\":{\"example\":{\"code\":\"not_authorized\",\"details\":[],\"externalReference\":null,\"message\":\"Request not authorized\"},\"properties\":{\"code\":{\"description\":\"Error code\",\"enum\":[\"analyze_filter_conflict\",\"analyze_input_validation\",\"analyze_unsupported_filter\",\"bad_request\",\"before_historical_floor\",\"collection_not_found\",\"conflict\",\"duplicate_collection\",\"duplicate_user_email\",\"ecommerce_not_enabled\",\"forbidden\",\"forms_require_republish\",\"incompatible_webhook_filter\",\"internal_error\",\"invalid_auth_version\",\"invalid_credentials\",\"invalid_domain\",\"invalid_time_range\",\"invalid_user_email\",\"item_not_found\",\"missing_scopes\",\"no_domains\",\"not_authorized\",\"not_enterprise_plan_site\",\"not_enterprise_plan_workspace\",\"order_not_found\",\"resource_not_found\",\"service_unavailable\",\"time_range_too_wide\",\"too_many_requests\",\"unsupported_version\",\"unsupported_webhook_trigger_type\",\"user_limit_reached\",\"user_not_found\",\"users_not_enabled\",\"validation_error\"],\"example\":\"not_authorized\",\"type\":\"string\"},\"details\":{\"description\":\"Array of errors\",\"example\":[],\"items\":[{\"description\":\"Error message\",\"example\":\"Invalid email address\",\"type\":\"string\"},{\"description\":\"Error message\",\"example\":{\"field\":\"email\",\"message\":\"Invalid email address\"},\"type\":\"object\"}],\"type\":\"array\"},\"externalReference\":{\"description\":\"Link to more information\",\"example\":\"\",\"type\":\"string\"},\"message\":{\"description\":\"Error message\",\"example\":\"Request not authorized\",\"type\":\"string\"}},\"type\":\"object\"}}},\"description\":\"The rate limit of the provided access_token has been reached. Please have your application respect the X-RateLimit-Remaining header we include on API responses.\",\"headers\":{\"X-RateLimit-Limit\":{\"description\":\"Contains your current overall rate limit per minute\",\"schema\":{\"type\":\"number\"}},\"X-RateLimit-Remaining\":{\"description\":\"Contains the number of available requests remaining in the current minute\",\"schema\":{\"type\":\"number\"}}}},\"500\":{\"content\":{\"application/json\":{\"example\":{\"code\":\"internal_error\",\"details\":[],\"externalReference\":null,\"message\":\"An Internal Error occurred\"},\"schema\":{\"example\":{\"code\":\"not_authorized\",\"details\":[],\"externalReference\":null,\"message\":\"Request not authorized\"},\"properties\":{\"code\":{\"description\":\"Error code\",\"enum\":[\"analyze_filter_conflict\",\"analyze_input_validation\",\"analyze_unsupported_filter\",\"bad_request\",\"before_historical_floor\",\"collection_not_found\",\"conflict\",\"duplicate_collection\",\"duplicate_user_email\",\"ecommerce_not_enabled\",\"forbidden\",\"forms_require_republish\",\"incompatible_webhook_filter\",\"internal_error\",\"invalid_auth_version\",\"invalid_credentials\",\"invalid_domain\",\"invalid_time_range\",\"invalid_user_email\",\"item_not_found\",\"missing_scopes\",\"no_domains\",\"not_authorized\",\"not_enterprise_plan_site\",\"not_enterprise_plan_workspace\",\"order_not_found\",\"resource_not_found\",\"service_unavailable\",\"time_range_too_wide\",\"too_many_requests\",\"unsupported_version\",\"unsupported_webhook_trigger_type\",\"user_limit_reached\",\"user_not_found\",\"users_not_enabled\",\"validation_error\"],\"example\":\"not_authorized\",\"type\":\"string\"},\"details\":{\"description\":\"Array of errors\",\"example\":[],\"items\":[{\"description\":\"Error message\",\"example\":\"Invalid email address\",\"type\":\"string\"},{\"description\":\"Error message\",\"example\":{\"field\":\"email\",\"message\":\"Invalid email address\"},\"type\":\"object\"}],\"type\":\"array\"},\"externalReference\":{\"description\":\"Link to more information\",\"example\":\"\",\"type\":\"string\"},\"message\":{\"description\":\"Error message\",\"example\":\"Request not authorized\",\"type\":\"string\"}},\"type\":\"object\"}}},\"description\":\"We had a problem with our server. Try again later.\"}},\"security\":[{\"OAuth2\":[\"site_activity:read\"]}],\"securitySchemes\":{\"ApiKey\":{\"scheme\":\"bearer\",\"type\":\"http\"},\"OAuth2\":{\"flows\":{\"authorizationCode\":{\"authorizationUrl\":\"https://webflow.com/oauth/authorize\",\"scopes\":{\"assets:read\":\"read assets on the site\",\"assets:write\":\"write assets on a site\",\"authorized_user:read\":\"read details about the authorized user\",\"cms:read\":\"read collections and items for a site\",\"cms:write\":\"write to collections and items for a site\",\"comments:read\":\"read comments on the site\",\"comments:write\":\"write comments on the site\",\"components:read\":\"read component data\",\"components:write\":\"write component data\",\"custom_code:read\":\"read custom code on the site\",\"custom_code:write\":\"modify custom code on the site\",\"ecommerce:read\":\"read ecommerce data\",\"ecommerce:write\":\"edit ecommerce data\",\"forms:read\":\"read form data\",\"forms:write\":\"write form data\",\"pages:read\":\"read pages on the site\",\"pages:write\":\"write to pages on the site\",\"site_activity:read\":\"read site activity logs\",\"site_config:read\":\"read site configuration data\",\"site_config:write\":\"write site configuration data\",\"sites:read\":\"read sites on the site\",\"sites:write\":\"modify pages on the site\",\"users:read\":\"read users on the site\",\"users:write\":\"modify users on the site\",\"workspace:read\":\"read workspace resource data\",\"workspace:write\":\"write workspace resource data\"},\"tokenUrl\":\"https://api.webflow.com/oauth/token\"}},\"type\":\"oauth2\"}},\"securitySource\":\"operation\"}","source":"openapi3","version":1},"kind":"http","method":"GET","orig":"/sites/{site_id}/activity_logs","rename":{"param":{"site_id":"id"}},"segments":[{"lit":"sites"},{"var":"id"},{"lit":"activity_logs"}],"select":{"$action":"activity_logs","exist":["id","limit","offset"]},"transform":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"list"}},"relations":{"ancestors":[]},"key$":"site_activity","name__orig":"site_activity","Name":"SiteActivity","name_":"site_activity","name-":"site-activity","NAME":"SITE_ACTIVITY","index$":18}, {"active":true,"entity":"site_activity","key$":"BasicSiteActivityFlow","kind":"basic","name":"BasicSiteActivityFlow","param":{},"step":[{"active":true,"data":{},"input":{},"match":{"site_id":"site01"},"op":"list","spec":[],"valid":[{"apply":"ItemExists","def":{"ref":"site_activity_ref01"}}],"index$":0}]}, 'SiteActivity')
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
    ['site_activity01','site_activity02','site_activity03'],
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
  
