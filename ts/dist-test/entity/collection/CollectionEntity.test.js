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
(0, node_test_1.describe)('CollectionEntity', async () => {
    // Per-test live pacing. Delay is read from sdk-test-control.json's
    // `test.live.delayMs`; only sleeps when WEBFLOW_TEST_LIVE=TRUE.
    (0, node_test_1.afterEach)((0, utility_1.liveDelay)('WEBFLOW_TEST_LIVE'));
    (0, node_test_1.test)('instance', async () => {
        const testsdk = __1.WebflowSDK.test();
        const ent = testsdk.Collection();
        (0, node_assert_1.default)(null != ent);
    });
    (0, node_test_1.test)('basic', async (t) => {
        const live = 'TRUE' === process.env.WEBFLOW_TEST_LIVE;
        for (const op of ['create', 'list', 'update', 'load', 'remove']) {
            if (!live && (0, utility_1.maybeSkipControl)(t, 'entityOp', 'collection.' + op, live))
                return;
        }
        const setup = basicSetup();
        if (setup.live) {
            return (0, live_entity_1.runLiveEntity)(setup, { "active": true, "alias": { "field": {} }, "fields": { "additionalProperties": { "a": true, "h": "Additional Properties", "n": "additionalProperties", "r": false, "t": "`$ANY`", "union": { "branches": 5, "count": 1, "depth": 0 }, "key$": "additionalProperties", "index$": 0 }, "createdOn": { "a": true, "fo": "date-time", "h": "Created On", "n": "createdOn", "r": false, "ro": true, "sh": "The date the collection was created", "t": "`$STRING`", "key$": "createdOn", "index$": 1 }, "displayName": { "a": true, "h": "Display Name", "n": "displayName", "op": { "list": { "req": false, "type": "`$STRING`" }, "update": { "req": false, "type": "`$STRING`" } }, "r": true, "sh": "Name given to the Collection", "t": "`$STRING`", "key$": "displayName", "index$": 2 }, "fieldGroups": { "a": true, "h": "Field Groups", "n": "fieldGroups", "r": false, "sh": "The list of field groups in the Collection", "t": "`$ARRAY`", "key$": "fieldGroups", "index$": 3 }, "fields": { "a": true, "h": "Fields", "n": "fields", "op": { "create": { "req": false, "type": "`$ARRAY`" } }, "r": true, "sh": "The list of fields in the Collection", "t": "`$ARRAY`", "union": { "branches": 5, "count": 1, "depth": 5 }, "key$": "fields", "index$": 4 }, "helpText": { "a": true, "h": "Help Text", "n": "helpText", "r": false, "sh": "Additional text to help anyone filling out this field", "t": "`$STRING`", "key$": "helpText", "index$": 5 }, "id": { "a": true, "fo": "objectid", "h": "Id", "n": "id", "r": true, "sh": "Unique identifier for a Collection", "t": "`$STRING`", "key$": "id", "index$": 6 }, "isRequired": { "a": true, "h": "Is Required", "n": "isRequired", "r": false, "sh": "Define whether a field is required in a collection", "t": "`$BOOLEAN`", "key$": "isRequired", "index$": 7 }, "lastUpdated": { "a": true, "fo": "date-time", "h": "Last Updated", "n": "lastUpdated", "r": false, "ro": true, "sh": "The date the collection was last updated", "t": "`$STRING`", "key$": "lastUpdated", "index$": 8 }, "singularName": { "a": true, "h": "Singular Name", "n": "singularName", "op": { "list": { "req": false, "type": "`$STRING`" }, "update": { "req": false, "type": "`$STRING`" } }, "r": true, "sh": "The name of one Item in Collection (e.g.", "t": "`$STRING`", "key$": "singularName", "index$": 9 }, "slug": { "a": true, "h": "Slug", "n": "slug", "r": false, "sh": "Slug of Collection in Site URL structure", "t": "`$STRING`", "key$": "slug", "index$": 10 } }, "id": { "field": "id", "name": "id" }, "name": "collection", "op": { "create": { "input": "data", "name": "create", "points": [{ "a": true, "co": { "id": "POST /collections/{collection_id}/fields", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63fc8c9a982ac9b8b745", "k": "param", "n": "id", "or": "collection_id", "r": true, "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "POST", "o": "/collections/{collection_id}/fields", "q": { "$action": "field", "exist": ["id"] }, "r": { "param": { "collection_id": "id" } }, "s": [{ "lit": "collections" }, { "var": "id" }, { "lit": "fields" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }, { "a": true, "co": { "id": "POST /sites/{site_id}/collections", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "POST", "o": "/sites/{site_id}/collections", "q": { "exist": ["site_id"] }, "r": {}, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "collections" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 1 }], "key$": "create" }, "list": { "input": "data", "name": "list", "points": [{ "a": true, "co": { "id": "GET /sites/{site_id}/collections", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "GET", "o": "/sites/{site_id}/collections", "q": { "exist": ["site_id"] }, "r": {}, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "collections" }], "t": { "req": "`reqdata`", "res": "`body.collections`" }, "index$": 0 }], "key$": "list" }, "load": { "input": "data", "name": "load", "points": [{ "a": true, "co": { "id": "GET /collections/{collection_id}", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63fc8c9a982ac9b8b745", "k": "param", "n": "id", "or": "collection_id", "r": true, "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "GET", "o": "/collections/{collection_id}", "q": { "exist": ["id"] }, "r": { "param": { "collection_id": "id" } }, "s": [{ "lit": "collections" }, { "var": "id" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "load" }, "remove": { "input": "data", "name": "remove", "points": [{ "a": true, "co": { "id": "DELETE /collections/{collection_id}/fields/{field_id}", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63fc8c9a982ac9b8b745", "k": "param", "n": "field_id", "or": "field_id", "r": true, "t": "`$STRING`", "index$": 0 }, { "a": true, "ex": "580e63fc8c9a982ac9b8b745", "k": "param", "n": "id", "or": "collection_id", "r": true, "t": "`$STRING`", "index$": 1 }] }, "k": "http", "m": "DELETE", "o": "/collections/{collection_id}/fields/{field_id}", "q": { "exist": ["field_id", "id"] }, "r": { "param": { "collection_id": "id" } }, "s": [{ "lit": "collections" }, { "var": "id" }, { "lit": "fields" }, { "var": "field_id" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }, { "a": true, "co": { "id": "DELETE /collections/{collection_id}", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63fc8c9a982ac9b8b745", "k": "param", "n": "id", "or": "collection_id", "r": true, "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "DELETE", "o": "/collections/{collection_id}", "q": { "exist": ["id"] }, "r": { "param": { "collection_id": "id" } }, "s": [{ "lit": "collections" }, { "var": "id" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 1 }], "key$": "remove" }, "update": { "input": "data", "name": "update", "points": [{ "a": true, "co": { "id": "PATCH /collections/{collection_id}/fields/{field_id}", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63fc8c9a982ac9b8b745", "k": "param", "n": "field_id", "or": "field_id", "r": true, "t": "`$STRING`", "index$": 0 }, { "a": true, "ex": "580e63fc8c9a982ac9b8b745", "k": "param", "n": "id", "or": "collection_id", "r": true, "t": "`$STRING`", "index$": 1 }] }, "k": "http", "m": "PATCH", "o": "/collections/{collection_id}/fields/{field_id}", "q": { "exist": ["field_id", "id"] }, "r": { "param": { "collection_id": "id" } }, "s": [{ "lit": "collections" }, { "var": "id" }, { "lit": "fields" }, { "var": "field_id" }], "t": { "req": "`reqdata`", "res": "`body.validations`" }, "index$": 0 }, { "a": true, "co": { "id": "PATCH /collections/{collection_id}", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63fc8c9a982ac9b8b745", "k": "param", "n": "id", "or": "collection_id", "r": true, "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "PATCH", "o": "/collections/{collection_id}", "q": { "exist": ["id"] }, "r": { "param": { "collection_id": "id" } }, "s": [{ "lit": "collections" }, { "var": "id" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 1 }], "key$": "update" } }, "relations": { "ancestors": [["$.main.kit.entity.site"]] }, "key$": "collection", "name__orig": "collection", "Name": "Collection", "name_": "collection", "name-": "collection", "NAME": "COLLECTION", "index$": 3 }, { "active": true, "entity": "collection", "key$": "BasicCollectionFlow", "kind": "basic", "name": "BasicCollectionFlow", "param": {}, "step": [{ "a": true, "d": {}, "i": { "ref": "collection_ref01" }, "m": { "site_id": "site01" }, "o": "create", "s": [], "v": [], "index$": 0 }, { "a": true, "d": {}, "i": {}, "m": { "site_id": "site01" }, "o": "list", "s": [], "v": [{ "apply": "ItemExists", "def": { "ref": "collection_ref01" } }], "index$": 1 }, { "a": true, "d": {}, "i": { "ref": "collection_ref01", "srcdatavar": "collection_ref01_data", "suffix": "_up0", "textfield": "displayName" }, "m": {}, "o": "update", "s": [{ "apply": "TextFieldMark", "def": { "mark": "Mark01-collection_ref01" } }], "v": [], "index$": 2 }, { "a": true, "d": {}, "i": { "ref": "collection_ref01", "srcdatavar": "collection_ref01_data", "suffix": "_dt0" }, "m": { "id": "collection01" }, "o": "load", "s": [], "v": [{ "apply": "TextFieldMark", "def": { "mark": "Mark01-collection_ref01" } }], "index$": 3 }, { "a": true, "d": {}, "i": { "ref": "collection_ref01", "suffix": "_rm0" }, "m": { "id": "collection01" }, "o": "remove", "s": [], "v": [], "index$": 4 }, { "a": true, "d": {}, "i": { "suffix": "_rt0" }, "m": { "site_id": "site01" }, "o": "list", "s": [], "v": [{ "apply": "ItemNotExists", "def": { "ref": "collection_ref01" } }], "index$": 5 }] }, 'Collection', { "POST /collections/{collection_id}/fields": { "protocol": "http", "requestBody": { "description": "The field to create", "required": true, "content": { "application/json": { "schema": { "description": "Details about the field of a collection", "examples": { "StaticField": { "id": "562ac0395358780a1f5e6fbc", "isEditable": true, "type": "RichText", "isRequired": false, "displayName": "Post Body", "helpText": "Add the body of your post here" }, "OptionField": { "id": "562ac0395358780a1f5e6fbc", "isEditable": true, "type": "Option", "isRequired": false, "displayName": "Post Type", "helpText": "Add the body of your post here", "metadata": { "options": [{ "name": "Feature" }, { "name": "News" }, { "name": "Product Highlight" }] } }, "ReferenceField": { "id": "562ac0395358780a1f5e6fbd", "isEditable": true, "type": "Reference", "isRequired": false, "displayName": "Author", "helpText": "Add the post author here", "metadata": { "collectionId": "63692ab61fb2852f582ba8f5" } } }, "oneOf": [{ "type": "object", "x-fern-type-name": "Static Field", "title": "Static Field", "required": ["type", "displayName"], "properties": { "id": { "type": "string", "format": "objectid", "description": "Unique identifier for a Field", "example": "562ac0395358780a1f5e6fbd", "readOnly": true }, "isEditable": { "type": "boolean", "description": "Define whether the field is editable", "readOnly": true, "example": true }, "isRequired": { "type": "boolean", "description": "define whether a field is required in a collection" }, "type": { "type": "string", "enum": ["Color", "DateTime", "Email", "File", "Image", "Link", "MultiImage", "Number", "Phone", "PlainText", "RichText", "Switch", "VideoLink"], "description": "Choose these appropriate field type for your collection data" }, "displayName": { "type": "string", "description": "The name of a field" }, "helpText": { "type": "string", "description": "Additional text to help anyone filling out this field" } }, "example": { "id": "562ac0395358780a1f5e6fbc", "isEditable": true, "type": "RichText", "isRequired": false, "displayName": "Post Body", "helpText": "Add the body of your post here" } }, { "type": "object", "x-fern-type-name": "Option Field", "title": "Option Field", "required": ["type", "displayName", "metadata"], "properties": { "id": { "type": "string", "format": "objectid", "description": "Unique identifier for a Field", "readOnly": true }, "isEditable": { "type": "boolean", "description": "Define whether the field is editable", "readOnly": true }, "isRequired": { "type": "boolean", "description": "define whether a field is required in a collection" }, "type": { "description": "The [Option field type](/data/reference/field-types-item-values#option)", "type": "string", "enum": ["Option"] }, "displayName": { "type": "string", "description": "The name of a field" }, "helpText": { "type": "string", "description": "Additional text to help anyone filling out this field" }, "metadata": { "type": "object", "required": ["options"], "description": "The metadata for the Option field.", "properties": { "options": {} } } }, "example": { "id": "562ac0395358780a1f5e6fbc", "isEditable": true, "type": "Option", "isRequired": false, "displayName": "Post Type", "helpText": "Add the body of your post here", "metadata": { "options": [{}, {}, {}] } } }, { "type": "object", "x-fern-type-name": "Reference Field", "title": "Reference Field", "required": ["type", "displayName", "metadata"], "properties": { "id": { "type": "string", "format": "objectid", "description": "Unique identifier for a Field", "readOnly": true }, "isEditable": { "type": "boolean", "description": "Define whether the field is editable", "readOnly": true }, "isRequired": { "type": "boolean", "description": "define whether a field is required in a collection" }, "type": { "type": "string", "enum": ["MultiReference", "Reference"], "description": "Choose these appropriate field type for your collection data" }, "displayName": { "type": "string", "description": "The name of a field" }, "helpText": { "type": "string", "description": "Additional text to help anyone filling out this field" }, "metadata": { "type": "object", "required": ["collectionId"], "properties": { "collectionId": {} }, "description": "The collectionId for the referenced collection. Only applicable for Reference and MultiReference fields." } }, "example": { "id": "562ac0395358780a1f5e6fbd", "isEditable": true, "type": "Reference", "isRequired": false, "displayName": "Author", "helpText": "Add the post author here", "metadata": { "collectionId": "63692ab61fb2852f582ba8f5" } } }] }, "examples": { "StaticField": { "value": { "id": "562ac0395358780a1f5e6fbc", "isEditable": true, "type": "RichText", "isRequired": false, "displayName": "Post Body", "helpText": "Add the body of your post here" } }, "OptionField": { "value": { "id": "562ac0395358780a1f5e6fbc", "isEditable": true, "type": "Option", "isRequired": false, "displayName": "Post Type", "helpText": "Add the body of your post here", "metadata": { "options": [{ "name": "Feature" }, { "name": "News" }, { "name": "Product Highlight" }] } } }, "ReferenceField": { "value": { "id": "562ac0395358780a1f5e6fbd", "isEditable": true, "type": "Reference", "isRequired": false, "displayName": "Author", "helpText": "Add the post author here", "metadata": { "collectionId": "63692ab61fb2852f582ba8f5" } } } } } } }, "parameters": [{ "name": "collection_id", "in": "path", "description": "Unique identifier for a Collection", "example": "580e63fc8c9a982ac9b8b745", "required": true, "schema": { "type": "string", "format": "objectid" }, "index$": 0 }] }, "POST /sites/{site_id}/collections": { "protocol": "http", "requestBody": { "description": "Pass the Name of the collection, as well as the singular name of each item in the collection.", "required": true, "content": { "application/json": { "schema": { "type": "object", "required": ["displayName", "singularName"], "properties": { "displayName": { "type": "string", "description": "Name of the collection. Each collection name must be distinct.", "key$": "displayName" }, "singularName": { "type": "string", "description": "Singular name of each item.", "key$": "singularName" }, "slug": { "type": "string", "description": "Part of a URL that identifier", "key$": "slug" }, "fields": { "type": "array", "description": "An array of custom fields to add to the collection", "items": { "description": "Details about the field of a collection", "examples": { "StaticField": { "id": "562ac0395358780a1f5e6fbc", "isEditable": true, "type": "RichText", "isRequired": false, "displayName": "Post Body", "helpText": "Add the body of your post here" }, "OptionField": { "id": "562ac0395358780a1f5e6fbc", "isEditable": true, "type": "Option", "isRequired": false, "displayName": "Post Type", "helpText": "Add the body of your post here", "metadata": {} }, "ReferenceField": { "id": "562ac0395358780a1f5e6fbd", "isEditable": true, "type": "Reference", "isRequired": false, "displayName": "Author", "helpText": "Add the post author here", "metadata": {} } }, "oneOf": [{ "type": "object", "x-fern-type-name": "Static Field", "title": "Static Field", "required": [], "properties": {}, "example": {} }, { "type": "object", "x-fern-type-name": "Option Field", "title": "Option Field", "required": [], "properties": {}, "example": {} }, { "type": "object", "x-fern-type-name": "Reference Field", "title": "Reference Field", "required": [], "properties": {}, "example": {} }] }, "key$": "fields" } }, "index$": 1 }, "example": { "displayName": "Blog Posts", "singularName": "Blog Post", "slug": "posts", "fields": [{ "type": "PlainText", "displayName": "Title", "slug": "title", "isRequired": true, "helpText": "The title of the blog post" }, { "type": "RichText", "displayName": "Content", "slug": "content", "isRequired": true, "helpText": "The content of the blog post" }, { "type": "Reference", "displayName": "Author", "slug": "author", "isRequired": true, "helpText": "The author of the blog post", "metadata": { "collectionId": "23cc2d952d4e4631ffd4345d2743db4e" } }] } } } }, "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }] }, "GET /sites/{site_id}/collections": { "protocol": "http", "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }] }, "GET /collections/{collection_id}": { "protocol": "http", "parameters": [{ "name": "collection_id", "in": "path", "description": "Unique identifier for a Collection", "example": "580e63fc8c9a982ac9b8b745", "required": true, "schema": { "type": "string", "format": "objectid" }, "index$": 0 }] }, "DELETE /collections/{collection_id}/fields/{field_id}": { "protocol": "http", "parameters": [{ "name": "collection_id", "in": "path", "description": "Unique identifier for a Collection", "example": "580e63fc8c9a982ac9b8b745", "required": true, "schema": { "type": "string", "format": "objectid" }, "index$": 0 }, { "name": "field_id", "in": "path", "description": "Unique identifier for a Field in a collection", "example": "580e63fc8c9a982ac9b8b745", "required": true, "schema": { "type": "string", "format": "objectid" }, "index$": 1 }] }, "DELETE /collections/{collection_id}": { "protocol": "http", "parameters": [{ "name": "collection_id", "in": "path", "description": "Unique identifier for a Collection", "example": "580e63fc8c9a982ac9b8b745", "required": true, "schema": { "type": "string", "format": "objectid" }, "index$": 0 }] }, "PATCH /collections/{collection_id}/fields/{field_id}": { "protocol": "http", "requestBody": { "description": "The field details to update", "content": { "application/json": { "schema": { "description": "Details about the field of a collection", "example": { "isRequired": false, "displayName": "Post Body", "helpText": "Add the body of your post here" }, "type": "object", "properties": { "isRequired": { "type": "boolean", "description": "Define whether a field is required in a collection", "key$": "isRequired" }, "displayName": { "type": "string", "description": "The name of a field", "key$": "displayName" }, "helpText": { "type": "string", "description": "Additional text to help anyone filling out this field", "key$": "helpText" } }, "index$": 1 } } } }, "parameters": [{ "name": "collection_id", "in": "path", "description": "Unique identifier for a Collection", "example": "580e63fc8c9a982ac9b8b745", "required": true, "schema": { "type": "string", "format": "objectid" }, "index$": 0 }, { "name": "field_id", "in": "path", "description": "Unique identifier for a Field in a collection", "example": "580e63fc8c9a982ac9b8b745", "required": true, "schema": { "type": "string", "format": "objectid" }, "index$": 1 }] }, "PATCH /collections/{collection_id}": { "protocol": "http", "requestBody": { "description": "The collection properties to update", "required": true, "content": { "application/json": { "schema": { "description": "The properties to update on a collection", "type": "object", "properties": { "displayName": { "type": "string", "description": "Name given to the Collection", "key$": "displayName" }, "singularName": { "type": "string", "description": "The name of one Item in Collection (e.g. ”Blog Post” if the Collection is called “Blog Posts”)", "key$": "singularName" }, "slug": { "type": "string", "description": "Slug of Collection in Site URL structure", "key$": "slug" }, "fieldGroups": { "type": "array", "description": "The list of field groups in the Collection. Replaces the existing field groups.", "items": { "description": "A group of fields within a collection", "type": "object", "required": ["displayName", "fieldIds"], "properties": { "displayName": { "type": "string", "description": "The display name of the field group", "minLength": 1, "maxLength": 64, "example": "Content Details" }, "fieldIds": { "type": "array", "description": "The IDs of the fields in this group", "items": {}, "example": [] }, "description": { "type": "string", "description": "A description of the field group", "maxLength": 256, "example": "Fields for the main content of the entry" } } }, "key$": "fieldGroups" } }, "index$": 1 } } } }, "parameters": [{ "name": "collection_id", "in": "path", "description": "Unique identifier for a Collection", "example": "580e63fc8c9a982ac9b8b745", "required": true, "schema": { "type": "string", "format": "objectid" }, "index$": 0 }] } });
        }
        const client = setup.client;
        const struct = setup.struct;
        const isempty = struct.isempty;
        const select = struct.select;
        // CREATE
        const collection_ref01_ent = client.Collection();
        let collection_ref01_data = setup.data.new.collection['collection_ref01'];
        collection_ref01_data['site_id'] = setup.idmap['site01'];
        collection_ref01_data = (await collection_ref01_ent.create(collection_ref01_data)).data();
        (0, node_assert_1.default)(null != collection_ref01_data.id);
        // LIST
        const collection_ref01_match = {};
        collection_ref01_match['site_id'] = setup.idmap['site01'];
        const collection_ref01_list = (await collection_ref01_ent.list(collection_ref01_match)).map((e) => e.data());
        (0, node_assert_1.default)(!isempty(select(collection_ref01_list, { id: collection_ref01_data.id })));
        // UPDATE
        const collection_ref01_data_up0 = {};
        collection_ref01_data_up0.id = collection_ref01_data.id;
        const collection_ref01_markdef_up0 = { name: 'displayName', value: 'Mark01-collection_ref01_' + setup.now };
        collection_ref01_data_up0[collection_ref01_markdef_up0.name] = collection_ref01_markdef_up0.value;
        const collection_ref01_resdata_up0 = (await collection_ref01_ent.update(collection_ref01_data_up0)).data();
        (0, node_assert_1.default)(collection_ref01_resdata_up0.id === collection_ref01_data_up0.id);
        (0, node_assert_1.default)(collection_ref01_resdata_up0[collection_ref01_markdef_up0.name] === collection_ref01_markdef_up0.value);
        // LOAD
        const collection_ref01_match_dt0 = {};
        collection_ref01_match_dt0.id = collection_ref01_data.id;
        const collection_ref01_data_dt0 = (await collection_ref01_ent.load(collection_ref01_match_dt0)).data();
        (0, node_assert_1.default)(collection_ref01_data_dt0.id === collection_ref01_data.id);
        // REMOVE
        const collection_ref01_match_rm0 = { id: collection_ref01_data.id };
        await collection_ref01_ent.remove(collection_ref01_match_rm0);
        // LIST
        const collection_ref01_match_rt0 = {};
        collection_ref01_match_rt0['site_id'] = setup.idmap['site01'];
        const collection_ref01_list_rt0 = (await collection_ref01_ent.list(collection_ref01_match_rt0)).map((e) => e.data());
        (0, node_assert_1.default)(isempty(select(collection_ref01_list_rt0, { id: collection_ref01_data.id })));
    });
});
function basicSetup(extra) {
    // TODO: fix test def options
    const options = {}; // null
    // TODO: needs test utility to resolve path
    const entityDataFile = node_path_1.default.resolve(__dirname, '../../../../.sdk/test/entity/collection/CollectionTestData.json');
    // TODO: file ready util needed?
    const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8');
    // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
    const entityData = JSON.parse(entityDataSource);
    options.entity = entityData.existing;
    let client = __1.WebflowSDK.test(options, extra);
    const struct = client.utility().struct;
    const merge = struct.merge;
    const transform = struct.transform;
    let idmap = transform(['collection01', 'collection02', 'collection03', 'site01', 'site02', 'site03'], {
        '`$PACK`': ['', {
                '`$KEY`': '`$COPY`',
                '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
            }]
    });
    const env = (0, utility_1.envOverride)({
        'WEBFLOW_TEST_COLLECTION_ENTID': idmap,
        'WEBFLOW_TEST_LIVE': 'FALSE',
        'WEBFLOW_TEST_EXPLAIN': 'FALSE',
        'WEBFLOW_APIKEY': '',
    });
    idmap = env['WEBFLOW_TEST_COLLECTION_ENTID'];
    const live = 'TRUE' === env.WEBFLOW_TEST_LIVE;
    const transport = (0, live_runner_1.createLiveTransport)();
    if (live) {
        const rawIds = process.env['WEBFLOW_TEST_COLLECTION_ENTID'];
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
//# sourceMappingURL=CollectionEntity.test.js.map