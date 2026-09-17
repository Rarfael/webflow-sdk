"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FEATURE_PLUGINS = exports.config = void 0;
const DebugFeature_1 = require("./feature/debug/DebugFeature");
const IdempotencyFeature_1 = require("./feature/idempotency/IdempotencyFeature");
const MetricsFeature_1 = require("./feature/metrics/MetricsFeature");
const PagingFeature_1 = require("./feature/paging/PagingFeature");
const RatelimitFeature_1 = require("./feature/ratelimit/RatelimitFeature");
const RetryFeature_1 = require("./feature/retry/RetryFeature");
const TestFeature_1 = require("./feature/test/TestFeature");
const TimeoutFeature_1 = require("./feature/timeout/TimeoutFeature");
const FEATURE_CLASS = {
    debug: DebugFeature_1.DebugFeature,
    idempotency: IdempotencyFeature_1.IdempotencyFeature,
    metrics: MetricsFeature_1.MetricsFeature,
    paging: PagingFeature_1.PagingFeature,
    ratelimit: RatelimitFeature_1.RatelimitFeature,
    retry: RetryFeature_1.RetryFeature,
    test: TestFeature_1.TestFeature,
    timeout: TimeoutFeature_1.TimeoutFeature,
};
// Per-feature plugin DEFINITIONS (voxgig/plugin `Definition` values), from
// the model's active plugin groups. A feature that takes a `plugins` option
// (secrets over sekreto) reads its own entry; a feature with no plugins has
// none. Named imports above make each definition statically reachable, so
// an SDK carries exactly the plugin modules its model selects — the same
// leanness the old side-effect registry imports bought, without a registry.
const FEATURE_PLUGINS = {};
exports.FEATURE_PLUGINS = FEATURE_PLUGINS;
class Config {
    makeFeature(fn) {
        const fc = FEATURE_CLASS[fn];
        const fi = new fc();
        // TODO: errors etc
        return fi;
    }
    // False for a feature added at runtime via options.extend (station's
    // adopt path) - the constructor uses this to skip makeFeature for names
    // no generated class backs.
    hasFeature(fn) {
        return null != FEATURE_CLASS[fn];
    }
    main = {
        name: 'Webflow',
        slug: "webflow",
        version: "0.0.1",
        target: "ts",
    };
    feature = {
        debug: {
            "options": {
                "active": false,
                "max": 100,
                "redact": [
                    "authorization",
                    "cookie",
                    "set-cookie",
                    "api-key",
                    "apikey",
                    "x-api-key",
                    "idempotency-key"
                ]
            },
            "optspec": {
                "now": "`$FUNCTION`",
                "onEntry": "`$FUNCTION`"
            },
            "strict": false,
            "transport": "none"
        },
        idempotency: {
            "options": {
                "active": false,
                "header": "Idempotency-Key",
                "methods": [
                    "POST",
                    "PUT",
                    "PATCH",
                    "DELETE"
                ],
                "ops": [
                    "create",
                    "update",
                    "remove"
                ]
            },
            "optspec": {
                "keygen": "`$FUNCTION`"
            },
            "strict": false,
            "transport": "none"
        },
        metrics: {
            "options": {
                "active": false
            },
            "optspec": {
                "now": "`$FUNCTION`"
            },
            "strict": false,
            "transport": "none"
        },
        paging: {
            "options": {
                "active": false,
                "afterVar": "after",
                "cursorParam": "cursor",
                "firstVar": "first",
                "limitParam": "limit",
                "pageParam": "page",
                "startPage": 1
            },
            "optspec": {
                "limit": "`$NUMBER`",
                "ops": "`$LIST`"
            },
            "strict": false,
            "transport": "none"
        },
        ratelimit: {
            "options": {
                "active": false,
                "burst": 5,
                "rate": 5
            },
            "optspec": {
                "now": "`$FUNCTION`",
                "sleep": "`$FUNCTION`"
            },
            "strict": false,
            "transport": "wrap"
        },
        retry: {
            "options": {
                "active": false,
                "factor": 2,
                "maxDelay": 2000,
                "minDelay": 50,
                "retries": 2,
                "statuses": [
                    408,
                    425,
                    429,
                    500,
                    502,
                    503,
                    504
                ]
            },
            "optspec": {
                "jitter": "`$BOOLEAN`",
                "sleep": "`$FUNCTION`"
            },
            "strict": false,
            "transport": "wrap"
        },
        test: {
            "options": {
                "active": false
            },
            "optspec": {
                "entity": "`$MAP`",
                "net": "`$MAP`"
            },
            "strict": false,
            "transport": "base"
        },
        timeout: {
            "options": {
                "active": false,
                "ms": 30000
            },
            "optspec": {
                "clearTimer": "`$FUNCTION`",
                "setTimer": "`$FUNCTION`"
            },
            "strict": false,
            "transport": "wrap"
        },
    };
    options = {
        base: "https://api.webflow.com/v2",
        auth: {
            prefix: 'Bearer',
        },
        headers: {
            "content-type": "application/json"
        },
        entity: {
            analyze: {},
            asset: {},
            asset_folder: {},
            collection: {},
            comment: {},
            component: {},
            custom_code: {},
            custom_font: {},
            form: {},
            inventory: {},
            item: {},
            meta: {},
            order: {},
            page: {},
            product: {},
            products__skus: {},
            setting: {},
            site: {},
            site_activity: {},
            webhook: {},
            workspce_audit_log: {},
        }
    };
    entity = {
        "analyze": {
            "fields": [
                {
                    "name": "attributeKey",
                    "req": true,
                    "short": "Identifier for the dimension value.",
                    "type": "`$STRING`"
                },
                {
                    "name": "averageSeconds",
                    "req": true,
                    "short": "Average time on page for this bucket, in seconds, in units of the request's `metricScope`.",
                    "type": "`$NUMBER`"
                },
                {
                    "name": "cmsContext",
                    "short": "CMS collection-list rendering context for the event.",
                    "type": "`$ARRAY`"
                },
                {
                    "name": "collectionId",
                    "short": "Identifier of the CMS collection this page belongs to.",
                    "type": "`$STRING`"
                },
                {
                    "name": "componentContext",
                    "short": "Component rendering context for the event.",
                    "type": "`$ARRAY`"
                },
                {
                    "name": "count",
                    "req": true,
                    "short": "Non-negative count for this dimension value, in units of the request's `metricScope`.",
                    "type": "`$INTEGER`"
                },
                {
                    "name": "eventId",
                    "req": true,
                    "short": "Opaque identifier of the event.",
                    "type": "`$STRING`"
                },
                {
                    "name": "itemSlug",
                    "short": "Slug of the CMS item this row represents.",
                    "type": "`$STRING`"
                },
                {
                    "name": "name",
                    "op": {
                        "list": {
                            "type": "`$STRING`"
                        }
                    },
                    "req": true,
                    "short": "Display label for the dimension value.",
                    "type": "`$STRING`"
                },
                {
                    "name": "pageId",
                    "op": {
                        "list": {
                            "type": "`$STRING`"
                        }
                    },
                    "req": true,
                    "short": "Identifier of the Webflow page.",
                    "type": "`$STRING`"
                },
                {
                    "name": "pageName",
                    "short": "Display name of the associated page.",
                    "type": "`$STRING`"
                },
                {
                    "name": "pageviewCount",
                    "req": true,
                    "short": "Pageviews recorded for this page during the requested window.",
                    "type": "`$INTEGER`"
                },
                {
                    "name": "sessionCount",
                    "req": true,
                    "short": "Sessions attributed to this page during the requested window.",
                    "type": "`$INTEGER`"
                },
                {
                    "name": "timeseries",
                    "short": "Daily pageview timeseries for this page over the requested window.",
                    "type": "`$ARRAY`"
                },
                {
                    "format": "date-time",
                    "name": "timestamp",
                    "req": true,
                    "short": "Start of the daily bucket, in ISO 8601 / RFC 3339 format.",
                    "type": "`$STRING`"
                },
                {
                    "name": "title",
                    "req": true,
                    "short": "Display title for the page.",
                    "type": "`$STRING`"
                },
                {
                    "name": "userCount",
                    "req": true,
                    "short": "Unique users that visited this page during the requested window.",
                    "type": "`$INTEGER`"
                }
            ],
            "name": "analyze",
            "op": {
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "example": "Chrome",
                                        "kind": "query",
                                        "name": "browser",
                                        "orig": "browser",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "US",
                                        "kind": "query",
                                        "name": "country",
                                        "orig": "country",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "desktop",
                                        "kind": "query",
                                        "name": "device_type",
                                        "orig": "device_type",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "region",
                                        "kind": "query",
                                        "name": "dimension",
                                        "orig": "dimension",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "2026-04-08T00:00:00Z",
                                        "kind": "query",
                                        "name": "end_time",
                                        "orig": "end_time",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": {
                                            "country": {
                                                "eq": "US"
                                            },
                                            "deviceType": {
                                                "in": [
                                                    "desktop",
                                                    "tablet"
                                                ]
                                            }
                                        },
                                        "kind": "query",
                                        "name": "filter",
                                        "orig": "filter",
                                        "type": "`$OBJECT`"
                                    },
                                    {
                                        "example": 10,
                                        "kind": "query",
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`"
                                    },
                                    {
                                        "example": "session",
                                        "kind": "query",
                                        "name": "metric_scope",
                                        "orig": "metric_scope",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "/towels",
                                        "kind": "query",
                                        "name": "page_path",
                                        "orig": "page_path",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "google.com",
                                        "kind": "query",
                                        "name": "referrer",
                                        "orig": "referrer",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "2026-04-01T00:00:00Z",
                                        "kind": "query",
                                        "name": "start_time",
                                        "orig": "start_time",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "SO",
                                        "kind": "query",
                                        "name": "traffic_source",
                                        "orig": "traffic_source",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "dont-panic-2026",
                                        "kind": "query",
                                        "name": "utm_campaign",
                                        "orig": "utm_campaign",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "email",
                                        "kind": "query",
                                        "name": "utm_medium",
                                        "orig": "utm_medium",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "hitchhikers-guide",
                                        "kind": "query",
                                        "name": "utm_source",
                                        "orig": "utm_source",
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/analyze/reports/top_dimensions",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "analyze"
                                },
                                {
                                    "lit": "reports"
                                },
                                {
                                    "lit": "top_dimensions"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "browser",
                                    "country",
                                    "device_type",
                                    "dimension",
                                    "end_time",
                                    "filter",
                                    "limit",
                                    "metric_scope",
                                    "page_path",
                                    "referrer",
                                    "site_id",
                                    "start_time",
                                    "traffic_source",
                                    "utm_campaign",
                                    "utm_medium",
                                    "utm_source"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "analyze",
                                "reports",
                                "top_dimensions"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "example": "Chrome",
                                        "kind": "query",
                                        "name": "browser",
                                        "orig": "browser",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "US",
                                        "kind": "query",
                                        "name": "country",
                                        "orig": "country",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "desktop",
                                        "kind": "query",
                                        "name": "device_type",
                                        "orig": "device_type",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "2026-04-08T00:00:00Z",
                                        "kind": "query",
                                        "name": "end_time",
                                        "orig": "end_time",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": {
                                            "country": {
                                                "eq": "US"
                                            },
                                            "deviceType": {
                                                "in": [
                                                    "desktop",
                                                    "tablet"
                                                ]
                                            }
                                        },
                                        "kind": "query",
                                        "name": "filter",
                                        "orig": "filter",
                                        "type": "`$OBJECT`"
                                    },
                                    {
                                        "example": 25,
                                        "kind": "query",
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`"
                                    },
                                    {
                                        "example": "/towels",
                                        "kind": "query",
                                        "name": "page_path",
                                        "orig": "page_path",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "google.com",
                                        "kind": "query",
                                        "name": "referrer",
                                        "orig": "referrer",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "session",
                                        "kind": "query",
                                        "name": "sort_by",
                                        "orig": "sort_by",
                                        "type": "`$ANY`"
                                    },
                                    {
                                        "example": "2026-04-01T00:00:00Z",
                                        "kind": "query",
                                        "name": "start_time",
                                        "orig": "start_time",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": {
                                            "bucketTimeZone": "UTC"
                                        },
                                        "kind": "query",
                                        "name": "timeseries",
                                        "orig": "timeseries",
                                        "type": "`$OBJECT`"
                                    },
                                    {
                                        "example": "SO",
                                        "kind": "query",
                                        "name": "traffic_source",
                                        "orig": "traffic_source",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "dont-panic-2026",
                                        "kind": "query",
                                        "name": "utm_campaign",
                                        "orig": "utm_campaign",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "email",
                                        "kind": "query",
                                        "name": "utm_medium",
                                        "orig": "utm_medium",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "hitchhikers-guide",
                                        "kind": "query",
                                        "name": "utm_source",
                                        "orig": "utm_source",
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/analyze/reports/top_pages",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "analyze"
                                },
                                {
                                    "lit": "reports"
                                },
                                {
                                    "lit": "top_pages"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "browser",
                                    "country",
                                    "device_type",
                                    "end_time",
                                    "filter",
                                    "limit",
                                    "page_path",
                                    "referrer",
                                    "site_id",
                                    "sort_by",
                                    "start_time",
                                    "timeseries",
                                    "traffic_source",
                                    "utm_campaign",
                                    "utm_medium",
                                    "utm_source"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "analyze",
                                "reports",
                                "top_pages"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "example": "Chrome",
                                        "kind": "query",
                                        "name": "browser",
                                        "orig": "browser",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "UTC",
                                        "kind": "query",
                                        "name": "bucket_time_zone",
                                        "orig": "bucket_time_zone",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "US",
                                        "kind": "query",
                                        "name": "country",
                                        "orig": "country",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "desktop",
                                        "kind": "query",
                                        "name": "device_type",
                                        "orig": "device_type",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "2026-04-08T00:00:00Z",
                                        "kind": "query",
                                        "name": "end_time",
                                        "orig": "end_time",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": {
                                            "country": {
                                                "eq": "US"
                                            },
                                            "deviceType": {
                                                "in": [
                                                    "desktop",
                                                    "tablet"
                                                ]
                                            }
                                        },
                                        "kind": "query",
                                        "name": "filter",
                                        "orig": "filter",
                                        "type": "`$OBJECT`"
                                    },
                                    {
                                        "example": "session",
                                        "kind": "query",
                                        "name": "metric_scope",
                                        "orig": "metric_scope",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "/towels",
                                        "kind": "query",
                                        "name": "page_path",
                                        "orig": "page_path",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "google.com",
                                        "kind": "query",
                                        "name": "referrer",
                                        "orig": "referrer",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "2026-04-01T00:00:00Z",
                                        "kind": "query",
                                        "name": "start_time",
                                        "orig": "start_time",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "SO",
                                        "kind": "query",
                                        "name": "traffic_source",
                                        "orig": "traffic_source",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "dont-panic-2026",
                                        "kind": "query",
                                        "name": "utm_campaign",
                                        "orig": "utm_campaign",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "email",
                                        "kind": "query",
                                        "name": "utm_medium",
                                        "orig": "utm_medium",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "hitchhikers-guide",
                                        "kind": "query",
                                        "name": "utm_source",
                                        "orig": "utm_source",
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/analyze/reports/traffic",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "analyze"
                                },
                                {
                                    "lit": "reports"
                                },
                                {
                                    "lit": "traffic"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "browser",
                                    "bucket_time_zone",
                                    "country",
                                    "device_type",
                                    "end_time",
                                    "filter",
                                    "metric_scope",
                                    "page_path",
                                    "referrer",
                                    "site_id",
                                    "start_time",
                                    "traffic_source",
                                    "utm_campaign",
                                    "utm_medium",
                                    "utm_source"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "analyze",
                                "reports",
                                "traffic"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "example": "Chrome",
                                        "kind": "query",
                                        "name": "browser",
                                        "orig": "browser",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "US",
                                        "kind": "query",
                                        "name": "country",
                                        "orig": "country",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "desktop",
                                        "kind": "query",
                                        "name": "device_type",
                                        "orig": "device_type",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "2026-04-08T00:00:00Z",
                                        "kind": "query",
                                        "name": "end_time",
                                        "orig": "end_time",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": {
                                            "country": {
                                                "eq": "US"
                                            },
                                            "deviceType": {
                                                "in": [
                                                    "desktop",
                                                    "tablet"
                                                ]
                                            }
                                        },
                                        "kind": "query",
                                        "name": "filter",
                                        "orig": "filter",
                                        "type": "`$OBJECT`"
                                    },
                                    {
                                        "example": "session",
                                        "kind": "query",
                                        "name": "metric_scope",
                                        "orig": "metric_scope",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "/towels",
                                        "kind": "query",
                                        "name": "page_path",
                                        "orig": "page_path",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "google.com",
                                        "kind": "query",
                                        "name": "referrer",
                                        "orig": "referrer",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "2026-04-01T00:00:00Z",
                                        "kind": "query",
                                        "name": "start_time",
                                        "orig": "start_time",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": {
                                            "bucketTimeZone": "UTC",
                                            "granularityPeriod": "day"
                                        },
                                        "kind": "query",
                                        "name": "timeseries",
                                        "orig": "timeseries",
                                        "type": "`$OBJECT`"
                                    },
                                    {
                                        "example": "SO",
                                        "kind": "query",
                                        "name": "traffic_source",
                                        "orig": "traffic_source",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "dont-panic-2026",
                                        "kind": "query",
                                        "name": "utm_campaign",
                                        "orig": "utm_campaign",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "email",
                                        "kind": "query",
                                        "name": "utm_medium",
                                        "orig": "utm_medium",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "hitchhikers-guide",
                                        "kind": "query",
                                        "name": "utm_source",
                                        "orig": "utm_source",
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/analyze/reports/time_on_page",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "analyze"
                                },
                                {
                                    "lit": "reports"
                                },
                                {
                                    "lit": "time_on_page"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "browser",
                                    "country",
                                    "device_type",
                                    "end_time",
                                    "filter",
                                    "metric_scope",
                                    "page_path",
                                    "referrer",
                                    "site_id",
                                    "start_time",
                                    "timeseries",
                                    "traffic_source",
                                    "utm_campaign",
                                    "utm_medium",
                                    "utm_source"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "analyze",
                                "reports",
                                "time_on_page"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "example": "Chrome",
                                        "kind": "query",
                                        "name": "browser",
                                        "orig": "browser",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "US",
                                        "kind": "query",
                                        "name": "country",
                                        "orig": "country",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "desktop",
                                        "kind": "query",
                                        "name": "device_type",
                                        "orig": "device_type",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "2026-04-08T00:00:00Z",
                                        "kind": "query",
                                        "name": "end_time",
                                        "orig": "end_time",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": {
                                            "country": {
                                                "eq": "US"
                                            },
                                            "deviceType": {
                                                "in": [
                                                    "desktop",
                                                    "tablet"
                                                ]
                                            }
                                        },
                                        "kind": "query",
                                        "name": "filter",
                                        "orig": "filter",
                                        "type": "`$OBJECT`"
                                    },
                                    {
                                        "example": 25,
                                        "kind": "query",
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`"
                                    },
                                    {
                                        "example": "/towels",
                                        "kind": "query",
                                        "name": "page_path",
                                        "orig": "page_path",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "2026-04-01T00:00:00Z",
                                        "kind": "query",
                                        "name": "start_time",
                                        "orig": "start_time",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": {
                                            "bucketTimeZone": "UTC"
                                        },
                                        "kind": "query",
                                        "name": "timeseries",
                                        "orig": "timeseries",
                                        "type": "`$OBJECT`"
                                    },
                                    {
                                        "example": "SO",
                                        "kind": "query",
                                        "name": "traffic_source",
                                        "orig": "traffic_source",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "dont-panic-2026",
                                        "kind": "query",
                                        "name": "utm_campaign",
                                        "orig": "utm_campaign",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "email",
                                        "kind": "query",
                                        "name": "utm_medium",
                                        "orig": "utm_medium",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "hitchhikers-guide",
                                        "kind": "query",
                                        "name": "utm_source",
                                        "orig": "utm_source",
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/analyze/reports/top_events",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "analyze"
                                },
                                {
                                    "lit": "reports"
                                },
                                {
                                    "lit": "top_events"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "browser",
                                    "country",
                                    "device_type",
                                    "end_time",
                                    "filter",
                                    "limit",
                                    "page_path",
                                    "site_id",
                                    "start_time",
                                    "timeseries",
                                    "traffic_source",
                                    "utm_campaign",
                                    "utm_medium",
                                    "utm_source"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "analyze",
                                "reports",
                                "top_events"
                            ]
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        "site"
                    ]
                ]
            }
        },
        "asset": {
            "fields": [
                {
                    "name": "CacheControl",
                    "type": "`$STRING`"
                },
                {
                    "name": "Policy",
                    "type": "`$STRING`"
                },
                {
                    "name": "XAmzAlgorithm",
                    "type": "`$STRING`"
                },
                {
                    "name": "XAmzCredential",
                    "type": "`$STRING`"
                },
                {
                    "name": "XAmzDate",
                    "type": "`$STRING`"
                },
                {
                    "name": "XAmzSignature",
                    "type": "`$STRING`"
                },
                {
                    "name": "acl",
                    "type": "`$STRING`"
                },
                {
                    "name": "altText",
                    "op": {
                        "update": {
                            "type": "`$STRING`"
                        }
                    },
                    "req": true,
                    "short": "The visual description of the asset",
                    "type": "`$STRING`"
                },
                {
                    "name": "bucket",
                    "type": "`$STRING`"
                },
                {
                    "format": "mime-type",
                    "name": "contentType",
                    "readOnly": true,
                    "req": true,
                    "short": "File format type",
                    "type": "`$STRING`"
                },
                {
                    "format": "mime-type",
                    "name": "contenttype",
                    "type": "`$STRING`"
                },
                {
                    "format": "date-time",
                    "name": "createdOn",
                    "readOnly": true,
                    "req": true,
                    "short": "Date the asset metadata was created",
                    "type": "`$STRING`"
                },
                {
                    "name": "displayName",
                    "op": {
                        "update": {
                            "type": "`$STRING`"
                        }
                    },
                    "req": true,
                    "short": "Display name of the asset",
                    "type": "`$STRING`"
                },
                {
                    "name": "fileHash",
                    "req": true,
                    "short": "MD5 hash of the file",
                    "type": "`$STRING`"
                },
                {
                    "name": "fileName",
                    "req": true,
                    "short": "File name including file extension.",
                    "type": "`$STRING`"
                },
                {
                    "format": "objectid",
                    "name": "folderId",
                    "short": "The ID of the folder the asset belongs to, or `null` if the asset is at the site root.",
                    "type": "`$STRING`"
                },
                {
                    "format": "uri",
                    "name": "hostedUrl",
                    "readOnly": true,
                    "req": true,
                    "short": "Link to the asset",
                    "type": "`$STRING`"
                },
                {
                    "format": "objectid",
                    "name": "id",
                    "readOnly": true,
                    "req": true,
                    "short": "Unique identifier for this asset",
                    "type": "`$STRING`"
                },
                {
                    "name": "key",
                    "type": "`$STRING`"
                },
                {
                    "format": "date-time",
                    "name": "lastUpdated",
                    "readOnly": true,
                    "req": true,
                    "short": "Date the asset metadata was last updated",
                    "type": "`$STRING`"
                },
                {
                    "name": "originalFileName",
                    "readOnly": true,
                    "req": true,
                    "short": "Original file name at the time of upload",
                    "type": "`$STRING`"
                },
                {
                    "name": "parentFolder",
                    "short": "ID of the Asset folder (optional)",
                    "type": "`$STRING`"
                },
                {
                    "format": "objectid",
                    "name": "siteId",
                    "readOnly": true,
                    "req": true,
                    "short": "Unique identifier for the site that hosts this asset",
                    "type": "`$STRING`"
                },
                {
                    "name": "size",
                    "readOnly": true,
                    "req": true,
                    "short": "size in bytes",
                    "type": "`$INTEGER`"
                },
                {
                    "name": "success_action_status",
                    "type": "`$STRING`"
                },
                {
                    "name": "variants",
                    "req": true,
                    "short": "A list of [asset variants](https://help.webflow.com/hc/en-us/articles/33961378697107-Responsive-images) created by Webflow to serve your site responsively.",
                    "type": "`$ARRAY`"
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "asset",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "POST",
                            "orig": "/sites/{site_id}/assets",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "assets"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.uploadDetails`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "assets"
                            ]
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "kind": "query",
                                        "name": "folder_id",
                                        "orig": "folder_id",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": 100,
                                        "kind": "query",
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`"
                                    },
                                    {
                                        "example": "65427cf400e02b306eaa04a0",
                                        "kind": "query",
                                        "name": "locale_id",
                                        "orig": "locale_id",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": 0,
                                        "kind": "query",
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/assets",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "assets"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "folder_id",
                                    "limit",
                                    "locale_id",
                                    "offset",
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "assets"
                            ]
                        }
                    ]
                },
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63fc8c9a982ac9b8b745",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "asset_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "example": "65427cf400e02b306eaa04a0",
                                        "kind": "query",
                                        "name": "locale_id",
                                        "orig": "locale_id",
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/assets/{asset_id}",
                            "rename": {
                                "param": {
                                    "asset_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "assets"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "id",
                                    "locale_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "assets",
                                "{id}"
                            ]
                        }
                    ]
                },
                "remove": {
                    "input": "data",
                    "name": "remove",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63fc8c9a982ac9b8b745",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "asset_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "DELETE",
                            "orig": "/assets/{asset_id}",
                            "rename": {
                                "param": {
                                    "asset_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "assets"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "assets",
                                "{id}"
                            ]
                        }
                    ]
                },
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63fc8c9a982ac9b8b745",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "asset_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "example": "65427cf400e02b306eaa04a0",
                                        "kind": "query",
                                        "name": "locale_id",
                                        "orig": "locale_id",
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "PATCH",
                            "orig": "/assets/{asset_id}",
                            "rename": {
                                "param": {
                                    "asset_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "assets"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "id",
                                    "locale_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "assets",
                                "{id}"
                            ]
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        "site"
                    ]
                ]
            }
        },
        "asset_folder": {
            "fields": [
                {
                    "name": "assets",
                    "short": "Array of Asset instances in the folder",
                    "type": "`$ARRAY`"
                },
                {
                    "format": "date-time",
                    "name": "createdOn",
                    "short": "Date that the Asset Folder was created on",
                    "type": "`$STRING`"
                },
                {
                    "name": "displayName",
                    "op": {
                        "create": {
                            "req": true,
                            "type": "`$STRING`"
                        }
                    },
                    "short": "User visible name for the Asset Folder",
                    "type": "`$STRING`"
                },
                {
                    "format": "objectid",
                    "name": "id",
                    "short": "Unique identifier for the Asset Folder",
                    "type": "`$STRING`"
                },
                {
                    "format": "date-time",
                    "name": "lastUpdated",
                    "short": "Date that the Asset Folder was last updated on",
                    "type": "`$STRING`"
                },
                {
                    "name": "parentFolder",
                    "short": "Pointer to parent Asset Folder (or null if root)",
                    "type": "`$STRING`"
                },
                {
                    "format": "objectid",
                    "name": "siteId",
                    "short": "The unique ID of the site the Asset Folder belongs to",
                    "type": "`$STRING`"
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "asset_folder",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "POST",
                            "orig": "/sites/{site_id}/asset_folders",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "asset_folders"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "asset_folders"
                            ]
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/asset_folders",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "asset_folders"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "asset_folders"
                            ]
                        }
                    ]
                },
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "6390c49774a71f0e3c1a08ee",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "asset_folder_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/asset_folders/{asset_folder_id}",
                            "rename": {
                                "param": {
                                    "asset_folder_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "asset_folders"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "asset_folders",
                                "{id}"
                            ]
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        "site"
                    ]
                ]
            }
        },
        "collection": {
            "fields": [
                {
                    "name": "additionalProperties",
                    "type": "`$ANY`",
                    "union": {
                        "branches": 5,
                        "count": 1,
                        "depth": 0
                    }
                },
                {
                    "format": "date-time",
                    "name": "createdOn",
                    "readOnly": true,
                    "short": "The date the collection was created",
                    "type": "`$STRING`"
                },
                {
                    "name": "displayName",
                    "op": {
                        "list": {
                            "type": "`$STRING`"
                        },
                        "update": {
                            "type": "`$STRING`"
                        }
                    },
                    "req": true,
                    "short": "Name given to the Collection",
                    "type": "`$STRING`"
                },
                {
                    "name": "fieldGroups",
                    "short": "The list of field groups in the Collection",
                    "type": "`$ARRAY`"
                },
                {
                    "name": "fields",
                    "op": {
                        "create": {
                            "type": "`$ARRAY`"
                        }
                    },
                    "req": true,
                    "short": "The list of fields in the Collection",
                    "type": "`$ARRAY`",
                    "union": {
                        "branches": 5,
                        "count": 1,
                        "depth": 5
                    }
                },
                {
                    "name": "helpText",
                    "short": "Additional text to help anyone filling out this field",
                    "type": "`$STRING`"
                },
                {
                    "format": "objectid",
                    "name": "id",
                    "req": true,
                    "short": "Unique identifier for a Collection",
                    "type": "`$STRING`"
                },
                {
                    "name": "isRequired",
                    "short": "Define whether a field is required in a collection",
                    "type": "`$BOOLEAN`"
                },
                {
                    "format": "date-time",
                    "name": "lastUpdated",
                    "readOnly": true,
                    "short": "The date the collection was last updated",
                    "type": "`$STRING`"
                },
                {
                    "name": "singularName",
                    "op": {
                        "list": {
                            "type": "`$STRING`"
                        },
                        "update": {
                            "type": "`$STRING`"
                        }
                    },
                    "req": true,
                    "short": "The name of one Item in Collection (e.g.",
                    "type": "`$STRING`"
                },
                {
                    "name": "slug",
                    "short": "Slug of Collection in Site URL structure",
                    "type": "`$STRING`"
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "collection",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63fc8c9a982ac9b8b745",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "collection_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "POST",
                            "orig": "/collections/{collection_id}/fields",
                            "rename": {
                                "param": {
                                    "collection_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "collections"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "fields"
                                }
                            ],
                            "select": {
                                "$action": "field",
                                "exist": [
                                    "id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "collections",
                                "{id}",
                                "fields"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "POST",
                            "orig": "/sites/{site_id}/collections",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "collections"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "collections"
                            ]
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/collections",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "collections"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.collections`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "collections"
                            ]
                        }
                    ]
                },
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63fc8c9a982ac9b8b745",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "collection_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/collections/{collection_id}",
                            "rename": {
                                "param": {
                                    "collection_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "collections"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "collections",
                                "{id}"
                            ]
                        }
                    ]
                },
                "remove": {
                    "input": "data",
                    "name": "remove",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63fc8c9a982ac9b8b745",
                                        "kind": "param",
                                        "name": "field_id",
                                        "orig": "field_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "580e63fc8c9a982ac9b8b745",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "collection_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "DELETE",
                            "orig": "/collections/{collection_id}/fields/{field_id}",
                            "rename": {
                                "param": {
                                    "collection_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "collections"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "fields"
                                },
                                {
                                    "var": "field_id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "field_id",
                                    "id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "collections",
                                "{id}",
                                "fields",
                                "{field_id}"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63fc8c9a982ac9b8b745",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "collection_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "DELETE",
                            "orig": "/collections/{collection_id}",
                            "rename": {
                                "param": {
                                    "collection_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "collections"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "collections",
                                "{id}"
                            ]
                        }
                    ]
                },
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63fc8c9a982ac9b8b745",
                                        "kind": "param",
                                        "name": "field_id",
                                        "orig": "field_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "580e63fc8c9a982ac9b8b745",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "collection_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "PATCH",
                            "orig": "/collections/{collection_id}/fields/{field_id}",
                            "rename": {
                                "param": {
                                    "collection_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "collections"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "fields"
                                },
                                {
                                    "var": "field_id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "field_id",
                                    "id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.validations`"
                            },
                            "parts": [
                                "collections",
                                "{id}",
                                "fields",
                                "{field_id}"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63fc8c9a982ac9b8b745",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "collection_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "PATCH",
                            "orig": "/collections/{collection_id}",
                            "rename": {
                                "param": {
                                    "collection_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "collections"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "collections",
                                "{id}"
                            ]
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        "field"
                    ],
                    [
                        "site"
                    ]
                ]
            }
        },
        "comment": {
            "fields": [
                {
                    "name": "author",
                    "req": true,
                    "type": "`$OBJECT`"
                },
                {
                    "name": "breakpoint",
                    "req": true,
                    "short": "The breakpoint the comment was left on",
                    "type": "`$STRING`"
                },
                {
                    "name": "content",
                    "req": true,
                    "short": "The content of the comment reply",
                    "type": "`$STRING`"
                },
                {
                    "format": "date-string",
                    "name": "createdOn",
                    "req": true,
                    "short": "The date the item was created",
                    "type": "`$STRING`"
                },
                {
                    "name": "id",
                    "req": true,
                    "short": "Unique identifier for the comment thread",
                    "type": "`$STRING`"
                },
                {
                    "name": "isResolved",
                    "req": true,
                    "short": "Boolean determining if the comment thread is resolved",
                    "type": "`$BOOLEAN`"
                },
                {
                    "name": "itemId",
                    "readOnly": true,
                    "req": true,
                    "short": "The item unique identifier",
                    "type": "`$STRING`"
                },
                {
                    "format": "date-string",
                    "name": "lastUpdated",
                    "req": true,
                    "short": "The date the item was last updated",
                    "type": "`$STRING`"
                },
                {
                    "name": "localeId",
                    "readOnly": true,
                    "req": true,
                    "short": "The locale unique identifier",
                    "type": "`$STRING`"
                },
                {
                    "name": "mentionedUsers",
                    "req": true,
                    "short": "List of mentioned users.",
                    "type": "`$ARRAY`"
                },
                {
                    "name": "pageId",
                    "req": true,
                    "short": "The page unique identifier",
                    "type": "`$STRING`"
                },
                {
                    "name": "resolved",
                    "req": true,
                    "short": "Set to `true` to resolve the thread, or `false` to unresolve it",
                    "type": "`$BOOLEAN`"
                },
                {
                    "name": "siteId",
                    "req": true,
                    "short": "The site unique identifier",
                    "type": "`$STRING`"
                },
                {
                    "name": "url",
                    "req": true,
                    "short": "The URL of the page the comment was left on",
                    "type": "`$STRING`"
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "comment",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "comment_thread_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "POST",
                            "orig": "/sites/{site_id}/comments/{comment_thread_id}/replies",
                            "rename": {
                                "param": {
                                    "comment_thread_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "comments"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "replies"
                                }
                            ],
                            "select": {
                                "$action": "reply",
                                "exist": [
                                    "id",
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "comments",
                                "{id}",
                                "replies"
                            ]
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "comment_thread_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "example": 100,
                                        "kind": "query",
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`"
                                    },
                                    {
                                        "example": "65427cf400e02b306eaa04a0",
                                        "kind": "query",
                                        "name": "locale_id",
                                        "orig": "locale_id",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": 0,
                                        "kind": "query",
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`"
                                    },
                                    {
                                        "kind": "query",
                                        "name": "sort_by",
                                        "orig": "sort_by",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "kind": "query",
                                        "name": "sort_order",
                                        "orig": "sort_order",
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/comments/{comment_thread_id}/replies",
                            "rename": {
                                "param": {
                                    "comment_thread_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "comments"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "replies"
                                }
                            ],
                            "select": {
                                "$action": "reply",
                                "exist": [
                                    "id",
                                    "limit",
                                    "locale_id",
                                    "offset",
                                    "site_id",
                                    "sort_by",
                                    "sort_order"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "comments",
                                "{id}",
                                "replies"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "example": 100,
                                        "kind": "query",
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`"
                                    },
                                    {
                                        "example": "65427cf400e02b306eaa04a0",
                                        "kind": "query",
                                        "name": "locale_id",
                                        "orig": "locale_id",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": 0,
                                        "kind": "query",
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`"
                                    },
                                    {
                                        "kind": "query",
                                        "name": "sort_by",
                                        "orig": "sort_by",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "kind": "query",
                                        "name": "sort_order",
                                        "orig": "sort_order",
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/comments",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "comments"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "limit",
                                    "locale_id",
                                    "offset",
                                    "site_id",
                                    "sort_by",
                                    "sort_order"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "comments"
                            ]
                        }
                    ]
                },
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "comment_thread_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "example": 100,
                                        "kind": "query",
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`"
                                    },
                                    {
                                        "example": "65427cf400e02b306eaa04a0",
                                        "kind": "query",
                                        "name": "locale_id",
                                        "orig": "locale_id",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": 0,
                                        "kind": "query",
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`"
                                    },
                                    {
                                        "kind": "query",
                                        "name": "sort_by",
                                        "orig": "sort_by",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "kind": "query",
                                        "name": "sort_order",
                                        "orig": "sort_order",
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/comments/{comment_thread_id}",
                            "rename": {
                                "param": {
                                    "comment_thread_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "comments"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "id",
                                    "limit",
                                    "locale_id",
                                    "offset",
                                    "site_id",
                                    "sort_by",
                                    "sort_order"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "comments",
                                "{id}"
                            ]
                        }
                    ]
                },
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "comment_thread_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "PATCH",
                            "orig": "/sites/{site_id}/comments/{comment_thread_id}",
                            "rename": {
                                "param": {
                                    "comment_thread_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "comments"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "id",
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "comments",
                                "{id}"
                            ]
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        "site"
                    ]
                ]
            }
        },
        "component": {
            "fields": [
                {
                    "name": "description",
                    "readOnly": true,
                    "short": "Component Description",
                    "type": "`$STRING`"
                },
                {
                    "name": "group",
                    "readOnly": true,
                    "short": "The group that the component belongs to",
                    "type": "`$STRING`"
                },
                {
                    "name": "id",
                    "req": true,
                    "short": "Unique identifier for the Component",
                    "type": "`$STRING`"
                },
                {
                    "name": "name",
                    "readOnly": true,
                    "short": "Component Name",
                    "type": "`$STRING`"
                },
                {
                    "name": "readonly",
                    "readOnly": true,
                    "short": "Indicates whether the component is read-only.",
                    "type": "`$BOOLEAN`"
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "component",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "8505ba55-ef72-629e-f85c-33e4b703d48b",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "component_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "example": "68026fa68ef6dc744c75b833",
                                        "kind": "query",
                                        "name": "branch_id",
                                        "orig": "branch_id",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "65427cf400e02b306eaa04a0",
                                        "kind": "query",
                                        "name": "locale_id",
                                        "orig": "locale_id",
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "POST",
                            "orig": "/sites/{site_id}/components/{component_id}/dom",
                            "rename": {
                                "param": {
                                    "component_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "components"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "dom"
                                }
                            ],
                            "select": {
                                "$action": "dom",
                                "exist": [
                                    "branch_id",
                                    "id",
                                    "locale_id",
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "components",
                                "{id}",
                                "dom"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "8505ba55-ef72-629e-f85c-33e4b703d48b",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "component_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "example": "68026fa68ef6dc744c75b833",
                                        "kind": "query",
                                        "name": "branch_id",
                                        "orig": "branch_id",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "65427cf400e02b306eaa04a0",
                                        "kind": "query",
                                        "name": "locale_id",
                                        "orig": "locale_id",
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "POST",
                            "orig": "/sites/{site_id}/components/{component_id}/properties",
                            "rename": {
                                "param": {
                                    "component_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "components"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "properties"
                                }
                            ],
                            "select": {
                                "$action": "property",
                                "exist": [
                                    "branch_id",
                                    "id",
                                    "locale_id",
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "components",
                                "{id}",
                                "properties"
                            ]
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "8505ba55-ef72-629e-f85c-33e4b703d48b",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "component_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "example": "68026fa68ef6dc744c75b833",
                                        "kind": "query",
                                        "name": "branch_id",
                                        "orig": "branch_id",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": 100,
                                        "kind": "query",
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`"
                                    },
                                    {
                                        "example": "65427cf400e02b306eaa04a0",
                                        "kind": "query",
                                        "name": "locale_id",
                                        "orig": "locale_id",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": 0,
                                        "kind": "query",
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`"
                                    },
                                    {
                                        "example": "65427cf400e02b306eaa04a0",
                                        "kind": "query",
                                        "name": "translatable",
                                        "orig": "translatable",
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/components/{component_id}/dom",
                            "rename": {
                                "param": {
                                    "component_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "components"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "dom"
                                }
                            ],
                            "select": {
                                "$action": "dom",
                                "exist": [
                                    "branch_id",
                                    "id",
                                    "limit",
                                    "locale_id",
                                    "offset",
                                    "site_id",
                                    "translatable"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "components",
                                "{id}",
                                "dom"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "8505ba55-ef72-629e-f85c-33e4b703d48b",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "component_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "example": "68026fa68ef6dc744c75b833",
                                        "kind": "query",
                                        "name": "branch_id",
                                        "orig": "branch_id",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": 100,
                                        "kind": "query",
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`"
                                    },
                                    {
                                        "example": "65427cf400e02b306eaa04a0",
                                        "kind": "query",
                                        "name": "locale_id",
                                        "orig": "locale_id",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": 0,
                                        "kind": "query",
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`"
                                    },
                                    {
                                        "example": "65427cf400e02b306eaa04a0",
                                        "kind": "query",
                                        "name": "translatable",
                                        "orig": "translatable",
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/components/{component_id}/properties",
                            "rename": {
                                "param": {
                                    "component_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "components"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "properties"
                                }
                            ],
                            "select": {
                                "$action": "property",
                                "exist": [
                                    "branch_id",
                                    "id",
                                    "limit",
                                    "locale_id",
                                    "offset",
                                    "site_id",
                                    "translatable"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "components",
                                "{id}",
                                "properties"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "example": "68026fa68ef6dc744c75b833",
                                        "kind": "query",
                                        "name": "branch_id",
                                        "orig": "branch_id",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": 100,
                                        "kind": "query",
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`"
                                    },
                                    {
                                        "example": 0,
                                        "kind": "query",
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/components",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "components"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "branch_id",
                                    "limit",
                                    "offset",
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "components"
                            ]
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        "site"
                    ]
                ]
            }
        },
        "custom_code": {
            "fields": [
                {
                    "name": "attributes",
                    "short": "Developer-specified key/value pairs to be applied as attributes to the script",
                    "type": "`$OBJECT`"
                },
                {
                    "name": "canCopy",
                    "short": "Define whether the script can be copied on site duplication and transfer",
                    "type": "`$BOOLEAN`"
                },
                {
                    "format": "date-string",
                    "name": "createdOn",
                    "readOnly": true,
                    "short": "Date when the Site's scripts were created",
                    "type": "`$STRING`"
                },
                {
                    "name": "displayName",
                    "op": {
                        "list": {
                            "type": "`$STRING`"
                        }
                    },
                    "req": true,
                    "short": "User-facing name for the script.",
                    "type": "`$STRING`"
                },
                {
                    "name": "hostedLocation",
                    "op": {
                        "list": {
                            "type": "`$STRING`"
                        }
                    },
                    "req": true,
                    "short": "URI for an externally hosted script location",
                    "type": "`$STRING`"
                },
                {
                    "format": "objectId",
                    "name": "id",
                    "op": {
                        "list": {
                            "type": "`$STRING`"
                        }
                    },
                    "readOnly": true,
                    "req": true,
                    "short": "ID of the registered custom code script",
                    "type": "`$STRING`"
                },
                {
                    "format": "hash",
                    "name": "integrityHash",
                    "op": {
                        "create": {
                            "type": "`$STRING`"
                        },
                        "list": {
                            "type": "`$STRING`"
                        }
                    },
                    "req": true,
                    "short": "Sub-Resource Integrity Hash",
                    "type": "`$STRING`"
                },
                {
                    "format": "date-string",
                    "name": "lastUpdated",
                    "readOnly": true,
                    "short": "Date when the Site's scripts were last updated",
                    "type": "`$STRING`"
                },
                {
                    "name": "location",
                    "req": true,
                    "short": "Location of the script, either in the header or footer of the published site",
                    "type": "`$STRING`"
                },
                {
                    "name": "scripts",
                    "short": "A list of scripts applied to a Site or a Page",
                    "type": "`$ARRAY`"
                },
                {
                    "name": "sourceCode",
                    "req": true,
                    "short": "The code to be added to the site (to be hosted by Webflow).",
                    "type": "`$STRING`"
                },
                {
                    "name": "version",
                    "op": {
                        "list": {
                            "type": "`$STRING`"
                        }
                    },
                    "req": true,
                    "short": "A Semantic Version (SemVer) string, denoting the version of the script",
                    "type": "`$STRING`"
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "custom_code",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "POST",
                            "orig": "/sites/{site_id}/registered_scripts/hosted",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "registered_scripts"
                                },
                                {
                                    "lit": "hosted"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "registered_scripts",
                                "hosted"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "POST",
                            "orig": "/sites/{site_id}/registered_scripts/inline",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "registered_scripts"
                                },
                                {
                                    "lit": "inline"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "registered_scripts",
                                "inline"
                            ]
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "example": 100,
                                        "kind": "query",
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`"
                                    },
                                    {
                                        "example": 0,
                                        "kind": "query",
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/custom_code/blocks",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "custom_code"
                                },
                                {
                                    "lit": "blocks"
                                }
                            ],
                            "select": {
                                "$action": "block",
                                "exist": [
                                    "limit",
                                    "offset",
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "custom_code",
                                "blocks"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "63c720f9347c2139b248e552",
                                        "kind": "param",
                                        "name": "page_id",
                                        "orig": "page_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/pages/{page_id}/custom_code",
                            "segments": [
                                {
                                    "lit": "pages"
                                },
                                {
                                    "var": "page_id"
                                },
                                {
                                    "lit": "custom_code"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "page_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.scripts`"
                            },
                            "parts": [
                                "pages",
                                "{page_id}",
                                "custom_code"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/custom_code",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "custom_code"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.scripts`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "custom_code"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/registered_scripts",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "registered_scripts"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "registered_scripts"
                            ]
                        }
                    ]
                },
                "remove": {
                    "input": "data",
                    "name": "remove",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "DELETE",
                            "orig": "/sites/{site_id}/custom_code",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "custom_code"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "custom_code"
                            ]
                        }
                    ]
                },
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "PUT",
                            "orig": "/sites/{site_id}/custom_code",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "custom_code"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "custom_code"
                            ]
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        "page"
                    ],
                    [
                        "site"
                    ]
                ]
            }
        },
        "custom_font": {
            "fields": [
                {
                    "name": "axes",
                    "op": {
                        "create": {
                            "type": "`$ARRAY`"
                        }
                    },
                    "req": true,
                    "short": "Variable font axes.",
                    "type": "`$ARRAY`"
                },
                {
                    "name": "fileHash",
                    "req": true,
                    "short": "Lowercase hex MD5 hash of the font binary (exactly 32 characters)",
                    "type": "`$STRING`"
                },
                {
                    "name": "fileName",
                    "readOnly": true,
                    "req": true,
                    "short": "The file name supplied at upload time",
                    "type": "`$STRING`"
                },
                {
                    "name": "fontDisplay",
                    "op": {
                        "update": {
                            "type": "`$STRING`"
                        }
                    },
                    "req": true,
                    "short": "The CSS font-display value",
                    "type": "`$STRING`"
                },
                {
                    "name": "fontFamily",
                    "op": {
                        "update": {
                            "type": "`$STRING`"
                        }
                    },
                    "req": true,
                    "short": "The CSS font-family name.",
                    "type": "`$STRING`"
                },
                {
                    "name": "format",
                    "readOnly": true,
                    "req": true,
                    "short": "The font file format, derived from the file extension.",
                    "type": "`$STRING`"
                },
                {
                    "format": "uri",
                    "name": "hostedUrl",
                    "readOnly": true,
                    "req": true,
                    "short": "CDN URL for the font binary",
                    "type": "`$STRING`"
                },
                {
                    "format": "objectid",
                    "name": "id",
                    "readOnly": true,
                    "req": true,
                    "short": "Unique identifier for the custom font",
                    "type": "`$STRING`"
                },
                {
                    "name": "italic",
                    "op": {
                        "update": {
                            "type": "`$BOOLEAN`"
                        }
                    },
                    "req": true,
                    "short": "Whether the font is italic",
                    "type": "`$BOOLEAN`"
                },
                {
                    "name": "weight",
                    "op": {
                        "update": {
                            "type": "`$INTEGER`"
                        }
                    },
                    "req": true,
                    "short": "The CSS font-weight value (1–1000)",
                    "type": "`$INTEGER`"
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "custom_font",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "POST",
                            "orig": "/sites/{site_id}/custom_fonts",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "custom_fonts"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": {
                                    "axes": "`reqdata.axis`",
                                    "fileHash": "`reqdata.file_hash`",
                                    "fileName": "`reqdata.file_name`",
                                    "fontDisplay": "`reqdata.font_display`",
                                    "fontFamily": "`reqdata.font_family`",
                                    "italic": "`reqdata.italic`",
                                    "weight": "`reqdata.weight`"
                                },
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "custom_fonts"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "POST",
                            "orig": "/sites/{site_id}/custom_fonts/batchCreate",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "custom_fonts"
                                },
                                {
                                    "lit": "batchCreate"
                                }
                            ],
                            "select": {
                                "$action": "batch_create",
                                "exist": [
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": {
                                    "items": "`reqdata.item`"
                                },
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "custom_fonts",
                                "batchCreate"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "POST",
                            "orig": "/sites/{site_id}/custom_fonts/batchDelete",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "custom_fonts"
                                },
                                {
                                    "lit": "batchDelete"
                                }
                            ],
                            "select": {
                                "$action": "batch_delete",
                                "exist": [
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": {
                                    "items": "`reqdata.item`"
                                },
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "custom_fonts",
                                "batchDelete"
                            ]
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "example": 100,
                                        "kind": "query",
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`"
                                    },
                                    {
                                        "example": 0,
                                        "kind": "query",
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/custom_fonts",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "custom_fonts"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "limit",
                                    "offset",
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "custom_fonts"
                            ]
                        }
                    ]
                },
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "66f3a1b2c4d5e6f7a8b9c0d1",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "font_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/custom_fonts/{font_id}",
                            "rename": {
                                "param": {
                                    "font_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "custom_fonts"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "id",
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.customFont`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "custom_fonts",
                                "{id}"
                            ]
                        }
                    ]
                },
                "remove": {
                    "input": "data",
                    "name": "remove",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "66f3a1b2c4d5e6f7a8b9c0d1",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "font_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "DELETE",
                            "orig": "/sites/{site_id}/custom_fonts/{font_id}",
                            "rename": {
                                "param": {
                                    "font_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "custom_fonts"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "id",
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "custom_fonts",
                                "{id}"
                            ]
                        }
                    ]
                },
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "66f3a1b2c4d5e6f7a8b9c0d1",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "font_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "PATCH",
                            "orig": "/sites/{site_id}/custom_fonts/{font_id}",
                            "rename": {
                                "param": {
                                    "font_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "custom_fonts"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "id",
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": {
                                    "fontDisplay": "`reqdata.font_display`",
                                    "fontFamily": "`reqdata.font_family`",
                                    "italic": "`reqdata.italic`",
                                    "weight": "`reqdata.weight`"
                                },
                                "res": "`body.customFont`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "custom_fonts",
                                "{id}"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "66f3a1b2c4d5e6f7a8b9c0d1",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "font_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "PUT",
                            "orig": "/sites/{site_id}/custom_fonts/{font_id}/file",
                            "rename": {
                                "param": {
                                    "font_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "custom_fonts"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "file"
                                }
                            ],
                            "select": {
                                "$action": "file",
                                "exist": [
                                    "id",
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": {
                                    "axes": "`reqdata.axis`",
                                    "fileHash": "`reqdata.file_hash`",
                                    "fileName": "`reqdata.file_name`"
                                },
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "custom_fonts",
                                "{id}",
                                "file"
                            ]
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        "site"
                    ]
                ]
            }
        },
        "form": {
            "fields": [
                {
                    "format": "date-time",
                    "name": "createdOn",
                    "short": "Date that the Form was created on",
                    "type": "`$STRING`"
                },
                {
                    "format": "date-time",
                    "name": "dateSubmitted",
                    "short": "Date that the Form was submitted on",
                    "type": "`$STRING`"
                },
                {
                    "name": "displayName",
                    "short": "The Form name displayed on the site",
                    "type": "`$STRING`"
                },
                {
                    "name": "fields",
                    "short": "A collection of form field objects",
                    "type": "`$OBJECT`"
                },
                {
                    "name": "formElementId",
                    "short": "The unique ID of the Form element",
                    "type": "`$STRING`"
                },
                {
                    "name": "formId",
                    "type": "`$STRING`"
                },
                {
                    "name": "formResponse",
                    "short": "The data submitted in the Form",
                    "type": "`$OBJECT`"
                },
                {
                    "name": "formSubmissionData",
                    "short": "An existing **hidden field** defined on the form schema, and the corresponding value to set",
                    "type": "`$OBJECT`"
                },
                {
                    "format": "objectid",
                    "name": "id",
                    "short": "The unique ID for the Form",
                    "type": "`$STRING`"
                },
                {
                    "format": "date-time",
                    "name": "lastUpdated",
                    "short": "Date that the Form was last updated on",
                    "type": "`$STRING`"
                },
                {
                    "format": "objectid",
                    "name": "localeId",
                    "short": "The ID of the locale the form was submitted from.",
                    "type": "`$STRING`"
                },
                {
                    "format": "objectid",
                    "name": "pageId",
                    "short": "The unique ID for the Page on which the Form is placed",
                    "type": "`$STRING`"
                },
                {
                    "name": "pageName",
                    "short": "The user-visible name of the Page where the Form is placed",
                    "type": "`$STRING`"
                },
                {
                    "name": "responseSettings",
                    "short": "Settings for form responses",
                    "type": "`$OBJECT`"
                },
                {
                    "format": "objectid",
                    "name": "siteDomainId",
                    "short": "The unique ID corresponding to the site's Domain name",
                    "type": "`$STRING`"
                },
                {
                    "format": "objectid",
                    "name": "siteId",
                    "short": "The unique ID of the Site the Form belongs to",
                    "type": "`$STRING`"
                },
                {
                    "format": "objectid",
                    "name": "workspaceId",
                    "short": "The unique ID of the Workspace the Site belongs to",
                    "type": "`$STRING`"
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "form",
            "op": {
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "example": "18259716-3e5a-646a-5f41-5dc4b9405aa0",
                                        "kind": "query",
                                        "name": "element_id",
                                        "orig": "element_id",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": 100,
                                        "kind": "query",
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`"
                                    },
                                    {
                                        "example": 0,
                                        "kind": "query",
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/form_submissions",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "form_submissions"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "element_id",
                                    "limit",
                                    "offset",
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "form_submissions"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "form_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "example": 100,
                                        "kind": "query",
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`"
                                    },
                                    {
                                        "example": 0,
                                        "kind": "query",
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/forms/{form_id}/submissions",
                            "rename": {
                                "param": {
                                    "form_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "forms"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "submissions"
                                }
                            ],
                            "select": {
                                "$action": "submission",
                                "exist": [
                                    "id",
                                    "limit",
                                    "offset",
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "forms",
                                "{id}",
                                "submissions"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "form_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "example": 100,
                                        "kind": "query",
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`"
                                    },
                                    {
                                        "example": 0,
                                        "kind": "query",
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/forms/{form_id}/submissions",
                            "rename": {
                                "param": {
                                    "form_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "forms"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "submissions"
                                }
                            ],
                            "select": {
                                "$action": "submission",
                                "exist": [
                                    "id",
                                    "limit",
                                    "offset"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "forms",
                                "{id}",
                                "submissions"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "example": 100,
                                        "kind": "query",
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`"
                                    },
                                    {
                                        "example": 0,
                                        "kind": "query",
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/forms",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "forms"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "limit",
                                    "offset",
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "forms"
                            ]
                        }
                    ]
                },
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "form_submission_id",
                                        "orig": "form_submission_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/form_submissions/{form_submission_id}",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "form_submissions"
                                },
                                {
                                    "var": "form_submission_id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "form_submission_id",
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.formResponse`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "form_submissions",
                                "{form_submission_id}"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "form_submission_id",
                                        "orig": "form_submission_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/form_submissions/{form_submission_id}",
                            "segments": [
                                {
                                    "lit": "form_submissions"
                                },
                                {
                                    "var": "form_submission_id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "form_submission_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.formResponse`"
                            },
                            "parts": [
                                "form_submissions",
                                "{form_submission_id}"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "form_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/forms/{form_id}",
                            "rename": {
                                "param": {
                                    "form_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "forms"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "forms",
                                "{id}"
                            ]
                        }
                    ]
                },
                "remove": {
                    "input": "data",
                    "name": "remove",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "form_submission_id",
                                        "orig": "form_submission_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "DELETE",
                            "orig": "/sites/{site_id}/form_submissions/{form_submission_id}",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "form_submissions"
                                },
                                {
                                    "var": "form_submission_id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "form_submission_id",
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "form_submissions",
                                "{form_submission_id}"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "form_submission_id",
                                        "orig": "form_submission_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "DELETE",
                            "orig": "/form_submissions/{form_submission_id}",
                            "segments": [
                                {
                                    "lit": "form_submissions"
                                },
                                {
                                    "var": "form_submission_id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "form_submission_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "form_submissions",
                                "{form_submission_id}"
                            ]
                        }
                    ]
                },
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "form_submission_id",
                                        "orig": "form_submission_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "PATCH",
                            "orig": "/sites/{site_id}/form_submissions/{form_submission_id}",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "form_submissions"
                                },
                                {
                                    "var": "form_submission_id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "form_submission_id",
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.formResponse`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "form_submissions",
                                "{form_submission_id}"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "form_submission_id",
                                        "orig": "form_submission_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "PATCH",
                            "orig": "/form_submissions/{form_submission_id}",
                            "segments": [
                                {
                                    "lit": "form_submissions"
                                },
                                {
                                    "var": "form_submission_id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "form_submission_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.formResponse`"
                            },
                            "parts": [
                                "form_submissions",
                                "{form_submission_id}"
                            ]
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        "site"
                    ],
                    [
                        "site",
                        "form_submission"
                    ]
                ]
            }
        },
        "inventory": {
            "fields": [
                {
                    "format": "objectid",
                    "name": "id",
                    "readOnly": true,
                    "short": "Unique identifier for a SKU item",
                    "type": "`$STRING`"
                },
                {
                    "name": "inventoryType",
                    "op": {
                        "update": {
                            "req": true,
                            "type": "`$STRING`"
                        }
                    },
                    "short": "infinite or finite",
                    "type": "`$STRING`"
                },
                {
                    "name": "quantity",
                    "short": "Total quantity of items remaining in inventory (if inventoryType is finite)",
                    "type": "`$NUMBER`"
                },
                {
                    "name": "updateQuantity",
                    "short": "Adds this quantity to currently store quantity.",
                    "type": "`$NUMBER`"
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "inventory",
            "op": {
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "6377a7c4b7a79608c34a46f7",
                                        "kind": "param",
                                        "name": "collection_id",
                                        "orig": "sku_collection_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "5e8518516e147040726cc415",
                                        "kind": "param",
                                        "name": "item_id",
                                        "orig": "sku_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/collections/{sku_collection_id}/items/{sku_id}/inventory",
                            "rename": {
                                "param": {
                                    "sku_collection_id": "collection_id",
                                    "sku_id": "item_id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "collections"
                                },
                                {
                                    "var": "collection_id"
                                },
                                {
                                    "lit": "items"
                                },
                                {
                                    "var": "item_id"
                                },
                                {
                                    "lit": "inventory"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "collection_id",
                                    "item_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "collections",
                                "{collection_id}",
                                "items",
                                "{item_id}",
                                "inventory"
                            ]
                        }
                    ]
                },
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "6377a7c4b7a79608c34a46f7",
                                        "kind": "param",
                                        "name": "collection_id",
                                        "orig": "sku_collection_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "5e8518516e147040726cc415",
                                        "kind": "param",
                                        "name": "item_id",
                                        "orig": "sku_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "PATCH",
                            "orig": "/collections/{sku_collection_id}/items/{sku_id}/inventory",
                            "rename": {
                                "param": {
                                    "sku_collection_id": "collection_id",
                                    "sku_id": "item_id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "collections"
                                },
                                {
                                    "var": "collection_id"
                                },
                                {
                                    "lit": "items"
                                },
                                {
                                    "var": "item_id"
                                },
                                {
                                    "lit": "inventory"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "collection_id",
                                    "item_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "collections",
                                "{collection_id}",
                                "items",
                                "{item_id}",
                                "inventory"
                            ]
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        "collection",
                        "item"
                    ]
                ]
            }
        },
        "item": {
            "fields": [
                {
                    "name": "cmsLocaleId",
                    "short": "Identifier for the locale of the CMS item",
                    "type": "`$STRING`"
                },
                {
                    "format": "date-string",
                    "name": "createdOn",
                    "op": {
                        "list": {
                            "req": true,
                            "type": "`$STRING`"
                        }
                    },
                    "readOnly": true,
                    "short": "The date the item was created",
                    "type": "`$STRING`"
                },
                {
                    "name": "fieldData",
                    "op": {
                        "list": {
                            "req": true,
                            "type": "`$OBJECT`"
                        }
                    },
                    "type": "`$OBJECT`"
                },
                {
                    "name": "id",
                    "op": {
                        "list": {
                            "req": true,
                            "type": "`$STRING`"
                        }
                    },
                    "readOnly": true,
                    "short": "Unique identifier for the Item",
                    "type": "`$STRING`"
                },
                {
                    "name": "isArchived",
                    "short": "Boolean determining if the Item is set to archived",
                    "type": "`$BOOLEAN`"
                },
                {
                    "name": "isDraft",
                    "short": "Sets the item's draft state.",
                    "type": "`$BOOLEAN`"
                },
                {
                    "name": "items",
                    "type": "`$ARRAY`"
                },
                {
                    "format": "date-string",
                    "name": "lastPublished",
                    "op": {
                        "list": {
                            "req": true,
                            "type": "`$STRING`"
                        }
                    },
                    "readOnly": true,
                    "short": "The date the item was last published",
                    "type": "`$STRING`"
                },
                {
                    "format": "date-string",
                    "name": "lastUpdated",
                    "op": {
                        "list": {
                            "req": true,
                            "type": "`$STRING`"
                        }
                    },
                    "readOnly": true,
                    "short": "The date the item was last updated",
                    "type": "`$STRING`"
                },
                {
                    "name": "name",
                    "req": true,
                    "short": "Name of the Item",
                    "type": "`$STRING`"
                },
                {
                    "name": "slug",
                    "req": true,
                    "short": "URL structure of the Item in your site.",
                    "type": "`$STRING`"
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "item",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63fc8c9a982ac9b8b745",
                                        "kind": "param",
                                        "name": "collection_id",
                                        "orig": "collection_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "example": true,
                                        "kind": "query",
                                        "name": "skip_invalid_file",
                                        "orig": "skip_invalid_file",
                                        "type": "`$BOOLEAN`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "POST",
                            "orig": "/collections/{collection_id}/items",
                            "segments": [
                                {
                                    "lit": "collections"
                                },
                                {
                                    "var": "collection_id"
                                },
                                {
                                    "lit": "items"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "collection_id",
                                    "skip_invalid_file"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "collections",
                                "{collection_id}",
                                "items"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63fc8c9a982ac9b8b745",
                                        "kind": "param",
                                        "name": "collection_id",
                                        "orig": "collection_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "example": true,
                                        "kind": "query",
                                        "name": "skip_invalid_file",
                                        "orig": "skip_invalid_file",
                                        "type": "`$BOOLEAN`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "POST",
                            "orig": "/collections/{collection_id}/items/bulk",
                            "segments": [
                                {
                                    "lit": "collections"
                                },
                                {
                                    "var": "collection_id"
                                },
                                {
                                    "lit": "items"
                                },
                                {
                                    "lit": "bulk"
                                }
                            ],
                            "select": {
                                "$action": "bulk",
                                "exist": [
                                    "collection_id",
                                    "skip_invalid_file"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "collections",
                                "{collection_id}",
                                "items",
                                "bulk"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63fc8c9a982ac9b8b745",
                                        "kind": "param",
                                        "name": "collection_id",
                                        "orig": "collection_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "example": true,
                                        "kind": "query",
                                        "name": "skip_invalid_file",
                                        "orig": "skip_invalid_file",
                                        "type": "`$BOOLEAN`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "POST",
                            "orig": "/collections/{collection_id}/items/live",
                            "segments": [
                                {
                                    "lit": "collections"
                                },
                                {
                                    "var": "collection_id"
                                },
                                {
                                    "lit": "items"
                                },
                                {
                                    "lit": "live"
                                }
                            ],
                            "select": {
                                "$action": "live",
                                "exist": [
                                    "collection_id",
                                    "skip_invalid_file"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "collections",
                                "{collection_id}",
                                "items",
                                "live"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63fc8c9a982ac9b8b745",
                                        "kind": "param",
                                        "name": "collection_id",
                                        "orig": "collection_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "POST",
                            "orig": "/collections/{collection_id}/items/publish",
                            "segments": [
                                {
                                    "lit": "collections"
                                },
                                {
                                    "var": "collection_id"
                                },
                                {
                                    "lit": "items"
                                },
                                {
                                    "lit": "publish"
                                }
                            ],
                            "select": {
                                "$action": "publish",
                                "exist": [
                                    "collection_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "collections",
                                "{collection_id}",
                                "items",
                                "publish"
                            ]
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63fc8c9a982ac9b8b745",
                                        "kind": "param",
                                        "name": "collection_id",
                                        "orig": "collection_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "kind": "query",
                                        "name": "cms_locale_id",
                                        "orig": "cms_locale_id",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "kind": "query",
                                        "name": "created_on",
                                        "orig": "created_on",
                                        "type": "`$OBJECT`"
                                    },
                                    {
                                        "kind": "query",
                                        "name": "filter",
                                        "orig": "filter",
                                        "type": "`$OBJECT`"
                                    },
                                    {
                                        "kind": "query",
                                        "name": "last_published",
                                        "orig": "last_published",
                                        "type": "`$OBJECT`"
                                    },
                                    {
                                        "kind": "query",
                                        "name": "last_updated",
                                        "orig": "last_updated",
                                        "type": "`$OBJECT`"
                                    },
                                    {
                                        "example": 100,
                                        "kind": "query",
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`"
                                    },
                                    {
                                        "kind": "query",
                                        "name": "name",
                                        "orig": "name",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": 0,
                                        "kind": "query",
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`"
                                    },
                                    {
                                        "kind": "query",
                                        "name": "slug",
                                        "orig": "slug",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "kind": "query",
                                        "name": "sort",
                                        "orig": "sort",
                                        "type": "`$OBJECT`"
                                    },
                                    {
                                        "kind": "query",
                                        "name": "sort_by",
                                        "orig": "sort_by",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "kind": "query",
                                        "name": "sort_order",
                                        "orig": "sort_order",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "65427cf400e02b306eaa04a0",
                                        "kind": "query",
                                        "name": "translatable",
                                        "orig": "translatable",
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/collections/{collection_id}/items",
                            "segments": [
                                {
                                    "lit": "collections"
                                },
                                {
                                    "var": "collection_id"
                                },
                                {
                                    "lit": "items"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "cms_locale_id",
                                    "collection_id",
                                    "created_on",
                                    "filter",
                                    "last_published",
                                    "last_updated",
                                    "limit",
                                    "name",
                                    "offset",
                                    "slug",
                                    "sort",
                                    "sort_by",
                                    "sort_order",
                                    "translatable"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "collections",
                                "{collection_id}",
                                "items"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63fc8c9a982ac9b8b745",
                                        "kind": "param",
                                        "name": "collection_id",
                                        "orig": "collection_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "kind": "query",
                                        "name": "cms_locale_id",
                                        "orig": "cms_locale_id",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "kind": "query",
                                        "name": "created_on",
                                        "orig": "created_on",
                                        "type": "`$OBJECT`"
                                    },
                                    {
                                        "kind": "query",
                                        "name": "filter",
                                        "orig": "filter",
                                        "type": "`$OBJECT`"
                                    },
                                    {
                                        "kind": "query",
                                        "name": "last_published",
                                        "orig": "last_published",
                                        "type": "`$OBJECT`"
                                    },
                                    {
                                        "kind": "query",
                                        "name": "last_updated",
                                        "orig": "last_updated",
                                        "type": "`$OBJECT`"
                                    },
                                    {
                                        "example": 100,
                                        "kind": "query",
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`"
                                    },
                                    {
                                        "kind": "query",
                                        "name": "name",
                                        "orig": "name",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": 0,
                                        "kind": "query",
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`"
                                    },
                                    {
                                        "kind": "query",
                                        "name": "slug",
                                        "orig": "slug",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "kind": "query",
                                        "name": "sort",
                                        "orig": "sort",
                                        "type": "`$OBJECT`"
                                    },
                                    {
                                        "kind": "query",
                                        "name": "sort_by",
                                        "orig": "sort_by",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "kind": "query",
                                        "name": "sort_order",
                                        "orig": "sort_order",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "65427cf400e02b306eaa04a0",
                                        "kind": "query",
                                        "name": "translatable",
                                        "orig": "translatable",
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/collections/{collection_id}/items/live",
                            "segments": [
                                {
                                    "lit": "collections"
                                },
                                {
                                    "var": "collection_id"
                                },
                                {
                                    "lit": "items"
                                },
                                {
                                    "lit": "live"
                                }
                            ],
                            "select": {
                                "$action": "live",
                                "exist": [
                                    "cms_locale_id",
                                    "collection_id",
                                    "created_on",
                                    "filter",
                                    "last_published",
                                    "last_updated",
                                    "limit",
                                    "name",
                                    "offset",
                                    "slug",
                                    "sort",
                                    "sort_by",
                                    "sort_order",
                                    "translatable"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "collections",
                                "{collection_id}",
                                "items",
                                "live"
                            ]
                        }
                    ]
                },
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63fc8c9a982ac9b8b745",
                                        "kind": "param",
                                        "name": "collection_id",
                                        "orig": "collection_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "580e64008c9a982ac9b8b754",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "item_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "kind": "query",
                                        "name": "cms_locale_id",
                                        "orig": "cms_locale_id",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "65427cf400e02b306eaa04a0",
                                        "kind": "query",
                                        "name": "translatable",
                                        "orig": "translatable",
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/collections/{collection_id}/items/{item_id}",
                            "rename": {
                                "param": {
                                    "item_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "collections"
                                },
                                {
                                    "var": "collection_id"
                                },
                                {
                                    "lit": "items"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "cms_locale_id",
                                    "collection_id",
                                    "id",
                                    "translatable"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.fieldData`"
                            },
                            "parts": [
                                "collections",
                                "{collection_id}",
                                "items",
                                "{id}"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63fc8c9a982ac9b8b745",
                                        "kind": "param",
                                        "name": "collection_id",
                                        "orig": "collection_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "580e64008c9a982ac9b8b754",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "item_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "kind": "query",
                                        "name": "cms_locale_id",
                                        "orig": "cms_locale_id",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "65427cf400e02b306eaa04a0",
                                        "kind": "query",
                                        "name": "translatable",
                                        "orig": "translatable",
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/collections/{collection_id}/items/{item_id}/live",
                            "rename": {
                                "param": {
                                    "item_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "collections"
                                },
                                {
                                    "var": "collection_id"
                                },
                                {
                                    "lit": "items"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "live"
                                }
                            ],
                            "select": {
                                "$action": "live",
                                "exist": [
                                    "cms_locale_id",
                                    "collection_id",
                                    "id",
                                    "translatable"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.fieldData`"
                            },
                            "parts": [
                                "collections",
                                "{collection_id}",
                                "items",
                                "{id}",
                                "live"
                            ]
                        }
                    ]
                },
                "remove": {
                    "input": "data",
                    "name": "remove",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63fc8c9a982ac9b8b745",
                                        "kind": "param",
                                        "name": "collection_id",
                                        "orig": "collection_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "580e64008c9a982ac9b8b754",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "item_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "kind": "query",
                                        "name": "cms_locale_id",
                                        "orig": "cms_locale_id",
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "DELETE",
                            "orig": "/collections/{collection_id}/items/{item_id}",
                            "rename": {
                                "param": {
                                    "item_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "collections"
                                },
                                {
                                    "var": "collection_id"
                                },
                                {
                                    "lit": "items"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "cms_locale_id",
                                    "collection_id",
                                    "id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "collections",
                                "{collection_id}",
                                "items",
                                "{id}"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63fc8c9a982ac9b8b745",
                                        "kind": "param",
                                        "name": "collection_id",
                                        "orig": "collection_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "580e64008c9a982ac9b8b754",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "item_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "kind": "query",
                                        "name": "cms_locale_id",
                                        "orig": "cms_locale_id",
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "DELETE",
                            "orig": "/collections/{collection_id}/items/{item_id}/live",
                            "rename": {
                                "param": {
                                    "item_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "collections"
                                },
                                {
                                    "var": "collection_id"
                                },
                                {
                                    "lit": "items"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "live"
                                }
                            ],
                            "select": {
                                "$action": "live",
                                "exist": [
                                    "cms_locale_id",
                                    "collection_id",
                                    "id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "collections",
                                "{collection_id}",
                                "items",
                                "{id}",
                                "live"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63fc8c9a982ac9b8b745",
                                        "kind": "param",
                                        "name": "collection_id",
                                        "orig": "collection_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "DELETE",
                            "orig": "/collections/{collection_id}/items",
                            "segments": [
                                {
                                    "lit": "collections"
                                },
                                {
                                    "var": "collection_id"
                                },
                                {
                                    "lit": "items"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "collection_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "collections",
                                "{collection_id}",
                                "items"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63fc8c9a982ac9b8b745",
                                        "kind": "param",
                                        "name": "collection_id",
                                        "orig": "collection_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "DELETE",
                            "orig": "/collections/{collection_id}/items/live",
                            "segments": [
                                {
                                    "lit": "collections"
                                },
                                {
                                    "var": "collection_id"
                                },
                                {
                                    "lit": "items"
                                },
                                {
                                    "lit": "live"
                                }
                            ],
                            "select": {
                                "$action": "live",
                                "exist": [
                                    "collection_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "collections",
                                "{collection_id}",
                                "items",
                                "live"
                            ]
                        }
                    ]
                },
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63fc8c9a982ac9b8b745",
                                        "kind": "param",
                                        "name": "collection_id",
                                        "orig": "collection_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "580e64008c9a982ac9b8b754",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "item_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "example": true,
                                        "kind": "query",
                                        "name": "skip_invalid_file",
                                        "orig": "skip_invalid_file",
                                        "type": "`$BOOLEAN`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "PATCH",
                            "orig": "/collections/{collection_id}/items/{item_id}",
                            "rename": {
                                "param": {
                                    "item_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "collections"
                                },
                                {
                                    "var": "collection_id"
                                },
                                {
                                    "lit": "items"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "collection_id",
                                    "id",
                                    "skip_invalid_file"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.fieldData`"
                            },
                            "parts": [
                                "collections",
                                "{collection_id}",
                                "items",
                                "{id}"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63fc8c9a982ac9b8b745",
                                        "kind": "param",
                                        "name": "collection_id",
                                        "orig": "collection_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "580e64008c9a982ac9b8b754",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "item_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "example": true,
                                        "kind": "query",
                                        "name": "skip_invalid_file",
                                        "orig": "skip_invalid_file",
                                        "type": "`$BOOLEAN`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "PATCH",
                            "orig": "/collections/{collection_id}/items/{item_id}/live",
                            "rename": {
                                "param": {
                                    "item_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "collections"
                                },
                                {
                                    "var": "collection_id"
                                },
                                {
                                    "lit": "items"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "live"
                                }
                            ],
                            "select": {
                                "$action": "live",
                                "exist": [
                                    "collection_id",
                                    "id",
                                    "skip_invalid_file"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.fieldData`"
                            },
                            "parts": [
                                "collections",
                                "{collection_id}",
                                "items",
                                "{id}",
                                "live"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63fc8c9a982ac9b8b745",
                                        "kind": "param",
                                        "name": "collection_id",
                                        "orig": "collection_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "example": true,
                                        "kind": "query",
                                        "name": "skip_invalid_file",
                                        "orig": "skip_invalid_file",
                                        "type": "`$BOOLEAN`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "PATCH",
                            "orig": "/collections/{collection_id}/items",
                            "segments": [
                                {
                                    "lit": "collections"
                                },
                                {
                                    "var": "collection_id"
                                },
                                {
                                    "lit": "items"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "collection_id",
                                    "skip_invalid_file"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "collections",
                                "{collection_id}",
                                "items"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63fc8c9a982ac9b8b745",
                                        "kind": "param",
                                        "name": "collection_id",
                                        "orig": "collection_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "example": true,
                                        "kind": "query",
                                        "name": "skip_invalid_file",
                                        "orig": "skip_invalid_file",
                                        "type": "`$BOOLEAN`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "PATCH",
                            "orig": "/collections/{collection_id}/items/live",
                            "segments": [
                                {
                                    "lit": "collections"
                                },
                                {
                                    "var": "collection_id"
                                },
                                {
                                    "lit": "items"
                                },
                                {
                                    "lit": "live"
                                }
                            ],
                            "select": {
                                "$action": "live",
                                "exist": [
                                    "collection_id",
                                    "skip_invalid_file"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "collections",
                                "{collection_id}",
                                "items",
                                "live"
                            ]
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        "collection"
                    ]
                ]
            }
        },
        "meta": {
            "fields": [
                {
                    "name": "application",
                    "type": "`$OBJECT`"
                },
                {
                    "name": "authorization",
                    "short": "The Authorization object",
                    "type": "`$OBJECT`"
                },
                {
                    "format": "email",
                    "name": "email",
                    "short": "The user's email address",
                    "type": "`$STRING`"
                },
                {
                    "name": "firstName",
                    "short": "The user's first name",
                    "type": "`$STRING`"
                },
                {
                    "format": "objectid",
                    "name": "id",
                    "short": "The unique ID of the user",
                    "type": "`$STRING`"
                },
                {
                    "name": "lastName",
                    "short": "The user's last name",
                    "type": "`$STRING`"
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "meta",
            "op": {
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "args": {},
                            "kind": "http",
                            "method": "GET",
                            "orig": "/token/authorized_by",
                            "segments": [
                                {
                                    "lit": "token"
                                },
                                {
                                    "lit": "authorized_by"
                                }
                            ],
                            "select": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "token",
                                "authorized_by"
                            ]
                        },
                        {
                            "args": {},
                            "kind": "http",
                            "method": "GET",
                            "orig": "/token/introspect",
                            "segments": [
                                {
                                    "lit": "token"
                                },
                                {
                                    "lit": "introspect"
                                }
                            ],
                            "select": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "token",
                                "introspect"
                            ]
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "order": {
            "fields": [
                {
                    "format": "date-time",
                    "name": "acceptedOn",
                    "short": "The ISO8601 timestamp that an Order was placed.",
                    "type": "`$STRING`"
                },
                {
                    "name": "allAddresses",
                    "short": "All addresses provided by the customer during the ordering flow.",
                    "type": "`$ARRAY`"
                },
                {
                    "name": "applicationFee",
                    "short": "The application fee assessed by the platform",
                    "type": "`$ANY`"
                },
                {
                    "name": "billingAddress",
                    "short": "The billing address",
                    "type": "`$ANY`"
                },
                {
                    "name": "comment",
                    "short": "A comment string for this Order, which is editable by API user (not used by Webflow).",
                    "type": "`$STRING`"
                },
                {
                    "name": "customData",
                    "short": "An array of additional inputs for custom order data gathering.",
                    "type": "`$ARRAY`"
                },
                {
                    "name": "customerInfo",
                    "short": "An object with the keys `fullName` and `email`.",
                    "type": "`$ANY`"
                },
                {
                    "name": "customerPaid",
                    "short": "The total paid by the customer",
                    "type": "`$ANY`"
                },
                {
                    "name": "disputeLastStatus",
                    "short": "If an order was disputed by the customer, then this key will be set with the [dispute's status](https://stripe.com/docs/api#dispute_object-status).",
                    "type": "`$STRING`"
                },
                {
                    "format": "date-time",
                    "name": "disputeUpdatedOn",
                    "short": "If an Order has been disputed by the customer, this key will be set to the ISO8601 timestamp of the last update received.",
                    "type": "`$STRING`"
                },
                {
                    "format": "date-time",
                    "name": "disputedOn",
                    "short": "When an Order is marked as 'disputed', this field represents the timestamp of the fulfillment in ISO8601 format.",
                    "type": "`$STRING`"
                },
                {
                    "name": "downloadFiles",
                    "short": "An array of downloadable file objects.",
                    "type": "`$ARRAY`"
                },
                {
                    "format": "date-time",
                    "name": "fulfilledOn",
                    "short": "When an Order is marked as 'fulfilled', this field represents the timestamp of the fulfillment in ISO8601 format.",
                    "type": "`$STRING`"
                },
                {
                    "name": "hasDownloads",
                    "short": "A boolean indicating whether the order contains one or more purchased items that are downloadable.",
                    "type": "`$BOOLEAN`"
                },
                {
                    "name": "id",
                    "type": "`$STRING`"
                },
                {
                    "name": "isCustomerDeleted",
                    "short": "A boolean indicating whether the customer has been deleted from the site.",
                    "type": "`$BOOLEAN`"
                },
                {
                    "name": "isShippingRequired",
                    "short": "A boolean indicating whether the order contains one or more purchased items that require shipping.",
                    "type": "`$BOOLEAN`"
                },
                {
                    "name": "metadata",
                    "type": "`$OBJECT`"
                },
                {
                    "name": "netAmount",
                    "short": "The net amount after application fees",
                    "type": "`$ANY`"
                },
                {
                    "name": "orderComment",
                    "short": "A comment that the customer left when making their Order",
                    "type": "`$STRING`"
                },
                {
                    "name": "orderId",
                    "readOnly": true,
                    "short": "The order ID.",
                    "type": "`$STRING`"
                },
                {
                    "name": "paymentProcessor",
                    "short": "A string indicating the payment processor used for this order.",
                    "type": "`$STRING`"
                },
                {
                    "name": "paypalDetails",
                    "type": "`$OBJECT`"
                },
                {
                    "name": "purchasedItems",
                    "short": "An array of all things that the Customer purchased.",
                    "type": "`$ARRAY`"
                },
                {
                    "name": "purchasedItemsCount",
                    "short": "The sum of all 'count' fields in 'purchasedItems'.",
                    "type": "`$NUMBER`"
                },
                {
                    "format": "date-time",
                    "name": "refundedOn",
                    "short": "When an Order is marked as 'refunded', this field represents the timestamp of the fulfillment in ISO8601 format.",
                    "type": "`$STRING`"
                },
                {
                    "name": "shippingAddress",
                    "short": "The shipping address",
                    "type": "`$ANY`"
                },
                {
                    "name": "shippingProvider",
                    "short": "A string editable by the API user to note the shipping provider used (not used by Webflow).",
                    "type": "`$STRING`"
                },
                {
                    "name": "shippingTracking",
                    "short": "A string editable by the API user to note the shipping tracking number for the order (not used by Webflow).",
                    "type": "`$STRING`"
                },
                {
                    "format": "uri",
                    "name": "shippingTrackingURL",
                    "short": "URL to track order shipment",
                    "type": "`$STRING`"
                },
                {
                    "name": "status",
                    "short": "The status of the Order",
                    "type": "`$STRING`"
                },
                {
                    "name": "stripeCard",
                    "short": "Details on the card used to fulfill this order, if this order was finalized with Stripe.",
                    "type": "`$ANY`"
                },
                {
                    "name": "stripeDetails",
                    "short": "An object with various Stripe IDs, useful for linking into the stripe dashboard.",
                    "type": "`$ANY`"
                },
                {
                    "name": "totals",
                    "short": "An object describing various pricing totals",
                    "type": "`$ANY`"
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "order",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "5e8518516e147040726cc415",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "order_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "POST",
                            "orig": "/sites/{site_id}/orders/{order_id}/fulfill",
                            "rename": {
                                "param": {
                                    "order_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "orders"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "fulfill"
                                }
                            ],
                            "select": {
                                "$action": "fulfill",
                                "exist": [
                                    "id",
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "orders",
                                "{id}",
                                "fulfill"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "5e8518516e147040726cc415",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "order_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "POST",
                            "orig": "/sites/{site_id}/orders/{order_id}/refund",
                            "rename": {
                                "param": {
                                    "order_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "orders"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "refund"
                                }
                            ],
                            "select": {
                                "$action": "refund",
                                "exist": [
                                    "id",
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "orders",
                                "{id}",
                                "refund"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "5e8518516e147040726cc415",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "order_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "POST",
                            "orig": "/sites/{site_id}/orders/{order_id}/unfulfill",
                            "rename": {
                                "param": {
                                    "order_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "orders"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "unfulfill"
                                }
                            ],
                            "select": {
                                "$action": "unfulfill",
                                "exist": [
                                    "id",
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "orders",
                                "{id}",
                                "unfulfill"
                            ]
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "example": 100,
                                        "kind": "query",
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`"
                                    },
                                    {
                                        "example": 0,
                                        "kind": "query",
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`"
                                    },
                                    {
                                        "kind": "query",
                                        "name": "status",
                                        "orig": "status",
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/orders",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "orders"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "limit",
                                    "offset",
                                    "site_id",
                                    "status"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "orders"
                            ]
                        }
                    ]
                },
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "5e8518516e147040726cc415",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "order_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/orders/{order_id}",
                            "rename": {
                                "param": {
                                    "order_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "orders"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "id",
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "orders",
                                "{id}"
                            ]
                        }
                    ]
                },
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "5e8518516e147040726cc415",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "order_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "PATCH",
                            "orig": "/sites/{site_id}/orders/{order_id}",
                            "rename": {
                                "param": {
                                    "order_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "orders"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "id",
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "orders",
                                "{id}"
                            ]
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        "site"
                    ]
                ]
            }
        },
        "page": {
            "fields": [
                {
                    "name": "archived",
                    "readOnly": true,
                    "short": "Whether the Page has been archived",
                    "type": "`$BOOLEAN`"
                },
                {
                    "format": "objectid",
                    "name": "branchId",
                    "short": "If the Page is a Branch of another Page, this is the ID of the Branch",
                    "type": "`$STRING`"
                },
                {
                    "name": "canBranch",
                    "readOnly": true,
                    "short": "Indicates whether the Page supports [Page Branching](https://university.webflow.com/lesson/page-branching).",
                    "type": "`$BOOLEAN`"
                },
                {
                    "format": "objectid",
                    "name": "collectionId",
                    "readOnly": true,
                    "short": "Unique identifier for a linked Collection, value will be null if the Page is not part of a Collection.",
                    "type": "`$STRING`"
                },
                {
                    "format": "date-time",
                    "name": "createdOn",
                    "readOnly": true,
                    "short": "The date the Page was created",
                    "type": "`$STRING`"
                },
                {
                    "name": "draft",
                    "readOnly": true,
                    "short": "Whether the Page is a draft",
                    "type": "`$BOOLEAN`"
                },
                {
                    "format": "objectid",
                    "name": "id",
                    "req": true,
                    "short": "Unique identifier for the Page",
                    "type": "`$STRING`"
                },
                {
                    "name": "isBranch",
                    "readOnly": true,
                    "short": "Indicates whether the Page is a Branch of another Page [Page Branching](https://university.webflow.com/lesson/page-branching)",
                    "type": "`$BOOLEAN`"
                },
                {
                    "format": "date-time",
                    "name": "lastUpdated",
                    "readOnly": true,
                    "short": "The date the Page was most recently updated",
                    "type": "`$STRING`"
                },
                {
                    "format": "objectid",
                    "name": "localeId",
                    "readOnly": true,
                    "short": "Unique ID of the page locale",
                    "type": "`$STRING`"
                },
                {
                    "name": "openGraph",
                    "short": "Open Graph fields for the Page",
                    "type": "`$OBJECT`"
                },
                {
                    "format": "objectid",
                    "name": "parentId",
                    "readOnly": true,
                    "short": "Identifier of the parent folder",
                    "type": "`$STRING`"
                },
                {
                    "name": "publishedPath",
                    "readOnly": true,
                    "short": "Relative path of the published page URL",
                    "type": "`$STRING`"
                },
                {
                    "name": "seo",
                    "short": "SEO-related fields for the Page",
                    "type": "`$OBJECT`"
                },
                {
                    "format": "objectid",
                    "name": "siteId",
                    "readOnly": true,
                    "short": "Unique identifier for the Site",
                    "type": "`$STRING`"
                },
                {
                    "name": "slug",
                    "short": "slug of the Page (derived from title)",
                    "type": "`$STRING`"
                },
                {
                    "name": "title",
                    "short": "Title of the Page",
                    "type": "`$STRING`"
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "page",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "63c720f9347c2139b248e552",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "page_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "kind": "query",
                                        "name": "locale_id",
                                        "orig": "locale_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "POST",
                            "orig": "/pages/{page_id}/dom",
                            "rename": {
                                "param": {
                                    "page_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "pages"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "dom"
                                }
                            ],
                            "select": {
                                "$action": "dom",
                                "exist": [
                                    "id",
                                    "locale_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "pages",
                                "{id}",
                                "dom"
                            ]
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "63c720f9347c2139b248e552",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "page_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "example": 100,
                                        "kind": "query",
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`"
                                    },
                                    {
                                        "example": "65427cf400e02b306eaa04a0",
                                        "kind": "query",
                                        "name": "locale_id",
                                        "orig": "locale_id",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": 0,
                                        "kind": "query",
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`"
                                    },
                                    {
                                        "example": "65427cf400e02b306eaa04a0",
                                        "kind": "query",
                                        "name": "translatable",
                                        "orig": "translatable",
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/pages/{page_id}/dom",
                            "rename": {
                                "param": {
                                    "page_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "pages"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "dom"
                                }
                            ],
                            "select": {
                                "$action": "dom",
                                "exist": [
                                    "id",
                                    "limit",
                                    "locale_id",
                                    "offset",
                                    "translatable"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "pages",
                                "{id}",
                                "dom"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "example": 100,
                                        "kind": "query",
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`"
                                    },
                                    {
                                        "example": "65427cf400e02b306eaa04a0",
                                        "kind": "query",
                                        "name": "locale_id",
                                        "orig": "locale_id",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": 0,
                                        "kind": "query",
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/pages",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "pages"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "limit",
                                    "locale_id",
                                    "offset",
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "pages"
                            ]
                        }
                    ]
                },
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "63c720f9347c2139b248e552",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "page_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "example": "65427cf400e02b306eaa04a0",
                                        "kind": "query",
                                        "name": "locale_id",
                                        "orig": "locale_id",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "65427cf400e02b306eaa04a0",
                                        "kind": "query",
                                        "name": "translatable",
                                        "orig": "translatable",
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/pages/{page_id}",
                            "rename": {
                                "param": {
                                    "page_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "pages"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "id",
                                    "locale_id",
                                    "translatable"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "pages",
                                "{id}"
                            ]
                        }
                    ]
                },
                "remove": {
                    "input": "data",
                    "name": "remove",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "63c720f9347c2139b248e552",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "page_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "DELETE",
                            "orig": "/pages/{page_id}/custom_code",
                            "rename": {
                                "param": {
                                    "page_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "pages"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "custom_code"
                                }
                            ],
                            "select": {
                                "$action": "custom_code",
                                "exist": [
                                    "id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "pages",
                                "{id}",
                                "custom_code"
                            ]
                        }
                    ]
                },
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "63c720f9347c2139b248e552",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "page_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "example": "65427cf400e02b306eaa04a0",
                                        "kind": "query",
                                        "name": "locale_id",
                                        "orig": "locale_id",
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "PUT",
                            "orig": "/pages/{page_id}",
                            "rename": {
                                "param": {
                                    "page_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "pages"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "id",
                                    "locale_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "pages",
                                "{id}"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "63c720f9347c2139b248e552",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "page_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "PUT",
                            "orig": "/pages/{page_id}/custom_code",
                            "rename": {
                                "param": {
                                    "page_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "pages"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "custom_code"
                                }
                            ],
                            "select": {
                                "$action": "custom_code",
                                "exist": [
                                    "id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "pages",
                                "{id}",
                                "custom_code"
                            ]
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        "site"
                    ]
                ]
            }
        },
        "product": {
            "fields": [
                {
                    "name": "category",
                    "short": "The category your product belongs to.",
                    "type": "`$ARRAY`"
                },
                {
                    "format": "objectid",
                    "name": "defaultsku",
                    "short": "The default SKU associated with this product.",
                    "type": "`$STRING`"
                },
                {
                    "name": "description",
                    "short": "A description of your product",
                    "type": "`$STRING`"
                },
                {
                    "name": "ecproducttype",
                    "short": "<a href=\"https://university.webflow.com/lesson/add-and-manage-products-and-categories?topics=ecommerce#how-to-understand-product-types\">Product types.</a> Enums reflect the following values in order: Physical, Digital, Service, Advanced\"",
                    "type": "`$STRING`"
                },
                {
                    "name": "id",
                    "type": "`$STRING`"
                },
                {
                    "name": "name",
                    "short": "Name of the Product",
                    "type": "`$STRING`"
                },
                {
                    "name": "product",
                    "op": {
                        "create": {
                            "req": true,
                            "type": "`$OBJECT`"
                        }
                    },
                    "short": "The Product object",
                    "type": "`$OBJECT`"
                },
                {
                    "name": "publishStatus",
                    "short": "Indicate whether your Product should be set as \"staging\" or \"live\"",
                    "type": "`$STRING`"
                },
                {
                    "name": "shippable",
                    "short": "Boolean determining if the Product is shippable",
                    "type": "`$BOOLEAN`"
                },
                {
                    "name": "sku",
                    "op": {
                        "update": {
                            "type": "`$OBJECT`"
                        }
                    },
                    "req": true,
                    "short": "The SKU object",
                    "type": "`$OBJECT`"
                },
                {
                    "name": "skuproperties",
                    "short": "Variant types to include in SKUs",
                    "type": "`$ARRAY`"
                },
                {
                    "name": "skus",
                    "short": "A list of SKU Objects",
                    "type": "`$ARRAY`"
                },
                {
                    "name": "slug",
                    "short": "URL structure of the Product in your site.",
                    "type": "`$STRING`"
                },
                {
                    "name": "taxcategory",
                    "short": "Product tax class",
                    "type": "`$STRING`"
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "product",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "POST",
                            "orig": "/sites/{site_id}/products",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "products"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": {
                                    "product": "`reqdata`"
                                },
                                "res": "`body.product`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "products"
                            ]
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "example": 100,
                                        "kind": "query",
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`"
                                    },
                                    {
                                        "example": 0,
                                        "kind": "query",
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/products",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "products"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "limit",
                                    "offset",
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "products"
                            ]
                        }
                    ]
                },
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63fc8c9a982ac9b8b745",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "product_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/products/{product_id}",
                            "rename": {
                                "param": {
                                    "product_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "products"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "id",
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.product`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "products",
                                "{id}"
                            ]
                        }
                    ]
                },
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63fc8c9a982ac9b8b745",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "product_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "PATCH",
                            "orig": "/sites/{site_id}/products/{product_id}",
                            "rename": {
                                "param": {
                                    "product_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "products"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "id",
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": {
                                    "product": "`reqdata`"
                                },
                                "res": "`body.fieldData`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "products",
                                "{id}"
                            ]
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        "site"
                    ]
                ]
            }
        },
        "products__skus": {
            "fields": [
                {
                    "name": "compareatprice",
                    "short": "comparison price of SKU",
                    "type": "`$OBJECT`"
                },
                {
                    "name": "ecskubillingmethod",
                    "short": "[Billing method](https://help.webflow.com/hc/en-us/articles/33961432087955-Add-and-manage-products-and-categories#billing-methods)for the SKU",
                    "type": "`$STRING`"
                },
                {
                    "name": "ecskusubscriptionplan",
                    "short": "[Subscription plan](https://help.webflow.com/hc/en-us/articles/33961432087955-Add-and-manage-products-and-categories#subscription) for the SKU",
                    "type": "`$OBJECT`"
                },
                {
                    "name": "id",
                    "type": "`$STRING`"
                },
                {
                    "name": "mainimage",
                    "short": "The URL for the main image of the SKU",
                    "type": "`$STRING`"
                },
                {
                    "name": "name",
                    "req": true,
                    "short": "Name of the Product",
                    "type": "`$STRING`"
                },
                {
                    "name": "price",
                    "req": true,
                    "short": "price of SKU",
                    "type": "`$OBJECT`"
                },
                {
                    "name": "publishStatus",
                    "short": "Indicate whether your Product should be set as \"staging\" or \"live\"",
                    "type": "`$STRING`"
                },
                {
                    "name": "sku",
                    "op": {
                        "update": {
                            "req": true,
                            "type": "`$OBJECT`"
                        }
                    },
                    "short": "A unique identifier for the SKU",
                    "type": "`$STRING`"
                },
                {
                    "name": "skuproperties",
                    "short": "The properties of the SKU",
                    "type": "`$ARRAY`"
                },
                {
                    "name": "skus",
                    "req": true,
                    "short": "An array of the SKU data your are adding",
                    "type": "`$ARRAY`"
                },
                {
                    "name": "skuvalues",
                    "short": "A mapping between SKU properties and their values, represented as key-value pairs.",
                    "type": "`$OBJECT`"
                },
                {
                    "name": "slug",
                    "req": true,
                    "short": "URL structure of the Product in your site.",
                    "type": "`$STRING`"
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "products__skus",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63fc8c9a982ac9b8b745",
                                        "kind": "param",
                                        "name": "product_id",
                                        "orig": "product_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "POST",
                            "orig": "/sites/{site_id}/products/{product_id}/skus",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "products"
                                },
                                {
                                    "var": "product_id"
                                },
                                {
                                    "lit": "skus"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "product_id",
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "products",
                                "{product_id}",
                                "skus"
                            ]
                        }
                    ]
                },
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "5e8518516e147040726cc415",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "sku_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "580e63fc8c9a982ac9b8b745",
                                        "kind": "param",
                                        "name": "product_id",
                                        "orig": "product_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "PATCH",
                            "orig": "/sites/{site_id}/products/{product_id}/skus/{sku_id}",
                            "rename": {
                                "param": {
                                    "sku_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "products"
                                },
                                {
                                    "var": "product_id"
                                },
                                {
                                    "lit": "skus"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "id",
                                    "product_id",
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.fieldData`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "products",
                                "{product_id}",
                                "skus",
                                "{id}"
                            ]
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        "site",
                        "product"
                    ]
                ]
            }
        },
        "setting": {
            "fields": [
                {
                    "format": "date-time",
                    "name": "createdOn",
                    "readOnly": true,
                    "short": "Date that the Site was created on",
                    "type": "`$STRING`"
                },
                {
                    "name": "defaultCurrency",
                    "short": "The three-letter ISO currency code for the Site",
                    "type": "`$STRING`"
                },
                {
                    "format": "objectid",
                    "name": "siteId",
                    "readOnly": true,
                    "short": "The identifier of the Site",
                    "type": "`$STRING`"
                }
            ],
            "name": "setting",
            "op": {
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/ecommerce/settings",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "ecommerce"
                                },
                                {
                                    "lit": "settings"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "ecommerce",
                                "settings"
                            ]
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        "site"
                    ]
                ]
            }
        },
        "site": {
            "fields": [
                {
                    "format": "date-time",
                    "name": "createdOn",
                    "short": "Date the Site was created",
                    "type": "`$STRING`"
                },
                {
                    "name": "customDomains",
                    "type": "`$ARRAY`"
                },
                {
                    "name": "dataCollectionEnabled",
                    "short": "Indicates if data collection is enabled for the site.",
                    "type": "`$BOOLEAN`"
                },
                {
                    "name": "dataCollectionType",
                    "short": "The type of data collection enabled for the site.",
                    "type": "`$STRING`"
                },
                {
                    "name": "displayName",
                    "short": "Name given to Site",
                    "type": "`$STRING`"
                },
                {
                    "name": "fromUrl",
                    "short": "The source URL path that will be redirected.",
                    "type": "`$STRING`"
                },
                {
                    "format": "objectid",
                    "name": "id",
                    "op": {
                        "update": {
                            "type": "`$STRING`"
                        }
                    },
                    "readOnly": true,
                    "req": true,
                    "short": "Unique identifier for the Site",
                    "type": "`$STRING`"
                },
                {
                    "format": "date-time",
                    "name": "lastPublished",
                    "short": "Date the Site was last published",
                    "type": "`$STRING`"
                },
                {
                    "format": "date-time",
                    "name": "lastUpdated",
                    "short": "Date the Site was last updated",
                    "type": "`$STRING`"
                },
                {
                    "name": "locales",
                    "type": "`$OBJECT`"
                },
                {
                    "name": "name",
                    "op": {
                        "update": {
                            "type": "`$STRING`"
                        }
                    },
                    "req": true,
                    "short": "The name of the site",
                    "type": "`$STRING`"
                },
                {
                    "format": "objectid",
                    "name": "parentFolderId",
                    "short": "The ID of the parent folder the Site exists in",
                    "type": "`$STRING`"
                },
                {
                    "format": "uri",
                    "name": "previewUrl",
                    "short": "URL of a generated image for the given Site",
                    "type": "`$STRING`"
                },
                {
                    "name": "shortName",
                    "short": "Slugified version of name",
                    "type": "`$STRING`"
                },
                {
                    "name": "templateName",
                    "short": "The workspace or marketplace template to use",
                    "type": "`$STRING`"
                },
                {
                    "name": "timeZone",
                    "short": "Site timezone set under Site Settings",
                    "type": "`$STRING`"
                },
                {
                    "name": "toUrl",
                    "short": "The target URL path where the user or client will be redirected.",
                    "type": "`$STRING`"
                },
                {
                    "format": "objectid",
                    "name": "workspaceId",
                    "short": "Unique identifier for the Workspace",
                    "type": "`$STRING`"
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "site",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "POST",
                            "orig": "/sites/{site_id}/publish",
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "publish"
                                }
                            ],
                            "select": {
                                "$action": "publish",
                                "exist": [
                                    "id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{id}",
                                "publish"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "POST",
                            "orig": "/sites/{site_id}/redirects",
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "redirects"
                                }
                            ],
                            "select": {
                                "$action": "redirect",
                                "exist": [
                                    "id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{id}",
                                "redirects"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "workspace_id",
                                        "orig": "workspace_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "POST",
                            "orig": "/workspaces/{workspace_id}/sites",
                            "segments": [
                                {
                                    "lit": "workspaces"
                                },
                                {
                                    "var": "workspace_id"
                                },
                                {
                                    "lit": "sites"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "workspace_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "workspaces",
                                "{workspace_id}",
                                "sites"
                            ]
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/custom_domains",
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "custom_domains"
                                }
                            ],
                            "select": {
                                "$action": "custom_domain",
                                "exist": [
                                    "id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.customDomains`"
                            },
                            "parts": [
                                "sites",
                                "{id}",
                                "custom_domains"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/integrations/google_tags",
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "integrations"
                                },
                                {
                                    "lit": "google_tags"
                                }
                            ],
                            "select": {
                                "$action": "integration_google_tag",
                                "exist": [
                                    "id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.googleTagIds`"
                            },
                            "parts": [
                                "sites",
                                "{id}",
                                "integrations",
                                "google_tags"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/redirects",
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "redirects"
                                }
                            ],
                            "select": {
                                "$action": "redirect",
                                "exist": [
                                    "id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{id}",
                                "redirects"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/robots_txt",
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "robots_txt"
                                }
                            ],
                            "select": {
                                "$action": "robots_txt",
                                "exist": [
                                    "id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.rules`"
                            },
                            "parts": [
                                "sites",
                                "{id}",
                                "robots_txt"
                            ]
                        },
                        {
                            "args": {},
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites",
                            "segments": [
                                {
                                    "lit": "sites"
                                }
                            ],
                            "select": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.sites`"
                            },
                            "parts": [
                                "sites"
                            ]
                        }
                    ]
                },
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}",
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{id}"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/plan",
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "plan"
                                }
                            ],
                            "select": {
                                "$action": "plan",
                                "exist": [
                                    "id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{id}",
                                "plan"
                            ]
                        }
                    ]
                },
                "remove": {
                    "input": "data",
                    "name": "remove",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "66c4cb9a20cac35ed19500e6",
                                        "kind": "param",
                                        "name": "redirect_id",
                                        "orig": "redirect_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "DELETE",
                            "orig": "/sites/{site_id}/redirects/{redirect_id}",
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "redirects"
                                },
                                {
                                    "var": "redirect_id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "id",
                                    "redirect_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{id}",
                                "redirects",
                                "{redirect_id}"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "G-XXXXXXXXXX",
                                        "kind": "param",
                                        "name": "tag_id",
                                        "orig": "tag_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "DELETE",
                            "orig": "/sites/{site_id}/integrations/google_tags/{tag_id}",
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "integrations"
                                },
                                {
                                    "lit": "google_tags"
                                },
                                {
                                    "var": "tag_id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "id",
                                    "tag_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{id}",
                                "integrations",
                                "google_tags",
                                "{tag_id}"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "DELETE",
                            "orig": "/sites/{site_id}",
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{id}"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "DELETE",
                            "orig": "/sites/{site_id}/integrations/google_tags",
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "integrations"
                                },
                                {
                                    "lit": "google_tags"
                                }
                            ],
                            "select": {
                                "$action": "integration_google_tag",
                                "exist": [
                                    "id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{id}",
                                "integrations",
                                "google_tags"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "DELETE",
                            "orig": "/sites/{site_id}/robots_txt",
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "robots_txt"
                                }
                            ],
                            "select": {
                                "$action": "robots_txt",
                                "exist": [
                                    "id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{id}",
                                "robots_txt"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "DELETE",
                            "orig": "/sites/{site_id}/well_known",
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "well_known"
                                }
                            ],
                            "select": {
                                "$action": "well_known",
                                "exist": [
                                    "id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{id}",
                                "well_known"
                            ]
                        }
                    ]
                },
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "66c4cb9a20cac35ed19500e6",
                                        "kind": "param",
                                        "name": "redirect_id",
                                        "orig": "redirect_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "PATCH",
                            "orig": "/sites/{site_id}/redirects/{redirect_id}",
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "redirects"
                                },
                                {
                                    "var": "redirect_id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "id",
                                    "redirect_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{id}",
                                "redirects",
                                "{redirect_id}"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "PATCH",
                            "orig": "/sites/{site_id}",
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{id}"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "PATCH",
                            "orig": "/sites/{site_id}/integrations/google_tags",
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "integrations"
                                },
                                {
                                    "lit": "google_tags"
                                }
                            ],
                            "select": {
                                "$action": "integration_google_tag",
                                "exist": [
                                    "id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{id}",
                                "integrations",
                                "google_tags"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "PATCH",
                            "orig": "/sites/{site_id}/robots_txt",
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "robots_txt"
                                }
                            ],
                            "select": {
                                "$action": "robots_txt",
                                "exist": [
                                    "id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{id}",
                                "robots_txt"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "PUT",
                            "orig": "/sites/{site_id}/robots_txt",
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "robots_txt"
                                }
                            ],
                            "select": {
                                "$action": "robots_txt",
                                "exist": [
                                    "id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{id}",
                                "robots_txt"
                            ]
                        },
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "PUT",
                            "orig": "/sites/{site_id}/well_known",
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "well_known"
                                }
                            ],
                            "select": {
                                "$action": "well_known",
                                "exist": [
                                    "id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{id}",
                                "well_known"
                            ]
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        "google_tag"
                    ],
                    [
                        "redirect"
                    ],
                    [
                        "workspace"
                    ]
                ]
            }
        },
        "site_activity": {
            "fields": [
                {
                    "name": "id",
                    "type": "`$STRING`"
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "site_activity",
            "op": {
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "example": 100,
                                        "kind": "query",
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`"
                                    },
                                    {
                                        "example": 0,
                                        "kind": "query",
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/activity_logs",
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "id"
                                },
                                {
                                    "lit": "activity_logs"
                                }
                            ],
                            "select": {
                                "$action": "activity_logs",
                                "exist": [
                                    "id",
                                    "limit",
                                    "offset"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{id}",
                                "activity_logs"
                            ]
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "webhook": {
            "fields": [
                {
                    "format": "date-time",
                    "name": "createdOn",
                    "readOnly": true,
                    "short": "Date the Webhook registration was created",
                    "type": "`$STRING`"
                },
                {
                    "name": "filter",
                    "short": "Only supported for the `form_submission` trigger type.",
                    "type": "`$OBJECT`"
                },
                {
                    "format": "objectid",
                    "name": "id",
                    "readOnly": true,
                    "short": "Unique identifier for the Webhook registration",
                    "type": "`$STRING`"
                },
                {
                    "format": "date-time",
                    "name": "lastTriggered",
                    "readOnly": true,
                    "short": "Date the Webhook instance was last triggered",
                    "type": "`$STRING`"
                },
                {
                    "name": "name",
                    "short": "The name of the form you'd like to recieve notifications for.",
                    "type": "`$STRING`"
                },
                {
                    "format": "objectid",
                    "name": "siteId",
                    "readOnly": true,
                    "short": "Unique identifier for the Site the Webhook is registered in",
                    "type": "`$STRING`"
                },
                {
                    "name": "triggerType",
                    "short": "The type of event that triggered the request.",
                    "type": "`$STRING`"
                },
                {
                    "name": "url",
                    "short": "URL to send the Webhook payload to",
                    "type": "`$STRING`"
                },
                {
                    "format": "objectid",
                    "name": "workspaceId",
                    "readOnly": true,
                    "short": "Unique identifier for the Workspace the Webhook is registered in",
                    "type": "`$STRING`"
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "webhook",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "POST",
                            "orig": "/sites/{site_id}/webhooks",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "webhooks"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.filter`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "webhooks"
                            ]
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e63e98c9a982ac9b8b741",
                                        "kind": "param",
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/webhooks",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "site_id"
                                },
                                {
                                    "lit": "webhooks"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "site_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "sites",
                                "{site_id}",
                                "webhooks"
                            ]
                        }
                    ]
                },
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e64008c9a982ac9b8b754",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "webhook_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/webhooks/{webhook_id}",
                            "rename": {
                                "param": {
                                    "webhook_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "webhooks"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.filter`"
                            },
                            "parts": [
                                "webhooks",
                                "{id}"
                            ]
                        }
                    ]
                },
                "remove": {
                    "input": "data",
                    "name": "remove",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "580e64008c9a982ac9b8b754",
                                        "kind": "param",
                                        "name": "id",
                                        "orig": "webhook_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "DELETE",
                            "orig": "/webhooks/{webhook_id}",
                            "rename": {
                                "param": {
                                    "webhook_id": "id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "webhooks"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "webhooks",
                                "{id}"
                            ]
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        "site"
                    ]
                ]
            }
        },
        "workspce_audit_log": {
            "fields": [
                {
                    "name": "actor",
                    "type": "`$OBJECT`"
                },
                {
                    "format": "date-time",
                    "name": "timestamp",
                    "type": "`$STRING`"
                },
                {
                    "name": "workspace",
                    "type": "`$OBJECT`"
                }
            ],
            "name": "workspce_audit_log",
            "op": {
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "example": "hitchhikers-workspace",
                                        "kind": "param",
                                        "name": "workspace_id_or_slug",
                                        "orig": "workspace_id_or_slug",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ],
                                "query": [
                                    {
                                        "example": "user_access",
                                        "kind": "query",
                                        "name": "event_type",
                                        "orig": "event_type",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "2025-06-22T16:00:31Z",
                                        "kind": "query",
                                        "name": "from",
                                        "orig": "from",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": 100,
                                        "kind": "query",
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`"
                                    },
                                    {
                                        "example": 0,
                                        "kind": "query",
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`"
                                    },
                                    {
                                        "kind": "query",
                                        "name": "sort_order",
                                        "orig": "sort_order",
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "example": "2025-07-22T16:00:31Z",
                                        "kind": "query",
                                        "name": "to",
                                        "orig": "to",
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/workspaces/{workspace_id_or_slug}/audit_logs",
                            "segments": [
                                {
                                    "lit": "workspaces"
                                },
                                {
                                    "var": "workspace_id_or_slug"
                                },
                                {
                                    "lit": "audit_logs"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "event_type",
                                    "from",
                                    "limit",
                                    "offset",
                                    "sort_order",
                                    "to",
                                    "workspace_id_or_slug"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "workspaces",
                                "{workspace_id_or_slug}",
                                "audit_logs"
                            ]
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        "workspace"
                    ]
                ]
            }
        }
    };
}
const config = new Config();
exports.config = config;
//# sourceMappingURL=Config.js.map