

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
      return runLiveEntity(setup, {"active":true,"alias":{"field":{}},"fields":[{"active":true,"name":"actor","req":false,"type":"`$OBJECT`","index$":0},{"active":true,"format":"date-time","name":"timestamp","req":false,"type":"`$STRING`","index$":1},{"active":true,"name":"workspace","req":false,"type":"`$OBJECT`","index$":2}],"name":"workspce_audit_log","op":{"list":{"input":"data","name":"list","points":[{"active":true,"args":{"params":[{"active":true,"example":"hitchhikers-workspace","kind":"param","name":"workspace_id_or_slug","orig":"workspace_id_or_slug","reqd":true,"type":"`$STRING`","index$":0}],"query":[{"active":true,"example":"user_access","kind":"query","name":"event_type","orig":"event_type","reqd":false,"type":"`$STRING`","index$":0},{"active":true,"example":"2025-06-22T16:00:31Z","kind":"query","name":"from","orig":"from","reqd":false,"type":"`$STRING`","index$":1},{"active":true,"example":100,"kind":"query","name":"limit","orig":"limit","reqd":false,"type":"`$INTEGER`","index$":2},{"active":true,"example":0,"kind":"query","name":"offset","orig":"offset","reqd":false,"type":"`$INTEGER`","index$":3},{"active":true,"kind":"query","name":"sort_order","orig":"sort_order","reqd":false,"type":"`$STRING`","index$":4},{"active":true,"example":"2025-07-22T16:00:31Z","kind":"query","name":"to","orig":"to","reqd":false,"type":"`$STRING`","index$":5}]},"contract":{"id":"GET /workspaces/{workspace_id_or_slug}/audit_logs","json":"{\"operationId\":\"get-workspace-audit-logs\",\"parameters\":[{\"description\":\"Unique identifier or slug for a Workspace\",\"example\":\"hitchhikers-workspace\",\"in\":\"path\",\"name\":\"workspace_id_or_slug\",\"required\":true,\"schema\":{\"default\":null,\"format\":\"objectid\",\"type\":\"string\"}},{\"allowEmptyValue\":true,\"description\":\"Maximum number of records to be returned (max limit: 100)\",\"example\":100,\"in\":\"query\",\"name\":\"limit\",\"required\":false,\"schema\":{\"type\":\"integer\"}},{\"allowEmptyValue\":true,\"description\":\"Offset used for pagination if the results have more than limit records\",\"example\":0,\"in\":\"query\",\"name\":\"offset\",\"required\":false,\"schema\":{\"type\":\"integer\"}},{\"allowEmptyValue\":true,\"description\":\"Sorts the results by asc or desc\",\"in\":\"query\",\"name\":\"sortOrder\",\"required\":false,\"schema\":{\"enum\":[\"asc\",\"desc\"],\"type\":\"string\"}},{\"allowEmptyValue\":true,\"description\":\"The event type to filter by\",\"example\":\"user_access\",\"in\":\"query\",\"name\":\"eventType\",\"required\":false,\"schema\":{\"enum\":[\"user_access\",\"custom_role\",\"workspace_membership\",\"site_membership\",\"workspace_invitation\",\"workspace_setting\"],\"type\":\"string\"}},{\"allowEmptyValue\":true,\"description\":\"The start date to filter by\",\"example\":\"2025-06-22T16:00:31Z\",\"in\":\"query\",\"name\":\"from\",\"required\":false,\"schema\":{\"format\":\"date-time\",\"type\":\"string\"}},{\"allowEmptyValue\":true,\"description\":\"The end date to filter by\",\"example\":\"2025-07-22T16:00:31Z\",\"in\":\"query\",\"name\":\"to\",\"required\":false,\"schema\":{\"format\":\"date-time\",\"type\":\"string\"}}],\"protocol\":\"http\",\"responses\":{\"200\":{\"content\":{\"application/json\":{\"schema\":{\"example\":{\"items\":[{\"actor\":{\"email\":\"someone@email.com\",\"id\":\"6661ccb359b561c69f29d554\"},\"eventSubType\":\"login\",\"eventType\":\"user_access\",\"payload\":{\"ipAddress\":\"54.165.18.93\",\"location\":\"Ashburn US\",\"method\":\"dashboard\"},\"timestamp\":\"2025-04-29T20:30:06.622Z\",\"workspace\":{\"id\":\"6621ccb459b561c69f29d57c\",\"slug\":\"hitchhikers-workspace\"}},{\"actor\":{\"email\":\"someone@webflow.com\",\"id\":\"60492e55bbddce079561cd7a\"},\"eventSubType\":\"user_added\",\"eventType\":\"workspace_membership\",\"payload\":{\"method\":\"sso\",\"roleName\":\"member\",\"targetUser\":{\"email\":\"someone@webflow.com\",\"id\":\"60492e55bbddce079561cd7a\"},\"userType\":\"member\"},\"timestamp\":\"2025-04-30T20:30:06.622Z\",\"workspace\":{\"id\":\"6621ccb459b561c69f29d57c\",\"slug\":\"hitchhikers-workspace\"}},{\"actor\":{\"email\":\"someone@webflow.com\",\"id\":\"671fe00d185fc8c1ad409d37\"},\"eventSubType\":\"user_added\",\"eventType\":\"site_membership\",\"payload\":{\"granularAccess\":{\"id\":\"67dc519889286123da057175\",\"name\":\"Blogs\",\"restricted\":false,\"type\":\"cms\"},\"method\":\"dashboard\",\"roleName\":\"Edit - Cannot publish\",\"site\":{\"id\":\"67dc519889286123da057175\",\"slug\":\"hitchhikers-site\"},\"targetUser\":{\"email\":\"someone@webflow.com\",\"id\":\"672946bf5d384ea895bb95e2\"},\"userType\":\"member\"},\"timestamp\":\"2025-04-30T00:33:31.793Z\",\"workspace\":{\"id\":\"6621ccb459b561c69f29d57c\",\"slug\":\"hitchhikers-workspace\"}}],\"pagination\":{\"limit\":10,\"offset\":0,\"total\":3}},\"properties\":{\"items\":{\"items\":{\"oneOf\":[{\"properties\":{\"eventSubType\":{\"enum\":[\"login\",\"logout\"],\"type\":\"string\"},\"eventType\":{\"enum\":[\"user_access\"],\"type\":\"string\"},\"payload\":{\"properties\":{\"ipAddress\":{\"description\":\"The captured IP address of the user\",\"type\":\"string\"},\"location\":{\"description\":\"The geolocation based on the logged IP address\",\"type\":\"string\"},\"method\":{\"enum\":[\"dashboard\",\"sso\",\"api\",\"google\"],\"type\":\"string\"}},\"title\":\"User access\",\"type\":\"object\"}},\"title\":\"User Access\",\"type\":\"object\"},{\"properties\":{\"eventSubType\":{\"enum\":[\"role_created\",\"role_updated\",\"role_deleted\"],\"type\":\"string\"},\"eventType\":{\"enum\":[\"custom_role\"],\"type\":\"string\"},\"payload\":{\"properties\":{\"previousRoleName\":{\"description\":\"The previous name of the custom role\",\"type\":\"string\"},\"roleName\":{\"description\":\"The name of the custom role\",\"type\":\"string\"}},\"title\":\"Custom role\",\"type\":\"object\"}},\"title\":\"Custom Role\",\"type\":\"object\"},{\"properties\":{\"eventSubType\":{\"enum\":[\"user_added\",\"user_removed\",\"user_role_updated\"],\"type\":\"string\"},\"eventType\":{\"enum\":[\"workspace_membership\"],\"type\":\"string\"},\"payload\":{\"properties\":{\"method\":{\"enum\":[\"sso\",\"dashboard\",\"admin\",\"access_request\"],\"type\":\"string\"},\"previousRoleName\":{\"description\":\"The previous role that the user had\",\"type\":\"string\"},\"roleName\":{\"description\":\"The name of the role that was assigned to the user\",\"type\":\"string\"},\"targetUser\":{\"properties\":{\"email\":{\"type\":\"string\"},\"id\":{\"type\":\"string\"}},\"type\":\"object\"},\"userType\":{\"enum\":[\"member\",\"guest\",\"reviewer\",\"client\"],\"type\":\"string\"}},\"title\":\"Workspace membership\",\"type\":\"object\"}},\"title\":\"Workspace Membership\",\"type\":\"object\"},{\"properties\":{\"eventSubType\":{\"enum\":[\"user_added\",\"user_removed\",\"user_role_updated\",\"user_granular_access_updated\"],\"type\":\"string\"},\"eventType\":{\"enum\":[\"site_membership\"],\"type\":\"string\"},\"payload\":{\"properties\":{\"granularAccess\":{\"properties\":{\"id\":{\"type\":\"string\"},\"name\":{\"type\":\"string\"},\"restricted\":{\"type\":\"boolean\"},\"type\":{\"enum\":[\"cms\"],\"type\":\"string\"}},\"type\":\"object\"},\"method\":{\"enum\":[\"sso\",\"invite\",\"scim\",\"dashboard\",\"admin\",\"access_request\"],\"type\":\"string\"},\"previousRoleName\":{\"description\":\"The previous role that the user had\",\"type\":\"string\"},\"roleName\":{\"description\":\"The name of the role that was assigned to the user\",\"type\":\"string\"},\"site\":{\"properties\":{\"id\":{\"type\":\"string\"},\"slug\":{\"type\":\"string\"}},\"type\":\"object\"},\"targetUser\":{\"properties\":{\"email\":{\"type\":\"string\"},\"id\":{\"type\":\"string\"}},\"type\":\"object\"},\"userType\":{\"enum\":[\"member\",\"guest\",\"reviewer\",\"client\"],\"type\":\"string\"}},\"title\":\"Site membership\",\"type\":\"object\"}},\"title\":\"Site Membership\",\"type\":\"object\"},{\"properties\":{\"eventSubType\":{\"enum\":[\"invite_sent\",\"invite_accepted\",\"invite_updated\",\"invite_canceled\",\"invite_declined\",\"access_request_accepted\"],\"type\":\"string\"},\"eventType\":{\"enum\":[\"workspace_invitation\"],\"type\":\"string\"},\"payload\":{\"properties\":{\"method\":{\"enum\":[\"sso\",\"dashboard\",\"admin\"],\"type\":\"string\"},\"previousRoleName\":{\"description\":\"The previous role that the user had\",\"type\":\"string\"},\"roleName\":{\"description\":\"The name of the role that was assigned to the user\",\"type\":\"string\"},\"targetUser\":{\"properties\":{\"email\":{\"type\":\"string\"},\"id\":{\"type\":\"string\"}},\"type\":\"object\"},\"targetUsers\":{\"items\":{\"properties\":{\"email\":{\"example\":\"zaphod.beeblebrox@heartofgold.ship\",\"type\":\"string\"},\"id\":{\"example\":\"580e63e98c9a982ac9b8b741\",\"type\":\"string\"}},\"type\":\"object\"},\"type\":\"array\"},\"userType\":{\"enum\":[\"member\",\"guest\",\"reviewer\",\"client\"],\"type\":\"string\"}},\"title\":\"Workspace invitation\",\"type\":\"object\"}},\"title\":\"Workspace Invitation\",\"type\":\"object\"},{\"properties\":{\"eventSubType\":{\"enum\":[\"setting_updated\"],\"type\":\"string\"},\"eventType\":{\"enum\":[\"workspace_setting\"],\"type\":\"string\"},\"payload\":{\"properties\":{\"method\":{\"enum\":[\"dashboard\",\"admin\"],\"type\":\"string\"},\"previousValue\":{\"example\":\"false\",\"type\":\"string\"},\"setting\":{\"enum\":[\"ai_toggle\"],\"type\":\"string\"},\"value\":{\"example\":\"true\",\"type\":\"string\"}},\"title\":\"Setting change\",\"type\":\"object\"}},\"title\":\"Setting Change\",\"type\":\"object\"}],\"properties\":{\"actor\":{\"properties\":{\"email\":{\"type\":\"string\"},\"id\":{\"type\":\"string\"}},\"type\":\"object\"},\"timestamp\":{\"format\":\"date-time\",\"type\":\"string\"},\"workspace\":{\"properties\":{\"id\":{\"type\":\"string\"},\"slug\":{\"type\":\"string\"}},\"type\":\"object\"}},\"type\":\"object\"},\"type\":\"array\"},\"pagination\":{\"description\":\"Pagination object\",\"properties\":{\"limit\":{\"description\":\"The limit used for pagination\",\"example\":100,\"readOnly\":true,\"type\":\"integer\"},\"offset\":{\"description\":\"The offset used for pagination\",\"example\":0,\"readOnly\":true,\"type\":\"integer\"},\"total\":{\"description\":\"The total number of records\",\"example\":100,\"readOnly\":true,\"type\":\"integer\"}},\"required\":[\"limit\",\"offset\",\"total\"],\"type\":\"object\"}},\"type\":\"object\"}}},\"description\":\"A list of workspace audit logs\"},\"401\":{\"content\":{\"application/json\":{\"example\":{\"code\":\"not_authorized\",\"details\":[],\"externalReference\":null,\"message\":\"Request not authorized\"},\"schema\":{\"example\":{\"code\":\"not_authorized\",\"details\":[],\"externalReference\":null,\"message\":\"Request not authorized\"},\"properties\":{\"code\":{\"description\":\"Error code\",\"enum\":[\"analyze_filter_conflict\",\"analyze_input_validation\",\"analyze_unsupported_filter\",\"bad_request\",\"before_historical_floor\",\"collection_not_found\",\"conflict\",\"duplicate_collection\",\"duplicate_user_email\",\"ecommerce_not_enabled\",\"forbidden\",\"forms_require_republish\",\"incompatible_webhook_filter\",\"internal_error\",\"invalid_auth_version\",\"invalid_credentials\",\"invalid_domain\",\"invalid_time_range\",\"invalid_user_email\",\"item_not_found\",\"missing_scopes\",\"no_domains\",\"not_authorized\",\"not_enterprise_plan_site\",\"not_enterprise_plan_workspace\",\"order_not_found\",\"resource_not_found\",\"service_unavailable\",\"time_range_too_wide\",\"too_many_requests\",\"unsupported_version\",\"unsupported_webhook_trigger_type\",\"user_limit_reached\",\"user_not_found\",\"users_not_enabled\",\"validation_error\"],\"example\":\"not_authorized\",\"type\":\"string\"},\"details\":{\"description\":\"Array of errors\",\"example\":[],\"items\":[{\"description\":\"Error message\",\"example\":\"Invalid email address\",\"type\":\"string\"},{\"description\":\"Error message\",\"example\":{\"field\":\"email\",\"message\":\"Invalid email address\"},\"type\":\"object\"}],\"type\":\"array\"},\"externalReference\":{\"description\":\"Link to more information\",\"example\":\"\",\"type\":\"string\"},\"message\":{\"description\":\"Error message\",\"example\":\"Request not authorized\",\"type\":\"string\"}},\"type\":\"object\"}}},\"description\":\"Provided access token is invalid or does not have access to requested resource\"},\"403\":{\"content\":{\"application/json\":{\"example\":{\"code\":\"forbidden\",\"details\":[],\"externalReference\":null,\"message\":\"User is not authorized to perform this action\"},\"schema\":{\"example\":{\"code\":\"not_authorized\",\"details\":[],\"externalReference\":null,\"message\":\"Request not authorized\"},\"properties\":{\"code\":{\"description\":\"Error code\",\"enum\":[\"analyze_filter_conflict\",\"analyze_input_validation\",\"analyze_unsupported_filter\",\"bad_request\",\"before_historical_floor\",\"collection_not_found\",\"conflict\",\"duplicate_collection\",\"duplicate_user_email\",\"ecommerce_not_enabled\",\"forbidden\",\"forms_require_republish\",\"incompatible_webhook_filter\",\"internal_error\",\"invalid_auth_version\",\"invalid_credentials\",\"invalid_domain\",\"invalid_time_range\",\"invalid_user_email\",\"item_not_found\",\"missing_scopes\",\"no_domains\",\"not_authorized\",\"not_enterprise_plan_site\",\"not_enterprise_plan_workspace\",\"order_not_found\",\"resource_not_found\",\"service_unavailable\",\"time_range_too_wide\",\"too_many_requests\",\"unsupported_version\",\"unsupported_webhook_trigger_type\",\"user_limit_reached\",\"user_not_found\",\"users_not_enabled\",\"validation_error\"],\"example\":\"not_authorized\",\"type\":\"string\"},\"details\":{\"description\":\"Array of errors\",\"example\":[],\"items\":[{\"description\":\"Error message\",\"example\":\"Invalid email address\",\"type\":\"string\"},{\"description\":\"Error message\",\"example\":{\"field\":\"email\",\"message\":\"Invalid email address\"},\"type\":\"object\"}],\"type\":\"array\"},\"externalReference\":{\"description\":\"Link to more information\",\"example\":\"\",\"type\":\"string\"},\"message\":{\"description\":\"Error message\",\"example\":\"Request not authorized\",\"type\":\"string\"}},\"type\":\"object\"}}},\"description\":\"Forbidden\"},\"404\":{\"content\":{\"application/json\":{\"example\":{\"code\":\"resource_not_found\",\"details\":[],\"externalReference\":null,\"message\":\"Requested resource not found: The site cannot be found\"},\"schema\":{\"example\":{\"code\":\"not_authorized\",\"details\":[],\"externalReference\":null,\"message\":\"Request not authorized\"},\"properties\":{\"code\":{\"description\":\"Error code\",\"enum\":[\"analyze_filter_conflict\",\"analyze_input_validation\",\"analyze_unsupported_filter\",\"bad_request\",\"before_historical_floor\",\"collection_not_found\",\"conflict\",\"duplicate_collection\",\"duplicate_user_email\",\"ecommerce_not_enabled\",\"forbidden\",\"forms_require_republish\",\"incompatible_webhook_filter\",\"internal_error\",\"invalid_auth_version\",\"invalid_credentials\",\"invalid_domain\",\"invalid_time_range\",\"invalid_user_email\",\"item_not_found\",\"missing_scopes\",\"no_domains\",\"not_authorized\",\"not_enterprise_plan_site\",\"not_enterprise_plan_workspace\",\"order_not_found\",\"resource_not_found\",\"service_unavailable\",\"time_range_too_wide\",\"too_many_requests\",\"unsupported_version\",\"unsupported_webhook_trigger_type\",\"user_limit_reached\",\"user_not_found\",\"users_not_enabled\",\"validation_error\"],\"example\":\"not_authorized\",\"type\":\"string\"},\"details\":{\"description\":\"Array of errors\",\"example\":[],\"items\":[{\"description\":\"Error message\",\"example\":\"Invalid email address\",\"type\":\"string\"},{\"description\":\"Error message\",\"example\":{\"field\":\"email\",\"message\":\"Invalid email address\"},\"type\":\"object\"}],\"type\":\"array\"},\"externalReference\":{\"description\":\"Link to more information\",\"example\":\"\",\"type\":\"string\"},\"message\":{\"description\":\"Error message\",\"example\":\"Request not authorized\",\"type\":\"string\"}},\"type\":\"object\"}}},\"description\":\"Requested resource not found\"},\"429\":{\"content\":{\"application/json\":{\"example\":{\"code\":\"too_many_requests\",\"details\":[],\"externalReference\":null,\"message\":\"Too many requests\"},\"schema\":{\"example\":{\"code\":\"not_authorized\",\"details\":[],\"externalReference\":null,\"message\":\"Request not authorized\"},\"properties\":{\"code\":{\"description\":\"Error code\",\"enum\":[\"analyze_filter_conflict\",\"analyze_input_validation\",\"analyze_unsupported_filter\",\"bad_request\",\"before_historical_floor\",\"collection_not_found\",\"conflict\",\"duplicate_collection\",\"duplicate_user_email\",\"ecommerce_not_enabled\",\"forbidden\",\"forms_require_republish\",\"incompatible_webhook_filter\",\"internal_error\",\"invalid_auth_version\",\"invalid_credentials\",\"invalid_domain\",\"invalid_time_range\",\"invalid_user_email\",\"item_not_found\",\"missing_scopes\",\"no_domains\",\"not_authorized\",\"not_enterprise_plan_site\",\"not_enterprise_plan_workspace\",\"order_not_found\",\"resource_not_found\",\"service_unavailable\",\"time_range_too_wide\",\"too_many_requests\",\"unsupported_version\",\"unsupported_webhook_trigger_type\",\"user_limit_reached\",\"user_not_found\",\"users_not_enabled\",\"validation_error\"],\"example\":\"not_authorized\",\"type\":\"string\"},\"details\":{\"description\":\"Array of errors\",\"example\":[],\"items\":[{\"description\":\"Error message\",\"example\":\"Invalid email address\",\"type\":\"string\"},{\"description\":\"Error message\",\"example\":{\"field\":\"email\",\"message\":\"Invalid email address\"},\"type\":\"object\"}],\"type\":\"array\"},\"externalReference\":{\"description\":\"Link to more information\",\"example\":\"\",\"type\":\"string\"},\"message\":{\"description\":\"Error message\",\"example\":\"Request not authorized\",\"type\":\"string\"}},\"type\":\"object\"}}},\"description\":\"The rate limit of the provided access_token has been reached. Please have your application respect the X-RateLimit-Remaining header we include on API responses.\",\"headers\":{\"X-RateLimit-Limit\":{\"description\":\"Contains your current overall rate limit per minute\",\"schema\":{\"type\":\"number\"}},\"X-RateLimit-Remaining\":{\"description\":\"Contains the number of available requests remaining in the current minute\",\"schema\":{\"type\":\"number\"}}}},\"500\":{\"content\":{\"application/json\":{\"example\":{\"code\":\"internal_error\",\"details\":[],\"externalReference\":null,\"message\":\"An Internal Error occurred\"},\"schema\":{\"example\":{\"code\":\"not_authorized\",\"details\":[],\"externalReference\":null,\"message\":\"Request not authorized\"},\"properties\":{\"code\":{\"description\":\"Error code\",\"enum\":[\"analyze_filter_conflict\",\"analyze_input_validation\",\"analyze_unsupported_filter\",\"bad_request\",\"before_historical_floor\",\"collection_not_found\",\"conflict\",\"duplicate_collection\",\"duplicate_user_email\",\"ecommerce_not_enabled\",\"forbidden\",\"forms_require_republish\",\"incompatible_webhook_filter\",\"internal_error\",\"invalid_auth_version\",\"invalid_credentials\",\"invalid_domain\",\"invalid_time_range\",\"invalid_user_email\",\"item_not_found\",\"missing_scopes\",\"no_domains\",\"not_authorized\",\"not_enterprise_plan_site\",\"not_enterprise_plan_workspace\",\"order_not_found\",\"resource_not_found\",\"service_unavailable\",\"time_range_too_wide\",\"too_many_requests\",\"unsupported_version\",\"unsupported_webhook_trigger_type\",\"user_limit_reached\",\"user_not_found\",\"users_not_enabled\",\"validation_error\"],\"example\":\"not_authorized\",\"type\":\"string\"},\"details\":{\"description\":\"Array of errors\",\"example\":[],\"items\":[{\"description\":\"Error message\",\"example\":\"Invalid email address\",\"type\":\"string\"},{\"description\":\"Error message\",\"example\":{\"field\":\"email\",\"message\":\"Invalid email address\"},\"type\":\"object\"}],\"type\":\"array\"},\"externalReference\":{\"description\":\"Link to more information\",\"example\":\"\",\"type\":\"string\"},\"message\":{\"description\":\"Error message\",\"example\":\"Request not authorized\",\"type\":\"string\"}},\"type\":\"object\"}}},\"description\":\"We had a problem with our server. Try again later.\"}},\"security\":[{\"OAuth2\":[\"workspace_activity:read\"]}],\"securitySchemes\":{\"ApiKey\":{\"scheme\":\"bearer\",\"type\":\"http\"},\"OAuth2\":{\"flows\":{\"authorizationCode\":{\"authorizationUrl\":\"https://webflow.com/oauth/authorize\",\"scopes\":{\"assets:read\":\"read assets on the site\",\"assets:write\":\"write assets on a site\",\"authorized_user:read\":\"read details about the authorized user\",\"cms:read\":\"read collections and items for a site\",\"cms:write\":\"write to collections and items for a site\",\"comments:read\":\"read comments on the site\",\"comments:write\":\"write comments on the site\",\"components:read\":\"read component data\",\"components:write\":\"write component data\",\"custom_code:read\":\"read custom code on the site\",\"custom_code:write\":\"modify custom code on the site\",\"ecommerce:read\":\"read ecommerce data\",\"ecommerce:write\":\"edit ecommerce data\",\"forms:read\":\"read form data\",\"forms:write\":\"write form data\",\"pages:read\":\"read pages on the site\",\"pages:write\":\"write to pages on the site\",\"site_activity:read\":\"read site activity logs\",\"site_config:read\":\"read site configuration data\",\"site_config:write\":\"write site configuration data\",\"sites:read\":\"read sites on the site\",\"sites:write\":\"modify pages on the site\",\"users:read\":\"read users on the site\",\"users:write\":\"modify users on the site\",\"workspace:read\":\"read workspace resource data\",\"workspace:write\":\"write workspace resource data\"},\"tokenUrl\":\"https://api.webflow.com/oauth/token\"}},\"type\":\"oauth2\"}},\"securitySource\":\"operation\"}","source":"openapi3","version":1},"kind":"http","method":"GET","orig":"/workspaces/{workspace_id_or_slug}/audit_logs","segments":[{"lit":"workspaces"},{"var":"workspace_id_or_slug"},{"lit":"audit_logs"}],"select":{"exist":["event_type","from","limit","offset","sort_order","to","workspace_id_or_slug"]},"transform":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"list"}},"relations":{"ancestors":[["workspace"]]},"key$":"workspce_audit_log","name__orig":"workspce_audit_log","Name":"WorkspceAuditLog","name_":"workspce_audit_log","name-":"workspce-audit-log","NAME":"WORKSPCE_AUDIT_LOG","index$":20}, {"active":true,"entity":"workspce_audit_log","key$":"BasicWorkspceAuditLogFlow","kind":"basic","name":"BasicWorkspceAuditLogFlow","param":{},"step":[{"active":true,"data":{},"input":{},"match":{"workspace_id_or_slug":"workspace_or_slug01"},"op":"list","spec":[],"valid":[{"apply":"ItemExists","def":{"ref":"workspce_audit_log_ref01"}}],"index$":0}]}, 'WorkspceAuditLog')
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
    ['workspce_audit_log01','workspce_audit_log02','workspce_audit_log03','workspace01','workspace02','workspace03'],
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
  
