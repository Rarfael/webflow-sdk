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
(0, node_test_1.describe)('ComponentEntity', async () => {
    // Per-test live pacing. Delay is read from sdk-test-control.json's
    // `test.live.delayMs`; only sleeps when WEBFLOW_TEST_LIVE=TRUE.
    (0, node_test_1.afterEach)((0, utility_1.liveDelay)('WEBFLOW_TEST_LIVE'));
    (0, node_test_1.test)('instance', async () => {
        const testsdk = __1.WebflowSDK.test();
        const ent = testsdk.Component();
        (0, node_assert_1.default)(null != ent);
    });
    (0, node_test_1.test)('basic', async (t) => {
        const live = 'TRUE' === process.env.WEBFLOW_TEST_LIVE;
        for (const op of ['create', 'list']) {
            if (!live && (0, utility_1.maybeSkipControl)(t, 'entityOp', 'component.' + op, live))
                return;
        }
        const setup = basicSetup();
        if (setup.live) {
            return (0, live_entity_1.runLiveEntity)(setup, { "active": true, "alias": { "field": {} }, "fields": { "description": { "a": true, "h": "Description", "n": "description", "r": false, "ro": true, "sh": "Component Description", "t": "`$STRING`", "key$": "description", "index$": 0 }, "group": { "a": true, "h": "Group", "n": "group", "r": false, "ro": true, "sh": "The group that the component belongs to", "t": "`$STRING`", "key$": "group", "index$": 1 }, "id": { "a": true, "h": "Id", "n": "id", "r": true, "sh": "Unique identifier for the Component", "t": "`$STRING`", "key$": "id", "index$": 2 }, "name": { "a": true, "h": "Name", "n": "name", "r": false, "ro": true, "sh": "Component Name", "t": "`$STRING`", "key$": "name", "index$": 3 }, "readonly": { "a": true, "h": "Readonly", "n": "readonly", "r": false, "ro": true, "sh": "Indicates whether the component is read-only.", "t": "`$BOOLEAN`", "key$": "readonly", "index$": 4 } }, "id": { "field": "id", "name": "id" }, "name": "component", "op": { "create": { "input": "data", "name": "create", "points": [{ "a": true, "co": { "id": "POST /sites/{site_id}/components/{component_id}/dom", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "8505ba55-ef72-629e-f85c-33e4b703d48b", "k": "param", "n": "id", "or": "component_id", "r": true, "t": "`$STRING`", "index$": 0 }, { "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 1 }], "query": [{ "a": true, "ex": "68026fa68ef6dc744c75b833", "k": "query", "n": "branch_id", "or": "branch_id", "r": false, "t": "`$STRING`", "index$": 0 }, { "a": true, "ex": "65427cf400e02b306eaa04a0", "k": "query", "n": "locale_id", "or": "locale_id", "r": false, "t": "`$STRING`", "index$": 1 }] }, "k": "http", "m": "POST", "o": "/sites/{site_id}/components/{component_id}/dom", "q": { "$action": "dom", "exist": ["branch_id", "id", "locale_id", "site_id"] }, "r": { "param": { "component_id": "id" } }, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "components" }, { "var": "id" }, { "lit": "dom" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }, { "a": true, "co": { "id": "POST /sites/{site_id}/components/{component_id}/properties", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "8505ba55-ef72-629e-f85c-33e4b703d48b", "k": "param", "n": "id", "or": "component_id", "r": true, "t": "`$STRING`", "index$": 0 }, { "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 1 }], "query": [{ "a": true, "ex": "68026fa68ef6dc744c75b833", "k": "query", "n": "branch_id", "or": "branch_id", "r": false, "t": "`$STRING`", "index$": 0 }, { "a": true, "ex": "65427cf400e02b306eaa04a0", "k": "query", "n": "locale_id", "or": "locale_id", "r": false, "t": "`$STRING`", "index$": 1 }] }, "k": "http", "m": "POST", "o": "/sites/{site_id}/components/{component_id}/properties", "q": { "$action": "property", "exist": ["branch_id", "id", "locale_id", "site_id"] }, "r": { "param": { "component_id": "id" } }, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "components" }, { "var": "id" }, { "lit": "properties" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 1 }], "key$": "create" }, "list": { "input": "data", "name": "list", "points": [{ "a": true, "co": { "id": "GET /sites/{site_id}/components/{component_id}/dom", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "8505ba55-ef72-629e-f85c-33e4b703d48b", "k": "param", "n": "id", "or": "component_id", "r": true, "t": "`$STRING`", "index$": 0 }, { "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 1 }], "query": [{ "a": true, "ex": "68026fa68ef6dc744c75b833", "k": "query", "n": "branch_id", "or": "branch_id", "r": false, "t": "`$STRING`", "index$": 0 }, { "a": true, "ex": 100, "k": "query", "n": "limit", "or": "limit", "r": false, "t": "`$INTEGER`", "index$": 1 }, { "a": true, "ex": "65427cf400e02b306eaa04a0", "k": "query", "n": "locale_id", "or": "locale_id", "r": false, "t": "`$STRING`", "index$": 2 }, { "a": true, "ex": 0, "k": "query", "n": "offset", "or": "offset", "r": false, "t": "`$INTEGER`", "index$": 3 }, { "a": true, "ex": "65427cf400e02b306eaa04a0", "k": "query", "n": "translatable", "or": "translatable", "r": false, "t": "`$STRING`", "index$": 4 }] }, "k": "http", "m": "GET", "o": "/sites/{site_id}/components/{component_id}/dom", "q": { "$action": "dom", "exist": ["branch_id", "id", "limit", "locale_id", "offset", "site_id", "translatable"] }, "r": { "param": { "component_id": "id" } }, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "components" }, { "var": "id" }, { "lit": "dom" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }, { "a": true, "co": { "id": "GET /sites/{site_id}/components/{component_id}/properties", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "8505ba55-ef72-629e-f85c-33e4b703d48b", "k": "param", "n": "id", "or": "component_id", "r": true, "t": "`$STRING`", "index$": 0 }, { "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 1 }], "query": [{ "a": true, "ex": "68026fa68ef6dc744c75b833", "k": "query", "n": "branch_id", "or": "branch_id", "r": false, "t": "`$STRING`", "index$": 0 }, { "a": true, "ex": 100, "k": "query", "n": "limit", "or": "limit", "r": false, "t": "`$INTEGER`", "index$": 1 }, { "a": true, "ex": "65427cf400e02b306eaa04a0", "k": "query", "n": "locale_id", "or": "locale_id", "r": false, "t": "`$STRING`", "index$": 2 }, { "a": true, "ex": 0, "k": "query", "n": "offset", "or": "offset", "r": false, "t": "`$INTEGER`", "index$": 3 }, { "a": true, "ex": "65427cf400e02b306eaa04a0", "k": "query", "n": "translatable", "or": "translatable", "r": false, "t": "`$STRING`", "index$": 4 }] }, "k": "http", "m": "GET", "o": "/sites/{site_id}/components/{component_id}/properties", "q": { "$action": "property", "exist": ["branch_id", "id", "limit", "locale_id", "offset", "site_id", "translatable"] }, "r": { "param": { "component_id": "id" } }, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "components" }, { "var": "id" }, { "lit": "properties" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 1 }, { "a": true, "co": { "id": "GET /sites/{site_id}/components", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 0 }], "query": [{ "a": true, "ex": "68026fa68ef6dc744c75b833", "k": "query", "n": "branch_id", "or": "branch_id", "r": false, "t": "`$STRING`", "index$": 0 }, { "a": true, "ex": 100, "k": "query", "n": "limit", "or": "limit", "r": false, "t": "`$INTEGER`", "index$": 1 }, { "a": true, "ex": 0, "k": "query", "n": "offset", "or": "offset", "r": false, "t": "`$INTEGER`", "index$": 2 }] }, "k": "http", "m": "GET", "o": "/sites/{site_id}/components", "q": { "exist": ["branch_id", "limit", "offset", "site_id"] }, "r": {}, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "components" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 2 }], "key$": "list" } }, "relations": { "ancestors": [["$.main.kit.entity.site"]] }, "key$": "component", "name__orig": "component", "Name": "Component", "name_": "component", "name-": "component", "NAME": "COMPONENT", "index$": 5 }, { "active": true, "entity": "component", "key$": "BasicComponentFlow", "kind": "basic", "name": "BasicComponentFlow", "param": {}, "step": [{ "a": true, "d": {}, "i": { "ref": "component_ref01" }, "m": { "component_id": "component01", "site_id": "site01" }, "o": "create", "s": [], "v": [], "index$": 0 }, { "a": true, "d": {}, "i": {}, "m": { "site_id": "site01" }, "o": "list", "s": [], "v": [{ "apply": "ItemExists", "def": { "ref": "component_ref01" } }], "index$": 1 }] }, 'Component', { "POST /sites/{site_id}/components/{component_id}/dom": { "protocol": "http", "requestBody": { "content": { "application/json": { "schema": { "description": "The body for which to update the Component DOM nodes. Nodes can be of type text, select or text input, submit button, or component instances.\n", "type": "object", "properties": { "nodes": { "type": "array", "description": "List of DOM Nodes with the new content that will be updated in each node.", "items": { "type": "object", "oneOf": [{ "type": "object", "title": "Text Node", "description": "Update a text node", "properties": {}, "required": [], "example": {} }, { "type": "object", "title": "Component Instance", "description": "Update text property overrides of a component instance", "properties": {}, "required": [], "example": {} }, { "type": "object", "title": "Select", "description": "Update choices on a select node", "properties": {}, "required": [] }, { "type": "object", "title": "Text Input", "description": "Update placeholder text on a text input node", "properties": {}, "required": [] }, { "type": "object", "title": "Submit Button", "description": "Update a submit button node", "properties": {}, "required": [] }, { "type": "object", "title": "Search Button", "description": "Update a search button node", "properties": {}, "required": [] }] }, "minItems": 1, "maxItems": 1000 } }, "required": ["nodes"], "example": { "nodes": [{ "nodeId": "a245c12d-995b-55ee-5ec7-aa36a6cad623", "text": "<h1>The Hitchhiker's Guide to the Galaxy</h1>" }, { "nodeId": "a245c12d-995b-55ee-5ec7-aa36a6cad627", "text": "<div><h3>Don't Panic!</h3><p>Always know where your towel is.</p></div>" }, { "nodeId": "a245c12d-995b-55ee-5ec7-aa36a6cad635", "choices": [{ "value": "choice-1", "text": "First choice" }, { "value": "choice-2", "text": "Second choice" }] }, { "nodeId": "a245c12d-995b-55ee-5ec7-aa36a6cad642", "placeholder": "Enter something here..." }, { "nodeId": "a245c12d-995b-55ee-5ec7-aa36a6cad671", "value": "Submit", "waitingText": "Submitting..." }, { "nodeId": "a245c12d-995b-55ee-5ec7-aa36a6cad629", "propertyOverrides": [{ "propertyId": "7dd14c08-2e96-8d3d-2b19-b5c03642a0f0", "text": "<div><h1>Time is an <em>illusion</em></h1></div>" }, { "propertyId": "7dd14c08-2e96-8d3d-2b19-b5c03642a0f1", "text": "Life, the Universe and Everything" }] }] } } } } }, "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }, { "name": "component_id", "in": "path", "description": "Unique identifier for a Component", "example": "8505ba55-ef72-629e-f85c-33e4b703d48b", "required": true, "schema": { "type": "string", "default": null }, "index$": 1 }, { "name": "localeId", "in": "query", "allowEmptyValue": true, "example": "65427cf400e02b306eaa04a0", "description": "Unique identifier for a specific Locale.\n\n[Learn more about localization.](/data/v2.0.0/docs/working-with-localization)\n", "schema": { "type": "string" }, "index$": 2 }, { "name": "branchId", "in": "query", "allowEmptyValue": true, "description": "Scope the operation to work on a specific branch.", "example": "68026fa68ef6dc744c75b833", "required": false, "schema": { "type": "string", "format": "objectid" }, "index$": 3 }] }, "POST /sites/{site_id}/components/{component_id}/properties": { "protocol": "http", "requestBody": { "content": { "application/json": { "schema": { "type": "object", "description": "Update a Component Property", "properties": { "properties": { "description": "A list of component properties to update within the specified secondary locale.", "type": "array", "items": { "type": "object", "properties": { "propertyId": { "type": "string", "description": "The ID of the property.", "example": "7dd14c08-2e96-8d3d-2b19-b5c03642a0f0" }, "text": { "type": "string", "description": "The new string or HTML value used to update the component property in the secondary locale.\n\nThe provided value must be compatible with the type of the component property.\n\nFor example, attempting to update a single-line plain-text property with a multi-line\nvalue will result in an error.\n", "example": "<div><h1>Property with <em>Rich Text</em></h1></div>" } }, "required": ["propertyId", "text"] } } }, "required": ["properties"], "example": { "properties": [{ "propertyId": "a245c12d-995b-55ee-5ec7-aa36a6cad623", "text": "The Hitchhiker’s Guide to the Galaxy" }, { "propertyId": "a245c12d-995b-55ee-5ec7-aa36a6cad627", "text": "<div><h3>Dont Panic!</h3><p>Always know where your towel is.</p></div>" }] } } } } }, "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }, { "name": "component_id", "in": "path", "description": "Unique identifier for a Component", "example": "8505ba55-ef72-629e-f85c-33e4b703d48b", "required": true, "schema": { "type": "string", "default": null }, "index$": 1 }, { "name": "localeId", "in": "query", "allowEmptyValue": true, "example": "65427cf400e02b306eaa04a0", "description": "Unique identifier for a specific Locale.\n\n[Learn more about localization.](/data/v2.0.0/docs/working-with-localization)\n", "schema": { "type": "string" }, "index$": 2 }, { "name": "branchId", "in": "query", "allowEmptyValue": true, "description": "Scope the operation to work on a specific branch.", "example": "68026fa68ef6dc744c75b833", "required": false, "schema": { "type": "string", "format": "objectid" }, "index$": 3 }] }, "GET /sites/{site_id}/components/{component_id}/dom": { "protocol": "http", "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }, { "name": "component_id", "in": "path", "description": "Unique identifier for a Component", "example": "8505ba55-ef72-629e-f85c-33e4b703d48b", "required": true, "schema": { "type": "string", "default": null }, "index$": 1 }, { "name": "localeId", "in": "query", "allowEmptyValue": true, "example": "65427cf400e02b306eaa04a0", "description": "Unique identifier for a specific Locale.\n\n[Learn more about localization.](/data/v2.0.0/docs/working-with-localization)\n", "schema": { "type": "string" }, "index$": 2 }, { "name": "branchId", "in": "query", "allowEmptyValue": true, "description": "Scope the operation to work on a specific branch.", "example": "68026fa68ef6dc744c75b833", "required": false, "schema": { "type": "string", "format": "objectid" }, "index$": 3 }, { "in": "query", "allowEmptyValue": true, "name": "limit", "example": 100, "description": "Maximum number of records to be returned (max limit: 100)", "required": false, "schema": { "type": "integer" }, "index$": 4 }, { "in": "query", "example": 0, "allowEmptyValue": true, "name": "offset", "description": "Offset used for pagination if the results have more than limit records", "required": false, "schema": { "type": "integer" }, "index$": 5 }, { "name": "translatable", "in": "query", "allowEmptyValue": true, "example": "65427cf400e02b306eaa04a0", "description": "Unique identifier for the secondary Locale you're translating **into**. Returns only content that hasn't been excluded from translation for that locale.\n\nThis is independent of `localeId`, which selects which version of the content is returned. To fetch the source text to translate, request the primary locale's content and set `translatable` to the locale you're translating into:\n\n`?localeId={primary locale id}&translatable={target locale id}`\n\nOnly exclusion rules scoped to manual translation are respected — rules scoped only to automatic translation don't affect this parameter's response.\n\nOmitting `translatable` returns the same response as if this parameter didn't exist. The value must be the id of one of the site's secondary locales — the primary locale id, or any other value, returns a `400` error. Requires translation exclusions to be enabled for the site; if they aren't, the request returns a `403` error.\n\n[Learn more about localization.](/data/v2.0.0/docs/working-with-localization)\n", "required": false, "schema": { "type": "string" }, "index$": 6 }] }, "GET /sites/{site_id}/components/{component_id}/properties": { "protocol": "http", "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }, { "name": "component_id", "in": "path", "description": "Unique identifier for a Component", "example": "8505ba55-ef72-629e-f85c-33e4b703d48b", "required": true, "schema": { "type": "string", "default": null }, "index$": 1 }, { "name": "localeId", "in": "query", "allowEmptyValue": true, "example": "65427cf400e02b306eaa04a0", "description": "Unique identifier for a specific Locale.\n\n[Learn more about localization.](/data/v2.0.0/docs/working-with-localization)\n", "schema": { "type": "string" }, "index$": 2 }, { "name": "branchId", "in": "query", "allowEmptyValue": true, "description": "Scope the operation to work on a specific branch.", "example": "68026fa68ef6dc744c75b833", "required": false, "schema": { "type": "string", "format": "objectid" }, "index$": 3 }, { "in": "query", "allowEmptyValue": true, "name": "limit", "example": 100, "description": "Maximum number of records to be returned (max limit: 100)", "required": false, "schema": { "type": "integer" }, "index$": 4 }, { "in": "query", "example": 0, "allowEmptyValue": true, "name": "offset", "description": "Offset used for pagination if the results have more than limit records", "required": false, "schema": { "type": "integer" }, "index$": 5 }, { "name": "translatable", "in": "query", "allowEmptyValue": true, "example": "65427cf400e02b306eaa04a0", "description": "Unique identifier for the secondary Locale you're translating **into**. Returns only content that hasn't been excluded from translation for that locale.\n\nThis is independent of `localeId`, which selects which version of the content is returned. To fetch the source text to translate, request the primary locale's content and set `translatable` to the locale you're translating into:\n\n`?localeId={primary locale id}&translatable={target locale id}`\n\nOnly exclusion rules scoped to manual translation are respected — rules scoped only to automatic translation don't affect this parameter's response.\n\nOmitting `translatable` returns the same response as if this parameter didn't exist. The value must be the id of one of the site's secondary locales — the primary locale id, or any other value, returns a `400` error. Requires translation exclusions to be enabled for the site; if they aren't, the request returns a `403` error.\n\n[Learn more about localization.](/data/v2.0.0/docs/working-with-localization)\n", "required": false, "schema": { "type": "string" }, "index$": 6 }] }, "GET /sites/{site_id}/components": { "protocol": "http", "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }, { "name": "branchId", "in": "query", "allowEmptyValue": true, "description": "Scope the operation to work on a specific branch.", "example": "68026fa68ef6dc744c75b833", "required": false, "schema": { "type": "string", "format": "objectid" }, "index$": 1 }, { "in": "query", "allowEmptyValue": true, "name": "limit", "example": 100, "description": "Maximum number of records to be returned (max limit: 100)", "required": false, "schema": { "type": "integer" }, "index$": 2 }, { "in": "query", "example": 0, "allowEmptyValue": true, "name": "offset", "description": "Offset used for pagination if the results have more than limit records", "required": false, "schema": { "type": "integer" }, "index$": 3 }] } });
        }
        const client = setup.client;
        const struct = setup.struct;
        const isempty = struct.isempty;
        const select = struct.select;
        // CREATE
        const component_ref01_ent = client.Component();
        let component_ref01_data = setup.data.new.component['component_ref01'];
        component_ref01_data['component_id'] = setup.idmap['component01'];
        component_ref01_data['site_id'] = setup.idmap['site01'];
        component_ref01_data = (await component_ref01_ent.create(component_ref01_data)).data();
        (0, node_assert_1.default)(null != component_ref01_data.id);
        // LIST
        const component_ref01_match = {};
        component_ref01_match['site_id'] = setup.idmap['site01'];
        const component_ref01_list = (await component_ref01_ent.list(component_ref01_match)).map((e) => e.data());
        (0, node_assert_1.default)(!isempty(select(component_ref01_list, { id: component_ref01_data.id })));
    });
});
function basicSetup(extra) {
    // TODO: fix test def options
    const options = {}; // null
    // TODO: needs test utility to resolve path
    const entityDataFile = node_path_1.default.resolve(__dirname, '../../../../.sdk/test/entity/component/ComponentTestData.json');
    // TODO: file ready util needed?
    const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8');
    // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
    const entityData = JSON.parse(entityDataSource);
    options.entity = entityData.existing;
    let client = __1.WebflowSDK.test(options, extra);
    const struct = client.utility().struct;
    const merge = struct.merge;
    const transform = struct.transform;
    let idmap = transform(['component01', 'component02', 'component03', 'site01', 'site02', 'site03'], {
        '`$PACK`': ['', {
                '`$KEY`': '`$COPY`',
                '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
            }]
    });
    const env = (0, utility_1.envOverride)({
        'WEBFLOW_TEST_COMPONENT_ENTID': idmap,
        'WEBFLOW_TEST_LIVE': 'FALSE',
        'WEBFLOW_TEST_EXPLAIN': 'FALSE',
        'WEBFLOW_APIKEY': '',
    });
    idmap = env['WEBFLOW_TEST_COMPONENT_ENTID'];
    const live = 'TRUE' === env.WEBFLOW_TEST_LIVE;
    const transport = (0, live_runner_1.createLiveTransport)();
    if (live) {
        const rawIds = process.env['WEBFLOW_TEST_COMPONENT_ENTID'];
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
//# sourceMappingURL=ComponentEntity.test.js.map