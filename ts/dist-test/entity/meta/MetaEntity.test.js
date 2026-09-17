"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_path_1 = __importDefault(require("node:path"));
const Fs = __importStar(require("node:fs"));
const node_test_1 = require("node:test");
const node_assert_1 = __importDefault(require("node:assert"));
const live_runner_1 = require("../../live-runner");
const live_entity_1 = require("../../live-entity");
const __1 = require("../../..");
const utility_1 = require("../../utility");
// AFTER the imports on purpose: TypeScript hoists `import` above any
// statement in the emitted CommonJS, so a loader placed above them would
// run only after every imported module had already been evaluated - and
// anything reading process.env at module scope would miss these values.
(0, utility_1.loadEnvLocal)(__dirname + '/../../../.env.local');
(0, node_test_1.describe)('MetaEntity', async () => {
    // Per-test live pacing. Delay is read from sdk-test-control.json's
    // `test.live.delayMs`; only sleeps when WEBFLOW_TEST_LIVE=TRUE.
    (0, node_test_1.afterEach)((0, utility_1.liveDelay)('WEBFLOW_TEST_LIVE'));
    (0, node_test_1.test)('instance', async () => {
        const testsdk = __1.WebflowSDK.test();
        const ent = testsdk.Meta();
        (0, node_assert_1.default)(null != ent);
    });
    (0, node_test_1.test)('basic', async (t) => {
        const live = 'TRUE' === process.env.WEBFLOW_TEST_LIVE;
        for (const op of ['load']) {
            if (!live && (0, utility_1.maybeSkipControl)(t, 'entityOp', 'meta.' + op, live))
                return;
        }
        const setup = basicSetup();
        if (setup.live) {
            return (0, live_entity_1.runLiveEntity)(setup, { "active": true, "alias": { "field": {} }, "fields": [{ "active": true, "name": "application", "req": false, "type": "`$OBJECT`", "index$": 0 }, { "active": true, "name": "authorization", "req": false, "short": "The Authorization object", "type": "`$OBJECT`", "index$": 1 }, { "active": true, "format": "email", "name": "email", "req": false, "short": "The user's email address", "type": "`$STRING`", "index$": 2 }, { "active": true, "name": "firstName", "req": false, "short": "The user's first name", "type": "`$STRING`", "index$": 3 }, { "active": true, "format": "objectid", "name": "id", "req": false, "short": "The unique ID of the user", "type": "`$STRING`", "index$": 4 }, { "active": true, "name": "lastName", "req": false, "short": "The user's last name", "type": "`$STRING`", "index$": 5 }], "id": { "field": "id", "name": "id" }, "name": "meta", "op": { "load": { "input": "data", "name": "load", "points": [{ "active": true, "args": {}, "contract": { "id": "GET /token/authorized_by", "json": "{\"operationId\":\"authorized_by\",\"parameters\":[],\"protocol\":\"http\",\"responses\":{\"200\":{\"content\":{\"application/json\":{\"schema\":{\"example\":{\"email\":\"some@email.com\",\"firstName\":\"Some\",\"id\":\"545bbecb7bdd6769632504a7\",\"lastName\":\"One\"},\"properties\":{\"email\":{\"description\":\"The user's email address\",\"example\":\"someone@email.com\",\"format\":\"email\",\"type\":\"string\"},\"firstName\":{\"description\":\"The user's first name\",\"example\":\"Some\",\"type\":\"string\"},\"id\":{\"description\":\"The unique ID of the user\",\"example\":\"545bbecb7bdd6769632504a7\",\"format\":\"objectid\",\"type\":\"string\"},\"lastName\":{\"description\":\"The user's last name\",\"example\":\"One\",\"type\":\"string\"}}}}},\"description\":\"Request was successful\"},\"401\":{\"content\":{\"application/json\":{\"example\":{\"code\":\"not_authorized\",\"details\":[],\"externalReference\":null,\"message\":\"Request not authorized\"},\"schema\":{\"example\":{\"code\":\"not_authorized\",\"details\":[],\"externalReference\":null,\"message\":\"Request not authorized\"},\"properties\":{\"code\":{\"description\":\"Error code\",\"enum\":[\"analyze_filter_conflict\",\"analyze_input_validation\",\"analyze_unsupported_filter\",\"bad_request\",\"before_historical_floor\",\"collection_not_found\",\"conflict\",\"duplicate_collection\",\"duplicate_user_email\",\"ecommerce_not_enabled\",\"forbidden\",\"forms_require_republish\",\"incompatible_webhook_filter\",\"internal_error\",\"invalid_auth_version\",\"invalid_credentials\",\"invalid_domain\",\"invalid_time_range\",\"invalid_user_email\",\"item_not_found\",\"missing_scopes\",\"no_domains\",\"not_authorized\",\"not_enterprise_plan_site\",\"not_enterprise_plan_workspace\",\"order_not_found\",\"resource_not_found\",\"service_unavailable\",\"time_range_too_wide\",\"too_many_requests\",\"unsupported_version\",\"unsupported_webhook_trigger_type\",\"user_limit_reached\",\"user_not_found\",\"users_not_enabled\",\"validation_error\"],\"example\":\"not_authorized\",\"type\":\"string\"},\"details\":{\"description\":\"Array of errors\",\"example\":[],\"items\":[{\"description\":\"Error message\",\"example\":\"Invalid email address\",\"type\":\"string\"},{\"description\":\"Error message\",\"example\":{\"field\":\"email\",\"message\":\"Invalid email address\"},\"type\":\"object\"}],\"type\":\"array\"},\"externalReference\":{\"description\":\"Link to more information\",\"example\":\"\",\"type\":\"string\"},\"message\":{\"description\":\"Error message\",\"example\":\"Request not authorized\",\"type\":\"string\"}},\"type\":\"object\"}}},\"description\":\"Provided access token is invalid or does not have access to requested resource\"},\"403\":{\"content\":{\"application/json\":{\"example\":{\"code\":\"missing_scopes\",\"details\":[],\"externalReference\":null,\"message\":\"OAuthForbidden: You are missing the following scopes - components:write\"},\"schema\":{\"example\":{\"code\":\"not_authorized\",\"details\":[],\"externalReference\":null,\"message\":\"Request not authorized\"},\"properties\":{\"code\":{\"description\":\"Error code\",\"enum\":[\"analyze_filter_conflict\",\"analyze_input_validation\",\"analyze_unsupported_filter\",\"bad_request\",\"before_historical_floor\",\"collection_not_found\",\"conflict\",\"duplicate_collection\",\"duplicate_user_email\",\"ecommerce_not_enabled\",\"forbidden\",\"forms_require_republish\",\"incompatible_webhook_filter\",\"internal_error\",\"invalid_auth_version\",\"invalid_credentials\",\"invalid_domain\",\"invalid_time_range\",\"invalid_user_email\",\"item_not_found\",\"missing_scopes\",\"no_domains\",\"not_authorized\",\"not_enterprise_plan_site\",\"not_enterprise_plan_workspace\",\"order_not_found\",\"resource_not_found\",\"service_unavailable\",\"time_range_too_wide\",\"too_many_requests\",\"unsupported_version\",\"unsupported_webhook_trigger_type\",\"user_limit_reached\",\"user_not_found\",\"users_not_enabled\",\"validation_error\"],\"example\":\"not_authorized\",\"type\":\"string\"},\"details\":{\"description\":\"Array of errors\",\"example\":[],\"items\":[{\"description\":\"Error message\",\"example\":\"Invalid email address\",\"type\":\"string\"},{\"description\":\"Error message\",\"example\":{\"field\":\"email\",\"message\":\"Invalid email address\"},\"type\":\"object\"}],\"type\":\"array\"},\"externalReference\":{\"description\":\"Link to more information\",\"example\":\"\",\"type\":\"string\"},\"message\":{\"description\":\"Error message\",\"example\":\"Request not authorized\",\"type\":\"string\"}},\"type\":\"object\"}}},\"description\":\"Provided access token is valid, but is missing the required scopes.\"},\"4XX\":{\"content\":{\"application/json\":{\"example\":{\"code\":\"bad_request\",\"details\":[],\"externalReference\":null,\"message\":\"Bad Request: Request is malformed\"},\"schema\":{\"example\":{\"code\":\"not_authorized\",\"details\":[],\"externalReference\":null,\"message\":\"Request not authorized\"},\"properties\":{\"code\":{\"description\":\"Error code\",\"enum\":[\"analyze_filter_conflict\",\"analyze_input_validation\",\"analyze_unsupported_filter\",\"bad_request\",\"before_historical_floor\",\"collection_not_found\",\"conflict\",\"duplicate_collection\",\"duplicate_user_email\",\"ecommerce_not_enabled\",\"forbidden\",\"forms_require_republish\",\"incompatible_webhook_filter\",\"internal_error\",\"invalid_auth_version\",\"invalid_credentials\",\"invalid_domain\",\"invalid_time_range\",\"invalid_user_email\",\"item_not_found\",\"missing_scopes\",\"no_domains\",\"not_authorized\",\"not_enterprise_plan_site\",\"not_enterprise_plan_workspace\",\"order_not_found\",\"resource_not_found\",\"service_unavailable\",\"time_range_too_wide\",\"too_many_requests\",\"unsupported_version\",\"unsupported_webhook_trigger_type\",\"user_limit_reached\",\"user_not_found\",\"users_not_enabled\",\"validation_error\"],\"example\":\"not_authorized\",\"type\":\"string\"},\"details\":{\"description\":\"Array of errors\",\"example\":[],\"items\":[{\"description\":\"Error message\",\"example\":\"Invalid email address\",\"type\":\"string\"},{\"description\":\"Error message\",\"example\":{\"field\":\"email\",\"message\":\"Invalid email address\"},\"type\":\"object\"}],\"type\":\"array\"},\"externalReference\":{\"description\":\"Link to more information\",\"example\":\"\",\"type\":\"string\"},\"message\":{\"description\":\"Error message\",\"example\":\"Request not authorized\",\"type\":\"string\"}},\"type\":\"object\"}}},\"description\":\"Request body was incorrectly formatted.\"},\"5XX\":{\"content\":{\"application/json\":{\"example\":{\"code\":\"internal_error\",\"details\":[],\"externalReference\":null,\"message\":\"An Internal Error occurred\"},\"schema\":{\"example\":{\"code\":\"not_authorized\",\"details\":[],\"externalReference\":null,\"message\":\"Request not authorized\"},\"properties\":{\"code\":{\"description\":\"Error code\",\"enum\":[\"analyze_filter_conflict\",\"analyze_input_validation\",\"analyze_unsupported_filter\",\"bad_request\",\"before_historical_floor\",\"collection_not_found\",\"conflict\",\"duplicate_collection\",\"duplicate_user_email\",\"ecommerce_not_enabled\",\"forbidden\",\"forms_require_republish\",\"incompatible_webhook_filter\",\"internal_error\",\"invalid_auth_version\",\"invalid_credentials\",\"invalid_domain\",\"invalid_time_range\",\"invalid_user_email\",\"item_not_found\",\"missing_scopes\",\"no_domains\",\"not_authorized\",\"not_enterprise_plan_site\",\"not_enterprise_plan_workspace\",\"order_not_found\",\"resource_not_found\",\"service_unavailable\",\"time_range_too_wide\",\"too_many_requests\",\"unsupported_version\",\"unsupported_webhook_trigger_type\",\"user_limit_reached\",\"user_not_found\",\"users_not_enabled\",\"validation_error\"],\"example\":\"not_authorized\",\"type\":\"string\"},\"details\":{\"description\":\"Array of errors\",\"example\":[],\"items\":[{\"description\":\"Error message\",\"example\":\"Invalid email address\",\"type\":\"string\"},{\"description\":\"Error message\",\"example\":{\"field\":\"email\",\"message\":\"Invalid email address\"},\"type\":\"object\"}],\"type\":\"array\"},\"externalReference\":{\"description\":\"Link to more information\",\"example\":\"\",\"type\":\"string\"},\"message\":{\"description\":\"Error message\",\"example\":\"Request not authorized\",\"type\":\"string\"}},\"type\":\"object\"}}},\"description\":\"We had a problem with our server. Try again later.\"}},\"security\":[{\"OAuth2\":[\"authorized_user:read\"]}],\"securitySchemes\":{\"ApiKey\":{\"scheme\":\"bearer\",\"type\":\"http\"},\"OAuth2\":{\"flows\":{\"authorizationCode\":{\"authorizationUrl\":\"https://webflow.com/oauth/authorize\",\"scopes\":{\"assets:read\":\"read assets on the site\",\"assets:write\":\"write assets on a site\",\"authorized_user:read\":\"read details about the authorized user\",\"cms:read\":\"read collections and items for a site\",\"cms:write\":\"write to collections and items for a site\",\"comments:read\":\"read comments on the site\",\"comments:write\":\"write comments on the site\",\"components:read\":\"read component data\",\"components:write\":\"write component data\",\"custom_code:read\":\"read custom code on the site\",\"custom_code:write\":\"modify custom code on the site\",\"ecommerce:read\":\"read ecommerce data\",\"ecommerce:write\":\"edit ecommerce data\",\"forms:read\":\"read form data\",\"forms:write\":\"write form data\",\"pages:read\":\"read pages on the site\",\"pages:write\":\"write to pages on the site\",\"site_activity:read\":\"read site activity logs\",\"site_config:read\":\"read site configuration data\",\"site_config:write\":\"write site configuration data\",\"sites:read\":\"read sites on the site\",\"sites:write\":\"modify pages on the site\",\"users:read\":\"read users on the site\",\"users:write\":\"modify users on the site\",\"workspace:read\":\"read workspace resource data\",\"workspace:write\":\"write workspace resource data\"},\"tokenUrl\":\"https://api.webflow.com/oauth/token\"}},\"type\":\"oauth2\"}},\"securitySource\":\"operation\"}", "source": "openapi3", "version": 1 }, "kind": "http", "method": "GET", "orig": "/token/authorized_by", "segments": [{ "lit": "token" }, { "lit": "authorized_by" }], "select": {}, "transform": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }, { "active": true, "args": {}, "contract": { "id": "GET /token/introspect", "json": "{\"operationId\":\"introspect\",\"parameters\":[],\"protocol\":\"http\",\"responses\":{\"200\":{\"content\":{\"application/json\":{\"schema\":{\"example\":{\"application\":{\"description\":\"My Amazing App\",\"displayName\":\"My Amazing App\",\"homepage\":\"https://webflow.com\",\"id\":\"55131cd036c09f7d07883dfc\"},\"authorization\":{\"authorizedTo\":{\"siteIds\":[\"62f3b1f7eafac55d0c64ef91\"],\"userIds\":[\"545bbecb7bdd6769632504a7\"],\"workspaceIds\":[\"52f3b1f7eafac55d0c64ef91\"]},\"createdOn\":\"2016-10-03T23:12:00.755Z\",\"grantType\":\"authorization_code\",\"id\":\"55818d58616600637b9a5786\",\"lastUsed\":\"2016-10-10T21:41:12.736Z\",\"rateLimit\":60,\"scope\":\"assets:read,assets:write\"}},\"properties\":{\"application\":{\"properties\":{\"description\":{\"description\":\"Application description provided by the developer\",\"example\":\"OAuth Testing Application\",\"type\":\"string\"},\"displayName\":{\"description\":\"Application name provided by the developer\",\"example\":\"Test App\",\"type\":\"string\"},\"homepage\":{\"description\":\"Application homepage URL provided by the developer\",\"example\":\"https://webflow.com\",\"format\":\"uri\",\"type\":\"string\"},\"id\":{\"description\":\"Unique identifier for the Application\",\"example\":\"55131cd036c09f7d07883dfc\",\"format\":\"objectid\",\"type\":\"string\"}},\"type\":\"object\"},\"authorization\":{\"description\":\"The Authorization object\",\"properties\":{\"authorizedTo\":{\"example\":{\"siteIds\":[\"62f3b1f7eafac55d0c64ef91\"],\"userIds\":[\"545bbecb7bdd6769632504a7\"],\"workspaceIds\":[\" 72f3b1f7eafac55d0c64ef91\"]},\"properties\":{\"siteIds\":{\"description\":\"Array of Sites this app is authorized to\",\"example\":[\"62f3b1f7eafac55d0c64ef91\"],\"type\":\"array\"},\"userIds\":{\"description\":\"Array of Users this app is authorized to\",\"example\":[\"545bbecb7bdd6769632504a7\"],\"type\":\"array\"},\"workspaceIds\":{\"description\":\"Array of Workspaces this app is authorized to\",\"example\":[\"72f3b1f7eafac55d0c64ef91\"],\"type\":\"array\"}},\"type\":\"object\"},\"createdOn\":{\"description\":\"The date the Authorization was created\",\"example\":\"2016-10-03T23:12:00.755Z\",\"format\":\"date-time\",\"type\":\"string\"},\"grantType\":{\"description\":\"The grant type of the Authorization\",\"example\":\"authorization_code\",\"type\":\"string\"},\"id\":{\"description\":\"The unique ID of the Authorization instance\",\"example\":\"55818d58616600637b9a5786\",\"format\":\"objectid\",\"type\":\"string\"},\"lastUsed\":{\"description\":\"The date the Authorization was last used\",\"example\":\"2016-10-10T21:41:12.736Z\",\"format\":\"date-time\",\"type\":\"string\"},\"rateLimit\":{\"description\":\"The default rate limit for the Authorization (requests/min)\",\"example\":60,\"format\":\"int32\",\"type\":\"integer\"},\"scope\":{\"description\":\"Comma separted list of OAuth scopes corresponding to the Authorization\",\"example\":\"custom_code:read sites:read\",\"type\":\"string\"}},\"type\":\"object\"}}}}},\"description\":\"Request was successful\"},\"401\":{\"content\":{\"application/json\":{\"example\":{\"code\":\"not_authorized\",\"details\":[],\"externalReference\":null,\"message\":\"Request not authorized\"},\"schema\":{\"example\":{\"code\":\"not_authorized\",\"details\":[],\"externalReference\":null,\"message\":\"Request not authorized\"},\"properties\":{\"code\":{\"description\":\"Error code\",\"enum\":[\"analyze_filter_conflict\",\"analyze_input_validation\",\"analyze_unsupported_filter\",\"bad_request\",\"before_historical_floor\",\"collection_not_found\",\"conflict\",\"duplicate_collection\",\"duplicate_user_email\",\"ecommerce_not_enabled\",\"forbidden\",\"forms_require_republish\",\"incompatible_webhook_filter\",\"internal_error\",\"invalid_auth_version\",\"invalid_credentials\",\"invalid_domain\",\"invalid_time_range\",\"invalid_user_email\",\"item_not_found\",\"missing_scopes\",\"no_domains\",\"not_authorized\",\"not_enterprise_plan_site\",\"not_enterprise_plan_workspace\",\"order_not_found\",\"resource_not_found\",\"service_unavailable\",\"time_range_too_wide\",\"too_many_requests\",\"unsupported_version\",\"unsupported_webhook_trigger_type\",\"user_limit_reached\",\"user_not_found\",\"users_not_enabled\",\"validation_error\"],\"example\":\"not_authorized\",\"type\":\"string\"},\"details\":{\"description\":\"Array of errors\",\"example\":[],\"items\":[{\"description\":\"Error message\",\"example\":\"Invalid email address\",\"type\":\"string\"},{\"description\":\"Error message\",\"example\":{\"field\":\"email\",\"message\":\"Invalid email address\"},\"type\":\"object\"}],\"type\":\"array\"},\"externalReference\":{\"description\":\"Link to more information\",\"example\":\"\",\"type\":\"string\"},\"message\":{\"description\":\"Error message\",\"example\":\"Request not authorized\",\"type\":\"string\"}},\"type\":\"object\"}}},\"description\":\"Provided access token is invalid or does not have access to requested resource\"},\"4XX\":{\"content\":{\"application/json\":{\"example\":{\"code\":\"bad_request\",\"details\":[],\"externalReference\":null,\"message\":\"Bad Request: Request is malformed\"},\"schema\":{\"example\":{\"code\":\"not_authorized\",\"details\":[],\"externalReference\":null,\"message\":\"Request not authorized\"},\"properties\":{\"code\":{\"description\":\"Error code\",\"enum\":[\"analyze_filter_conflict\",\"analyze_input_validation\",\"analyze_unsupported_filter\",\"bad_request\",\"before_historical_floor\",\"collection_not_found\",\"conflict\",\"duplicate_collection\",\"duplicate_user_email\",\"ecommerce_not_enabled\",\"forbidden\",\"forms_require_republish\",\"incompatible_webhook_filter\",\"internal_error\",\"invalid_auth_version\",\"invalid_credentials\",\"invalid_domain\",\"invalid_time_range\",\"invalid_user_email\",\"item_not_found\",\"missing_scopes\",\"no_domains\",\"not_authorized\",\"not_enterprise_plan_site\",\"not_enterprise_plan_workspace\",\"order_not_found\",\"resource_not_found\",\"service_unavailable\",\"time_range_too_wide\",\"too_many_requests\",\"unsupported_version\",\"unsupported_webhook_trigger_type\",\"user_limit_reached\",\"user_not_found\",\"users_not_enabled\",\"validation_error\"],\"example\":\"not_authorized\",\"type\":\"string\"},\"details\":{\"description\":\"Array of errors\",\"example\":[],\"items\":[{\"description\":\"Error message\",\"example\":\"Invalid email address\",\"type\":\"string\"},{\"description\":\"Error message\",\"example\":{\"field\":\"email\",\"message\":\"Invalid email address\"},\"type\":\"object\"}],\"type\":\"array\"},\"externalReference\":{\"description\":\"Link to more information\",\"example\":\"\",\"type\":\"string\"},\"message\":{\"description\":\"Error message\",\"example\":\"Request not authorized\",\"type\":\"string\"}},\"type\":\"object\"}}},\"description\":\"Request body was incorrectly formatted.\"},\"5XX\":{\"content\":{\"application/json\":{\"example\":{\"code\":\"internal_error\",\"details\":[],\"externalReference\":null,\"message\":\"An Internal Error occurred\"},\"schema\":{\"example\":{\"code\":\"not_authorized\",\"details\":[],\"externalReference\":null,\"message\":\"Request not authorized\"},\"properties\":{\"code\":{\"description\":\"Error code\",\"enum\":[\"analyze_filter_conflict\",\"analyze_input_validation\",\"analyze_unsupported_filter\",\"bad_request\",\"before_historical_floor\",\"collection_not_found\",\"conflict\",\"duplicate_collection\",\"duplicate_user_email\",\"ecommerce_not_enabled\",\"forbidden\",\"forms_require_republish\",\"incompatible_webhook_filter\",\"internal_error\",\"invalid_auth_version\",\"invalid_credentials\",\"invalid_domain\",\"invalid_time_range\",\"invalid_user_email\",\"item_not_found\",\"missing_scopes\",\"no_domains\",\"not_authorized\",\"not_enterprise_plan_site\",\"not_enterprise_plan_workspace\",\"order_not_found\",\"resource_not_found\",\"service_unavailable\",\"time_range_too_wide\",\"too_many_requests\",\"unsupported_version\",\"unsupported_webhook_trigger_type\",\"user_limit_reached\",\"user_not_found\",\"users_not_enabled\",\"validation_error\"],\"example\":\"not_authorized\",\"type\":\"string\"},\"details\":{\"description\":\"Array of errors\",\"example\":[],\"items\":[{\"description\":\"Error message\",\"example\":\"Invalid email address\",\"type\":\"string\"},{\"description\":\"Error message\",\"example\":{\"field\":\"email\",\"message\":\"Invalid email address\"},\"type\":\"object\"}],\"type\":\"array\"},\"externalReference\":{\"description\":\"Link to more information\",\"example\":\"\",\"type\":\"string\"},\"message\":{\"description\":\"Error message\",\"example\":\"Request not authorized\",\"type\":\"string\"}},\"type\":\"object\"}}},\"description\":\"We had a problem with our server. Try again later.\"}},\"security\":[{\"OAuth2\":[]},{\"ApiKey\":[]}],\"securitySchemes\":{\"ApiKey\":{\"scheme\":\"bearer\",\"type\":\"http\"},\"OAuth2\":{\"flows\":{\"authorizationCode\":{\"authorizationUrl\":\"https://webflow.com/oauth/authorize\",\"scopes\":{\"assets:read\":\"read assets on the site\",\"assets:write\":\"write assets on a site\",\"authorized_user:read\":\"read details about the authorized user\",\"cms:read\":\"read collections and items for a site\",\"cms:write\":\"write to collections and items for a site\",\"comments:read\":\"read comments on the site\",\"comments:write\":\"write comments on the site\",\"components:read\":\"read component data\",\"components:write\":\"write component data\",\"custom_code:read\":\"read custom code on the site\",\"custom_code:write\":\"modify custom code on the site\",\"ecommerce:read\":\"read ecommerce data\",\"ecommerce:write\":\"edit ecommerce data\",\"forms:read\":\"read form data\",\"forms:write\":\"write form data\",\"pages:read\":\"read pages on the site\",\"pages:write\":\"write to pages on the site\",\"site_activity:read\":\"read site activity logs\",\"site_config:read\":\"read site configuration data\",\"site_config:write\":\"write site configuration data\",\"sites:read\":\"read sites on the site\",\"sites:write\":\"modify pages on the site\",\"users:read\":\"read users on the site\",\"users:write\":\"modify users on the site\",\"workspace:read\":\"read workspace resource data\",\"workspace:write\":\"write workspace resource data\"},\"tokenUrl\":\"https://api.webflow.com/oauth/token\"}},\"type\":\"oauth2\"}},\"securitySource\":\"definition\"}", "source": "openapi3", "version": 1 }, "kind": "http", "method": "GET", "orig": "/token/introspect", "segments": [{ "lit": "token" }, { "lit": "introspect" }], "select": {}, "transform": { "req": "`reqdata`", "res": "`body`" }, "index$": 1 }], "key$": "load" } }, "relations": { "ancestors": [] }, "key$": "meta", "name__orig": "meta", "Name": "Meta", "name_": "meta", "name-": "meta", "NAME": "META", "index$": 11 }, { "active": true, "entity": "meta", "key$": "BasicMetaFlow", "kind": "basic", "name": "BasicMetaFlow", "param": {}, "step": [{ "active": true, "data": {}, "input": { "ref": "meta_ref01", "srcdatavar": "meta_ref01_data", "suffix": "_dt0" }, "match": {}, "op": "load", "spec": [], "valid": [{ "apply": "TextFieldMark", "def": { "mark": "Mark01-meta_ref01" } }], "index$": 0 }] }, 'Meta');
        }
        const client = setup.client;
        const struct = setup.struct;
        const isempty = struct.isempty;
        const select = struct.select;
        let meta_ref01_data = Object.values(setup.data.existing.meta)[0];
        // LOAD
        const meta_ref01_ent = client.Meta();
        const meta_ref01_match_dt0 = {};
        meta_ref01_match_dt0.id = meta_ref01_data.id;
        const meta_ref01_data_dt0 = (await meta_ref01_ent.load(meta_ref01_match_dt0)).data();
        (0, node_assert_1.default)(meta_ref01_data_dt0.id === meta_ref01_data.id);
    });
});
function basicSetup(extra) {
    // TODO: fix test def options
    const options = {}; // null
    // TODO: needs test utility to resolve path
    const entityDataFile = node_path_1.default.resolve(__dirname, '../../../../.sdk/test/entity/meta/MetaTestData.json');
    // TODO: file ready util needed?
    const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8');
    // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
    const entityData = JSON.parse(entityDataSource);
    options.entity = entityData.existing;
    let client = __1.WebflowSDK.test(options, extra);
    const struct = client.utility().struct;
    const merge = struct.merge;
    const transform = struct.transform;
    let idmap = transform(['meta01', 'meta02', 'meta03'], {
        '`$PACK`': ['', {
                '`$KEY`': '`$COPY`',
                '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
            }]
    });
    const env = (0, utility_1.envOverride)({
        'WEBFLOW_TEST_META_ENTID': idmap,
        'WEBFLOW_TEST_LIVE': 'FALSE',
        'WEBFLOW_TEST_EXPLAIN': 'FALSE',
        'WEBFLOW_APIKEY': '',
    });
    idmap = env['WEBFLOW_TEST_META_ENTID'];
    const live = 'TRUE' === env.WEBFLOW_TEST_LIVE;
    const transport = (0, live_runner_1.createLiveTransport)();
    if (live) {
        const rawIds = process.env['WEBFLOW_TEST_META_ENTID'];
        idmap = rawIds && rawIds.trim() ? JSON.parse(rawIds) : {};
        if (!idmap || Array.isArray(idmap) || typeof idmap !== 'object') {
            throw new Error('Live ENTID must be a JSON object');
        }
        client = new __1.WebflowSDK(merge([
            // FIRST, so the generated fields below win: sdk-test-control.json's
            // test.client.options adds to the live client, it does not redirect it.
            (0, utility_1.liveClientOptions)(),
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
        ]));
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
    };
    return setup;
}
//# sourceMappingURL=MetaEntity.test.js.map