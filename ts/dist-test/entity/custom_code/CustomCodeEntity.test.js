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
(0, utility_1.loadEnvLocal)(__dirname + '/../../../.env.local');
(0, node_test_1.describe)('CustomCodeEntity', async () => {
    // Per-test live pacing. Delay is read from sdk-test-control.json's
    // `test.live.delayMs`; only sleeps when WEBFLOW_TEST_LIVE=TRUE.
    (0, node_test_1.afterEach)((0, utility_1.liveDelay)('WEBFLOW_TEST_LIVE'));
    (0, node_test_1.test)('instance', async () => {
        const testsdk = __1.WebflowSDK.test();
        const ent = testsdk.CustomCode();
        (0, node_assert_1.default)(null != ent);
    });
    (0, node_test_1.test)('basic', async (t) => {
        const live = 'TRUE' === process.env.WEBFLOW_TEST_LIVE;
        for (const op of ['create', 'list', 'update', 'remove']) {
            if (!live && (0, utility_1.maybeSkipControl)(t, 'entityOp', 'custom_code.' + op, live))
                return;
        }
        const setup = basicSetup();
        if (setup.live) {
            return (0, live_entity_1.runLiveEntity)(setup, { "active": true, "alias": { "field": {} }, "fields": { "attributes": { "a": true, "h": "Attributes", "n": "attributes", "r": false, "sh": "Developer-specified key/value pairs to be applied as attributes to the script", "t": "`$OBJECT`", "key$": "attributes", "index$": 0 }, "canCopy": { "a": true, "h": "Can Copy", "n": "canCopy", "r": false, "sh": "Define whether the script can be copied on site duplication and transfer", "t": "`$BOOLEAN`", "key$": "canCopy", "index$": 1 }, "createdOn": { "a": true, "fo": "date-string", "h": "Created On", "n": "createdOn", "r": false, "ro": true, "sh": "Date when the Site's scripts were created", "t": "`$STRING`", "key$": "createdOn", "index$": 2 }, "displayName": { "a": true, "h": "Display Name", "n": "displayName", "op": { "list": { "req": false, "type": "`$STRING`" } }, "r": true, "sh": "User-facing name for the script.", "t": "`$STRING`", "key$": "displayName", "index$": 3 }, "hostedLocation": { "a": true, "h": "Hosted Location", "n": "hostedLocation", "op": { "list": { "req": false, "type": "`$STRING`" } }, "r": true, "sh": "URI for an externally hosted script location", "t": "`$STRING`", "key$": "hostedLocation", "index$": 4 }, "id": { "a": true, "fo": "objectId", "h": "Id", "n": "id", "op": { "list": { "req": false, "type": "`$STRING`" } }, "r": true, "ro": true, "sh": "ID of the registered custom code script", "t": "`$STRING`", "key$": "id", "index$": 5 }, "integrityHash": { "a": true, "fo": "hash", "h": "Integrity Hash", "n": "integrityHash", "op": { "create": { "req": false, "type": "`$STRING`" }, "list": { "req": false, "type": "`$STRING`" } }, "r": true, "sh": "Sub-Resource Integrity Hash", "t": "`$STRING`", "key$": "integrityHash", "index$": 6 }, "lastUpdated": { "a": true, "fo": "date-string", "h": "Last Updated", "n": "lastUpdated", "r": false, "ro": true, "sh": "Date when the Site's scripts were last updated", "t": "`$STRING`", "key$": "lastUpdated", "index$": 7 }, "location": { "a": true, "h": "Location", "n": "location", "r": true, "sh": "Location of the script, either in the header or footer of the published site", "t": "`$STRING`", "key$": "location", "index$": 8 }, "scripts": { "a": true, "h": "Scripts", "n": "scripts", "r": false, "sh": "A list of scripts applied to a Site or a Page", "t": "`$ARRAY`", "key$": "scripts", "index$": 9 }, "sourceCode": { "a": true, "h": "Source Code", "n": "sourceCode", "r": true, "sh": "The code to be added to the site (to be hosted by Webflow).", "t": "`$STRING`", "key$": "sourceCode", "index$": 10 }, "version": { "a": true, "h": "Version", "n": "version", "op": { "list": { "req": false, "type": "`$STRING`" } }, "r": true, "sh": "A Semantic Version (SemVer) string, denoting the version of the script", "t": "`$STRING`", "key$": "version", "index$": 11 } }, "id": { "field": "id", "name": "id" }, "name": "custom_code", "op": { "create": { "input": "data", "name": "create", "points": [{ "a": true, "co": { "id": "POST /sites/{site_id}/registered_scripts/hosted", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "POST", "o": "/sites/{site_id}/registered_scripts/hosted", "q": { "exist": ["site_id"] }, "r": {}, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "registered_scripts" }, { "lit": "hosted" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }, { "a": true, "co": { "id": "POST /sites/{site_id}/registered_scripts/inline", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "POST", "o": "/sites/{site_id}/registered_scripts/inline", "q": { "exist": ["site_id"] }, "r": {}, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "registered_scripts" }, { "lit": "inline" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 1 }], "key$": "create" }, "list": { "input": "data", "name": "list", "points": [{ "a": true, "co": { "id": "GET /sites/{site_id}/custom_code/blocks", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 0 }], "query": [{ "a": true, "ex": 100, "k": "query", "n": "limit", "or": "limit", "r": false, "t": "`$INTEGER`", "index$": 0 }, { "a": true, "ex": 0, "k": "query", "n": "offset", "or": "offset", "r": false, "t": "`$INTEGER`", "index$": 1 }] }, "k": "http", "m": "GET", "o": "/sites/{site_id}/custom_code/blocks", "q": { "$action": "block", "exist": ["limit", "offset", "site_id"] }, "r": {}, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "custom_code" }, { "lit": "blocks" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }, { "a": true, "co": { "id": "GET /pages/{page_id}/custom_code", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "63c720f9347c2139b248e552", "k": "param", "n": "page_id", "or": "page_id", "r": true, "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "GET", "o": "/pages/{page_id}/custom_code", "q": { "exist": ["page_id"] }, "r": {}, "s": [{ "lit": "pages" }, { "var": "page_id" }, { "lit": "custom_code" }], "t": { "req": "`reqdata`", "res": "`body.scripts`" }, "index$": 0 }, { "a": true, "co": { "id": "GET /sites/{site_id}/custom_code", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "GET", "o": "/sites/{site_id}/custom_code", "q": { "exist": ["site_id"] }, "r": {}, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "custom_code" }], "t": { "req": "`reqdata`", "res": "`body.scripts`" }, "index$": 2 }, { "a": true, "co": { "id": "GET /sites/{site_id}/registered_scripts", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "GET", "o": "/sites/{site_id}/registered_scripts", "q": { "exist": ["site_id"] }, "r": {}, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "registered_scripts" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 3 }], "key$": "list" }, "remove": { "input": "data", "name": "remove", "points": [{ "a": true, "co": { "id": "DELETE /sites/{site_id}/custom_code", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "DELETE", "o": "/sites/{site_id}/custom_code", "q": { "exist": ["site_id"] }, "r": {}, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "custom_code" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "remove" }, "update": { "input": "data", "name": "update", "points": [{ "a": true, "co": { "id": "PUT /sites/{site_id}/custom_code", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "PUT", "o": "/sites/{site_id}/custom_code", "q": { "exist": ["site_id"] }, "r": {}, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "custom_code" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "update" } }, "relations": { "ancestors": [["$.main.kit.entity.page"], ["$.main.kit.entity.site"]] }, "key$": "custom_code", "name__orig": "custom_code", "Name": "CustomCode", "name_": "custom_code", "name-": "custom-code", "NAME": "CUSTOM_CODE", "index$": 6 }, { "active": true, "entity": "custom_code", "key$": "BasicCustomCodeFlow", "kind": "basic", "name": "BasicCustomCodeFlow", "param": {}, "step": [{ "a": true, "d": {}, "i": { "ref": "custom_code_ref01" }, "m": { "page_id": "page01", "site_id": "site01" }, "o": "create", "s": [], "v": [], "index$": 0 }, { "a": true, "d": {}, "i": {}, "m": { "site_id": "site01" }, "o": "list", "s": [], "v": [{ "apply": "ItemExists", "def": { "ref": "custom_code_ref01" } }], "index$": 1 }, { "a": true, "d": {}, "i": { "ref": "custom_code_ref01", "srcdatavar": "custom_code_ref01_data", "suffix": "_up0", "textfield": "displayName" }, "m": {}, "o": "update", "s": [{ "apply": "TextFieldMark", "def": { "mark": "Mark01-custom_code_ref01" } }], "v": [], "index$": 2 }, { "a": true, "d": {}, "i": { "ref": "custom_code_ref01", "suffix": "_rm0" }, "m": { "id": "custom_code01" }, "o": "remove", "s": [], "v": [], "index$": 3 }, { "a": true, "d": {}, "i": { "suffix": "_rt0" }, "m": { "site_id": "site01" }, "o": "list", "s": [], "v": [{ "apply": "ItemNotExists", "def": { "ref": "custom_code_ref01" } }], "index$": 4 }] }, 'CustomCode', { "POST /sites/{site_id}/registered_scripts/hosted": { "protocol": "http", "requestBody": { "content": { "application/json": { "schema": { "description": "A registered external script", "required": ["displayName", "version", "hostedLocation", "integrityHash"], "properties": { "hostedLocation": { "type": "string", "description": "URI for an externally hosted script location", "key$": "hostedLocation" }, "integrityHash": { "type": "string", "description": "Sub-Resource Integrity Hash", "format": "hash", "key$": "integrityHash" }, "canCopy": { "type": "boolean", "description": "Define whether the script can be copied on site duplication and transfer", "default": false, "key$": "canCopy" }, "version": { "type": "string", "description": "A Semantic Version (SemVer) string, denoting the version of the script", "key$": "version" }, "displayName": { "type": "string", "description": "User-facing name for the script. Must be between 1 and 50 alphanumeric characters", "key$": "displayName" } }, "examples": [{ "displayName": "CMS Slider", "hostedLocation": "https://cdn.jsdelivr.net/.../cmsslider.js", "integrityHash": "sha384-J+YlJ8v0gpaRoKH7SbFbEmxOZlAxLiwNjfSsBhDooGa5roXlPPpXbEevck4J7YZ+", "canCopy": true, "version": "1.0.0" }], "index$": 1 } } } }, "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }] }, "POST /sites/{site_id}/registered_scripts/inline": { "protocol": "http", "requestBody": { "content": { "application/json": { "schema": { "description": "A registered inline (Webflow-hosted) script", "required": ["displayName", "version", "sourceCode"], "properties": { "sourceCode": { "type": "string", "description": "The code to be added to the site (to be hosted by Webflow).", "example": "alert('hello world');", "key$": "sourceCode" }, "integrityHash": { "type": "string", "description": "Sub-Resource Integrity Hash. Only required for externally hosted scripts (passed via hostedLocation)", "format": "hash", "key$": "integrityHash" }, "canCopy": { "type": "boolean", "description": "Define whether the script can be copied on site duplication and transfer", "default": false, "key$": "canCopy" }, "version": { "type": "string", "description": "A Semantic Version (SemVer) string, denoting the version of the script", "key$": "version" }, "displayName": { "type": "string", "description": "User-facing name for the script. Must be between 1 and 50 alphanumeric characters", "key$": "displayName" } }, "example": { "displayName": "Alert", "sourceCode": "alert('hello world');", "integrityHash": null, "version": "0.0.1" }, "index$": 1 } } } }, "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }] }, "GET /sites/{site_id}/custom_code/blocks": { "protocol": "http", "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }, { "in": "query", "example": 0, "allowEmptyValue": true, "name": "offset", "description": "Offset used for pagination if the results have more than limit records", "required": false, "schema": { "type": "integer" }, "index$": 1 }, { "in": "query", "allowEmptyValue": true, "name": "limit", "example": 100, "description": "Maximum number of records to be returned (max limit: 100)", "required": false, "schema": { "type": "integer" }, "index$": 2 }] }, "GET /pages/{page_id}/custom_code": { "protocol": "http", "parameters": [{ "name": "page_id", "in": "path", "description": "Unique identifier for a Page", "example": "63c720f9347c2139b248e552", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }] }, "GET /sites/{site_id}/custom_code": { "protocol": "http", "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }] }, "GET /sites/{site_id}/registered_scripts": { "protocol": "http", "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }] }, "DELETE /sites/{site_id}/custom_code": { "protocol": "http", "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }] }, "PUT /sites/{site_id}/custom_code": { "protocol": "http", "requestBody": { "content": { "application/json": { "schema": { "type": "object", "properties": { "scripts": { "type": "array", "description": "A list of scripts applied to a Site or a Page", "items": { "type": "object", "required": ["id", "version", "location"], "properties": { "id": { "description": "ID of the registered custom code script", "type": "string", "format": "objectId" }, "location": { "description": "Location of the script, either in the header or footer of the published site", "type": "string", "default": "header", "enum": [] }, "version": { "type": "string", "description": "Semantic Version String for the registered script *e.g. 0.0.1*" }, "attributes": { "type": "object", "description": "Developer-specified key/value pairs to be applied as attributes to the script" } }, "example": [{ "id": "cms_slider" }, { "location": "header" }, { "version": "1.0.0" }] }, "key$": "scripts" }, "lastUpdated": { "type": "string", "format": "date-string", "readOnly": true, "description": "Date when the Site's scripts were last updated", "key$": "lastUpdated" }, "createdOn": { "type": "string", "format": "date-string", "readOnly": true, "description": "Date when the Site's scripts were created", "key$": "createdOn" } }, "example": { "scripts": [{ "id": "cms_slider", "location": "header", "version": "1.0.0", "attributes": { "my-attribute": "some-value" } }, { "id": "alert", "location": "header", "version": "0.0.1" }] }, "index$": 1 } } } }, "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }] } });
        }
        const client = setup.client;
        const struct = setup.struct;
        const isempty = struct.isempty;
        const select = struct.select;
        // CREATE
        const custom_code_ref01_ent = client.CustomCode();
        let custom_code_ref01_data = setup.data.new.custom_code['custom_code_ref01'];
        custom_code_ref01_data['page_id'] = setup.idmap['page01'];
        custom_code_ref01_data['site_id'] = setup.idmap['site01'];
        custom_code_ref01_data = (await custom_code_ref01_ent.create(custom_code_ref01_data)).data();
        (0, node_assert_1.default)(null != custom_code_ref01_data.id);
        // LIST
        const custom_code_ref01_match = {};
        custom_code_ref01_match['site_id'] = setup.idmap['site01'];
        const custom_code_ref01_list = (await custom_code_ref01_ent.list(custom_code_ref01_match)).map((e) => e.data());
        (0, node_assert_1.default)(!isempty(select(custom_code_ref01_list, { id: custom_code_ref01_data.id })));
        // UPDATE
        const custom_code_ref01_data_up0 = {};
        custom_code_ref01_data_up0.id = custom_code_ref01_data.id;
        const custom_code_ref01_markdef_up0 = { name: 'displayName', value: 'Mark01-custom_code_ref01_' + setup.now };
        custom_code_ref01_data_up0[custom_code_ref01_markdef_up0.name] = custom_code_ref01_markdef_up0.value;
        const custom_code_ref01_resdata_up0 = (await custom_code_ref01_ent.update(custom_code_ref01_data_up0)).data();
        (0, node_assert_1.default)(custom_code_ref01_resdata_up0.id === custom_code_ref01_data_up0.id);
        (0, node_assert_1.default)(custom_code_ref01_resdata_up0[custom_code_ref01_markdef_up0.name] === custom_code_ref01_markdef_up0.value);
        // REMOVE
        const custom_code_ref01_match_rm0 = { id: custom_code_ref01_data.id };
        await custom_code_ref01_ent.remove(custom_code_ref01_match_rm0);
        // LIST
        const custom_code_ref01_match_rt0 = {};
        custom_code_ref01_match_rt0['site_id'] = setup.idmap['site01'];
        const custom_code_ref01_list_rt0 = (await custom_code_ref01_ent.list(custom_code_ref01_match_rt0)).map((e) => e.data());
        (0, node_assert_1.default)(isempty(select(custom_code_ref01_list_rt0, { id: custom_code_ref01_data.id })));
    });
});
function basicSetup(extra) {
    // TODO: fix test def options
    const options = {}; // null
    // TODO: needs test utility to resolve path
    const entityDataFile = node_path_1.default.resolve(__dirname, '../../../../.sdk/test/entity/custom_code/CustomCodeTestData.json');
    // TODO: file ready util needed?
    const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8');
    // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
    const entityData = JSON.parse(entityDataSource);
    options.entity = entityData.existing;
    let client = __1.WebflowSDK.test(options, extra);
    const struct = client.utility().struct;
    const merge = struct.merge;
    const transform = struct.transform;
    let idmap = transform(['custom_code01', 'custom_code02', 'custom_code03', 'page01', 'page02', 'page03', 'site01', 'site02', 'site03'], {
        '`$PACK`': ['', {
                '`$KEY`': '`$COPY`',
                '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
            }]
    });
    const env = (0, utility_1.envOverride)({
        'WEBFLOW_TEST_CUSTOM_CODE_ENTID': idmap,
        'WEBFLOW_TEST_LIVE': 'FALSE',
        'WEBFLOW_TEST_EXPLAIN': 'FALSE',
        'WEBFLOW_APIKEY': '',
    });
    idmap = env['WEBFLOW_TEST_CUSTOM_CODE_ENTID'];
    const live = 'TRUE' === env.WEBFLOW_TEST_LIVE;
    const transport = (0, live_runner_1.createLiveTransport)();
    if (live) {
        const rawIds = process.env['WEBFLOW_TEST_CUSTOM_CODE_ENTID'];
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
//# sourceMappingURL=CustomCodeEntity.test.js.map