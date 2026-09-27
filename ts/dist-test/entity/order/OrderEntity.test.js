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
(0, node_test_1.describe)('OrderEntity', async () => {
    // Per-test live pacing. Delay is read from sdk-test-control.json's
    // `test.live.delayMs`; only sleeps when WEBFLOW_TEST_LIVE=TRUE.
    (0, node_test_1.afterEach)((0, utility_1.liveDelay)('WEBFLOW_TEST_LIVE'));
    (0, node_test_1.test)('instance', async () => {
        const testsdk = __1.WebflowSDK.test();
        const ent = testsdk.Order();
        (0, node_assert_1.default)(null != ent);
    });
    (0, node_test_1.test)('basic', async (t) => {
        const live = 'TRUE' === process.env.WEBFLOW_TEST_LIVE;
        for (const op of ['create', 'list', 'update', 'load']) {
            if (!live && (0, utility_1.maybeSkipControl)(t, 'entityOp', 'order.' + op, live))
                return;
        }
        const setup = basicSetup();
        if (setup.live) {
            return (0, live_entity_1.runLiveEntity)(setup, { "active": true, "alias": { "field": {} }, "fields": { "acceptedOn": { "a": true, "fo": "date-time", "h": "Accepted On", "n": "acceptedOn", "r": false, "sh": "The ISO8601 timestamp that an Order was placed.", "t": "`$STRING`", "key$": "acceptedOn", "index$": 0 }, "allAddresses": { "a": true, "h": "All Addresses", "n": "allAddresses", "r": false, "sh": "All addresses provided by the customer during the ordering flow.", "t": "`$ARRAY`", "key$": "allAddresses", "index$": 1 }, "applicationFee": { "a": true, "h": "Application Fee", "n": "applicationFee", "r": false, "sh": "The application fee assessed by the platform", "t": "`$ANY`", "key$": "applicationFee", "index$": 2 }, "billingAddress": { "a": true, "h": "Billing Address", "n": "billingAddress", "r": false, "sh": "The billing address", "t": "`$ANY`", "key$": "billingAddress", "index$": 3 }, "comment": { "a": true, "h": "Comment", "n": "comment", "r": false, "sh": "A comment string for this Order, which is editable by API user (not used by Webflow).", "t": "`$STRING`", "key$": "comment", "index$": 4 }, "customData": { "a": true, "h": "Custom Data", "n": "customData", "r": false, "sh": "An array of additional inputs for custom order data gathering.", "t": "`$ARRAY`", "key$": "customData", "index$": 5 }, "customerInfo": { "a": true, "h": "Customer Info", "n": "customerInfo", "r": false, "sh": "An object with the keys `fullName` and `email`.", "t": "`$ANY`", "key$": "customerInfo", "index$": 6 }, "customerPaid": { "a": true, "h": "Customer Paid", "n": "customerPaid", "r": false, "sh": "The total paid by the customer", "t": "`$ANY`", "key$": "customerPaid", "index$": 7 }, "disputeLastStatus": { "a": true, "h": "Dispute Last Status", "n": "disputeLastStatus", "r": false, "sh": "If an order was disputed by the customer, then this key will be set with the [dispute's status](https://stripe.com/docs/api#dispute_object-status).", "t": "`$STRING`", "key$": "disputeLastStatus", "index$": 8 }, "disputeUpdatedOn": { "a": true, "fo": "date-time", "h": "Dispute Updated On", "n": "disputeUpdatedOn", "r": false, "sh": "If an Order has been disputed by the customer, this key will be set to the ISO8601 timestamp of the last update received.", "t": "`$STRING`", "key$": "disputeUpdatedOn", "index$": 9 }, "disputedOn": { "a": true, "fo": "date-time", "h": "Disputed On", "n": "disputedOn", "r": false, "sh": "When an Order is marked as 'disputed', this field represents the timestamp of the fulfillment in ISO8601 format.", "t": "`$STRING`", "key$": "disputedOn", "index$": 10 }, "downloadFiles": { "a": true, "h": "Download Files", "n": "downloadFiles", "r": false, "sh": "An array of downloadable file objects.", "t": "`$ARRAY`", "key$": "downloadFiles", "index$": 11 }, "fulfilledOn": { "a": true, "fo": "date-time", "h": "Fulfilled On", "n": "fulfilledOn", "r": false, "sh": "When an Order is marked as 'fulfilled', this field represents the timestamp of the fulfillment in ISO8601 format.", "t": "`$STRING`", "key$": "fulfilledOn", "index$": 12 }, "hasDownloads": { "a": true, "h": "Has Downloads", "n": "hasDownloads", "r": false, "sh": "A boolean indicating whether the order contains one or more purchased items that are downloadable.", "t": "`$BOOLEAN`", "key$": "hasDownloads", "index$": 13 }, "id": { "a": true, "h": "Id", "n": "id", "r": false, "t": "`$STRING`", "key$": "id", "index$": 14 }, "isCustomerDeleted": { "a": true, "h": "Is Customer Deleted", "n": "isCustomerDeleted", "r": false, "sh": "A boolean indicating whether the customer has been deleted from the site.", "t": "`$BOOLEAN`", "key$": "isCustomerDeleted", "index$": 15 }, "isShippingRequired": { "a": true, "h": "Is Shipping Required", "n": "isShippingRequired", "r": false, "sh": "A boolean indicating whether the order contains one or more purchased items that require shipping.", "t": "`$BOOLEAN`", "key$": "isShippingRequired", "index$": 16 }, "metadata": { "a": true, "h": "Metadata", "n": "metadata", "r": false, "t": "`$OBJECT`", "key$": "metadata", "index$": 17 }, "netAmount": { "a": true, "h": "Net Amount", "n": "netAmount", "r": false, "sh": "The net amount after application fees", "t": "`$ANY`", "key$": "netAmount", "index$": 18 }, "orderComment": { "a": true, "h": "Order Comment", "n": "orderComment", "r": false, "sh": "A comment that the customer left when making their Order", "t": "`$STRING`", "key$": "orderComment", "index$": 19 }, "orderId": { "a": true, "h": "Order Id", "n": "orderId", "r": false, "ro": true, "sh": "The order ID.", "t": "`$STRING`", "key$": "orderId", "index$": 20 }, "paymentProcessor": { "a": true, "h": "Payment Processor", "n": "paymentProcessor", "r": false, "sh": "A string indicating the payment processor used for this order.", "t": "`$STRING`", "key$": "paymentProcessor", "index$": 21 }, "paypalDetails": { "a": true, "h": "Paypal Details", "n": "paypalDetails", "r": false, "t": "`$OBJECT`", "key$": "paypalDetails", "index$": 22 }, "purchasedItems": { "a": true, "h": "Purchased Items", "n": "purchasedItems", "r": false, "sh": "An array of all things that the Customer purchased.", "t": "`$ARRAY`", "key$": "purchasedItems", "index$": 23 }, "purchasedItemsCount": { "a": true, "h": "Purchased Items Count", "n": "purchasedItemsCount", "r": false, "sh": "The sum of all 'count' fields in 'purchasedItems'.", "t": "`$NUMBER`", "key$": "purchasedItemsCount", "index$": 24 }, "refundedOn": { "a": true, "fo": "date-time", "h": "Refunded On", "n": "refundedOn", "r": false, "sh": "When an Order is marked as 'refunded', this field represents the timestamp of the fulfillment in ISO8601 format.", "t": "`$STRING`", "key$": "refundedOn", "index$": 25 }, "shippingAddress": { "a": true, "h": "Shipping Address", "n": "shippingAddress", "r": false, "sh": "The shipping address", "t": "`$ANY`", "key$": "shippingAddress", "index$": 26 }, "shippingProvider": { "a": true, "h": "Shipping Provider", "n": "shippingProvider", "r": false, "sh": "A string editable by the API user to note the shipping provider used (not used by Webflow).", "t": "`$STRING`", "key$": "shippingProvider", "index$": 27 }, "shippingTracking": { "a": true, "h": "Shipping Tracking", "n": "shippingTracking", "r": false, "sh": "A string editable by the API user to note the shipping tracking number for the order (not used by Webflow).", "t": "`$STRING`", "key$": "shippingTracking", "index$": 28 }, "shippingTrackingURL": { "a": true, "fo": "uri", "h": "Shipping Tracking Url", "n": "shippingTrackingURL", "r": false, "sh": "URL to track order shipment", "t": "`$STRING`", "key$": "shippingTrackingURL", "index$": 29 }, "status": { "a": true, "h": "Status", "n": "status", "r": false, "sh": "The status of the Order", "t": "`$STRING`", "key$": "status", "index$": 30 }, "stripeCard": { "a": true, "h": "Stripe Card", "n": "stripeCard", "r": false, "sh": "Details on the card used to fulfill this order, if this order was finalized with Stripe.", "t": "`$ANY`", "key$": "stripeCard", "index$": 31 }, "stripeDetails": { "a": true, "h": "Stripe Details", "n": "stripeDetails", "r": false, "sh": "An object with various Stripe IDs, useful for linking into the stripe dashboard.", "t": "`$ANY`", "key$": "stripeDetails", "index$": 32 }, "totals": { "a": true, "h": "Totals", "n": "totals", "r": false, "sh": "An object describing various pricing totals", "t": "`$ANY`", "key$": "totals", "index$": 33 } }, "id": { "field": "id", "name": "id" }, "name": "order", "op": { "create": { "input": "data", "name": "create", "points": [{ "a": true, "co": { "id": "POST /sites/{site_id}/orders/{order_id}/fulfill", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "5e8518516e147040726cc415", "k": "param", "n": "id", "or": "order_id", "r": true, "t": "`$STRING`", "index$": 0 }, { "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 1 }] }, "k": "http", "m": "POST", "o": "/sites/{site_id}/orders/{order_id}/fulfill", "q": { "$action": "fulfill", "exist": ["id", "site_id"] }, "r": { "param": { "order_id": "id" } }, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "orders" }, { "var": "id" }, { "lit": "fulfill" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }, { "a": true, "co": { "id": "POST /sites/{site_id}/orders/{order_id}/refund", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "5e8518516e147040726cc415", "k": "param", "n": "id", "or": "order_id", "r": true, "t": "`$STRING`", "index$": 0 }, { "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 1 }] }, "k": "http", "m": "POST", "o": "/sites/{site_id}/orders/{order_id}/refund", "q": { "$action": "refund", "exist": ["id", "site_id"] }, "r": { "param": { "order_id": "id" } }, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "orders" }, { "var": "id" }, { "lit": "refund" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 1 }, { "a": true, "co": { "id": "POST /sites/{site_id}/orders/{order_id}/unfulfill", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "5e8518516e147040726cc415", "k": "param", "n": "id", "or": "order_id", "r": true, "t": "`$STRING`", "index$": 0 }, { "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 1 }] }, "k": "http", "m": "POST", "o": "/sites/{site_id}/orders/{order_id}/unfulfill", "q": { "$action": "unfulfill", "exist": ["id", "site_id"] }, "r": { "param": { "order_id": "id" } }, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "orders" }, { "var": "id" }, { "lit": "unfulfill" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 2 }], "key$": "create" }, "list": { "input": "data", "name": "list", "points": [{ "a": true, "co": { "id": "GET /sites/{site_id}/orders", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 0 }], "query": [{ "a": true, "ex": 100, "k": "query", "n": "limit", "or": "limit", "r": false, "t": "`$INTEGER`", "index$": 0 }, { "a": true, "ex": 0, "k": "query", "n": "offset", "or": "offset", "r": false, "t": "`$INTEGER`", "index$": 1 }, { "a": true, "k": "query", "n": "status", "or": "status", "r": false, "t": "`$STRING`", "index$": 2 }] }, "k": "http", "m": "GET", "o": "/sites/{site_id}/orders", "q": { "exist": ["limit", "offset", "site_id", "status"] }, "r": {}, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "orders" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "list" }, "load": { "input": "data", "name": "load", "points": [{ "a": true, "co": { "id": "GET /sites/{site_id}/orders/{order_id}", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "5e8518516e147040726cc415", "k": "param", "n": "id", "or": "order_id", "r": true, "t": "`$STRING`", "index$": 0 }, { "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 1 }] }, "k": "http", "m": "GET", "o": "/sites/{site_id}/orders/{order_id}", "q": { "exist": ["id", "site_id"] }, "r": { "param": { "order_id": "id" } }, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "orders" }, { "var": "id" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "load" }, "update": { "input": "data", "name": "update", "points": [{ "a": true, "co": { "id": "PATCH /sites/{site_id}/orders/{order_id}", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "5e8518516e147040726cc415", "k": "param", "n": "id", "or": "order_id", "r": true, "t": "`$STRING`", "index$": 0 }, { "a": true, "ex": "580e63e98c9a982ac9b8b741", "k": "param", "n": "site_id", "or": "site_id", "r": true, "t": "`$STRING`", "index$": 1 }] }, "k": "http", "m": "PATCH", "o": "/sites/{site_id}/orders/{order_id}", "q": { "exist": ["id", "site_id"] }, "r": { "param": { "order_id": "id" } }, "s": [{ "lit": "sites" }, { "var": "site_id" }, { "lit": "orders" }, { "var": "id" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "update" } }, "relations": { "ancestors": [["$.main.kit.entity.site"]] }, "key$": "order", "name__orig": "order", "Name": "Order", "name_": "order", "name-": "order", "NAME": "ORDER", "index$": 12 }, { "active": true, "entity": "order", "key$": "BasicOrderFlow", "kind": "basic", "name": "BasicOrderFlow", "param": {}, "step": [{ "a": true, "d": {}, "i": { "ref": "order_ref01" }, "m": { "order_id": "order01", "site_id": "site01" }, "o": "create", "s": [], "v": [], "index$": 0 }, { "a": true, "d": {}, "i": {}, "m": { "site_id": "site01" }, "o": "list", "s": [], "v": [{ "apply": "ItemExists", "def": { "ref": "order_ref01" } }], "index$": 1 }, { "a": true, "d": { "site_id": "site01" }, "i": { "ref": "order_ref01", "srcdatavar": "order_ref01_data", "suffix": "_up0", "textfield": "acceptedOn" }, "m": {}, "o": "update", "s": [{ "apply": "TextFieldMark", "def": { "mark": "Mark01-order_ref01" } }], "v": [], "index$": 2 }, { "a": true, "d": {}, "i": { "ref": "order_ref01", "srcdatavar": "order_ref01_data", "suffix": "_dt0" }, "m": { "id": "order01", "site_id": "site01" }, "o": "load", "s": [], "v": [{ "apply": "TextFieldMark", "def": { "mark": "Mark01-order_ref01" } }], "index$": 3 }] }, 'Order', { "POST /sites/{site_id}/orders/{order_id}/fulfill": { "protocol": "http", "requestBody": { "description": "The order fulfillment request", "content": { "application/json": { "schema": { "description": "Update an order's status to fulfilled", "properties": { "sendOrderFulfilledEmail": { "type": "boolean", "description": "Whether or not the Order Fulfilled email should be sent", "default": false } } } } } }, "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }, { "name": "order_id", "in": "path", "description": "Unique identifier for an Order", "example": "5e8518516e147040726cc415", "required": true, "schema": { "type": "string", "format": "objectid" }, "index$": 1 }] }, "POST /sites/{site_id}/orders/{order_id}/refund": { "protocol": "http", "requestBody": { "description": "The order fulfillment request", "content": { "application/json": { "schema": { "description": "Update an order's status to fulfilled", "properties": { "reason": { "type": "string", "description": "The reason for the refund", "enum": ["duplicate", "fraudulent", "requested"] } } } } } }, "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }, { "name": "order_id", "in": "path", "description": "Unique identifier for an Order", "example": "5e8518516e147040726cc415", "required": true, "schema": { "type": "string", "format": "objectid" }, "index$": 1 }] }, "POST /sites/{site_id}/orders/{order_id}/unfulfill": { "protocol": "http", "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }, { "name": "order_id", "in": "path", "description": "Unique identifier for an Order", "example": "5e8518516e147040726cc415", "required": true, "schema": { "type": "string", "format": "objectid" }, "index$": 1 }] }, "GET /sites/{site_id}/orders": { "protocol": "http", "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }, { "name": "status", "in": "query", "allowEmptyValue": true, "description": "Filter the orders by status", "required": false, "schema": { "type": "string", "enum": ["pending", "refunded", "dispute-lost", "fulfilled", "disputed", "unfulfilled"] }, "index$": 1 }, { "in": "query", "example": 0, "allowEmptyValue": true, "name": "offset", "description": "Offset used for pagination if the results have more than limit records", "required": false, "schema": { "type": "integer" }, "index$": 2 }, { "in": "query", "allowEmptyValue": true, "name": "limit", "example": 100, "description": "Maximum number of records to be returned (max limit: 100)", "required": false, "schema": { "type": "integer" }, "index$": 3 }] }, "GET /sites/{site_id}/orders/{order_id}": { "protocol": "http", "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }, { "name": "order_id", "in": "path", "description": "Unique identifier for an Order", "example": "5e8518516e147040726cc415", "required": true, "schema": { "type": "string", "format": "objectid" }, "index$": 1 }] }, "PATCH /sites/{site_id}/orders/{order_id}": { "protocol": "http", "requestBody": { "description": "The order fields to update", "required": true, "content": { "application/json": { "schema": { "description": "The order to update", "properties": { "comment": { "type": "string", "description": "Arbitrary data for your records", "example": "Example comment to myself", "key$": "comment" }, "shippingProvider": { "type": "string", "description": "Company or method used to ship order", "example": "Shipping Company, Co.", "key$": "shippingProvider" }, "shippingTracking": { "type": "string", "description": "Tracking number for order shipment", "example": "tr00000000001", "key$": "shippingTracking" }, "shippingTrackingURL": { "type": "string", "description": "URL to track order shipment", "example": "https://www.shippingcompany.com/tracking/tr00000000001", "key$": "shippingTrackingURL" } }, "index$": 1 } } } }, "parameters": [{ "name": "site_id", "in": "path", "description": "Unique identifier for a Site", "example": "580e63e98c9a982ac9b8b741", "required": true, "schema": { "type": "string", "format": "objectid", "default": null }, "index$": 0 }, { "name": "order_id", "in": "path", "description": "Unique identifier for an Order", "example": "5e8518516e147040726cc415", "required": true, "schema": { "type": "string", "format": "objectid" }, "index$": 1 }] } });
        }
        const client = setup.client;
        const struct = setup.struct;
        const isempty = struct.isempty;
        const select = struct.select;
        // CREATE
        const order_ref01_ent = client.Order();
        let order_ref01_data = setup.data.new.order['order_ref01'];
        order_ref01_data['order_id'] = setup.idmap['order01'];
        order_ref01_data['site_id'] = setup.idmap['site01'];
        order_ref01_data = (await order_ref01_ent.create(order_ref01_data)).data();
        (0, node_assert_1.default)(null != order_ref01_data.id);
        // LIST
        const order_ref01_match = {};
        order_ref01_match['site_id'] = setup.idmap['site01'];
        const order_ref01_list = (await order_ref01_ent.list(order_ref01_match)).map((e) => e.data());
        (0, node_assert_1.default)(!isempty(select(order_ref01_list, { id: order_ref01_data.id })));
        // UPDATE
        const order_ref01_data_up0 = {};
        order_ref01_data_up0.id = order_ref01_data.id;
        order_ref01_data_up0['site_id'] = setup.idmap['site_id'];
        const order_ref01_markdef_up0 = { name: 'acceptedOn', value: 'Mark01-order_ref01_' + setup.now };
        order_ref01_data_up0[order_ref01_markdef_up0.name] = order_ref01_markdef_up0.value;
        const order_ref01_resdata_up0 = (await order_ref01_ent.update(order_ref01_data_up0)).data();
        (0, node_assert_1.default)(order_ref01_resdata_up0.id === order_ref01_data_up0.id);
        (0, node_assert_1.default)(order_ref01_resdata_up0[order_ref01_markdef_up0.name] === order_ref01_markdef_up0.value);
        // LOAD
        const order_ref01_match_dt0 = {};
        order_ref01_match_dt0.id = order_ref01_data.id;
        const order_ref01_data_dt0 = (await order_ref01_ent.load(order_ref01_match_dt0)).data();
        (0, node_assert_1.default)(order_ref01_data_dt0.id === order_ref01_data.id);
    });
});
function basicSetup(extra) {
    // TODO: fix test def options
    const options = {}; // null
    // TODO: needs test utility to resolve path
    const entityDataFile = node_path_1.default.resolve(__dirname, '../../../../.sdk/test/entity/order/OrderTestData.json');
    // TODO: file ready util needed?
    const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8');
    // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
    const entityData = JSON.parse(entityDataSource);
    options.entity = entityData.existing;
    let client = __1.WebflowSDK.test(options, extra);
    const struct = client.utility().struct;
    const merge = struct.merge;
    const transform = struct.transform;
    let idmap = transform(['order01', 'order02', 'order03', 'site01', 'site02', 'site03'], {
        '`$PACK`': ['', {
                '`$KEY`': '`$COPY`',
                '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
            }]
    });
    const env = (0, utility_1.envOverride)({
        'WEBFLOW_TEST_ORDER_ENTID': idmap,
        'WEBFLOW_TEST_LIVE': 'FALSE',
        'WEBFLOW_TEST_EXPLAIN': 'FALSE',
        'WEBFLOW_APIKEY': '',
    });
    idmap = env['WEBFLOW_TEST_ORDER_ENTID'];
    const live = 'TRUE' === env.WEBFLOW_TEST_LIVE;
    const transport = (0, live_runner_1.createLiveTransport)();
    if (live) {
        const rawIds = process.env['WEBFLOW_TEST_ORDER_ENTID'];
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
//# sourceMappingURL=OrderEntity.test.js.map