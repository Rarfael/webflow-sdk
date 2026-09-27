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
(0, node_test_1.describe)('WebhookEntity', async () => {
    // Per-test live pacing. Delay is read from sdk-test-control.json's
    // `test.live.delayMs`; only sleeps when WEBFLOW_TEST_LIVE=TRUE.
    (0, node_test_1.afterEach)((0, utility_1.liveDelay)('WEBFLOW_TEST_LIVE'));
    (0, node_test_1.test)('instance', async () => {
        const testsdk = __1.WebflowSDK.test();
        const ent = testsdk.Webhook();
        (0, node_assert_1.default)(null != ent);
    });
    (0, node_test_1.test)('basic', async (t) => {
        const live = 'TRUE' === process.env.WEBFLOW_TEST_LIVE;
        for (const op of ['create', 'list', 'load', 'remove']) {
            if (!live && (0, utility_1.maybeSkipControl)(t, 'entityOp', 'webhook.' + op, live))
                return;
        }
        const setup = basicSetup();
        if (setup.live) {
            return (0, live_entity_1.runLiveEntity)(setup, { "active": true, "alias": { "field": {} }, "fields": { "createdOn": { "a": true, "fo": "date-time", "h": "Created On", "n": "createdOn", "r": false, "ro": true, "sh": "Date the Webhook registration was created", "t": "`$STRING`", "key$": "createdOn", "index$": 0 }, "filter": { "a": true, "h": "Filter", "n": "filter", "r": false, "sh": "Only supported for the `form_submission` trigger type.", "t": "`$OBJECT`", "key$": "filter", "index$": 1 }, "id": { "a": true, "fo": "objectid", "h": "Id", "n": "id", "r": false, "ro": true, "sh": "Unique identifier for the Webhook registration", "t": "`$STRING`", "key$": "id", "index$": 2 }, "lastTriggered": { "a": true, "fo": "date-time", "h": "Last Triggered", "n": "lastTriggered", "r": false, "ro": true, "sh": "Date the Webhook instance was last triggered", "t": "`$STRING`", "key$": "lastTriggered", "index$": 3 }, "name": { "a": true, "h": "Name", "n": "name", "r": false, "sh": "The name of the form you'd like to recieve notifications for.", "t": "`$STRING`", "key$": "name", "index$": 4 }, "siteId": { "a": true, "fo": "objectid", "h": "Site Id", "n": "siteId", "r": false, "ro": true, "sh": "Unique identifier for the Site the Webhook is registered in", "t": "`$STRING`", "key$": "siteId", "index$": 5 }, "triggerType": { "a": true, "h": "Trigger Type", "n": "triggerType", "r": false, "sh": "The type of event that triggered the request.", "t": "`$STRING`", "key$": "triggerType", "index$": 6 }, "url": { "a": true, "h": "Url", "n": "url", "r": false, "sh": "URL to send the Webhook payload to", "t": "`$STRING`", "key$": "url", "index$": 7 }, "workspaceId": { "a": true, "fo": "objectid", "h": "Workspace Id", "n": "workspaceId", "r": false, "ro": true, "sh": "Unique identifier for the Workspace the Webhook is registered in", "t": "`$STRING`", "key$": "workspaceId", "index$": 8 } }, "id": { "field": "id", "name": "id" }, "name": "webhook", "op": { "create": { "input": "data", "name": "create", "points": [{ "a": true, "co": { "id": "POST /sites/{site_id}/webhooks", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "POST", "o": "/sites/{site_id}/webhooks", "q": { "exist": ["site_id"] }, "r": {}, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "webhooks" }], "t": { "req": "`reqdata`", "res": "`body.filter`" }, "index$": 0 }], "key$": "create" }, "list": { "input": "data", "name": "list", "points": [{ "a": true, "co": { "id": "GET /sites/{site_id}/webhooks", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "GET", "o": "/sites/{site_id}/webhooks", "q": { "exist": ["site_id"] }, "r": {}, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "webhooks" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "list" }, "load": { "input": "data", "name": "load", "points": [{ "a": true, "co": { "id": "GET /webhooks/{webhook_id}", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e64008c9a982ac9b8b754", "k": "param", "n": "id", "or": "webhook_id", "r": true, "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "GET", "o": "/webhooks/{webhook_id}", "q": { "exist": ["id"] }, "r": { "param": { "webhook_id": "id" } }, "s": [{ "lit": "webhooks" }, { "var": "id" }], "t": { "req": "`reqdata`", "res": "`body.filter`" }, "index$": 0 }], "key$": "load" }, "remove": { "input": "data", "name": "remove", "points": [{ "a": true, "co": { "id": "DELETE /webhooks/{webhook_id}", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e64008c9a982ac9b8b754", "k": "param", "n": "id", "or": "webhook_id", "r": true, "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "DELETE", "o": "/webhooks/{webhook_id}", "q": { "exist": ["id"] }, "r": { "param": { "webhook_id": "id" } }, "s": [{ "lit": "webhooks" }, { "var": "id" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "remove" } }, "relations": { "ancestors": [["$.main.kit.entity.site"]] }, "key$": "webhook", "name__orig": "webhook", "Name": "Webhook", "name_": "webhook", "name-": "webhook", "NAME": "WEBHOOK", "index$": 19 }, { "active": true, "entity": "webhook", "key$": "BasicWebhookFlow", "kind": "basic", "name": "BasicWebhookFlow", "param": {}, "step": [{ "a": true, "d": {}, "i": { "ref": "webhook_ref01" }, "m": { "site_id": "site01" }, "o": "create", "s": [], "v": [], "index$": 0 }, { "a": true, "d": {}, "i": {}, "m": { "site_id": "site01" }, "o": "list", "s": [], "v": [{ "apply": "ItemExists", "def": { "ref": "webhook_ref01" } }], "index$": 1 }, { "a": true, "d": {}, "i": { "ref": "webhook_ref01", "srcdatavar": "webhook_ref01_data", "suffix": "_dt0" }, "m": { "id": "webhook01" }, "o": "load", "s": [], "v": [{ "apply": "TextFieldMark", "def": { "mark": "Mark01-webhook_ref01" } }], "index$": 2 }, { "a": true, "d": {}, "i": { "ref": "webhook_ref01", "suffix": "_rm0" }, "m": { "id": "webhook01" }, "o": "remove", "s": [], "v": [], "index$": 3 }, { "a": true, "d": {}, "i": { "suffix": "_rt0" }, "m": { "site_id": "site01" }, "o": "list", "s": [], "v": [{ "apply": "ItemNotExists", "def": { "ref": "webhook_ref01" } }], "index$": 4 }] }, 'Webhook', { "POST /sites/{site_id}/webhooks": { "protocol": "http", "requestBody": { "description": "The Webhook registration object", "required": true, "content": { "application/json": { "schema": { "example": { "id": "582266e0cd48de0f0e3c6d8b", "triggerType": "form_submission", "siteId": "562ac0395358780a1f5e6fbd", "workspaceId": "4f4e46fd476ea8c507000001", "createdOn": "2022-11-08T23:59:28.572Z", "lastTriggered": "2023-02-08T23:59:28.572Z", "filter": null, "url": "https://webhook.site/7f7f7f7f-7f7f-7f7f-7f7f-7f7f7f7f7f7f" }, "properties": { "id": { "readOnly": true, "type": "string", "format": "objectid", "example": "57ca0a9e418c504a6e1acbb6", "description": "Unique identifier for the Webhook registration", "key$": "id" }, "triggerType": { "type": "string", "example": "form_submission", "description": "The type of event that triggered the request. See the the documentation for details on [supported events](/data/reference/all-events).\n", "enum": ["form_submission", "site_publish", "page_created", "page_metadata_updated", "page_deleted", "ecomm_new_order", "ecomm_order_changed", "ecomm_inventory_changed", "collection_item_created", "collection_item_changed", "collection_item_deleted", "collection_item_published", "collection_item_unpublished", "comment_created"], "key$": "triggerType" }, "url": { "type": "string", "example": "https://example.com/webhook", "description": "URL to send the Webhook payload to", "key$": "url" }, "workspaceId": { "readOnly": true, "type": "string", "format": "objectid", "example": "580e63e98c9a982ac9b8b741", "description": "Unique identifier for the Workspace the Webhook is registered in", "key$": "workspaceId" }, "siteId": { "readOnly": true, "type": "string", "format": "objectid", "example": "562ac0395358780a1f5e6fbd", "description": "Unique identifier for the Site the Webhook is registered in", "key$": "siteId" }, "filter": { "description": "Only supported for the `form_submission` trigger type. Filter for the form you want Webhooks to be sent for.", "type": "object", "properties": { "name": { "type": "string", "description": "The name of the form you'd like to recieve notifications for.", "example": "My Form" } }, "key$": "filter" }, "lastTriggered": { "readOnly": true, "type": "string", "format": "date-time", "example": "2016-09-06T21:12:22.148Z", "description": "Date the Webhook instance was last triggered", "key$": "lastTriggered" }, "createdOn": { "readOnly": true, "type": "string", "format": "date-time", "example": "2016-09-02T23:26:22.241Z", "description": "Date the Webhook registration was created", "key$": "createdOn" } }, "index$": 1 } } } }, "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }] }, "GET /sites/{site_id}/webhooks": { "protocol": "http", "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }] }, "GET /webhooks/{webhook_id}": { "protocol": "http", "parameters": [{ "name": "webhook_id", "in": "path", "description": "Unique identifier for a Webhook", "example": "580e64008c9a982ac9b8b754", "required": true, "schema": { "type": "string", "format": "objectid" }, "index$": 0 }] }, "DELETE /webhooks/{webhook_id}": { "protocol": "http", "parameters": [{ "name": "webhook_id", "in": "path", "description": "Unique identifier for a Webhook", "example": "580e64008c9a982ac9b8b754", "required": true, "schema": { "type": "string", "format": "objectid" }, "index$": 0 }] } });
        }
        const client = setup.client;
        const struct = setup.struct;
        const isempty = struct.isempty;
        const select = struct.select;
        // CREATE
        const webhook_ref01_ent = client.Webhook();
        let webhook_ref01_data = setup.data.new.webhook['webhook_ref01'];
        webhook_ref01_data['site_id'] = setup.idmap['site01'];
        webhook_ref01_data = (await webhook_ref01_ent.create(webhook_ref01_data)).data();
        (0, node_assert_1.default)(null != webhook_ref01_data.id);
        // LIST
        const webhook_ref01_match = {};
        webhook_ref01_match['site_id'] = setup.idmap['site01'];
        const webhook_ref01_list = (await webhook_ref01_ent.list(webhook_ref01_match)).map((e) => e.data());
        (0, node_assert_1.default)(!isempty(select(webhook_ref01_list, { id: webhook_ref01_data.id })));
        // LOAD
        const webhook_ref01_match_dt0 = {};
        webhook_ref01_match_dt0.id = webhook_ref01_data.id;
        const webhook_ref01_data_dt0 = (await webhook_ref01_ent.load(webhook_ref01_match_dt0)).data();
        (0, node_assert_1.default)(webhook_ref01_data_dt0.id === webhook_ref01_data.id);
        // REMOVE
        const webhook_ref01_match_rm0 = { id: webhook_ref01_data.id };
        await webhook_ref01_ent.remove(webhook_ref01_match_rm0);
        // LIST
        const webhook_ref01_match_rt0 = {};
        webhook_ref01_match_rt0['site_id'] = setup.idmap['site01'];
        const webhook_ref01_list_rt0 = (await webhook_ref01_ent.list(webhook_ref01_match_rt0)).map((e) => e.data());
        (0, node_assert_1.default)(isempty(select(webhook_ref01_list_rt0, { id: webhook_ref01_data.id })));
    });
});
function basicSetup(extra) {
    // TODO: fix test def options
    const options = {}; // null
    // TODO: needs test utility to resolve path
    const entityDataFile = node_path_1.default.resolve(__dirname, '../../../../.sdk/test/entity/webhook/WebhookTestData.json');
    // TODO: file ready util needed?
    const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8');
    // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
    const entityData = JSON.parse(entityDataSource);
    options.entity = entityData.existing;
    let client = __1.WebflowSDK.test(options, extra);
    const struct = client.utility().struct;
    const merge = struct.merge;
    const transform = struct.transform;
    let idmap = transform(['webhook01', 'webhook02', 'webhook03', 'site01', 'site02', 'site03'], {
        '`$PACK`': ['', {
                '`$KEY`': '`$COPY`',
                '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
            }]
    });
    const env = (0, utility_1.envOverride)({
        'WEBFLOW_TEST_WEBHOOK_ENTID': idmap,
        'WEBFLOW_TEST_LIVE': 'FALSE',
        'WEBFLOW_TEST_EXPLAIN': 'FALSE',
        'WEBFLOW_APIKEY': '',
    });
    idmap = env['WEBFLOW_TEST_WEBHOOK_ENTID'];
    const live = 'TRUE' === env.WEBFLOW_TEST_LIVE;
    const transport = (0, live_runner_1.createLiveTransport)();
    if (live) {
        const rawIds = process.env['WEBFLOW_TEST_WEBHOOK_ENTID'];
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
//# sourceMappingURL=WebhookEntity.test.js.map