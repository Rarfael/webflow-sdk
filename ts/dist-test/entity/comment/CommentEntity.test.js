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
(0, node_test_1.describe)('CommentEntity', async () => {
    // Per-test live pacing. Delay is read from sdk-test-control.json's
    // `test.live.delayMs`; only sleeps when WEBFLOW_TEST_LIVE=TRUE.
    (0, node_test_1.afterEach)((0, utility_1.liveDelay)('WEBFLOW_TEST_LIVE'));
    (0, node_test_1.test)('instance', async () => {
        const testsdk = __1.WebflowSDK.test();
        const ent = testsdk.Comment();
        (0, node_assert_1.default)(null != ent);
    });
    (0, node_test_1.test)('basic', async (t) => {
        const live = 'TRUE' === process.env.WEBFLOW_TEST_LIVE;
        for (const op of ['create', 'list', 'update', 'load']) {
            if (!live && (0, utility_1.maybeSkipControl)(t, 'entityOp', 'comment.' + op, live))
                return;
        }
        const setup = basicSetup();
        if (setup.live) {
            return (0, live_entity_1.runLiveEntity)(setup, { "active": true, "alias": { "field": {} }, "fields": { "author": { "a": true, "h": "Author", "n": "author", "r": true, "t": "`$OBJECT`", "key$": "author", "index$": 0 }, "breakpoint": { "a": true, "h": "Breakpoint", "n": "breakpoint", "r": true, "sh": "The breakpoint the comment was left on", "t": "`$STRING`", "key$": "breakpoint", "index$": 1 }, "content": { "a": true, "h": "Content", "n": "content", "r": true, "sh": "The content of the comment reply", "t": "`$STRING`", "key$": "content", "index$": 2 }, "createdOn": { "a": true, "fo": "date-string", "h": "Created On", "n": "createdOn", "r": true, "sh": "The date the item was created", "t": "`$STRING`", "key$": "createdOn", "index$": 3 }, "id": { "a": true, "h": "Id", "n": "id", "r": true, "sh": "Unique identifier for the comment thread", "t": "`$STRING`", "key$": "id", "index$": 4 }, "isResolved": { "a": true, "h": "Is Resolved", "n": "isResolved", "r": true, "sh": "Boolean determining if the comment thread is resolved", "t": "`$BOOLEAN`", "key$": "isResolved", "index$": 5 }, "itemId": { "a": true, "h": "Item Id", "n": "itemId", "r": true, "ro": true, "sh": "The item unique identifier", "t": "`$STRING`", "key$": "itemId", "index$": 6 }, "lastUpdated": { "a": true, "fo": "date-string", "h": "Last Updated", "n": "lastUpdated", "r": true, "sh": "The date the item was last updated", "t": "`$STRING`", "key$": "lastUpdated", "index$": 7 }, "localeId": { "a": true, "h": "Locale Id", "n": "localeId", "r": true, "ro": true, "sh": "The locale unique identifier", "t": "`$STRING`", "key$": "localeId", "index$": 8 }, "mentionedUsers": { "a": true, "h": "Mentioned Users", "n": "mentionedUsers", "r": true, "sh": "List of mentioned users.", "t": "`$ARRAY`", "key$": "mentionedUsers", "index$": 9 }, "pageId": { "a": true, "h": "Page Id", "n": "pageId", "r": true, "sh": "The page unique identifier", "t": "`$STRING`", "key$": "pageId", "index$": 10 }, "resolved": { "a": true, "h": "Resolved", "n": "resolved", "r": true, "sh": "Set to `true` to resolve the thread, or `false` to unresolve it", "t": "`$BOOLEAN`", "key$": "resolved", "index$": 11 }, "siteId": { "a": true, "h": "Site Id", "n": "siteId", "r": true, "sh": "The site unique identifier", "t": "`$STRING`", "key$": "siteId", "index$": 12 }, "url": { "a": true, "h": "Url", "n": "url", "r": true, "sh": "The URL of the page the comment was left on", "t": "`$STRING`", "key$": "url", "index$": 13 } }, "id": { "field": "id", "name": "id" }, "name": "comment", "op": { "create": { "input": "data", "name": "create", "points": [{ "a": true, "co": { "id": "POST /sites/{site_id}/comments/{comment_thread_id}/replies", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "id", "or": "comment_thread_id", "r": true, "t": "`$STRING`", "index$": 0 }, { "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 1 }] }, "k": "http", "m": "POST", "o": "/sites/{site_id}/comments/{comment_thread_id}/replies", "q": { "$action": "reply", "exist": ["id", "site_id"] }, "r": { "param": { "comment_thread_id": "id" } }, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "comments" }, { "var": "id" }, { "lit": "replies" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "create" }, "list": { "input": "data", "name": "list", "points": [{ "a": true, "co": { "id": "GET /sites/{site_id}/comments/{comment_thread_id}/replies", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "id", "or": "comment_thread_id", "r": true, "t": "`$STRING`", "index$": 0 }, { "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 1 }], "query": [{ "a": true, "ex": 100, "k": "query", "n": "limit", "or": "limit", "r": false, "t": "`$INTEGER`", "index$": 0 }, { "a": true, "ex": "65427cf400e02b306eaa04a0", "k": "query", "n": "locale_id", "or": "locale_id", "r": false, "t": "`$STRING`", "index$": 1 }, { "a": true, "ex": 0, "k": "query", "n": "offset", "or": "offset", "r": false, "t": "`$INTEGER`", "index$": 2 }, { "a": true, "k": "query", "n": "sort_by", "or": "sort_by", "r": false, "t": "`$STRING`", "index$": 3 }, { "a": true, "k": "query", "n": "sort_order", "or": "sort_order", "r": false, "t": "`$STRING`", "index$": 4 }] }, "k": "http", "m": "GET", "o": "/sites/{site_id}/comments/{comment_thread_id}/replies", "q": { "$action": "reply", "exist": ["id", "limit", "locale_id", "offset", "site_id", "sort_by", "sort_order"] }, "r": { "param": { "comment_thread_id": "id" } }, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "comments" }, { "var": "id" }, { "lit": "replies" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }, { "a": true, "co": { "id": "GET /sites/{site_id}/comments", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 0 }], "query": [{ "a": true, "ex": 100, "k": "query", "n": "limit", "or": "limit", "r": false, "t": "`$INTEGER`", "index$": 0 }, { "a": true, "ex": "65427cf400e02b306eaa04a0", "k": "query", "n": "locale_id", "or": "locale_id", "r": false, "t": "`$STRING`", "index$": 1 }, { "a": true, "ex": 0, "k": "query", "n": "offset", "or": "offset", "r": false, "t": "`$INTEGER`", "index$": 2 }, { "a": true, "k": "query", "n": "sort_by", "or": "sort_by", "r": false, "t": "`$STRING`", "index$": 3 }, { "a": true, "k": "query", "n": "sort_order", "or": "sort_order", "r": false, "t": "`$STRING`", "index$": 4 }] }, "k": "http", "m": "GET", "o": "/sites/{site_id}/comments", "q": { "exist": ["limit", "locale_id", "offset", "site_id", "sort_by", "sort_order"] }, "r": {}, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "comments" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 1 }], "key$": "list" }, "load": { "input": "data", "name": "load", "points": [{ "a": true, "co": { "id": "GET /sites/{site_id}/comments/{comment_thread_id}", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "id", "or": "comment_thread_id", "r": true, "t": "`$STRING`", "index$": 0 }, { "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 1 }], "query": [{ "a": true, "ex": 100, "k": "query", "n": "limit", "or": "limit", "r": false, "t": "`$INTEGER`", "index$": 0 }, { "a": true, "ex": "65427cf400e02b306eaa04a0", "k": "query", "n": "locale_id", "or": "locale_id", "r": false, "t": "`$STRING`", "index$": 1 }, { "a": true, "ex": 0, "k": "query", "n": "offset", "or": "offset", "r": false, "t": "`$INTEGER`", "index$": 2 }, { "a": true, "k": "query", "n": "sort_by", "or": "sort_by", "r": false, "t": "`$STRING`", "index$": 3 }, { "a": true, "k": "query", "n": "sort_order", "or": "sort_order", "r": false, "t": "`$STRING`", "index$": 4 }] }, "k": "http", "m": "GET", "o": "/sites/{site_id}/comments/{comment_thread_id}", "q": { "exist": ["id", "limit", "locale_id", "offset", "site_id", "sort_by", "sort_order"] }, "r": { "param": { "comment_thread_id": "id" } }, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "comments" }, { "var": "id" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "load" }, "update": { "input": "data", "name": "update", "points": [{ "a": true, "co": { "id": "PATCH /sites/{site_id}/comments/{comment_thread_id}", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "id", "or": "comment_thread_id", "r": true, "t": "`$STRING`", "index$": 0 }, { "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 1 }] }, "k": "http", "m": "PATCH", "o": "/sites/{site_id}/comments/{comment_thread_id}", "q": { "exist": ["id", "site_id"] }, "r": { "param": { "comment_thread_id": "id" } }, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "comments" }, { "var": "id" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "update" } }, "relations": { "ancestors": [["$.main.kit.entity.site"]] }, "key$": "comment", "name__orig": "comment", "Name": "Comment", "name_": "comment", "name-": "comment", "NAME": "COMMENT", "index$": 4 }, { "active": true, "entity": "comment", "key$": "BasicCommentFlow", "kind": "basic", "name": "BasicCommentFlow", "param": {}, "step": [{ "a": true, "d": {}, "i": { "ref": "comment_ref01" }, "m": { "comment_thread_id": "comment_thread01", "site_id": "site01" }, "o": "create", "s": [], "v": [], "index$": 0 }, { "a": true, "d": {}, "i": {}, "m": { "site_id": "site01" }, "o": "list", "s": [], "v": [{ "apply": "ItemExists", "def": { "ref": "comment_ref01" } }], "index$": 1 }, { "a": true, "d": { "site_id": "site01" }, "i": { "ref": "comment_ref01", "srcdatavar": "comment_ref01_data", "suffix": "_up0", "textfield": "breakpoint" }, "m": {}, "o": "update", "s": [{ "apply": "TextFieldMark", "def": { "mark": "Mark01-comment_ref01" } }], "v": [], "index$": 2 }, { "a": true, "d": {}, "i": { "ref": "comment_ref01", "srcdatavar": "comment_ref01_data", "suffix": "_dt0" }, "m": { "id": "comment01", "site_id": "site01" }, "o": "load", "s": [], "v": [{ "apply": "TextFieldMark", "def": { "mark": "Mark01-comment_ref01" } }], "index$": 3 }] }, 'Comment', { "POST /sites/{site_id}/comments/{comment_thread_id}/replies": { "protocol": "http", "requestBody": { "required": true, "description": "The content of the reply", "content": { "application/json": { "schema": { "description": "The request body for creating a comment reply", "type": "object", "required": ["content"], "properties": { "content": { "type": "string", "maxLength": 2040, "description": "The text content of the reply. To @mention a user, include their user ID in double square brackets, as in `[[userId]]`.\n", "example": "Thanks for the feedback [[6287ec36a841b25637c663df]]!" } } } } } }, "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }, { "name": "comment_thread_id", "in": "path", "description": "Unique identifier for a Comment Thread", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid" }, "index$": 1 }] }, "GET /sites/{site_id}/comments/{comment_thread_id}/replies": { "protocol": "http", "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }, { "name": "comment_thread_id", "in": "path", "description": "Unique identifier for a Comment Thread", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid" }, "index$": 1 }, { "name": "localeId", "in": "query", "allowEmptyValue": true, "example": "65427cf400e02b306eaa04a0", "description": "Unique identifier for a specific Locale.\n\n[Learn more about localization.](/data/v2.0.0/docs/working-with-localization)\n", "schema": { "type": "string" }, "index$": 2 }, { "in": "query", "example": 0, "allowEmptyValue": true, "name": "offset", "description": "Offset used for pagination if the results have more than limit records", "required": false, "schema": { "type": "integer" }, "index$": 3 }, { "in": "query", "allowEmptyValue": true, "name": "limit", "example": 100, "description": "Maximum number of records to be returned (max limit: 100)", "required": false, "schema": { "type": "integer" }, "index$": 4 }, { "name": "sortBy", "in": "query", "allowEmptyValue": true, "description": "Sort results by the provided value. Only allowed when sortOrder is provided.", "required": false, "schema": { "type": "string", "enum": ["createdOn", "lastUpdated"] }, "index$": 5 }, { "name": "sortOrder", "in": "query", "allowEmptyValue": true, "description": "Sorts the results by asc or desc", "required": false, "schema": { "type": "string", "enum": ["asc", "desc"] }, "index$": 6 }] }, "GET /sites/{site_id}/comments": { "protocol": "http", "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }, { "name": "localeId", "in": "query", "allowEmptyValue": true, "example": "65427cf400e02b306eaa04a0", "description": "Unique identifier for a specific Locale.\n\n[Learn more about localization.](/data/v2.0.0/docs/working-with-localization)\n", "schema": { "type": "string" }, "index$": 1 }, { "in": "query", "example": 0, "allowEmptyValue": true, "name": "offset", "description": "Offset used for pagination if the results have more than limit records", "required": false, "schema": { "type": "integer" }, "index$": 2 }, { "in": "query", "allowEmptyValue": true, "name": "limit", "example": 100, "description": "Maximum number of records to be returned (max limit: 100)", "required": false, "schema": { "type": "integer" }, "index$": 3 }, { "name": "sortBy", "in": "query", "allowEmptyValue": true, "description": "Sort results by the provided value. Only allowed when sortOrder is provided.", "required": false, "schema": { "type": "string", "enum": ["createdOn", "lastUpdated"] }, "index$": 4 }, { "name": "sortOrder", "in": "query", "allowEmptyValue": true, "description": "Sorts the results by asc or desc", "required": false, "schema": { "type": "string", "enum": ["asc", "desc"] }, "index$": 5 }] }, "GET /sites/{site_id}/comments/{comment_thread_id}": { "protocol": "http", "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }, { "name": "comment_thread_id", "in": "path", "description": "Unique identifier for a Comment Thread", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid" }, "index$": 1 }, { "name": "localeId", "in": "query", "allowEmptyValue": true, "example": "65427cf400e02b306eaa04a0", "description": "Unique identifier for a specific Locale.\n\n[Learn more about localization.](/data/v2.0.0/docs/working-with-localization)\n", "schema": { "type": "string" }, "index$": 2 }, { "in": "query", "example": 0, "allowEmptyValue": true, "name": "offset", "description": "Offset used for pagination if the results have more than limit records", "required": false, "schema": { "type": "integer" }, "index$": 3 }, { "in": "query", "allowEmptyValue": true, "name": "limit", "example": 100, "description": "Maximum number of records to be returned (max limit: 100)", "required": false, "schema": { "type": "integer" }, "index$": 4 }, { "name": "sortBy", "in": "query", "allowEmptyValue": true, "description": "Sort results by the provided value. Only allowed when sortOrder is provided.", "required": false, "schema": { "type": "string", "enum": ["createdOn", "lastUpdated"] }, "index$": 5 }, { "name": "sortOrder", "in": "query", "allowEmptyValue": true, "description": "Sorts the results by asc or desc", "required": false, "schema": { "type": "string", "enum": ["asc", "desc"] }, "index$": 6 }] }, "PATCH /sites/{site_id}/comments/{comment_thread_id}": { "protocol": "http", "requestBody": { "required": true, "description": "Set the resolved state of the comment thread", "content": { "application/json": { "schema": { "description": "The request body for resolving or unresolving a comment thread", "type": "object", "required": ["resolved"], "properties": { "resolved": { "type": "boolean", "description": "Set to `true` to resolve the thread, or `false` to unresolve it", "example": true, "key$": "resolved" } }, "index$": 1 } } } }, "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }, { "name": "comment_thread_id", "in": "path", "description": "Unique identifier for a Comment Thread", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid" }, "index$": 1 }] } });
        }
        const client = setup.client;
        const struct = setup.struct;
        const isempty = struct.isempty;
        const select = struct.select;
        // CREATE
        const comment_ref01_ent = client.Comment();
        let comment_ref01_data = setup.data.new.comment['comment_ref01'];
        comment_ref01_data['comment_thread_id'] = setup.idmap['comment_thread01'];
        comment_ref01_data['site_id'] = setup.idmap['site01'];
        comment_ref01_data = (await comment_ref01_ent.create(comment_ref01_data)).data();
        (0, node_assert_1.default)(null != comment_ref01_data.id);
        // LIST
        const comment_ref01_match = {};
        comment_ref01_match['site_id'] = setup.idmap['site01'];
        const comment_ref01_list = (await comment_ref01_ent.list(comment_ref01_match)).map((e) => e.data());
        (0, node_assert_1.default)(!isempty(select(comment_ref01_list, { id: comment_ref01_data.id })));
        // UPDATE
        const comment_ref01_data_up0 = {};
        comment_ref01_data_up0.id = comment_ref01_data.id;
        comment_ref01_data_up0['site_id'] = setup.idmap['site_id'];
        const comment_ref01_markdef_up0 = { name: 'breakpoint', value: 'Mark01-comment_ref01_' + setup.now };
        comment_ref01_data_up0[comment_ref01_markdef_up0.name] = comment_ref01_markdef_up0.value;
        const comment_ref01_resdata_up0 = (await comment_ref01_ent.update(comment_ref01_data_up0)).data();
        (0, node_assert_1.default)(comment_ref01_resdata_up0.id === comment_ref01_data_up0.id);
        (0, node_assert_1.default)(comment_ref01_resdata_up0[comment_ref01_markdef_up0.name] === comment_ref01_markdef_up0.value);
        // LOAD
        const comment_ref01_match_dt0 = {};
        comment_ref01_match_dt0.id = comment_ref01_data.id;
        const comment_ref01_data_dt0 = (await comment_ref01_ent.load(comment_ref01_match_dt0)).data();
        (0, node_assert_1.default)(comment_ref01_data_dt0.id === comment_ref01_data.id);
    });
});
function basicSetup(extra) {
    // TODO: fix test def options
    const options = {}; // null
    // TODO: needs test utility to resolve path
    const entityDataFile = node_path_1.default.resolve(__dirname, '../../../../.sdk/test/entity/comment/CommentTestData.json');
    // TODO: file ready util needed?
    const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8');
    // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
    const entityData = JSON.parse(entityDataSource);
    options.entity = entityData.existing;
    let client = __1.WebflowSDK.test(options, extra);
    const struct = client.utility().struct;
    const merge = struct.merge;
    const transform = struct.transform;
    let idmap = transform(['comment01', 'comment02', 'comment03', 'site01', 'site02', 'site03', 'comment_thread01'], {
        '`$PACK`': ['', {
                '`$KEY`': '`$COPY`',
                '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
            }]
    });
    const env = (0, utility_1.envOverride)({
        'WEBFLOW_TEST_COMMENT_ENTID': idmap,
        'WEBFLOW_TEST_LIVE': 'FALSE',
        'WEBFLOW_TEST_EXPLAIN': 'FALSE',
        'WEBFLOW_APIKEY': '',
    });
    idmap = env['WEBFLOW_TEST_COMMENT_ENTID'];
    const live = 'TRUE' === env.WEBFLOW_TEST_LIVE;
    const transport = (0, live_runner_1.createLiveTransport)();
    if (live) {
        const rawIds = process.env['WEBFLOW_TEST_COMMENT_ENTID'];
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
//# sourceMappingURL=CommentEntity.test.js.map