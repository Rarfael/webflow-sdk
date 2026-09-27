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
(0, node_test_1.describe)('PageEntity', async () => {
    // Per-test live pacing. Delay is read from sdk-test-control.json's
    // `test.live.delayMs`; only sleeps when WEBFLOW_TEST_LIVE=TRUE.
    (0, node_test_1.afterEach)((0, utility_1.liveDelay)('WEBFLOW_TEST_LIVE'));
    (0, node_test_1.test)('instance', async () => {
        const testsdk = __1.WebflowSDK.test();
        const ent = testsdk.Page();
        (0, node_assert_1.default)(null != ent);
    });
    (0, node_test_1.test)('basic', async (t) => {
        const live = 'TRUE' === process.env.WEBFLOW_TEST_LIVE;
        for (const op of ['create', 'list', 'update', 'load', 'remove']) {
            if (!live && (0, utility_1.maybeSkipControl)(t, 'entityOp', 'page.' + op, live))
                return;
        }
        const setup = basicSetup();
        if (setup.live) {
            return (0, live_entity_1.runLiveEntity)(setup, { "active": true, "alias": { "field": {} }, "fields": { "archived": { "a": true, "h": "Archived", "n": "archived", "r": false, "ro": true, "sh": "Whether the Page has been archived", "t": "`$BOOLEAN`", "key$": "archived", "index$": 0 }, "branchId": { "a": true, "fo": "objectid", "h": "Branch Id", "n": "branchId", "r": false, "sh": "If the Page is a Branch of another Page, this is the ID of the Branch", "t": "`$STRING`", "key$": "branchId", "index$": 1 }, "canBranch": { "a": true, "h": "Can Branch", "n": "canBranch", "r": false, "ro": true, "sh": "Indicates whether the Page supports [Page Branching](https://university.webflow.com/lesson/page-branching).", "t": "`$BOOLEAN`", "key$": "canBranch", "index$": 2 }, "collectionId": { "a": true, "fo": "objectid", "h": "Collection Id", "n": "collectionId", "r": false, "ro": true, "sh": "Unique identifier for a linked Collection, value will be null if the Page is not part of a Collection.", "t": "`$STRING`", "key$": "collectionId", "index$": 3 }, "createdOn": { "a": true, "fo": "date-time", "h": "Created On", "n": "createdOn", "r": false, "ro": true, "sh": "The date the Page was created", "t": "`$STRING`", "key$": "createdOn", "index$": 4 }, "draft": { "a": true, "h": "Draft", "n": "draft", "r": false, "ro": true, "sh": "Whether the Page is a draft", "t": "`$BOOLEAN`", "key$": "draft", "index$": 5 }, "id": { "a": true, "fo": "objectid", "h": "Id", "n": "id", "r": true, "sh": "Unique identifier for the Page", "t": "`$STRING`", "key$": "id", "index$": 6 }, "isBranch": { "a": true, "h": "Is Branch", "n": "isBranch", "r": false, "ro": true, "sh": "Indicates whether the Page is a Branch of another Page [Page Branching](https://university.webflow.com/lesson/page-branching)", "t": "`$BOOLEAN`", "key$": "isBranch", "index$": 7 }, "lastUpdated": { "a": true, "fo": "date-time", "h": "Last Updated", "n": "lastUpdated", "r": false, "ro": true, "sh": "The date the Page was most recently updated", "t": "`$STRING`", "key$": "lastUpdated", "index$": 8 }, "localeId": { "a": true, "fo": "objectid", "h": "Locale Id", "n": "localeId", "r": false, "ro": true, "sh": "Unique ID of the page locale", "t": "`$STRING`", "key$": "localeId", "index$": 9 }, "openGraph": { "a": true, "h": "Open Graph", "n": "openGraph", "r": false, "sh": "Open Graph fields for the Page", "t": "`$OBJECT`", "key$": "openGraph", "index$": 10 }, "parentId": { "a": true, "fo": "objectid", "h": "Parent Id", "n": "parentId", "r": false, "ro": true, "sh": "Identifier of the parent folder", "t": "`$STRING`", "key$": "parentId", "index$": 11 }, "publishedPath": { "a": true, "h": "Published Path", "n": "publishedPath", "r": false, "ro": true, "sh": "Relative path of the published page URL", "t": "`$STRING`", "key$": "publishedPath", "index$": 12 }, "seo": { "a": true, "h": "Seo", "n": "seo", "r": false, "sh": "SEO-related fields for the Page", "t": "`$OBJECT`", "key$": "seo", "index$": 13 }, "siteId": { "a": true, "fo": "objectid", "h": "Site Id", "n": "siteId", "r": false, "ro": true, "sh": "Unique identifier for the Site", "t": "`$STRING`", "key$": "siteId", "index$": 14 }, "slug": { "a": true, "h": "Slug", "n": "slug", "r": false, "sh": "slug of the Page (derived from title)", "t": "`$STRING`", "key$": "slug", "index$": 15 }, "title": { "a": true, "h": "Title", "n": "title", "r": false, "sh": "Title of the Page", "t": "`$STRING`", "key$": "title", "index$": 16 } }, "id": { "field": "id", "name": "id" }, "name": "page", "op": { "create": { "input": "data", "name": "create", "points": [{ "a": true, "co": { "id": "POST /pages/{page_id}/dom", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "63c720f9347c2139b248e552", "k": "param", "n": "id", "or": "page_id", "r": true, "t": "`$STRING`", "index$": 0 }], "query": [{ "a": true, "k": "query", "n": "locale_id", "or": "locale_id", "r": true, "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "POST", "o": "/pages/{page_id}/dom", "q": { "$action": "dom", "exist": ["id", "locale_id"] }, "r": { "param": { "page_id": "id" } }, "s": [{ "lit": "pages" }, { "var": "id" }, { "lit": "dom" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "create" }, "list": { "input": "data", "name": "list", "points": [{ "a": true, "co": { "id": "GET /pages/{page_id}/dom", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "63c720f9347c2139b248e552", "k": "param", "n": "id", "or": "page_id", "r": true, "t": "`$STRING`", "index$": 0 }], "query": [{ "a": true, "ex": 100, "k": "query", "n": "limit", "or": "limit", "r": false, "t": "`$INTEGER`", "index$": 0 }, { "a": true, "ex": "65427cf400e02b306eaa04a0", "k": "query", "n": "locale_id", "or": "locale_id", "r": false, "t": "`$STRING`", "index$": 1 }, { "a": true, "ex": 0, "k": "query", "n": "offset", "or": "offset", "r": false, "t": "`$INTEGER`", "index$": 2 }, { "a": true, "ex": "65427cf400e02b306eaa04a0", "k": "query", "n": "translatable", "or": "translatable", "r": false, "t": "`$STRING`", "index$": 3 }] }, "k": "http", "m": "GET", "o": "/pages/{page_id}/dom", "q": { "$action": "dom", "exist": ["id", "limit", "locale_id", "offset", "translatable"] }, "r": { "param": { "page_id": "id" } }, "s": [{ "lit": "pages" }, { "var": "id" }, { "lit": "dom" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }, { "a": true, "co": { "id": "GET /sites/{site_id}/pages", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 0 }], "query": [{ "a": true, "ex": 100, "k": "query", "n": "limit", "or": "limit", "r": false, "t": "`$INTEGER`", "index$": 0 }, { "a": true, "ex": "65427cf400e02b306eaa04a0", "k": "query", "n": "locale_id", "or": "locale_id", "r": false, "t": "`$STRING`", "index$": 1 }, { "a": true, "ex": 0, "k": "query", "n": "offset", "or": "offset", "r": false, "t": "`$INTEGER`", "index$": 2 }] }, "k": "http", "m": "GET", "o": "/sites/{site_id}/pages", "q": { "exist": ["limit", "locale_id", "offset", "site_id"] }, "r": {}, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "pages" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 1 }], "key$": "list" }, "load": { "input": "data", "name": "load", "points": [{ "a": true, "co": { "id": "GET /pages/{page_id}", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "63c720f9347c2139b248e552", "k": "param", "n": "id", "or": "page_id", "r": true, "t": "`$STRING`", "index$": 0 }], "query": [{ "a": true, "ex": "65427cf400e02b306eaa04a0", "k": "query", "n": "locale_id", "or": "locale_id", "r": false, "t": "`$STRING`", "index$": 0 }, { "a": true, "ex": "65427cf400e02b306eaa04a0", "k": "query", "n": "translatable", "or": "translatable", "r": false, "t": "`$STRING`", "index$": 1 }] }, "k": "http", "m": "GET", "o": "/pages/{page_id}", "q": { "exist": ["id", "locale_id", "translatable"] }, "r": { "param": { "page_id": "id" } }, "s": [{ "lit": "pages" }, { "var": "id" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "load" }, "remove": { "input": "data", "name": "remove", "points": [{ "a": true, "co": { "id": "DELETE /pages/{page_id}/custom_code", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "63c720f9347c2139b248e552", "k": "param", "n": "id", "or": "page_id", "r": true, "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "DELETE", "o": "/pages/{page_id}/custom_code", "q": { "$action": "custom_code", "exist": ["id"] }, "r": { "param": { "page_id": "id" } }, "s": [{ "lit": "pages" }, { "var": "id" }, { "lit": "custom_code" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "remove" }, "update": { "input": "data", "name": "update", "points": [{ "a": true, "co": { "id": "PUT /pages/{page_id}", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "63c720f9347c2139b248e552", "k": "param", "n": "id", "or": "page_id", "r": true, "t": "`$STRING`", "index$": 0 }], "query": [{ "a": true, "ex": "65427cf400e02b306eaa04a0", "k": "query", "n": "locale_id", "or": "locale_id", "r": false, "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "PUT", "o": "/pages/{page_id}", "q": { "exist": ["id", "locale_id"] }, "r": { "param": { "page_id": "id" } }, "s": [{ "lit": "pages" }, { "var": "id" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }, { "a": true, "co": { "id": "PUT /pages/{page_id}/custom_code", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "63c720f9347c2139b248e552", "k": "param", "n": "id", "or": "page_id", "r": true, "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "PUT", "o": "/pages/{page_id}/custom_code", "q": { "$action": "custom_code", "exist": ["id"] }, "r": { "param": { "page_id": "id" } }, "s": [{ "lit": "pages" }, { "var": "id" }, { "lit": "custom_code" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 1 }], "key$": "update" } }, "relations": { "ancestors": [["$.main.kit.entity.site"]] }, "key$": "page", "name__orig": "page", "Name": "Page", "name_": "page", "name-": "page", "NAME": "PAGE", "index$": 13 }, { "active": true, "entity": "page", "key$": "BasicPageFlow", "kind": "basic", "name": "BasicPageFlow", "param": {}, "step": [{ "a": true, "d": {}, "i": { "ref": "page_ref01" }, "m": { "page_id": "page01", "site_id": "site01" }, "o": "create", "s": [], "v": [], "index$": 0 }, { "a": true, "d": {}, "i": {}, "m": { "site_id": "site01" }, "o": "list", "s": [], "v": [{ "apply": "ItemExists", "def": { "ref": "page_ref01" } }], "index$": 1 }, { "a": true, "d": {}, "i": { "ref": "page_ref01", "srcdatavar": "page_ref01_data", "suffix": "_up0", "textfield": "branchId" }, "m": {}, "o": "update", "s": [{ "apply": "TextFieldMark", "def": { "mark": "Mark01-page_ref01" } }], "v": [], "index$": 2 }, { "a": true, "d": {}, "i": { "ref": "page_ref01", "srcdatavar": "page_ref01_data", "suffix": "_dt0" }, "m": { "id": "page01" }, "o": "load", "s": [], "v": [{ "apply": "TextFieldMark", "def": { "mark": "Mark01-page_ref01" } }], "index$": 3 }, { "a": true, "d": {}, "i": { "ref": "page_ref01", "suffix": "_rm0" }, "m": { "id": "page01" }, "o": "remove", "s": [], "v": [], "index$": 4 }, { "a": true, "d": {}, "i": { "suffix": "_rt0" }, "m": { "site_id": "site01" }, "o": "list", "s": [], "v": [{ "apply": "ItemNotExists", "def": { "ref": "page_ref01" } }], "index$": 5 }] }, 'Page', { "POST /pages/{page_id}/dom": { "protocol": "http", "requestBody": { "content": { "application/json": { "schema": { "description": "The body for which to update the page dom nodes. Nodes can be of type text or component instances.\n", "type": "object", "properties": { "nodes": { "type": "array", "description": "List of DOM Nodes with the new content that will be updated in each node.", "items": { "type": "object", "oneOf": [{ "type": "object", "title": "Text Node", "description": "Update a text node", "properties": {}, "required": [], "example": {} }, { "type": "object", "title": "Component Instance", "description": "Update text property overrides of a component instance", "properties": {}, "required": [], "example": {} }, { "type": "object", "title": "Select", "description": "Update choices on a select node", "properties": {}, "required": [] }, { "type": "object", "title": "Text Input", "description": "Update placeholder text on a text input node", "properties": {}, "required": [] }, { "type": "object", "title": "Submit Button", "description": "Update a submit button node", "properties": {}, "required": [] }, { "type": "object", "title": "Search Button", "description": "Update a search button node", "properties": {}, "required": [] }] }, "minItems": 1, "maxItems": 1000 } }, "required": ["nodes"], "example": { "nodes": [{ "nodeId": "a245c12d-995b-55ee-5ec7-aa36a6cad623", "text": "<h1>The Hitchhiker's Guide to the Galaxy</h1>" }, { "nodeId": "a245c12d-995b-55ee-5ec7-aa36a6cad627", "text": "<div><h3>Don't Panic!</h3><p>Always know where your towel is.</p></div>" }, { "nodeId": "a245c12d-995b-55ee-5ec7-aa36a6cad635", "choices": [{ "value": "choice-1", "text": "First choice" }, { "value": "choice-2", "text": "Second choice" }] }, { "nodeId": "a245c12d-995b-55ee-5ec7-aa36a6cad642", "placeholder": "Enter something here..." }, { "nodeId": "a245c12d-995b-55ee-5ec7-aa36a6cad671", "value": "Submit", "waitingText": "Submitting..." }, { "nodeId": "a245c12d-995b-55ee-5ec7-aa36a6cad629", "propertyOverrides": [{ "propertyId": "7dd14c08-2e96-8d3d-2b19-b5c03642a0f0", "text": "<div><h1>Time is an <em>illusion</em></h1></div>" }, { "propertyId": "7dd14c08-2e96-8d3d-2b19-b5c03642a0f1", "text": "Life, the Universe and Everything" }] }] } } } } }, "parameters": [{ "name": "page_id", "in": "path", "description": "Unique identifier for a Page", "example": "63c720f9347c2139b248e552", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }, { "name": "localeId", "in": "query", "required": true, "description": "The locale identifier.", "schema": { "type": "string" }, "index$": 1 }] }, "GET /pages/{page_id}/dom": { "protocol": "http", "parameters": [{ "name": "page_id", "in": "path", "description": "Unique identifier for a Page", "example": "63c720f9347c2139b248e552", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }, { "name": "localeId", "in": "query", "allowEmptyValue": true, "example": "65427cf400e02b306eaa04a0", "description": "Unique identifier for a specific Locale.\n\n[Learn more about localization.](/data/v2.0.0/docs/working-with-localization)\n", "schema": { "type": "string" }, "index$": 1 }, { "in": "query", "allowEmptyValue": true, "name": "limit", "example": 100, "description": "Maximum number of records to be returned (max limit: 100)", "required": false, "schema": { "type": "integer" }, "index$": 2 }, { "in": "query", "example": 0, "allowEmptyValue": true, "name": "offset", "description": "Offset used for pagination if the results have more than limit records", "required": false, "schema": { "type": "integer" }, "index$": 3 }, { "name": "translatable", "in": "query", "allowEmptyValue": true, "example": "65427cf400e02b306eaa04a0", "description": "Unique identifier for the secondary Locale you're translating **into**. Returns only content that hasn't been excluded from translation for that locale.\n\nThis is independent of `localeId`, which selects which version of the content is returned. To fetch the source text to translate, request the primary locale's content and set `translatable` to the locale you're translating into:\n\n`?localeId={primary locale id}&translatable={target locale id}`\n\nOnly exclusion rules scoped to manual translation are respected — rules scoped only to automatic translation don't affect this parameter's response.\n\nOmitting `translatable` returns the same response as if this parameter didn't exist. The value must be the id of one of the site's secondary locales — the primary locale id, or any other value, returns a `400` error. Requires translation exclusions to be enabled for the site; if they aren't, the request returns a `403` error.\n\n[Learn more about localization.](/data/v2.0.0/docs/working-with-localization)\n", "required": false, "schema": { "type": "string" }, "index$": 4 }] }, "GET /sites/{site_id}/pages": { "protocol": "http", "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }, { "name": "localeId", "in": "query", "allowEmptyValue": true, "example": "65427cf400e02b306eaa04a0", "description": "Unique identifier for a specific Locale.\n\n[Learn more about localization.](/data/v2.0.0/docs/working-with-localization)\n", "schema": { "type": "string" }, "index$": 1 }, { "in": "query", "allowEmptyValue": true, "name": "limit", "example": 100, "description": "Maximum number of records to be returned (max limit: 100)", "required": false, "schema": { "type": "integer" }, "index$": 2 }, { "in": "query", "example": 0, "allowEmptyValue": true, "name": "offset", "description": "Offset used for pagination if the results have more than limit records", "required": false, "schema": { "type": "integer" }, "index$": 3 }] }, "GET /pages/{page_id}": { "protocol": "http", "parameters": [{ "name": "page_id", "in": "path", "description": "Unique identifier for a Page", "example": "63c720f9347c2139b248e552", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }, { "name": "localeId", "in": "query", "allowEmptyValue": true, "example": "65427cf400e02b306eaa04a0", "description": "Unique identifier for a specific Locale.\n\n[Learn more about localization.](/data/v2.0.0/docs/working-with-localization)\n", "schema": { "type": "string" }, "index$": 1 }, { "name": "translatable", "in": "query", "allowEmptyValue": true, "example": "65427cf400e02b306eaa04a0", "description": "Unique identifier for the secondary Locale you're translating **into**. Returns only content that hasn't been excluded from translation for that locale.\n\nThis is independent of `localeId`, which selects which version of the content is returned. To fetch the source text to translate, request the primary locale's content and set `translatable` to the locale you're translating into:\n\n`?localeId={primary locale id}&translatable={target locale id}`\n\nOnly exclusion rules scoped to manual translation are respected — rules scoped only to automatic translation don't affect this parameter's response.\n\nOmitting `translatable` returns the same response as if this parameter didn't exist. The value must be the id of one of the site's secondary locales — the primary locale id, or any other value, returns a `400` error. Requires translation exclusions to be enabled for the site; if they aren't, the request returns a `403` error.\n\n[Learn more about localization.](/data/v2.0.0/docs/working-with-localization)\n", "required": false, "schema": { "type": "string" }, "index$": 2 }] }, "DELETE /pages/{page_id}/custom_code": { "protocol": "http", "parameters": [{ "name": "page_id", "in": "path", "description": "Unique identifier for a Page", "example": "63c720f9347c2139b248e552", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }] }, "PUT /pages/{page_id}": { "protocol": "http", "requestBody": { "content": { "application/json": { "schema": { "description": "The values to update on the Page", "type": "object", "example": { "title": "Guide to the Galaxy", "slug": "guide-to-the-galaxy", "seo": { "title": "The Ultimate Hitchhiker's Guide to the Galaxy", "description": "Everything you need to know about the galaxy, from avoiding Vogon poetry to the importance of towels." }, "openGraph": { "title": "Explore the Cosmos with The Ultimate Guide", "titleCopied": false, "description": "Dive deep into the mysteries of the universe with your guide to everything galactic.", "descriptionCopied": false } }, "properties": { "title": { "type": "string", "description": "Title for the page", "example": "My New Page", "key$": "title" }, "slug": { "type": "string", "description": "Slug for the page.\n\n**Note:** The slug field is ignored in the following cases — all other fields in the same request still apply:\n- The site's home page, collection template pages, and utility pages (e.g. 404, password, search).\n- For secondary locales, updating the slug requires an <a href=\"https://webflow.com/feature/localization\">Advanced or Enterprise localization add-on plan</a>.\n", "example": "my-new-page", "key$": "slug" }, "seo": { "type": "object", "description": "SEO-related fields for the Page", "properties": { "title": { "type": "string", "description": "The Page title shown in search engine results", "example": "CoffeeStyle eCommerce - Webflow HTML website template" }, "description": { "type": "string", "description": "The Page description shown in search engine results", "example": "This Webflow template offers a quick start into an ecommerce / memberships site" } }, "key$": "seo" }, "openGraph": { "type": "object", "description": "Open Graph fields for the Page", "properties": { "title": { "type": "string", "description": "The title supplied to Open Graph annotations", "example": "My snazzy Open Graph title" }, "titleCopied": { "type": "boolean", "description": "Indicates the Open Graph title was copied from the SEO title" }, "description": { "type": "string", "description": "The description supplied to Open Graph annotations", "example": "My informative Open Graph description" }, "descriptionCopied": { "type": "boolean", "description": "Indicates the Open Graph description was copied from the SEO description" } }, "key$": "openGraph" } }, "index$": 1 } } } }, "parameters": [{ "name": "page_id", "in": "path", "description": "Unique identifier for a Page", "example": "63c720f9347c2139b248e552", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }, { "name": "localeId", "in": "query", "allowEmptyValue": true, "example": "65427cf400e02b306eaa04a0", "description": "Unique identifier for a specific Locale.\n\n[Learn more about localization.](/data/v2.0.0/docs/working-with-localization)\n", "schema": { "type": "string" }, "index$": 1 }] }, "PUT /pages/{page_id}/custom_code": { "protocol": "http", "requestBody": { "content": { "application/json": { "schema": { "type": "object", "properties": { "scripts": { "type": "array", "description": "A list of scripts applied to a Site or a Page", "items": { "type": "object", "required": ["id", "version", "location"], "properties": { "id": { "description": "ID of the registered custom code script", "type": "string", "format": "objectId" }, "location": { "description": "Location of the script, either in the header or footer of the published site", "type": "string", "default": "header", "enum": [] }, "version": { "type": "string", "description": "Semantic Version String for the registered script *e.g. 0.0.1*" }, "attributes": { "type": "object", "description": "Developer-specified key/value pairs to be applied as attributes to the script" } }, "example": [{ "id": "cms_slider" }, { "location": "header" }, { "version": "1.0.0" }] } }, "lastUpdated": { "type": "string", "format": "date-string", "readOnly": true, "description": "Date when the Site's scripts were last updated" }, "createdOn": { "type": "string", "format": "date-string", "readOnly": true, "description": "Date when the Site's scripts were created" } }, "example": { "scripts": [{ "id": "cms_slider", "location": "header", "version": "1.0.0", "attributes": { "my-attribute": "some-value" } }, { "id": "alert", "location": "header", "version": "0.0.1" }] } } } } }, "parameters": [{ "name": "page_id", "in": "path", "description": "Unique identifier for a Page", "example": "63c720f9347c2139b248e552", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }] } });
        }
        const client = setup.client;
        const struct = setup.struct;
        const isempty = struct.isempty;
        const select = struct.select;
        // CREATE
        const page_ref01_ent = client.Page();
        let page_ref01_data = setup.data.new.page['page_ref01'];
        page_ref01_data['page_id'] = setup.idmap['page01'];
        page_ref01_data['site_id'] = setup.idmap['site01'];
        page_ref01_data = (await page_ref01_ent.create(page_ref01_data)).data();
        (0, node_assert_1.default)(null != page_ref01_data.id);
        // LIST
        const page_ref01_match = {};
        page_ref01_match['site_id'] = setup.idmap['site01'];
        const page_ref01_list = (await page_ref01_ent.list(page_ref01_match)).map((e) => e.data());
        (0, node_assert_1.default)(!isempty(select(page_ref01_list, { id: page_ref01_data.id })));
        // UPDATE
        const page_ref01_data_up0 = {};
        page_ref01_data_up0.id = page_ref01_data.id;
        const page_ref01_markdef_up0 = { name: 'branchId', value: 'Mark01-page_ref01_' + setup.now };
        page_ref01_data_up0[page_ref01_markdef_up0.name] = page_ref01_markdef_up0.value;
        const page_ref01_resdata_up0 = (await page_ref01_ent.update(page_ref01_data_up0)).data();
        (0, node_assert_1.default)(page_ref01_resdata_up0.id === page_ref01_data_up0.id);
        (0, node_assert_1.default)(page_ref01_resdata_up0[page_ref01_markdef_up0.name] === page_ref01_markdef_up0.value);
        // LOAD
        const page_ref01_match_dt0 = {};
        page_ref01_match_dt0.id = page_ref01_data.id;
        const page_ref01_data_dt0 = (await page_ref01_ent.load(page_ref01_match_dt0)).data();
        (0, node_assert_1.default)(page_ref01_data_dt0.id === page_ref01_data.id);
        // REMOVE
        const page_ref01_match_rm0 = { id: page_ref01_data.id };
        await page_ref01_ent.remove(page_ref01_match_rm0);
        // LIST
        const page_ref01_match_rt0 = {};
        page_ref01_match_rt0['site_id'] = setup.idmap['site01'];
        const page_ref01_list_rt0 = (await page_ref01_ent.list(page_ref01_match_rt0)).map((e) => e.data());
        (0, node_assert_1.default)(isempty(select(page_ref01_list_rt0, { id: page_ref01_data.id })));
    });
});
function basicSetup(extra) {
    // TODO: fix test def options
    const options = {}; // null
    // TODO: needs test utility to resolve path
    const entityDataFile = node_path_1.default.resolve(__dirname, '../../../../.sdk/test/entity/page/PageTestData.json');
    // TODO: file ready util needed?
    const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8');
    // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
    const entityData = JSON.parse(entityDataSource);
    options.entity = entityData.existing;
    let client = __1.WebflowSDK.test(options, extra);
    const struct = client.utility().struct;
    const merge = struct.merge;
    const transform = struct.transform;
    let idmap = transform(['page01', 'page02', 'page03', 'site01', 'site02', 'site03'], {
        '`$PACK`': ['', {
                '`$KEY`': '`$COPY`',
                '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
            }]
    });
    const env = (0, utility_1.envOverride)({
        'WEBFLOW_TEST_PAGE_ENTID': idmap,
        'WEBFLOW_TEST_LIVE': 'FALSE',
        'WEBFLOW_TEST_EXPLAIN': 'FALSE',
        'WEBFLOW_APIKEY': '',
    });
    idmap = env['WEBFLOW_TEST_PAGE_ENTID'];
    const live = 'TRUE' === env.WEBFLOW_TEST_LIVE;
    const transport = (0, live_runner_1.createLiveTransport)();
    if (live) {
        const rawIds = process.env['WEBFLOW_TEST_PAGE_ENTID'];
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
//# sourceMappingURL=PageEntity.test.js.map