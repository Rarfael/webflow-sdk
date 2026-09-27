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
(0, node_test_1.describe)('CustomFontEntity', async () => {
    // Per-test live pacing. Delay is read from sdk-test-control.json's
    // `test.live.delayMs`; only sleeps when WEBFLOW_TEST_LIVE=TRUE.
    (0, node_test_1.afterEach)((0, utility_1.liveDelay)('WEBFLOW_TEST_LIVE'));
    (0, node_test_1.test)('instance', async () => {
        const testsdk = __1.WebflowSDK.test();
        const ent = testsdk.CustomFont();
        (0, node_assert_1.default)(null != ent);
    });
    (0, node_test_1.test)('basic', async (t) => {
        const live = 'TRUE' === process.env.WEBFLOW_TEST_LIVE;
        for (const op of ['create', 'list', 'update', 'load', 'remove']) {
            if (!live && (0, utility_1.maybeSkipControl)(t, 'entityOp', 'custom_font.' + op, live))
                return;
        }
        const setup = basicSetup();
        if (setup.live) {
            return (0, live_entity_1.runLiveEntity)(setup, { "active": true, "alias": { "field": {} }, "fields": { "axes": { "a": true, "h": "Axes", "n": "axes", "op": { "create": { "req": false, "type": "`$ARRAY`" } }, "r": true, "sh": "Variable font axes.", "t": "`$ARRAY`", "key$": "axes", "index$": 0 }, "fileHash": { "a": true, "h": "File Hash", "n": "fileHash", "r": true, "sh": "Lowercase hex MD5 hash of the font binary (exactly 32 characters)", "t": "`$STRING`", "key$": "fileHash", "index$": 1 }, "fileName": { "a": true, "h": "File Name", "n": "fileName", "r": true, "ro": true, "sh": "The file name supplied at upload time", "t": "`$STRING`", "key$": "fileName", "index$": 2 }, "fontDisplay": { "a": true, "h": "Font Display", "n": "fontDisplay", "op": { "update": { "req": false, "type": "`$STRING`" } }, "r": true, "sh": "The CSS font-display value", "t": "`$STRING`", "key$": "fontDisplay", "index$": 3 }, "fontFamily": { "a": true, "h": "Font Family", "n": "fontFamily", "op": { "update": { "req": false, "type": "`$STRING`" } }, "r": true, "sh": "The CSS font-family name.", "t": "`$STRING`", "key$": "fontFamily", "index$": 4 }, "format": { "a": true, "h": "Format", "n": "format", "r": true, "ro": true, "sh": "The font file format, derived from the file extension.", "t": "`$STRING`", "key$": "format", "index$": 5 }, "hostedUrl": { "a": true, "fo": "uri", "h": "Hosted Url", "n": "hostedUrl", "r": true, "ro": true, "sh": "CDN URL for the font binary", "t": "`$STRING`", "key$": "hostedUrl", "index$": 6 }, "id": { "a": true, "fo": "objectid", "h": "Id", "n": "id", "r": true, "ro": true, "sh": "Unique identifier for the custom font", "t": "`$STRING`", "key$": "id", "index$": 7 }, "italic": { "a": true, "h": "Italic", "n": "italic", "op": { "update": { "req": false, "type": "`$BOOLEAN`" } }, "r": true, "sh": "Whether the font is italic", "t": "`$BOOLEAN`", "key$": "italic", "index$": 8 }, "weight": { "a": true, "h": "Weight", "n": "weight", "op": { "update": { "req": false, "type": "`$INTEGER`" } }, "r": true, "sh": "The CSS font-weight value (1–1000)", "t": "`$INTEGER`", "key$": "weight", "index$": 9 } }, "id": { "field": "id", "name": "id" }, "name": "custom_font", "op": { "create": { "input": "data", "name": "create", "points": [{ "a": true, "co": { "id": "POST /sites/{site_id}/custom_fonts", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "POST", "o": "/sites/{site_id}/custom_fonts", "q": { "exist": ["site_id"] }, "r": {}, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "custom_fonts" }], "t": { "req": { "axes": "`reqdata.axis`", "fileHash": "`reqdata.file_hash`", "fileName": "`reqdata.file_name`", "fontDisplay": "`reqdata.font_display`", "fontFamily": "`reqdata.font_family`", "italic": "`reqdata.italic`", "weight": "`reqdata.weight`" }, "res": "`body`" }, "index$": 0 }, { "a": true, "co": { "id": "POST /sites/{site_id}/custom_fonts/batchCreate", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "POST", "o": "/sites/{site_id}/custom_fonts/batchCreate", "q": { "$action": "batch_create", "exist": ["site_id"] }, "r": {}, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "custom_fonts" }, { "lit": "batchCreate" }], "t": { "req": { "items": "`reqdata.item`" }, "res": "`body`" }, "index$": 1 }, { "a": true, "co": { "id": "POST /sites/{site_id}/custom_fonts/batchDelete", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "POST", "o": "/sites/{site_id}/custom_fonts/batchDelete", "q": { "$action": "batch_delete", "exist": ["site_id"] }, "r": {}, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "custom_fonts" }, { "lit": "batchDelete" }], "t": { "req": { "items": "`reqdata.item`" }, "res": "`body`" }, "index$": 2 }], "key$": "create" }, "list": { "input": "data", "name": "list", "points": [{ "a": true, "co": { "id": "GET /sites/{site_id}/custom_fonts", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 0 }], "query": [{ "a": true, "ex": 100, "k": "query", "n": "limit", "or": "limit", "r": false, "t": "`$INTEGER`", "index$": 0 }, { "a": true, "ex": 0, "k": "query", "n": "offset", "or": "offset", "r": false, "t": "`$INTEGER`", "index$": 1 }] }, "k": "http", "m": "GET", "o": "/sites/{site_id}/custom_fonts", "q": { "exist": ["limit", "offset", "site_id"] }, "r": {}, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "custom_fonts" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "list" }, "load": { "input": "data", "name": "load", "points": [{ "a": true, "co": { "id": "GET /sites/{site_id}/custom_fonts/{font_id}", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "66f3a1b2c4d5e6f7a8b9c0d1", "k": "param", "n": "id", "or": "font_id", "r": true, "t": "`$STRING`", "index$": 0 }, { "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 1 }] }, "k": "http", "m": "GET", "o": "/sites/{site_id}/custom_fonts/{font_id}", "q": { "exist": ["id", "site_id"] }, "r": { "param": { "font_id": "id" } }, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "custom_fonts" }, { "var": "id" }], "t": { "req": "`reqdata`", "res": "`body.customFont`" }, "index$": 0 }], "key$": "load" }, "remove": { "input": "data", "name": "remove", "points": [{ "a": true, "co": { "id": "DELETE /sites/{site_id}/custom_fonts/{font_id}", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "66f3a1b2c4d5e6f7a8b9c0d1", "k": "param", "n": "id", "or": "font_id", "r": true, "t": "`$STRING`", "index$": 0 }, { "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 1 }] }, "k": "http", "m": "DELETE", "o": "/sites/{site_id}/custom_fonts/{font_id}", "q": { "exist": ["id", "site_id"] }, "r": { "param": { "font_id": "id" } }, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "custom_fonts" }, { "var": "id" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "remove" }, "update": { "input": "data", "name": "update", "points": [{ "a": true, "co": { "id": "PATCH /sites/{site_id}/custom_fonts/{font_id}", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "66f3a1b2c4d5e6f7a8b9c0d1", "k": "param", "n": "id", "or": "font_id", "r": true, "t": "`$STRING`", "index$": 0 }, { "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 1 }] }, "k": "http", "m": "PATCH", "o": "/sites/{site_id}/custom_fonts/{font_id}", "q": { "exist": ["id", "site_id"] }, "r": { "param": { "font_id": "id" } }, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "custom_fonts" }, { "var": "id" }], "t": { "req": { "fontDisplay": "`reqdata.font_display`", "fontFamily": "`reqdata.font_family`", "italic": "`reqdata.italic`", "weight": "`reqdata.weight`" }, "res": "`body.customFont`" }, "index$": 0 }, { "a": true, "co": { "id": "PUT /sites/{site_id}/custom_fonts/{font_id}/file", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "66f3a1b2c4d5e6f7a8b9c0d1", "k": "param", "n": "id", "or": "font_id", "r": true, "t": "`$STRING`", "index$": 0 }, { "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 1 }] }, "k": "http", "m": "PUT", "o": "/sites/{site_id}/custom_fonts/{font_id}/file", "q": { "$action": "file", "exist": ["id", "site_id"] }, "r": { "param": { "font_id": "id" } }, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "custom_fonts" }, { "var": "id" }, { "lit": "file" }], "t": { "req": { "axes": "`reqdata.axis`", "fileHash": "`reqdata.file_hash`", "fileName": "`reqdata.file_name`" }, "res": "`body`" }, "index$": 1 }], "key$": "update" } }, "relations": { "ancestors": [["$.main.kit.entity.site"]] }, "key$": "custom_font", "name__orig": "custom_font", "Name": "CustomFont", "name_": "custom_font", "name-": "custom-font", "NAME": "CUSTOM_FONT", "index$": 7 }, { "active": true, "entity": "custom_font", "key$": "BasicCustomFontFlow", "kind": "basic", "name": "BasicCustomFontFlow", "param": {}, "step": [{ "a": true, "d": {}, "i": { "ref": "custom_font_ref01" }, "m": { "site_id": "site01" }, "o": "create", "s": [], "v": [], "index$": 0 }, { "a": true, "d": {}, "i": {}, "m": { "site_id": "site01" }, "o": "list", "s": [], "v": [{ "apply": "ItemExists", "def": { "ref": "custom_font_ref01" } }], "index$": 1 }, { "a": true, "d": { "site_id": "site01" }, "i": { "ref": "custom_font_ref01", "srcdatavar": "custom_font_ref01_data", "suffix": "_up0", "textfield": "fileHash" }, "m": {}, "o": "update", "s": [{ "apply": "TextFieldMark", "def": { "mark": "Mark01-custom_font_ref01" } }], "v": [], "index$": 2 }, { "a": true, "d": {}, "i": { "ref": "custom_font_ref01", "srcdatavar": "custom_font_ref01_data", "suffix": "_dt0" }, "m": { "id": "custom_font01", "site_id": "site01" }, "o": "load", "s": [], "v": [{ "apply": "TextFieldMark", "def": { "mark": "Mark01-custom_font_ref01" } }], "index$": 3 }, { "a": true, "d": {}, "i": { "ref": "custom_font_ref01", "suffix": "_rm0" }, "m": { "id": "custom_font01", "site_id": "site01" }, "o": "remove", "s": [], "v": [], "index$": 4 }, { "a": true, "d": {}, "i": { "suffix": "_rt0" }, "m": { "site_id": "site01" }, "o": "list", "s": [], "v": [{ "apply": "ItemNotExists", "def": { "ref": "custom_font_ref01" } }], "index$": 5 }] }, 'CustomFont', { "POST /sites/{site_id}/custom_fonts": { "protocol": "http", "requestBody": { "required": true, "content": { "application/json": { "schema": { "type": "object", "description": "Information about the custom font to create", "additionalProperties": false, "required": ["fileName", "fileHash", "fontFamily", "weight", "italic", "fontDisplay"], "properties": { "fileName": { "type": "string", "example": "AcmeSans-Regular.woff2", "description": "File name including extension. Accepted extensions are `.woff2`, `.woff`, `.ttf`, `.otf`, and `.eot`. Maximum 256 characters.", "key$": "fileName" }, "fileHash": { "type": "string", "example": "3c7d87c9575702bc3b1e991f4d3c638e", "description": "Lowercase hex MD5 hash of the font binary (exactly 32 characters)", "key$": "fileHash" }, "fontFamily": { "type": "string", "example": "Acme Sans", "description": "The CSS font-family name (1-256 characters). Commas are stripped server-side.", "key$": "fontFamily" }, "weight": { "type": "integer", "minimum": 1, "maximum": 1000, "example": 400, "description": "CSS font-weight value (1-1000)", "key$": "weight" }, "italic": { "type": "boolean", "example": false, "description": "Whether the font is italic", "key$": "italic" }, "fontDisplay": { "type": "string", "enum": ["auto", "block", "swap", "fallback", "optional"], "example": "swap", "description": "CSS font-display value", "key$": "fontDisplay" }, "axes": { "type": "array", "maxItems": 16, "items": { "description": "A variable font axis definition", "required": ["tag", "min", "max", "defaultValue"], "properties": { "tag": { "type": "string", "minLength": 4, "maxLength": 4, "pattern": "^[\\x20-\\x7E]{4}$", "example": "wght", "description": "The four-character OpenType axis tag, consisting of exactly 4 printable ASCII characters (for example, `wght`, `opsz`, `slnt`, `wdth`)" }, "name": { "type": "string", "maxLength": 64, "example": "Weight", "description": "Optional human-readable label for the axis" }, "min": { "type": "number", "example": 100, "description": "Minimum value for the axis" }, "max": { "type": "number", "example": 900, "description": "Maximum value for the axis" }, "defaultValue": { "type": "number", "example": 400, "description": "Default value for the axis. Must be between `min` and `max` (inclusive). Violating this constraint returns `400 BadArgument` with an error prefixed `fontMetadata.axes`." } } }, "description": "Variable font axes. Omit or pass an empty array for static fonts.", "key$": "axes" } }, "index$": 1 } } } }, "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }] }, "POST /sites/{site_id}/custom_fonts/batchCreate": { "protocol": "http", "requestBody": { "required": true, "content": { "application/json": { "schema": { "type": "object", "description": "Request body for bulk-registering custom fonts", "additionalProperties": false, "required": ["items"], "properties": { "items": { "type": "array", "minItems": 1, "maxItems": 25, "description": "The custom fonts to register. Each item uses the same shape as the single-font create request.", "items": { "type": "object", "additionalProperties": false, "required": ["fileName", "fileHash", "fontFamily", "weight", "italic", "fontDisplay"], "properties": { "fileName": { "type": "string", "example": "AcmeSans-Regular.woff2", "description": "File name including extension. Accepted extensions are `.woff2`, `.woff`, `.ttf`, `.otf`, and `.eot`. Maximum 256 characters." }, "fileHash": { "type": "string", "example": "3c7d87c9575702bc3b1e991f4d3c638e", "description": "Lowercase hex MD5 hash of the font binary (exactly 32 characters)" }, "fontFamily": { "type": "string", "example": "Acme Sans", "description": "The CSS font-family name (1-256 characters). Commas are stripped server-side." }, "weight": { "type": "integer", "minimum": 1, "maximum": 1000, "example": 400, "description": "CSS font-weight value (1-1000)" }, "italic": { "type": "boolean", "example": false, "description": "Whether the font is italic" }, "fontDisplay": { "type": "string", "enum": [], "example": "swap", "description": "CSS font-display value" }, "axes": { "type": "array", "maxItems": 16, "items": {}, "description": "Variable font axes. Omit or pass an empty array for static fonts." } } } } } } } } }, "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }] }, "POST /sites/{site_id}/custom_fonts/batchDelete": { "protocol": "http", "requestBody": { "required": true, "content": { "application/json": { "schema": { "type": "object", "description": "Request body for bulk-deleting custom fonts", "additionalProperties": false, "required": ["items"], "properties": { "items": { "type": "array", "minItems": 1, "maxItems": 100, "items": { "type": "object", "additionalProperties": false, "required": ["id"], "properties": { "id": { "type": "string", "format": "objectid", "example": "66f3a1b2c4d5e6f7a8b9c0d1", "description": "The ID of the custom font to delete" } } } } } } } } }, "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }] }, "GET /sites/{site_id}/custom_fonts": { "protocol": "http", "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }, { "in": "query", "example": 0, "allowEmptyValue": true, "name": "offset", "description": "Offset used for pagination if the results have more than limit records", "required": false, "schema": { "type": "integer" }, "index$": 1 }, { "in": "query", "allowEmptyValue": true, "name": "limit", "example": 100, "description": "Maximum number of records to be returned (max limit: 100)", "required": false, "schema": { "type": "integer" }, "index$": 2 }] }, "GET /sites/{site_id}/custom_fonts/{font_id}": { "protocol": "http", "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }, { "name": "font_id", "in": "path", "description": "Unique identifier for a custom font on a site", "example": "66f3a1b2c4d5e6f7a8b9c0d1", "required": true, "schema": { "type": "string", "format": "objectid" }, "index$": 1 }] }, "DELETE /sites/{site_id}/custom_fonts/{font_id}": { "protocol": "http", "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }, { "name": "font_id", "in": "path", "description": "Unique identifier for a custom font on a site", "example": "66f3a1b2c4d5e6f7a8b9c0d1", "required": true, "schema": { "type": "string", "format": "objectid" }, "index$": 1 }] }, "PATCH /sites/{site_id}/custom_fonts/{font_id}": { "protocol": "http", "requestBody": { "required": true, "content": { "application/json": { "schema": { "type": "object", "description": "Metadata fields to update. At least one field is required.", "additionalProperties": false, "minProperties": 1, "properties": { "fontFamily": { "type": "string", "example": "Acme Sans", "description": "The CSS font-family name (1-256 characters)", "key$": "fontFamily" }, "weight": { "type": "integer", "minimum": 1, "maximum": 1000, "example": 400, "description": "CSS font-weight value (1-1000)", "key$": "weight" }, "italic": { "type": "boolean", "example": false, "description": "Whether the font is italic", "key$": "italic" }, "fontDisplay": { "type": "string", "enum": ["auto", "block", "swap", "fallback", "optional"], "example": "swap", "description": "CSS font-display value", "key$": "fontDisplay" } }, "index$": 1 } } } }, "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }, { "name": "font_id", "in": "path", "description": "Unique identifier for a custom font on a site", "example": "66f3a1b2c4d5e6f7a8b9c0d1", "required": true, "schema": { "type": "string", "format": "objectid" }, "index$": 1 }] }, "PUT /sites/{site_id}/custom_fonts/{font_id}/file": { "protocol": "http", "requestBody": { "required": true, "content": { "application/json": { "schema": { "type": "object", "description": "Information about the replacement font binary", "additionalProperties": false, "required": ["fileName", "fileHash"], "properties": { "fileName": { "type": "string", "example": "AcmeSans-Regular-v2.woff2", "description": "File name including extension. Accepted extensions are `.woff2`, `.woff`, `.ttf`, `.otf`, and `.eot`. Maximum 256 characters." }, "fileHash": { "type": "string", "example": "3c7d87c9575702bc3b1e991f4d3c638e", "description": "Lowercase hex MD5 hash of the font binary (exactly 32 characters)" }, "axes": { "type": "array", "maxItems": 16, "items": { "description": "A variable font axis definition", "required": ["tag", "min", "max", "defaultValue"], "properties": { "tag": { "type": "string", "minLength": 4, "maxLength": 4, "pattern": "^[\\x20-\\x7E]{4}$", "example": "wght", "description": "The four-character OpenType axis tag, consisting of exactly 4 printable ASCII characters (for example, `wght`, `opsz`, `slnt`, `wdth`)" }, "name": { "type": "string", "maxLength": 64, "example": "Weight", "description": "Optional human-readable label for the axis" }, "min": { "type": "number", "example": 100, "description": "Minimum value for the axis" }, "max": { "type": "number", "example": 900, "description": "Maximum value for the axis" }, "defaultValue": { "type": "number", "example": 400, "description": "Default value for the axis. Must be between `min` and `max` (inclusive). Violating this constraint returns `400 BadArgument` with an error prefixed `fontMetadata.axes`." } } }, "description": "Variable font axes for the replacement binary. Required when the existing font has a non-empty `axes` array." } } } } } }, "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }, { "name": "font_id", "in": "path", "description": "Unique identifier for a custom font on a site", "example": "66f3a1b2c4d5e6f7a8b9c0d1", "required": true, "schema": { "type": "string", "format": "objectid" }, "index$": 1 }] } });
        }
        const client = setup.client;
        const struct = setup.struct;
        const isempty = struct.isempty;
        const select = struct.select;
        // CREATE
        const custom_font_ref01_ent = client.CustomFont();
        let custom_font_ref01_data = setup.data.new.custom_font['custom_font_ref01'];
        custom_font_ref01_data['site_id'] = setup.idmap['site01'];
        custom_font_ref01_data = (await custom_font_ref01_ent.create(custom_font_ref01_data)).data();
        (0, node_assert_1.default)(null != custom_font_ref01_data.id);
        // LIST
        const custom_font_ref01_match = {};
        custom_font_ref01_match['site_id'] = setup.idmap['site01'];
        const custom_font_ref01_list = (await custom_font_ref01_ent.list(custom_font_ref01_match)).map((e) => e.data());
        (0, node_assert_1.default)(!isempty(select(custom_font_ref01_list, { id: custom_font_ref01_data.id })));
        // UPDATE
        const custom_font_ref01_data_up0 = {};
        custom_font_ref01_data_up0.id = custom_font_ref01_data.id;
        custom_font_ref01_data_up0['site_id'] = setup.idmap['site_id'];
        const custom_font_ref01_markdef_up0 = { name: 'fileHash', value: 'Mark01-custom_font_ref01_' + setup.now };
        custom_font_ref01_data_up0[custom_font_ref01_markdef_up0.name] = custom_font_ref01_markdef_up0.value;
        const custom_font_ref01_resdata_up0 = (await custom_font_ref01_ent.update(custom_font_ref01_data_up0)).data();
        (0, node_assert_1.default)(custom_font_ref01_resdata_up0.id === custom_font_ref01_data_up0.id);
        (0, node_assert_1.default)(custom_font_ref01_resdata_up0[custom_font_ref01_markdef_up0.name] === custom_font_ref01_markdef_up0.value);
        // LOAD
        const custom_font_ref01_match_dt0 = {};
        custom_font_ref01_match_dt0.id = custom_font_ref01_data.id;
        const custom_font_ref01_data_dt0 = (await custom_font_ref01_ent.load(custom_font_ref01_match_dt0)).data();
        (0, node_assert_1.default)(custom_font_ref01_data_dt0.id === custom_font_ref01_data.id);
        // REMOVE
        const custom_font_ref01_match_rm0 = { id: custom_font_ref01_data.id };
        await custom_font_ref01_ent.remove(custom_font_ref01_match_rm0);
        // LIST
        const custom_font_ref01_match_rt0 = {};
        custom_font_ref01_match_rt0['site_id'] = setup.idmap['site01'];
        const custom_font_ref01_list_rt0 = (await custom_font_ref01_ent.list(custom_font_ref01_match_rt0)).map((e) => e.data());
        (0, node_assert_1.default)(isempty(select(custom_font_ref01_list_rt0, { id: custom_font_ref01_data.id })));
    });
});
function basicSetup(extra) {
    // TODO: fix test def options
    const options = {}; // null
    // TODO: needs test utility to resolve path
    const entityDataFile = node_path_1.default.resolve(__dirname, '../../../../.sdk/test/entity/custom_font/CustomFontTestData.json');
    // TODO: file ready util needed?
    const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8');
    // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
    const entityData = JSON.parse(entityDataSource);
    options.entity = entityData.existing;
    let client = __1.WebflowSDK.test(options, extra);
    const struct = client.utility().struct;
    const merge = struct.merge;
    const transform = struct.transform;
    let idmap = transform(['custom_font01', 'custom_font02', 'custom_font03', 'site01', 'site02', 'site03'], {
        '`$PACK`': ['', {
                '`$KEY`': '`$COPY`',
                '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
            }]
    });
    const env = (0, utility_1.envOverride)({
        'WEBFLOW_TEST_CUSTOM_FONT_ENTID': idmap,
        'WEBFLOW_TEST_LIVE': 'FALSE',
        'WEBFLOW_TEST_EXPLAIN': 'FALSE',
        'WEBFLOW_APIKEY': '',
    });
    idmap = env['WEBFLOW_TEST_CUSTOM_FONT_ENTID'];
    const live = 'TRUE' === env.WEBFLOW_TEST_LIVE;
    const transport = (0, live_runner_1.createLiveTransport)();
    if (live) {
        const rawIds = process.env['WEBFLOW_TEST_CUSTOM_FONT_ENTID'];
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
//# sourceMappingURL=CustomFontEntity.test.js.map