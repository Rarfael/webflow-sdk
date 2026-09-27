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
(0, node_test_1.describe)('FormEntity', async () => {
    // Per-test live pacing. Delay is read from sdk-test-control.json's
    // `test.live.delayMs`; only sleeps when WEBFLOW_TEST_LIVE=TRUE.
    (0, node_test_1.afterEach)((0, utility_1.liveDelay)('WEBFLOW_TEST_LIVE'));
    (0, node_test_1.test)('instance', async () => {
        const testsdk = __1.WebflowSDK.test();
        const ent = testsdk.Form();
        (0, node_assert_1.default)(null != ent);
    });
    (0, node_test_1.test)('basic', async (t) => {
        const live = 'TRUE' === process.env.WEBFLOW_TEST_LIVE;
        for (const op of ['list', 'update', 'load']) {
            if (!live && (0, utility_1.maybeSkipControl)(t, 'entityOp', 'form.' + op, live))
                return;
        }
        const setup = basicSetup();
        if (setup.live) {
            return (0, live_entity_1.runLiveEntity)(setup, { "active": true, "alias": { "field": {} }, "fields": { "createdOn": { "a": true, "fo": "date-time", "h": "Created On", "n": "createdOn", "r": false, "sh": "Date that the Form was created on", "t": "`$STRING`", "key$": "createdOn", "index$": 0 }, "dateSubmitted": { "a": true, "fo": "date-time", "h": "Date Submitted", "n": "dateSubmitted", "r": false, "sh": "Date that the Form was submitted on", "t": "`$STRING`", "key$": "dateSubmitted", "index$": 1 }, "displayName": { "a": true, "h": "Display Name", "n": "displayName", "r": false, "sh": "The Form name displayed on the site", "t": "`$STRING`", "key$": "displayName", "index$": 2 }, "fields": { "a": true, "h": "Fields", "n": "fields", "r": false, "sh": "A collection of form field objects", "t": "`$OBJECT`", "key$": "fields", "index$": 3 }, "formElementId": { "a": true, "h": "Form Element Id", "n": "formElementId", "r": false, "sh": "The unique ID of the Form element", "t": "`$STRING`", "key$": "formElementId", "index$": 4 }, "formId": { "a": true, "h": "Form Id", "n": "formId", "r": false, "t": "`$STRING`", "key$": "formId", "index$": 5 }, "formResponse": { "a": true, "h": "Form Response", "n": "formResponse", "r": false, "sh": "The data submitted in the Form", "t": "`$OBJECT`", "key$": "formResponse", "index$": 6 }, "formSubmissionData": { "a": true, "h": "Form Submission Data", "n": "formSubmissionData", "r": false, "sh": "An existing **hidden field** defined on the form schema, and the corresponding value to set", "t": "`$OBJECT`", "key$": "formSubmissionData", "index$": 7 }, "id": { "a": true, "fo": "objectid", "h": "Id", "n": "id", "r": false, "sh": "The unique ID for the Form", "t": "`$STRING`", "key$": "id", "index$": 8 }, "lastUpdated": { "a": true, "fo": "date-time", "h": "Last Updated", "n": "lastUpdated", "r": false, "sh": "Date that the Form was last updated on", "t": "`$STRING`", "key$": "lastUpdated", "index$": 9 }, "localeId": { "a": true, "fo": "objectid", "h": "Locale Id", "n": "localeId", "r": false, "sh": "The ID of the locale the form was submitted from.", "t": "`$STRING`", "key$": "localeId", "index$": 10 }, "pageId": { "a": true, "fo": "objectid", "h": "Page Id", "n": "pageId", "r": false, "sh": "The unique ID for the Page on which the Form is placed", "t": "`$STRING`", "key$": "pageId", "index$": 11 }, "pageName": { "a": true, "h": "Page Name", "n": "pageName", "r": false, "sh": "The user-visible name of the Page where the Form is placed", "t": "`$STRING`", "key$": "pageName", "index$": 12 }, "responseSettings": { "a": true, "h": "Response Settings", "n": "responseSettings", "r": false, "sh": "Settings for form responses", "t": "`$OBJECT`", "key$": "responseSettings", "index$": 13 }, "siteDomainId": { "a": true, "fo": "objectid", "h": "Site Domain Id", "n": "siteDomainId", "r": false, "sh": "The unique ID corresponding to the site's Domain name", "t": "`$STRING`", "key$": "siteDomainId", "index$": 14 }, "siteId": { "a": true, "fo": "objectid", "h": "Site Id", "n": "siteId", "r": false, "sh": "The unique ID of the Site the Form belongs to", "t": "`$STRING`", "key$": "siteId", "index$": 15 }, "workspaceId": { "a": true, "fo": "objectid", "h": "Workspace Id", "n": "workspaceId", "r": false, "sh": "The unique ID of the Workspace the Site belongs to", "t": "`$STRING`", "key$": "workspaceId", "index$": 16 } }, "id": { "field": "id", "name": "id" }, "name": "form", "op": { "list": { "input": "data", "name": "list", "points": [{ "a": true, "co": { "id": "GET /sites/{site_id}/form_submissions", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 0 }], "query": [{ "a": true, "ex": "18259716-3e5a-646a-5f41-5dc4b9405aa0", "k": "query", "n": "element_id", "or": "element_id", "r": false, "t": "`$STRING`", "index$": 0 }, { "a": true, "ex": 100, "k": "query", "n": "limit", "or": "limit", "r": false, "t": "`$INTEGER`", "index$": 1 }, { "a": true, "ex": 0, "k": "query", "n": "offset", "or": "offset", "r": false, "t": "`$INTEGER`", "index$": 2 }] }, "k": "http", "m": "GET", "o": "/sites/{site_id}/form_submissions", "q": { "exist": ["element_id", "limit", "offset", "site_id"] }, "r": {}, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "form_submissions" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }, { "a": true, "co": { "id": "GET /sites/{site_id}/forms/{form_id}/submissions", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "id", "or": "form_id", "r": true, "t": "`$STRING`", "index$": 0 }, { "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 1 }], "query": [{ "a": true, "ex": 100, "k": "query", "n": "limit", "or": "limit", "r": false, "t": "`$INTEGER`", "index$": 0 }, { "a": true, "ex": 0, "k": "query", "n": "offset", "or": "offset", "r": false, "t": "`$INTEGER`", "index$": 1 }] }, "k": "http", "m": "GET", "o": "/sites/{site_id}/forms/{form_id}/submissions", "q": { "$action": "submission", "exist": ["id", "limit", "offset", "site_id"] }, "r": { "param": { "form_id": "id" } }, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "forms" }, { "var": "id" }, { "lit": "submissions" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 1 }, { "a": true, "co": { "id": "GET /forms/{form_id}/submissions", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "id", "or": "form_id", "r": true, "t": "`$STRING`", "index$": 0 }], "query": [{ "a": true, "ex": 100, "k": "query", "n": "limit", "or": "limit", "r": false, "t": "`$INTEGER`", "index$": 0 }, { "a": true, "ex": 0, "k": "query", "n": "offset", "or": "offset", "r": false, "t": "`$INTEGER`", "index$": 1 }] }, "k": "http", "m": "GET", "o": "/forms/{form_id}/submissions", "q": { "$action": "submission", "exist": ["id", "limit", "offset"] }, "r": { "param": { "form_id": "id" } }, "s": [{ "lit": "forms" }, { "var": "id" }, { "lit": "submissions" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 2 }, { "a": true, "co": { "id": "GET /sites/{site_id}/forms", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 0 }], "query": [{ "a": true, "ex": 100, "k": "query", "n": "limit", "or": "limit", "r": false, "t": "`$INTEGER`", "index$": 0 }, { "a": true, "ex": 0, "k": "query", "n": "offset", "or": "offset", "r": false, "t": "`$INTEGER`", "index$": 1 }] }, "k": "http", "m": "GET", "o": "/sites/{site_id}/forms", "q": { "exist": ["limit", "offset", "site_id"] }, "r": {}, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "forms" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 3 }], "key$": "list" }, "load": { "input": "data", "name": "load", "points": [{ "a": true, "co": { "id": "GET /sites/{site_id}/form_submissions/{form_submission_id}", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "form_submission_id", "or": "form_submission_id", "r": true, "t": "`$STRING`", "index$": 0 }, { "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 1 }] }, "k": "http", "m": "GET", "o": "/sites/{site_id}/form_submissions/{form_submission_id}", "q": { "exist": ["form_submission_id", "site_id"] }, "r": {}, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "form_submissions" }, { "var": "form_submission_id" }], "t": { "req": "`reqdata`", "res": "`body.formResponse`" }, "index$": 0 }, { "a": true, "co": { "id": "GET /form_submissions/{form_submission_id}", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "form_submission_id", "or": "form_submission_id", "r": true, "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "GET", "o": "/form_submissions/{form_submission_id}", "q": { "exist": ["form_submission_id"] }, "r": {}, "s": [{ "lit": "form_submissions" }, { "var": "form_submission_id" }], "t": { "req": "`reqdata`", "res": "`body.formResponse`" }, "index$": 0 }, { "a": true, "co": { "id": "GET /forms/{form_id}", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "id", "or": "form_id", "r": true, "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "GET", "o": "/forms/{form_id}", "q": { "exist": ["id"] }, "r": { "param": { "form_id": "id" } }, "s": [{ "lit": "forms" }, { "var": "id" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 2 }], "key$": "load" }, "remove": { "input": "data", "name": "remove", "points": [{ "a": true, "co": { "id": "DELETE /sites/{site_id}/form_submissions/{form_submission_id}", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "form_submission_id", "or": "form_submission_id", "r": true, "t": "`$STRING`", "index$": 0 }, { "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 1 }] }, "k": "http", "m": "DELETE", "o": "/sites/{site_id}/form_submissions/{form_submission_id}", "q": { "exist": ["form_submission_id", "site_id"] }, "r": {}, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "form_submissions" }, { "var": "form_submission_id" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }, { "a": true, "co": { "id": "DELETE /form_submissions/{form_submission_id}", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "form_submission_id", "or": "form_submission_id", "r": true, "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "DELETE", "o": "/form_submissions/{form_submission_id}", "q": { "exist": ["form_submission_id"] }, "r": {}, "s": [{ "lit": "form_submissions" }, { "var": "form_submission_id" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 1 }], "key$": "remove" }, "update": { "input": "data", "name": "update", "points": [{ "a": true, "co": { "id": "PATCH /sites/{site_id}/form_submissions/{form_submission_id}", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "form_submission_id", "or": "form_submission_id", "r": true, "t": "`$STRING`", "index$": 0 }, { "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 1 }] }, "k": "http", "m": "PATCH", "o": "/sites/{site_id}/form_submissions/{form_submission_id}", "q": { "exist": ["form_submission_id", "site_id"] }, "r": {}, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "form_submissions" }, { "var": "form_submission_id" }], "t": { "req": "`reqdata`", "res": "`body.formResponse`" }, "index$": 0 }, { "a": true, "co": { "id": "PATCH /form_submissions/{form_submission_id}", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "form_submission_id", "or": "form_submission_id", "r": true, "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "PATCH", "o": "/form_submissions/{form_submission_id}", "q": { "exist": ["form_submission_id"] }, "r": {}, "s": [{ "lit": "form_submissions" }, { "var": "form_submission_id" }], "t": { "req": "`reqdata`", "res": "`body.formResponse`" }, "index$": 1 }], "key$": "update" } }, "relations": { "ancestors": [["$.main.kit.entity.site"], ["$.main.kit.entity.site"]] }, "key$": "form", "name__orig": "form", "Name": "Form", "name_": "form", "name-": "form", "NAME": "FORM", "index$": 8 }, { "active": true, "entity": "form", "key$": "BasicFormFlow", "kind": "basic", "name": "BasicFormFlow", "param": {}, "step": [{ "a": true, "d": {}, "i": {}, "m": { "site_id": "site01" }, "o": "list", "s": [], "v": [{ "apply": "ItemExists", "def": { "ref": "form_ref01" } }], "index$": 0 }, { "a": true, "d": {}, "i": { "ref": "form_ref01", "srcdatavar": "form_ref01_data", "suffix": "_up0", "textfield": "createdOn" }, "m": {}, "o": "update", "s": [{ "apply": "TextFieldMark", "def": { "mark": "Mark01-form_ref01" } }], "v": [], "index$": 1 }, { "a": true, "d": {}, "i": { "ref": "form_ref01", "srcdatavar": "form_ref01_data", "suffix": "_dt0" }, "m": { "id": "form01" }, "o": "load", "s": [], "v": [{ "apply": "TextFieldMark", "def": { "mark": "Mark01-form_ref01" } }], "index$": 2 }] }, 'Form', { "GET /sites/{site_id}/form_submissions": { "protocol": "http", "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }, { "name": "elementId", "in": "query", "allowEmptyValue": true, "description": "Identifier for an element", "example": "18259716-3e5a-646a-5f41-5dc4b9405aa0", "required": false, "schema": { "type": "string", "default": null }, "index$": 1 }, { "in": "query", "example": 0, "allowEmptyValue": true, "name": "offset", "description": "Offset used for pagination if the results have more than limit records", "required": false, "schema": { "type": "integer" }, "index$": 2 }, { "in": "query", "allowEmptyValue": true, "name": "limit", "example": 100, "description": "Maximum number of records to be returned (max limit: 100)", "required": false, "schema": { "type": "integer" }, "index$": 3 }] }, "GET /sites/{site_id}/forms/{form_id}/submissions": { "protocol": "http", "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }, { "name": "form_id", "in": "path", "description": "Unique identifier for a Form", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid" }, "index$": 1 }, { "in": "query", "example": 0, "allowEmptyValue": true, "name": "offset", "description": "Offset used for pagination if the results have more than limit records", "required": false, "schema": { "type": "integer" }, "index$": 2 }, { "in": "query", "allowEmptyValue": true, "name": "limit", "example": 100, "description": "Maximum number of records to be returned (max limit: 100)", "required": false, "schema": { "type": "integer" }, "index$": 3 }] }, "GET /forms/{form_id}/submissions": { "protocol": "http", "parameters": [{ "name": "form_id", "in": "path", "description": "Unique identifier for a Form", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid" }, "index$": 0 }, { "in": "query", "example": 0, "allowEmptyValue": true, "name": "offset", "description": "Offset used for pagination if the results have more than limit records", "required": false, "schema": { "type": "integer" }, "index$": 1 }, { "in": "query", "allowEmptyValue": true, "name": "limit", "example": 100, "description": "Maximum number of records to be returned (max limit: 100)", "required": false, "schema": { "type": "integer" }, "index$": 2 }] }, "GET /sites/{site_id}/forms": { "protocol": "http", "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }, { "in": "query", "allowEmptyValue": true, "name": "limit", "example": 100, "description": "Maximum number of records to be returned (max limit: 100)", "required": false, "schema": { "type": "integer" }, "index$": 1 }, { "in": "query", "example": 0, "allowEmptyValue": true, "name": "offset", "description": "Offset used for pagination if the results have more than limit records", "required": false, "schema": { "type": "integer" }, "index$": 2 }] }, "GET /sites/{site_id}/form_submissions/{form_submission_id}": { "protocol": "http", "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }, { "name": "form_submission_id", "in": "path", "description": "Unique identifier for a Form Submission", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid" }, "index$": 1 }] }, "GET /form_submissions/{form_submission_id}": { "protocol": "http", "parameters": [{ "name": "form_submission_id", "in": "path", "description": "Unique identifier for a Form Submission", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid" }, "index$": 0 }] }, "GET /forms/{form_id}": { "protocol": "http", "parameters": [{ "name": "form_id", "in": "path", "description": "Unique identifier for a Form", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid" }, "index$": 0 }] }, "DELETE /sites/{site_id}/form_submissions/{form_submission_id}": { "protocol": "http", "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }, { "name": "form_submission_id", "in": "path", "description": "Unique identifier for a Form Submission", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid" }, "index$": 1 }] }, "DELETE /form_submissions/{form_submission_id}": { "protocol": "http", "parameters": [{ "name": "form_submission_id", "in": "path", "description": "Unique identifier for a Form Submission", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid" }, "index$": 0 }] }, "PATCH /sites/{site_id}/form_submissions/{form_submission_id}": { "protocol": "http", "requestBody": { "required": true, "content": { "application/json": { "schema": { "properties": { "formSubmissionData": { "type": "object", "description": "An existing **hidden field** defined on the form schema, and the corresponding value to set", "example": { "hidden-field-name": "new value" }, "key$": "formSubmissionData" } }, "index$": 1 } } } }, "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }, { "name": "form_submission_id", "in": "path", "description": "Unique identifier for a Form Submission", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid" }, "index$": 1 }] }, "PATCH /form_submissions/{form_submission_id}": { "protocol": "http", "requestBody": { "required": true, "content": { "application/json": { "schema": { "properties": { "formSubmissionData": { "type": "object", "description": "An existing **hidden field** defined on the form schema, and the corresponding value to set", "example": { "hidden-field-name": "new value" }, "key$": "formSubmissionData" } }, "index$": 1 } } } }, "parameters": [{ "name": "form_submission_id", "in": "path", "description": "Unique identifier for a Form Submission", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid" }, "index$": 0 }] } });
        }
        const client = setup.client;
        const struct = setup.struct;
        const isempty = struct.isempty;
        const select = struct.select;
        let form_ref01_data = Object.values(setup.data.existing.form)[0];
        // LIST
        const form_ref01_ent = client.Form();
        const form_ref01_match = {};
        form_ref01_match['site_id'] = setup.idmap['site01'];
        const form_ref01_list = (await form_ref01_ent.list(form_ref01_match)).map((e) => e.data());
        // UPDATE
        const form_ref01_data_up0 = {};
        form_ref01_data_up0.id = form_ref01_data.id;
        const form_ref01_markdef_up0 = { name: 'createdOn', value: 'Mark01-form_ref01_' + setup.now };
        form_ref01_data_up0[form_ref01_markdef_up0.name] = form_ref01_markdef_up0.value;
        const form_ref01_resdata_up0 = (await form_ref01_ent.update(form_ref01_data_up0)).data();
        (0, node_assert_1.default)(form_ref01_resdata_up0.id === form_ref01_data_up0.id);
        (0, node_assert_1.default)(form_ref01_resdata_up0[form_ref01_markdef_up0.name] === form_ref01_markdef_up0.value);
        // LOAD
        const form_ref01_match_dt0 = {};
        form_ref01_match_dt0.id = form_ref01_data.id;
        const form_ref01_data_dt0 = (await form_ref01_ent.load(form_ref01_match_dt0)).data();
        (0, node_assert_1.default)(form_ref01_data_dt0.id === form_ref01_data.id);
    });
});
function basicSetup(extra) {
    // TODO: fix test def options
    const options = {}; // null
    // TODO: needs test utility to resolve path
    const entityDataFile = node_path_1.default.resolve(__dirname, '../../../../.sdk/test/entity/form/FormTestData.json');
    // TODO: file ready util needed?
    const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8');
    // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
    const entityData = JSON.parse(entityDataSource);
    options.entity = entityData.existing;
    let client = __1.WebflowSDK.test(options, extra);
    const struct = client.utility().struct;
    const merge = struct.merge;
    const transform = struct.transform;
    let idmap = transform(['form01', 'form02', 'form03', 'site01', 'site02', 'site03'], {
        '`$PACK`': ['', {
                '`$KEY`': '`$COPY`',
                '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
            }]
    });
    const env = (0, utility_1.envOverride)({
        'WEBFLOW_TEST_FORM_ENTID': idmap,
        'WEBFLOW_TEST_LIVE': 'FALSE',
        'WEBFLOW_TEST_EXPLAIN': 'FALSE',
        'WEBFLOW_APIKEY': '',
    });
    idmap = env['WEBFLOW_TEST_FORM_ENTID'];
    const live = 'TRUE' === env.WEBFLOW_TEST_LIVE;
    const transport = (0, live_runner_1.createLiveTransport)();
    if (live) {
        const rawIds = process.env['WEBFLOW_TEST_FORM_ENTID'];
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
//# sourceMappingURL=FormEntity.test.js.map