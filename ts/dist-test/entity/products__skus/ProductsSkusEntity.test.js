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
(0, node_test_1.describe)('ProductsSkusEntity', async () => {
    // Per-test live pacing. Delay is read from sdk-test-control.json's
    // `test.live.delayMs`; only sleeps when WEBFLOW_TEST_LIVE=TRUE.
    (0, node_test_1.afterEach)((0, utility_1.liveDelay)('WEBFLOW_TEST_LIVE'));
    (0, node_test_1.test)('instance', async () => {
        const testsdk = __1.WebflowSDK.test();
        const ent = testsdk.ProductsSkus();
        (0, node_assert_1.default)(null != ent);
    });
    (0, node_test_1.test)('basic', async (t) => {
        const live = 'TRUE' === process.env.WEBFLOW_TEST_LIVE;
        for (const op of ['create', 'update']) {
            if (!live && (0, utility_1.maybeSkipControl)(t, 'entityOp', 'products__skus.' + op, live))
                return;
        }
        const setup = basicSetup();
        if (setup.live) {
            return (0, live_entity_1.runLiveEntity)(setup, { "active": true, "alias": { "field": {} }, "fields": { "compareatprice": { "a": true, "h": "Compareatprice", "n": "compareatprice", "r": false, "sh": "comparison price of SKU", "t": "`$OBJECT`", "key$": "compareatprice", "index$": 0 }, "ecskubillingmethod": { "a": true, "h": "Ecskubillingmethod", "n": "ecskubillingmethod", "r": false, "sh": "[Billing method](https://help.webflow.com/hc/en-us/articles/33961432087955-Add-and-manage-products-and-categories#billing-methods)for the SKU", "t": "`$STRING`", "key$": "ecskubillingmethod", "index$": 1 }, "ecskusubscriptionplan": { "a": true, "h": "Ecskusubscriptionplan", "n": "ecskusubscriptionplan", "r": false, "sh": "[Subscription plan](https://help.webflow.com/hc/en-us/articles/33961432087955-Add-and-manage-products-and-categories#subscription) for the SKU", "t": "`$OBJECT`", "key$": "ecskusubscriptionplan", "index$": 2 }, "id": { "a": true, "h": "Id", "n": "id", "r": false, "t": "`$STRING`", "key$": "id", "index$": 3 }, "mainimage": { "a": true, "h": "Mainimage", "n": "mainimage", "r": false, "sh": "The URL for the main image of the SKU", "t": "`$STRING`", "key$": "mainimage", "index$": 4 }, "name": { "a": true, "h": "Name", "n": "name", "r": true, "sh": "Name of the Product", "t": "`$STRING`", "key$": "name", "index$": 5 }, "price": { "a": true, "h": "Price", "n": "price", "r": true, "sh": "price of SKU", "t": "`$OBJECT`", "key$": "price", "index$": 6 }, "publishStatus": { "a": true, "h": "Publish Status", "n": "publishStatus", "r": false, "sh": "Indicate whether your Product should be set as \"staging\" or \"live\"", "t": "`$STRING`", "key$": "publishStatus", "index$": 7 }, "sku": { "a": true, "h": "Sku", "n": "sku", "op": { "update": { "req": true, "type": "`$OBJECT`" } }, "r": false, "sh": "A unique identifier for the SKU", "t": "`$STRING`", "key$": "sku", "index$": 8 }, "skuproperties": { "a": true, "h": "Skuproperties", "n": "skuproperties", "r": false, "sh": "The properties of the SKU", "t": "`$ARRAY`", "key$": "skuproperties", "index$": 9 }, "skus": { "a": true, "h": "Skus", "n": "skus", "r": true, "sh": "An array of the SKU data your are adding", "t": "`$ARRAY`", "key$": "skus", "index$": 10 }, "skuvalues": { "a": true, "h": "Skuvalues", "n": "skuvalues", "r": false, "sh": "A mapping between SKU properties and their values, represented as key-value pairs.", "t": "`$OBJECT`", "key$": "skuvalues", "index$": 11 }, "slug": { "a": true, "h": "Slug", "n": "slug", "r": true, "sh": "URL structure of the Product in your site.", "t": "`$STRING`", "key$": "slug", "index$": 12 } }, "id": { "field": "id", "name": "id" }, "name": "products__skus", "op": { "create": { "input": "data", "name": "create", "points": [{ "a": true, "co": { "id": "POST /sites/{site_id}/products/{product_id}/skus", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63fc8c9a982ac9b8b745", "k": "param", "n": "product_id", "or": "product_id", "r": true, "t": "`$STRING`", "index$": 0 }, { "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 1 }] }, "k": "http", "m": "POST", "o": "/sites/{site_id}/products/{product_id}/skus", "q": { "exist": ["product_id", "site_id"] }, "r": {}, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "products" }, { "var": "product_id" }, { "lit": "skus" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "create" }, "update": { "input": "data", "name": "update", "points": [{ "a": true, "co": { "id": "PATCH /sites/{site_id}/products/{product_id}/skus/{sku_id}", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "5e8518516e147040726cc415", "k": "param", "n": "id", "or": "sku_id", "r": true, "t": "`$STRING`", "index$": 0 }, { "a": true, "ex": "580e63fc8c9a982ac9b8b745", "k": "param", "n": "product_id", "or": "product_id", "r": true, "t": "`$STRING`", "index$": 1 }, { "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 2 }] }, "k": "http", "m": "PATCH", "o": "/sites/{site_id}/products/{product_id}/skus/{sku_id}", "q": { "exist": ["id", "product_id", "site_id"] }, "r": { "param": { "sku_id": "id" } }, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "products" }, { "var": "product_id" }, { "lit": "skus" }, { "var": "id" }], "t": { "req": "`reqdata`", "res": "`body.fieldData`" }, "index$": 0 }], "key$": "update" } }, "relations": { "ancestors": [["$.main.kit.entity.site", "$.main.kit.entity.product"]] }, "key$": "products__skus", "name__orig": "products__skus", "Name": "ProductsSkus", "name_": "products_skus", "name-": "products-skus", "NAME": "PRODUCTS__SKUS", "index$": 15 }, { "active": true, "entity": "products__skus", "key$": "BasicProductsSkusFlow", "kind": "basic", "name": "BasicProductsSkusFlow", "param": {}, "step": [{ "a": true, "d": {}, "i": { "ref": "products__skus_ref01" }, "m": { "product_id": "product01", "site_id": "site01" }, "o": "create", "s": [], "v": [], "index$": 0 }, { "a": true, "d": { "product_id": "product01", "site_id": "site01" }, "i": { "ref": "products__skus_ref01", "srcdatavar": "products__skus_ref01_data", "suffix": "_up0", "textfield": "ecskubillingmethod" }, "m": {}, "o": "update", "s": [{ "apply": "TextFieldMark", "def": { "mark": "Mark01-products__skus_ref01" } }], "v": [], "index$": 1 }] }, 'ProductsSkus', { "POST /sites/{site_id}/products/{product_id}/skus": { "protocol": "http", "requestBody": { "description": "The SKUs to add", "required": true, "content": { "application/json": { "schema": { "description": "The SKU to create", "required": ["skus"], "properties": { "publishStatus": { "description": "Indicate whether your Product should be set as \"staging\" or \"live\"", "type": "string", "enum": ["staging", "live"], "default": "staging", "example": "staging", "key$": "publishStatus" }, "skus": { "type": "array", "description": "An array of the SKU data your are adding", "items": { "description": "The SKU object", "type": "object", "properties": { "id": { "type": "string", "readOnly": true, "format": "objectid", "description": "Unique identifier for the Product", "example": "580e63fc8c9a982ac9b8b745" }, "cmsLocaleId": { "type": "string", "readOnly": true, "example": "653ad57de882f528b32e810e", "description": "Identifier for the locale of the CMS item" }, "lastPublished": { "type": "string", "format": "date-time", "readOnly": true, "description": "The date the Product was last published", "example": "2023-03-17T18:47:35.560Z" }, "lastUpdated": { "type": "string", "format": "date-time", "readOnly": true, "description": "The date the Product was last updated", "example": "2023-03-17T18:47:35.560Z" }, "createdOn": { "type": "string", "format": "date-time", "readOnly": true, "description": "The date the Product was created", "example": "2023-03-17T18:47:35.560Z" }, "fieldData": { "description": "Standard and Custom fields for a SKU", "type": "object", "required": [], "properties": {}, "additionalProperties": {} } }, "example": { "id": "66072fb71b89448912e2681c", "cmsLocaleId": "653ad57de882f528b32e810e", "lastPublished": "2023-03-17T18:47:35.560Z", "lastUpdated": "2023-03-17T18:47:35.560Z", "createdOn": "2023-03-17T18:47:35.560Z", "fieldData": { "name": "Colorful T-shirt - Default", "slug": "colorful-t-shirt-default", "price": {} }, "sku-values": { "color": "red", "size": "small" }, "main-image": "https://rocketamp-sample-store.myshopify.com/cdn/shop/products/Gildan_2000_Antique_Cherry_Red_Front_1024x1024.jpg?v=1527232987" } }, "key$": "skus" } }, "index$": 1 } } } }, "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }, { "name": "product_id", "in": "path", "description": "Unique identifier for a Product", "example": "580e63fc8c9a982ac9b8b745", "required": true, "schema": { "type": "string", "format": "objectid" }, "index$": 1 }] }, "PATCH /sites/{site_id}/products/{product_id}/skus/{sku_id}": { "protocol": "http", "requestBody": { "description": "The SKU to update", "required": true, "content": { "application/json": { "schema": { "description": "The updated SKU", "required": ["sku"], "properties": { "publishStatus": { "description": "Indicate whether your Product should be set as \"staging\" or \"live\"", "type": "string", "enum": ["staging", "live"], "default": "staging", "example": "staging", "key$": "publishStatus" }, "sku": { "description": "The SKU object", "type": "object", "properties": { "id": { "type": "string", "readOnly": true, "format": "objectid", "description": "Unique identifier for the Product", "example": "580e63fc8c9a982ac9b8b745" }, "cmsLocaleId": { "type": "string", "readOnly": true, "example": "653ad57de882f528b32e810e", "description": "Identifier for the locale of the CMS item" }, "lastPublished": { "type": "string", "format": "date-time", "readOnly": true, "description": "The date the Product was last published", "example": "2023-03-17T18:47:35.560Z" }, "lastUpdated": { "type": "string", "format": "date-time", "readOnly": true, "description": "The date the Product was last updated", "example": "2023-03-17T18:47:35.560Z" }, "createdOn": { "type": "string", "format": "date-time", "readOnly": true, "description": "The date the Product was created", "example": "2023-03-17T18:47:35.560Z" }, "fieldData": { "description": "Standard and Custom fields for a SKU", "type": "object", "required": ["name", "slug", "price"], "properties": { "sku-values": {}, "name": {}, "slug": {}, "price": {}, "compare-at-price": {}, "ec-sku-billing-method": {}, "ec-sku-subscription-plan": {}, "main-image": {}, "sku": {}, "sku-properties": {} }, "additionalProperties": { "type": "string", "description": "Custom fields for your SKU." } } }, "example": { "id": "66072fb71b89448912e2681c", "cmsLocaleId": "653ad57de882f528b32e810e", "lastPublished": "2023-03-17T18:47:35.560Z", "lastUpdated": "2023-03-17T18:47:35.560Z", "createdOn": "2023-03-17T18:47:35.560Z", "fieldData": { "name": "Colorful T-shirt - Default", "slug": "colorful-t-shirt-default", "price": { "value": 2499, "currency": "USD", "unit": "USD" } }, "sku-values": { "color": "red", "size": "small" }, "main-image": "https://rocketamp-sample-store.myshopify.com/cdn/shop/products/Gildan_2000_Antique_Cherry_Red_Front_1024x1024.jpg?v=1527232987" }, "key$": "sku" } }, "index$": 1 } } } }, "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }, { "name": "product_id", "in": "path", "description": "Unique identifier for a Product", "example": "580e63fc8c9a982ac9b8b745", "required": true, "schema": { "type": "string", "format": "objectid" }, "index$": 1 }, { "name": "sku_id", "in": "path", "description": "Unique identifier for a SKU", "example": "5e8518516e147040726cc415", "required": true, "schema": { "type": "string", "format": "objectid" }, "index$": 2 }] } });
        }
        const client = setup.client;
        const struct = setup.struct;
        const isempty = struct.isempty;
        const select = struct.select;
        // CREATE
        const products__skus_ref01_ent = client.ProductsSkus();
        let products__skus_ref01_data = setup.data.new.products__skus['products__skus_ref01'];
        products__skus_ref01_data['product_id'] = setup.idmap['product01'];
        products__skus_ref01_data['site_id'] = setup.idmap['site01'];
        products__skus_ref01_data = (await products__skus_ref01_ent.create(products__skus_ref01_data)).data();
        (0, node_assert_1.default)(null != products__skus_ref01_data.id);
        // UPDATE
        const products__skus_ref01_data_up0 = {};
        products__skus_ref01_data_up0.id = products__skus_ref01_data.id;
        products__skus_ref01_data_up0['product_id'] = setup.idmap['product_id'];
        products__skus_ref01_data_up0['site_id'] = setup.idmap['site_id'];
        const products__skus_ref01_markdef_up0 = { name: 'ecskubillingmethod', value: 'Mark01-products__skus_ref01_' + setup.now };
        products__skus_ref01_data_up0[products__skus_ref01_markdef_up0.name] = products__skus_ref01_markdef_up0.value;
        const products__skus_ref01_resdata_up0 = (await products__skus_ref01_ent.update(products__skus_ref01_data_up0)).data();
        (0, node_assert_1.default)(products__skus_ref01_resdata_up0.id === products__skus_ref01_data_up0.id);
        (0, node_assert_1.default)(products__skus_ref01_resdata_up0[products__skus_ref01_markdef_up0.name] === products__skus_ref01_markdef_up0.value);
    });
});
function basicSetup(extra) {
    // TODO: fix test def options
    const options = {}; // null
    // TODO: needs test utility to resolve path
    const entityDataFile = node_path_1.default.resolve(__dirname, '../../../../.sdk/test/entity/products__skus/ProductsSkusTestData.json');
    // TODO: file ready util needed?
    const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8');
    // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
    const entityData = JSON.parse(entityDataSource);
    options.entity = entityData.existing;
    let client = __1.WebflowSDK.test(options, extra);
    const struct = client.utility().struct;
    const merge = struct.merge;
    const transform = struct.transform;
    let idmap = transform(['products__skus01', 'products__skus02', 'products__skus03', 'site01', 'site02', 'site03', 'product01', 'product02', 'product03'], {
        '`$PACK`': ['', {
                '`$KEY`': '`$COPY`',
                '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
            }]
    });
    const env = (0, utility_1.envOverride)({
        'WEBFLOW_TEST_PRODUCTS_SKUS_ENTID': idmap,
        'WEBFLOW_TEST_LIVE': 'FALSE',
        'WEBFLOW_TEST_EXPLAIN': 'FALSE',
        'WEBFLOW_APIKEY': '',
    });
    idmap = env['WEBFLOW_TEST_PRODUCTS_SKUS_ENTID'];
    const live = 'TRUE' === env.WEBFLOW_TEST_LIVE;
    const transport = (0, live_runner_1.createLiveTransport)();
    if (live) {
        const rawIds = process.env['WEBFLOW_TEST_PRODUCTS_SKUS_ENTID'];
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
//# sourceMappingURL=ProductsSkusEntity.test.js.map