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
(0, node_test_1.describe)('ProductEntity', async () => {
    // Per-test live pacing. Delay is read from sdk-test-control.json's
    // `test.live.delayMs`; only sleeps when WEBFLOW_TEST_LIVE=TRUE.
    (0, node_test_1.afterEach)((0, utility_1.liveDelay)('WEBFLOW_TEST_LIVE'));
    (0, node_test_1.test)('instance', async () => {
        const testsdk = __1.WebflowSDK.test();
        const ent = testsdk.Product();
        (0, node_assert_1.default)(null != ent);
    });
    (0, node_test_1.test)('basic', async (t) => {
        const live = 'TRUE' === process.env.WEBFLOW_TEST_LIVE;
        for (const op of ['create', 'list', 'update', 'load']) {
            if (!live && (0, utility_1.maybeSkipControl)(t, 'entityOp', 'product.' + op, live))
                return;
        }
        const setup = basicSetup();
        if (setup.live) {
            return (0, live_entity_1.runLiveEntity)(setup, { "active": true, "alias": { "field": {} }, "fields": { "category": { "a": true, "h": "Category", "n": "category", "r": false, "sh": "The category your product belongs to.", "t": "`$ARRAY`", "key$": "category", "index$": 0 }, "defaultsku": { "a": true, "fo": "objectid", "h": "Defaultsku", "n": "defaultsku", "r": false, "sh": "The default SKU associated with this product.", "t": "`$STRING`", "key$": "defaultsku", "index$": 1 }, "description": { "a": true, "h": "Description", "n": "description", "r": false, "sh": "A description of your product", "t": "`$STRING`", "key$": "description", "index$": 2 }, "ecproducttype": { "a": true, "h": "Ecproducttype", "n": "ecproducttype", "r": false, "sh": "<a href=\"https://university.webflow.com/lesson/add-and-manage-products-and-categories?topics=ecommerce#how-to-understand-product-types\">Product types.</a> Enums reflect the following values in order: Physical, Digital, Service, Advanced\"", "t": "`$STRING`", "key$": "ecproducttype", "index$": 3 }, "id": { "a": true, "h": "Id", "n": "id", "r": false, "t": "`$STRING`", "key$": "id", "index$": 4 }, "name": { "a": true, "h": "Name", "n": "name", "r": false, "sh": "Name of the Product", "t": "`$STRING`", "key$": "name", "index$": 5 }, "product": { "a": true, "h": "Product", "n": "product", "op": { "create": { "req": true, "type": "`$OBJECT`" } }, "r": false, "sh": "The Product object", "t": "`$OBJECT`", "key$": "product", "index$": 6 }, "publishStatus": { "a": true, "h": "Publish Status", "n": "publishStatus", "r": false, "sh": "Indicate whether your Product should be set as \"staging\" or \"live\"", "t": "`$STRING`", "key$": "publishStatus", "index$": 7 }, "shippable": { "a": true, "h": "Shippable", "n": "shippable", "r": false, "sh": "Boolean determining if the Product is shippable", "t": "`$BOOLEAN`", "key$": "shippable", "index$": 8 }, "sku": { "a": true, "h": "Sku", "n": "sku", "op": { "update": { "req": false, "type": "`$OBJECT`" } }, "r": true, "sh": "The SKU object", "t": "`$OBJECT`", "key$": "sku", "index$": 9 }, "skuproperties": { "a": true, "h": "Skuproperties", "n": "skuproperties", "r": false, "sh": "Variant types to include in SKUs", "t": "`$ARRAY`", "key$": "skuproperties", "index$": 10 }, "skus": { "a": true, "h": "Skus", "n": "skus", "r": false, "sh": "A list of SKU Objects", "t": "`$ARRAY`", "key$": "skus", "index$": 11 }, "slug": { "a": true, "h": "Slug", "n": "slug", "r": false, "sh": "URL structure of the Product in your site.", "t": "`$STRING`", "key$": "slug", "index$": 12 }, "taxcategory": { "a": true, "h": "Taxcategory", "n": "taxcategory", "r": false, "sh": "Product tax class", "t": "`$STRING`", "key$": "taxcategory", "index$": 13 } }, "id": { "field": "id", "name": "id" }, "name": "product", "op": { "create": { "input": "data", "name": "create", "points": [{ "a": true, "co": { "id": "POST /sites/{site_id}/products", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "POST", "o": "/sites/{site_id}/products", "q": { "exist": ["site_id"] }, "r": {}, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "products" }], "t": { "req": { "product": "`reqdata`" }, "res": "`body.product`" }, "index$": 0 }], "key$": "create" }, "list": { "input": "data", "name": "list", "points": [{ "a": true, "co": { "id": "GET /sites/{site_id}/products", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 0 }], "query": [{ "a": true, "ex": 100, "k": "query", "n": "limit", "or": "limit", "r": false, "t": "`$INTEGER`", "index$": 0 }, { "a": true, "ex": 0, "k": "query", "n": "offset", "or": "offset", "r": false, "t": "`$INTEGER`", "index$": 1 }] }, "k": "http", "m": "GET", "o": "/sites/{site_id}/products", "q": { "exist": ["limit", "offset", "site_id"] }, "r": {}, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "products" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "list" }, "load": { "input": "data", "name": "load", "points": [{ "a": true, "co": { "id": "GET /sites/{site_id}/products/{product_id}", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63fc8c9a982ac9b8b745", "k": "param", "n": "id", "or": "product_id", "r": true, "t": "`$STRING`", "index$": 0 }, { "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 1 }] }, "k": "http", "m": "GET", "o": "/sites/{site_id}/products/{product_id}", "q": { "exist": ["id", "site_id"] }, "r": { "param": { "product_id": "id" } }, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "products" }, { "var": "id" }], "t": { "req": "`reqdata`", "res": "`body.product`" }, "index$": 0 }], "key$": "load" }, "update": { "input": "data", "name": "update", "points": [{ "a": true, "co": { "id": "PATCH /sites/{site_id}/products/{product_id}", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63fc8c9a982ac9b8b745", "k": "param", "n": "id", "or": "product_id", "r": true, "t": "`$STRING`", "index$": 0 }, { "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 1 }] }, "k": "http", "m": "PATCH", "o": "/sites/{site_id}/products/{product_id}", "q": { "exist": ["id", "site_id"] }, "r": { "param": { "product_id": "id" } }, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "products" }, { "var": "id" }], "t": { "req": { "product": "`reqdata`" }, "res": "`body.fieldData`" }, "index$": 0 }], "key$": "update" } }, "relations": { "ancestors": [["$.main.kit.entity.site"]] }, "key$": "product", "name__orig": "product", "Name": "Product", "name_": "product", "name-": "product", "NAME": "PRODUCT", "index$": 14 }, { "active": true, "entity": "product", "key$": "BasicProductFlow", "kind": "basic", "name": "BasicProductFlow", "param": {}, "step": [{ "a": true, "d": {}, "i": { "ref": "product_ref01" }, "m": { "site_id": "site01" }, "o": "create", "s": [], "v": [], "index$": 0 }, { "a": true, "d": {}, "i": {}, "m": { "site_id": "site01" }, "o": "list", "s": [], "v": [{ "apply": "ItemExists", "def": { "ref": "product_ref01" } }], "index$": 1 }, { "a": true, "d": { "site_id": "site01" }, "i": { "ref": "product_ref01", "srcdatavar": "product_ref01_data", "suffix": "_up0", "textfield": "defaultsku" }, "m": {}, "o": "update", "s": [{ "apply": "TextFieldMark", "def": { "mark": "Mark01-product_ref01" } }], "v": [], "index$": 2 }, { "a": true, "d": {}, "i": { "ref": "product_ref01", "srcdatavar": "product_ref01_data", "suffix": "_dt0" }, "m": { "id": "product01", "site_id": "site01" }, "o": "load", "s": [], "v": [{ "apply": "TextFieldMark", "def": { "mark": "Mark01-product_ref01" } }], "index$": 3 }] }, 'Product', { "POST /sites/{site_id}/products": { "protocol": "http", "requestBody": { "description": "The Product and SKU to create", "required": true, "content": { "application/json": { "schema": { "description": "The Product and SKU to create", "type": "object", "example": { "publishStatus": "staging", "product": { "fieldData": { "name": "Colorful T-shirt", "slug": "colorful-t-shirt", "description": "Our best-selling t-shirt available in multiple colors and sizes", "sku-properties": [{ "id": "color", "name": "Color", "enum": [] }, { "id": "size", "name": "Size", "enum": [] }] } }, "sku": { "fieldData": { "name": "Colorful T-shirt - Red Small", "slug": "colorful-t-shirt-red-small", "price": { "value": 2499, "currency": "USD", "unit": "USD" }, "main-image": "https://rocketamp-sample-store.myshopify.com/cdn/shop/products/Gildan_2000_Antique_Cherry_Red_Front_1024x1024.jpg?v=1527232987" } } }, "properties": { "publishStatus": { "description": "Indicate whether your Product should be set as \"staging\" or \"live\"", "type": "string", "enum": ["staging", "live"], "default": "staging", "example": "staging", "key$": "publishStatus" }, "product": { "type": "object", "required": ["name", "slug"], "properties": { "fieldData": { "allOf": [{}] } }, "key$": "product" }, "sku": { "type": "object", "required": ["name", "slug", "price"], "properties": { "fieldData": { "description": "Standard and Custom fields for a SKU", "type": "object", "required": ["name", "slug", "price"], "properties": { "sku-values": {}, "name": {}, "slug": {}, "price": {}, "compare-at-price": {}, "ec-sku-billing-method": {}, "ec-sku-subscription-plan": {}, "main-image": {}, "sku": {}, "sku-properties": {} }, "additionalProperties": { "type": "string", "description": "Custom fields for your SKU." } } }, "key$": "sku" } }, "required": ["product", "sku"], "index$": 1 } } } }, "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }] }, "GET /sites/{site_id}/products": { "protocol": "http", "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }, { "in": "query", "example": 0, "allowEmptyValue": true, "name": "offset", "description": "Offset used for pagination if the results have more than limit records", "required": false, "schema": { "type": "integer" }, "index$": 1 }, { "in": "query", "allowEmptyValue": true, "name": "limit", "example": 100, "description": "Maximum number of records to be returned (max limit: 100)", "required": false, "schema": { "type": "integer" }, "index$": 2 }] }, "GET /sites/{site_id}/products/{product_id}": { "protocol": "http", "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }, { "name": "product_id", "in": "path", "description": "Unique identifier for a Product", "example": "580e63fc8c9a982ac9b8b745", "required": true, "schema": { "type": "string", "format": "objectid" }, "index$": 1 }] }, "PATCH /sites/{site_id}/products/{product_id}": { "protocol": "http", "requestBody": { "description": "The product to update", "required": true, "content": { "application/json": { "schema": { "description": "The Product and SKU to create", "type": "object", "example": { "id": "660eb7a486d1d6e0412292d7", "cmsLocaleId": "653ad57de882f528b32e810e", "lastPublished": "2024-04-04T14:24:19.467Z", "lastUpdated": "2024-04-04T14:30:19.282Z", "createdOn": "2024-04-04T14:22:28.547Z", "isArchived": false, "isDraft": false, "fieldData": { "tax-category": "standard-taxable", "shippable": true, "ec-product-type": "b6ccc1830db4b1babeb06a9ac5f6dd76", "sku-properties": [{ "id": "31b77fa66fa376c2c0abb458d5be39fb", "name": "Size", "enum": [{}, {}, {}] }, { "id": "74d3738e62c568d5634dd6989daec5ec", "name": "Color", "enum": [{}, {}, {}] }], "name": "T-Shirt", "description": "A plain t-shirt", "slug": "t-shirt", "default-sku": "66072fb71b89448912e2681c" } }, "properties": { "publishStatus": { "description": "Indicate whether your Product should be set as \"staging\" or \"live\"", "type": "string", "enum": ["staging", "live"], "default": "staging", "example": "staging", "key$": "publishStatus" }, "product": { "description": "The Product object", "type": "object", "example": { "id": "660eb7a486d1d6e0412292d7", "cmsLocaleId": "653ad57de882f528b32e810e", "lastPublished": "2024-04-04T14:24:19.467Z", "lastUpdated": "2024-04-04T14:30:19.282Z", "createdOn": "2024-04-04T14:22:28.547Z", "isArchived": false, "isDraft": false, "fieldData": { "tax-category": "standard-taxable", "shippable": true, "ec-product-type": "b6ccc1830db4b1babeb06a9ac5f6dd76", "sku-properties": [{}, {}], "name": "T-Shirt", "description": "A plain t-shirt", "slug": "t-shirt", "default-sku": "66072fb71b89448912e2681c" } }, "properties": { "id": { "type": "string", "readOnly": true, "description": "Unique identifier for the Product", "example": "580e63fc8c9a982ac9b8b745" }, "cmsLocaleId": { "type": "string", "readOnly": true, "example": "653ad57de882f528b32e810e", "description": "Identifier for the locale of the CMS item" }, "lastPublished": { "type": "string", "format": "date-time", "readOnly": true, "description": "The date the Product was last published", "example": "2023-03-17T18:47:35.560Z" }, "lastUpdated": { "type": "string", "format": "date-time", "readOnly": true, "description": "The date the Product was last updated", "example": "2023-03-17T18:47:35.560Z" }, "createdOn": { "type": "string", "format": "date-time", "readOnly": true, "description": "The date the Product was created", "example": "2023-03-17T18:47:35.560Z" }, "isArchived": { "type": "boolean", "default": false, "description": "Boolean determining if the Product is set to archived", "example": false }, "isDraft": { "type": "boolean", "default": false, "description": "Boolean determining if the Product is set to draft", "example": false }, "fieldData": { "description": "Contains content-specific details for a product, covering both standard (e.g., title, description) and custom fields tailored to the product setup.", "type": "object", "properties": { "name": {}, "slug": {}, "description": {}, "shippable": {}, "sku-properties": {}, "category": {}, "tax-category": {}, "default-sku": {}, "ec-product-type": {} }, "additionalProperties": { "type": "string", "description": "Custom fields for your product." } } }, "key$": "product" }, "sku": { "description": "The SKU object", "type": "object", "properties": { "id": { "type": "string", "readOnly": true, "format": "objectid", "description": "Unique identifier for the Product", "example": "580e63fc8c9a982ac9b8b745" }, "cmsLocaleId": { "type": "string", "readOnly": true, "example": "653ad57de882f528b32e810e", "description": "Identifier for the locale of the CMS item" }, "lastPublished": { "type": "string", "format": "date-time", "readOnly": true, "description": "The date the Product was last published", "example": "2023-03-17T18:47:35.560Z" }, "lastUpdated": { "type": "string", "format": "date-time", "readOnly": true, "description": "The date the Product was last updated", "example": "2023-03-17T18:47:35.560Z" }, "createdOn": { "type": "string", "format": "date-time", "readOnly": true, "description": "The date the Product was created", "example": "2023-03-17T18:47:35.560Z" }, "fieldData": { "description": "Standard and Custom fields for a SKU", "type": "object", "required": ["name", "slug", "price"], "properties": { "sku-values": {}, "name": {}, "slug": {}, "price": {}, "compare-at-price": {}, "ec-sku-billing-method": {}, "ec-sku-subscription-plan": {}, "main-image": {}, "sku": {}, "sku-properties": {} }, "additionalProperties": { "type": "string", "description": "Custom fields for your SKU." } } }, "example": { "id": "66072fb71b89448912e2681c", "cmsLocaleId": "653ad57de882f528b32e810e", "lastPublished": "2023-03-17T18:47:35.560Z", "lastUpdated": "2023-03-17T18:47:35.560Z", "createdOn": "2023-03-17T18:47:35.560Z", "fieldData": { "name": "Colorful T-shirt - Default", "slug": "colorful-t-shirt-default", "price": { "value": 2499, "currency": "USD", "unit": "USD" } }, "sku-values": { "color": "red", "size": "small" }, "main-image": "https://rocketamp-sample-store.myshopify.com/cdn/shop/products/Gildan_2000_Antique_Cherry_Red_Front_1024x1024.jpg?v=1527232987" }, "key$": "sku" } }, "index$": 1 } } } }, "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }, { "name": "product_id", "in": "path", "description": "Unique identifier for a Product", "example": "580e63fc8c9a982ac9b8b745", "required": true, "schema": { "type": "string", "format": "objectid" }, "index$": 1 }] } });
        }
        const client = setup.client;
        const struct = setup.struct;
        const isempty = struct.isempty;
        const select = struct.select;
        // CREATE
        const product_ref01_ent = client.Product();
        let product_ref01_data = setup.data.new.product['product_ref01'];
        product_ref01_data['site_id'] = setup.idmap['site01'];
        product_ref01_data = (await product_ref01_ent.create(product_ref01_data)).data();
        (0, node_assert_1.default)(null != product_ref01_data.id);
        // LIST
        const product_ref01_match = {};
        product_ref01_match['site_id'] = setup.idmap['site01'];
        const product_ref01_list = (await product_ref01_ent.list(product_ref01_match)).map((e) => e.data());
        (0, node_assert_1.default)(!isempty(select(product_ref01_list, { id: product_ref01_data.id })));
        // UPDATE
        const product_ref01_data_up0 = {};
        product_ref01_data_up0.id = product_ref01_data.id;
        product_ref01_data_up0['site_id'] = setup.idmap['site_id'];
        const product_ref01_markdef_up0 = { name: 'defaultsku', value: 'Mark01-product_ref01_' + setup.now };
        product_ref01_data_up0[product_ref01_markdef_up0.name] = product_ref01_markdef_up0.value;
        const product_ref01_resdata_up0 = (await product_ref01_ent.update(product_ref01_data_up0)).data();
        (0, node_assert_1.default)(product_ref01_resdata_up0.id === product_ref01_data_up0.id);
        (0, node_assert_1.default)(product_ref01_resdata_up0[product_ref01_markdef_up0.name] === product_ref01_markdef_up0.value);
        // LOAD
        const product_ref01_match_dt0 = {};
        product_ref01_match_dt0.id = product_ref01_data.id;
        const product_ref01_data_dt0 = (await product_ref01_ent.load(product_ref01_match_dt0)).data();
        (0, node_assert_1.default)(product_ref01_data_dt0.id === product_ref01_data.id);
    });
});
function basicSetup(extra) {
    // TODO: fix test def options
    const options = {}; // null
    // TODO: needs test utility to resolve path
    const entityDataFile = node_path_1.default.resolve(__dirname, '../../../../.sdk/test/entity/product/ProductTestData.json');
    // TODO: file ready util needed?
    const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8');
    // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
    const entityData = JSON.parse(entityDataSource);
    options.entity = entityData.existing;
    let client = __1.WebflowSDK.test(options, extra);
    const struct = client.utility().struct;
    const merge = struct.merge;
    const transform = struct.transform;
    let idmap = transform(['product01', 'product02', 'product03', 'site01', 'site02', 'site03'], {
        '`$PACK`': ['', {
                '`$KEY`': '`$COPY`',
                '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
            }]
    });
    const env = (0, utility_1.envOverride)({
        'WEBFLOW_TEST_PRODUCT_ENTID': idmap,
        'WEBFLOW_TEST_LIVE': 'FALSE',
        'WEBFLOW_TEST_EXPLAIN': 'FALSE',
        'WEBFLOW_APIKEY': '',
    });
    idmap = env['WEBFLOW_TEST_PRODUCT_ENTID'];
    const live = 'TRUE' === env.WEBFLOW_TEST_LIVE;
    const transport = (0, live_runner_1.createLiveTransport)();
    if (live) {
        const rawIds = process.env['WEBFLOW_TEST_PRODUCT_ENTID'];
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
//# sourceMappingURL=ProductEntity.test.js.map