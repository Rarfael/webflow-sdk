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
const FEATURE_PLUGINS = {};
exports.FEATURE_PLUGINS = FEATURE_PLUGINS;
class Config {
    makeFeature(fn) {
        const fc = FEATURE_CLASS[fn];
        const fi = new fc();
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
                    "title": "Attribute Key",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Identifier for the dimension value."
                },
                {
                    "name": "averageSeconds",
                    "title": "Average Seconds",
                    "type": "`$NUMBER`",
                    "req": true,
                    "short": "Average time on page for this bucket, in seconds, in units of the request's `metricScope`."
                },
                {
                    "name": "cmsContext",
                    "title": "Cms Context",
                    "type": "`$ARRAY`",
                    "short": "CMS collection-list rendering context for the event."
                },
                {
                    "name": "collectionId",
                    "title": "Collection Id",
                    "type": "`$STRING`",
                    "short": "Identifier of the CMS collection this page belongs to."
                },
                {
                    "name": "componentContext",
                    "title": "Component Context",
                    "type": "`$ARRAY`",
                    "short": "Component rendering context for the event."
                },
                {
                    "name": "count",
                    "title": "Count",
                    "type": "`$INTEGER`",
                    "req": true,
                    "short": "Non-negative count for this dimension value, in units of the request's `metricScope`."
                },
                {
                    "name": "eventId",
                    "title": "Event Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Opaque identifier of the event."
                },
                {
                    "name": "itemSlug",
                    "title": "Item Slug",
                    "type": "`$STRING`",
                    "short": "Slug of the CMS item this row represents."
                },
                {
                    "name": "name",
                    "title": "Name",
                    "type": "`$STRING`",
                    "req": true,
                    "op": {
                        "list": {
                            "type": "`$STRING`"
                        }
                    },
                    "short": "Display label for the dimension value."
                },
                {
                    "name": "pageId",
                    "title": "Page Id",
                    "type": "`$STRING`",
                    "req": true,
                    "op": {
                        "list": {
                            "type": "`$STRING`"
                        }
                    },
                    "short": "Identifier of the Webflow page."
                },
                {
                    "name": "pageName",
                    "title": "Page Name",
                    "type": "`$STRING`",
                    "short": "Display name of the associated page."
                },
                {
                    "name": "pageviewCount",
                    "title": "Pageview Count",
                    "type": "`$INTEGER`",
                    "req": true,
                    "short": "Pageviews recorded for this page during the requested window."
                },
                {
                    "name": "sessionCount",
                    "title": "Session Count",
                    "type": "`$INTEGER`",
                    "req": true,
                    "short": "Sessions attributed to this page during the requested window."
                },
                {
                    "name": "timeseries",
                    "title": "Timeseries",
                    "type": "`$ARRAY`",
                    "short": "Daily pageview timeseries for this page over the requested window."
                },
                {
                    "name": "timestamp",
                    "title": "Timestamp",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Start of the daily bucket, in ISO 8601 / RFC 3339 format.",
                    "format": "date-time"
                },
                {
                    "name": "title",
                    "title": "Title",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Display title for the page."
                },
                {
                    "name": "userCount",
                    "title": "User Count",
                    "type": "`$INTEGER`",
                    "req": true,
                    "short": "Unique users that visited this page during the requested window."
                }
            ],
            "name": "analyze",
            "op": {
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "analyze",
                                "reports",
                                "top_dimensions"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "browser",
                                        "orig": "browser",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "Chrome"
                                    },
                                    {
                                        "name": "country",
                                        "orig": "country",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "US"
                                    },
                                    {
                                        "name": "device_type",
                                        "orig": "device_type",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "desktop"
                                    },
                                    {
                                        "name": "dimension",
                                        "orig": "dimension",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "reqd": true,
                                        "example": "region"
                                    },
                                    {
                                        "name": "end_time",
                                        "orig": "end_time",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "reqd": true,
                                        "example": "2026-04-08T00:00:00Z"
                                    },
                                    {
                                        "name": "filter",
                                        "orig": "filter",
                                        "type": "`$OBJECT`",
                                        "kind": "query",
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
                                        }
                                    },
                                    {
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 10
                                    },
                                    {
                                        "name": "metric_scope",
                                        "orig": "metric_scope",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "reqd": true,
                                        "example": "session"
                                    },
                                    {
                                        "name": "page_path",
                                        "orig": "page_path",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "/towels"
                                    },
                                    {
                                        "name": "referrer",
                                        "orig": "referrer",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "google.com"
                                    },
                                    {
                                        "name": "start_time",
                                        "orig": "start_time",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "reqd": true,
                                        "example": "2026-04-01T00:00:00Z"
                                    },
                                    {
                                        "name": "traffic_source",
                                        "orig": "traffic_source",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "SO"
                                    },
                                    {
                                        "name": "utm_campaign",
                                        "orig": "utm_campaign",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "dont-panic-2026"
                                    },
                                    {
                                        "name": "utm_medium",
                                        "orig": "utm_medium",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "email"
                                    },
                                    {
                                        "name": "utm_source",
                                        "orig": "utm_source",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "hitchhikers-guide"
                                    }
                                ]
                            },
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
                            }
                        },
                        {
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "analyze",
                                "reports",
                                "top_pages"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "browser",
                                        "orig": "browser",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "Chrome"
                                    },
                                    {
                                        "name": "country",
                                        "orig": "country",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "US"
                                    },
                                    {
                                        "name": "device_type",
                                        "orig": "device_type",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "desktop"
                                    },
                                    {
                                        "name": "end_time",
                                        "orig": "end_time",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "reqd": true,
                                        "example": "2026-04-08T00:00:00Z"
                                    },
                                    {
                                        "name": "filter",
                                        "orig": "filter",
                                        "type": "`$OBJECT`",
                                        "kind": "query",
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
                                        }
                                    },
                                    {
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 25
                                    },
                                    {
                                        "name": "page_path",
                                        "orig": "page_path",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "/towels"
                                    },
                                    {
                                        "name": "referrer",
                                        "orig": "referrer",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "google.com"
                                    },
                                    {
                                        "name": "sort_by",
                                        "orig": "sort_by",
                                        "type": "`$ANY`",
                                        "kind": "query",
                                        "example": "session"
                                    },
                                    {
                                        "name": "start_time",
                                        "orig": "start_time",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "reqd": true,
                                        "example": "2026-04-01T00:00:00Z"
                                    },
                                    {
                                        "name": "timeseries",
                                        "orig": "timeseries",
                                        "type": "`$OBJECT`",
                                        "kind": "query",
                                        "example": {
                                            "bucketTimeZone": "UTC"
                                        }
                                    },
                                    {
                                        "name": "traffic_source",
                                        "orig": "traffic_source",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "SO"
                                    },
                                    {
                                        "name": "utm_campaign",
                                        "orig": "utm_campaign",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "dont-panic-2026"
                                    },
                                    {
                                        "name": "utm_medium",
                                        "orig": "utm_medium",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "email"
                                    },
                                    {
                                        "name": "utm_source",
                                        "orig": "utm_source",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "hitchhikers-guide"
                                    }
                                ]
                            },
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
                            }
                        },
                        {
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "analyze",
                                "reports",
                                "traffic"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "browser",
                                        "orig": "browser",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "Chrome"
                                    },
                                    {
                                        "name": "bucket_time_zone",
                                        "orig": "bucket_time_zone",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "reqd": true,
                                        "example": "UTC"
                                    },
                                    {
                                        "name": "country",
                                        "orig": "country",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "US"
                                    },
                                    {
                                        "name": "device_type",
                                        "orig": "device_type",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "desktop"
                                    },
                                    {
                                        "name": "end_time",
                                        "orig": "end_time",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "reqd": true,
                                        "example": "2026-04-08T00:00:00Z"
                                    },
                                    {
                                        "name": "filter",
                                        "orig": "filter",
                                        "type": "`$OBJECT`",
                                        "kind": "query",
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
                                        }
                                    },
                                    {
                                        "name": "metric_scope",
                                        "orig": "metric_scope",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "reqd": true,
                                        "example": "session"
                                    },
                                    {
                                        "name": "page_path",
                                        "orig": "page_path",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "/towels"
                                    },
                                    {
                                        "name": "referrer",
                                        "orig": "referrer",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "google.com"
                                    },
                                    {
                                        "name": "start_time",
                                        "orig": "start_time",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "reqd": true,
                                        "example": "2026-04-01T00:00:00Z"
                                    },
                                    {
                                        "name": "traffic_source",
                                        "orig": "traffic_source",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "SO"
                                    },
                                    {
                                        "name": "utm_campaign",
                                        "orig": "utm_campaign",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "dont-panic-2026"
                                    },
                                    {
                                        "name": "utm_medium",
                                        "orig": "utm_medium",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "email"
                                    },
                                    {
                                        "name": "utm_source",
                                        "orig": "utm_source",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "hitchhikers-guide"
                                    }
                                ]
                            },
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
                            }
                        },
                        {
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "analyze",
                                "reports",
                                "time_on_page"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "browser",
                                        "orig": "browser",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "Chrome"
                                    },
                                    {
                                        "name": "country",
                                        "orig": "country",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "US"
                                    },
                                    {
                                        "name": "device_type",
                                        "orig": "device_type",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "desktop"
                                    },
                                    {
                                        "name": "end_time",
                                        "orig": "end_time",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "reqd": true,
                                        "example": "2026-04-08T00:00:00Z"
                                    },
                                    {
                                        "name": "filter",
                                        "orig": "filter",
                                        "type": "`$OBJECT`",
                                        "kind": "query",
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
                                        }
                                    },
                                    {
                                        "name": "metric_scope",
                                        "orig": "metric_scope",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "reqd": true,
                                        "example": "session"
                                    },
                                    {
                                        "name": "page_path",
                                        "orig": "page_path",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "/towels"
                                    },
                                    {
                                        "name": "referrer",
                                        "orig": "referrer",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "google.com"
                                    },
                                    {
                                        "name": "start_time",
                                        "orig": "start_time",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "reqd": true,
                                        "example": "2026-04-01T00:00:00Z"
                                    },
                                    {
                                        "name": "timeseries",
                                        "orig": "timeseries",
                                        "type": "`$OBJECT`",
                                        "kind": "query",
                                        "example": {
                                            "bucketTimeZone": "UTC",
                                            "granularityPeriod": "day"
                                        }
                                    },
                                    {
                                        "name": "traffic_source",
                                        "orig": "traffic_source",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "SO"
                                    },
                                    {
                                        "name": "utm_campaign",
                                        "orig": "utm_campaign",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "dont-panic-2026"
                                    },
                                    {
                                        "name": "utm_medium",
                                        "orig": "utm_medium",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "email"
                                    },
                                    {
                                        "name": "utm_source",
                                        "orig": "utm_source",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "hitchhikers-guide"
                                    }
                                ]
                            },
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
                            }
                        },
                        {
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "analyze",
                                "reports",
                                "top_events"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "browser",
                                        "orig": "browser",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "Chrome"
                                    },
                                    {
                                        "name": "country",
                                        "orig": "country",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "US"
                                    },
                                    {
                                        "name": "device_type",
                                        "orig": "device_type",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "desktop"
                                    },
                                    {
                                        "name": "end_time",
                                        "orig": "end_time",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "reqd": true,
                                        "example": "2026-04-08T00:00:00Z"
                                    },
                                    {
                                        "name": "filter",
                                        "orig": "filter",
                                        "type": "`$OBJECT`",
                                        "kind": "query",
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
                                        }
                                    },
                                    {
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 25
                                    },
                                    {
                                        "name": "page_path",
                                        "orig": "page_path",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "/towels"
                                    },
                                    {
                                        "name": "start_time",
                                        "orig": "start_time",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "reqd": true,
                                        "example": "2026-04-01T00:00:00Z"
                                    },
                                    {
                                        "name": "timeseries",
                                        "orig": "timeseries",
                                        "type": "`$OBJECT`",
                                        "kind": "query",
                                        "example": {
                                            "bucketTimeZone": "UTC"
                                        }
                                    },
                                    {
                                        "name": "traffic_source",
                                        "orig": "traffic_source",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "SO"
                                    },
                                    {
                                        "name": "utm_campaign",
                                        "orig": "utm_campaign",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "dont-panic-2026"
                                    },
                                    {
                                        "name": "utm_medium",
                                        "orig": "utm_medium",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "email"
                                    },
                                    {
                                        "name": "utm_source",
                                        "orig": "utm_source",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "hitchhikers-guide"
                                    }
                                ]
                            },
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
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        "$.main.kit.entity.site"
                    ]
                ]
            }
        },
        "asset": {
            "fields": [
                {
                    "name": "CacheControl",
                    "title": "Cache Control",
                    "type": "`$STRING`"
                },
                {
                    "name": "Policy",
                    "title": "Policy",
                    "type": "`$STRING`"
                },
                {
                    "name": "XAmzAlgorithm",
                    "title": "X Amz Algorithm",
                    "type": "`$STRING`"
                },
                {
                    "name": "XAmzCredential",
                    "title": "X Amz Credential",
                    "type": "`$STRING`"
                },
                {
                    "name": "XAmzDate",
                    "title": "X Amz Date",
                    "type": "`$STRING`"
                },
                {
                    "name": "XAmzSignature",
                    "title": "X Amz Signature",
                    "type": "`$STRING`"
                },
                {
                    "name": "acl",
                    "title": "Acl",
                    "type": "`$STRING`"
                },
                {
                    "name": "altText",
                    "title": "Alt Text",
                    "type": "`$STRING`",
                    "req": true,
                    "op": {
                        "update": {
                            "type": "`$STRING`"
                        }
                    },
                    "short": "The visual description of the asset"
                },
                {
                    "name": "bucket",
                    "title": "Bucket",
                    "type": "`$STRING`"
                },
                {
                    "name": "contentType",
                    "title": "Content Type",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "File format type",
                    "readOnly": true,
                    "format": "mime-type"
                },
                {
                    "name": "contenttype",
                    "title": "Contenttype",
                    "type": "`$STRING`",
                    "format": "mime-type"
                },
                {
                    "name": "createdOn",
                    "title": "Created On",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Date the asset metadata was created",
                    "readOnly": true,
                    "format": "date-time"
                },
                {
                    "name": "displayName",
                    "title": "Display Name",
                    "type": "`$STRING`",
                    "req": true,
                    "op": {
                        "update": {
                            "type": "`$STRING`"
                        }
                    },
                    "short": "Display name of the asset"
                },
                {
                    "name": "fileHash",
                    "title": "File Hash",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "MD5 hash of the file"
                },
                {
                    "name": "fileName",
                    "title": "File Name",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "File name including file extension."
                },
                {
                    "name": "folderId",
                    "title": "Folder Id",
                    "type": "`$STRING`",
                    "short": "The ID of the folder the asset belongs to, or `null` if the asset is at the site root.",
                    "format": "objectid"
                },
                {
                    "name": "hostedUrl",
                    "title": "Hosted Url",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Link to the asset",
                    "readOnly": true,
                    "format": "uri"
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Unique identifier for this asset",
                    "readOnly": true,
                    "format": "objectid"
                },
                {
                    "name": "key",
                    "title": "Key",
                    "type": "`$STRING`"
                },
                {
                    "name": "lastUpdated",
                    "title": "Last Updated",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Date the asset metadata was last updated",
                    "readOnly": true,
                    "format": "date-time"
                },
                {
                    "name": "originalFileName",
                    "title": "Original File Name",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Original file name at the time of upload",
                    "readOnly": true
                },
                {
                    "name": "parentFolder",
                    "title": "Parent Folder",
                    "type": "`$STRING`",
                    "short": "ID of the Asset folder (optional)"
                },
                {
                    "name": "siteId",
                    "title": "Site Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Unique identifier for the site that hosts this asset",
                    "readOnly": true,
                    "format": "objectid"
                },
                {
                    "name": "size",
                    "title": "Size",
                    "type": "`$INTEGER`",
                    "req": true,
                    "short": "size in bytes",
                    "readOnly": true
                },
                {
                    "name": "success_action_status",
                    "title": "Success Action Status",
                    "type": "`$STRING`"
                },
                {
                    "name": "variants",
                    "title": "Variants",
                    "type": "`$ARRAY`",
                    "req": true,
                    "short": "A list of [asset variants](https://help.webflow.com/hc/en-us/articles/33961378697107-Responsive-images) created by Webflow to serve your site responsively."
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "assets"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.uploadDetails`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "site_id"
                                ]
                            }
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "assets"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "folder_id",
                                        "orig": "folder_id",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 100
                                    },
                                    {
                                        "name": "locale_id",
                                        "orig": "locale_id",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "65427cf400e02b306eaa04a0"
                                    },
                                    {
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 0
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "folder_id",
                                    "limit",
                                    "locale_id",
                                    "offset",
                                    "site_id"
                                ]
                            }
                        }
                    ]
                },
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/assets/{asset_id}",
                            "segments": [
                                {
                                    "lit": "assets"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "parts": [
                                "assets",
                                "{id}"
                            ],
                            "rename": {
                                "param": {
                                    "asset_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "asset_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63fc8c9a982ac9b8b745"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "locale_id",
                                        "orig": "locale_id",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "65427cf400e02b306eaa04a0"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "id",
                                    "locale_id"
                                ]
                            }
                        }
                    ]
                },
                "remove": {
                    "input": "data",
                    "name": "remove",
                    "points": [
                        {
                            "kind": "http",
                            "method": "DELETE",
                            "orig": "/assets/{asset_id}",
                            "segments": [
                                {
                                    "lit": "assets"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "parts": [
                                "assets",
                                "{id}"
                            ],
                            "rename": {
                                "param": {
                                    "asset_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "asset_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63fc8c9a982ac9b8b745"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "id"
                                ]
                            }
                        }
                    ]
                },
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
                            "kind": "http",
                            "method": "PATCH",
                            "orig": "/assets/{asset_id}",
                            "segments": [
                                {
                                    "lit": "assets"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "parts": [
                                "assets",
                                "{id}"
                            ],
                            "rename": {
                                "param": {
                                    "asset_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "asset_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63fc8c9a982ac9b8b745"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "locale_id",
                                        "orig": "locale_id",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "65427cf400e02b306eaa04a0"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "id",
                                    "locale_id"
                                ]
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        "$.main.kit.entity.site"
                    ]
                ]
            }
        },
        "asset_folder": {
            "fields": [
                {
                    "name": "assets",
                    "title": "Assets",
                    "type": "`$ARRAY`",
                    "short": "Array of Asset instances in the folder"
                },
                {
                    "name": "createdOn",
                    "title": "Created On",
                    "type": "`$STRING`",
                    "short": "Date that the Asset Folder was created on",
                    "format": "date-time"
                },
                {
                    "name": "displayName",
                    "title": "Display Name",
                    "type": "`$STRING`",
                    "op": {
                        "create": {
                            "req": true,
                            "type": "`$STRING`"
                        }
                    },
                    "short": "User visible name for the Asset Folder"
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`",
                    "short": "Unique identifier for the Asset Folder",
                    "format": "objectid"
                },
                {
                    "name": "lastUpdated",
                    "title": "Last Updated",
                    "type": "`$STRING`",
                    "short": "Date that the Asset Folder was last updated on",
                    "format": "date-time"
                },
                {
                    "name": "parentFolder",
                    "title": "Parent Folder",
                    "type": "`$STRING`",
                    "short": "Pointer to parent Asset Folder (or null if root)"
                },
                {
                    "name": "siteId",
                    "title": "Site Id",
                    "type": "`$STRING`",
                    "short": "The unique ID of the site the Asset Folder belongs to",
                    "format": "objectid"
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "asset_folders"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "site_id"
                                ]
                            }
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "asset_folders"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "site_id"
                                ]
                            }
                        }
                    ]
                },
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/asset_folders/{asset_folder_id}",
                            "segments": [
                                {
                                    "lit": "asset_folders"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "parts": [
                                "asset_folders",
                                "{id}"
                            ],
                            "rename": {
                                "param": {
                                    "asset_folder_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "asset_folder_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "6390c49774a71f0e3c1a08ee"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "id"
                                ]
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        "$.main.kit.entity.site"
                    ]
                ]
            }
        },
        "collection": {
            "fields": [
                {
                    "name": "additionalProperties",
                    "title": "Additional Properties",
                    "type": "`$ANY`"
                },
                {
                    "name": "createdOn",
                    "title": "Created On",
                    "type": "`$STRING`",
                    "short": "The date the collection was created",
                    "readOnly": true,
                    "format": "date-time"
                },
                {
                    "name": "displayName",
                    "title": "Display Name",
                    "type": "`$STRING`",
                    "req": true,
                    "op": {
                        "list": {
                            "type": "`$STRING`"
                        },
                        "update": {
                            "type": "`$STRING`"
                        }
                    },
                    "short": "Name given to the Collection"
                },
                {
                    "name": "fieldGroups",
                    "title": "Field Groups",
                    "type": "`$ARRAY`",
                    "short": "The list of field groups in the Collection"
                },
                {
                    "name": "fields",
                    "title": "Fields",
                    "type": "`$ARRAY`",
                    "req": true,
                    "op": {
                        "create": {
                            "type": "`$ARRAY`"
                        }
                    },
                    "short": "The list of fields in the Collection"
                },
                {
                    "name": "helpText",
                    "title": "Help Text",
                    "type": "`$STRING`",
                    "short": "Additional text to help anyone filling out this field"
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Unique identifier for a Collection",
                    "format": "objectid"
                },
                {
                    "name": "isRequired",
                    "title": "Is Required",
                    "type": "`$BOOLEAN`",
                    "short": "Define whether a field is required in a collection"
                },
                {
                    "name": "lastUpdated",
                    "title": "Last Updated",
                    "type": "`$STRING`",
                    "short": "The date the collection was last updated",
                    "readOnly": true,
                    "format": "date-time"
                },
                {
                    "name": "singularName",
                    "title": "Singular Name",
                    "type": "`$STRING`",
                    "req": true,
                    "op": {
                        "list": {
                            "type": "`$STRING`"
                        },
                        "update": {
                            "type": "`$STRING`"
                        }
                    },
                    "short": "The name of one Item in Collection (e.g."
                },
                {
                    "name": "slug",
                    "title": "Slug",
                    "type": "`$STRING`",
                    "short": "Slug of Collection in Site URL structure"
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
                            "kind": "http",
                            "method": "POST",
                            "orig": "/collections/{collection_id}/fields",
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
                            "parts": [
                                "collections",
                                "{id}",
                                "fields"
                            ],
                            "rename": {
                                "param": {
                                    "collection_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "collection_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63fc8c9a982ac9b8b745"
                                    }
                                ]
                            },
                            "select": {
                                "$action": "field",
                                "exist": [
                                    "id"
                                ]
                            }
                        },
                        {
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "collections"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "site_id"
                                ]
                            }
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "collections"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.collections`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "site_id"
                                ]
                            }
                        }
                    ]
                },
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/collections/{collection_id}",
                            "segments": [
                                {
                                    "lit": "collections"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "parts": [
                                "collections",
                                "{id}"
                            ],
                            "rename": {
                                "param": {
                                    "collection_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "collection_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63fc8c9a982ac9b8b745"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "id"
                                ]
                            }
                        }
                    ]
                },
                "remove": {
                    "input": "data",
                    "name": "remove",
                    "points": [
                        {
                            "kind": "http",
                            "method": "DELETE",
                            "orig": "/collections/{collection_id}/fields/{field_id}",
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
                            "parts": [
                                "collections",
                                "{id}",
                                "fields",
                                "{field_id}"
                            ],
                            "rename": {
                                "param": {
                                    "collection_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "field_id",
                                        "orig": "field_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63fc8c9a982ac9b8b745"
                                    },
                                    {
                                        "name": "id",
                                        "orig": "collection_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63fc8c9a982ac9b8b745"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "field_id",
                                    "id"
                                ]
                            }
                        },
                        {
                            "kind": "http",
                            "method": "DELETE",
                            "orig": "/collections/{collection_id}",
                            "segments": [
                                {
                                    "lit": "collections"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "parts": [
                                "collections",
                                "{id}"
                            ],
                            "rename": {
                                "param": {
                                    "collection_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "collection_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63fc8c9a982ac9b8b745"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "id"
                                ]
                            }
                        }
                    ]
                },
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
                            "kind": "http",
                            "method": "PATCH",
                            "orig": "/collections/{collection_id}/fields/{field_id}",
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
                            "parts": [
                                "collections",
                                "{id}",
                                "fields",
                                "{field_id}"
                            ],
                            "rename": {
                                "param": {
                                    "collection_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.validations`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "field_id",
                                        "orig": "field_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63fc8c9a982ac9b8b745"
                                    },
                                    {
                                        "name": "id",
                                        "orig": "collection_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63fc8c9a982ac9b8b745"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "field_id",
                                    "id"
                                ]
                            }
                        },
                        {
                            "kind": "http",
                            "method": "PATCH",
                            "orig": "/collections/{collection_id}",
                            "segments": [
                                {
                                    "lit": "collections"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "parts": [
                                "collections",
                                "{id}"
                            ],
                            "rename": {
                                "param": {
                                    "collection_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "collection_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63fc8c9a982ac9b8b745"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "id"
                                ]
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        "$.main.kit.entity.site"
                    ]
                ]
            }
        },
        "comment": {
            "fields": [
                {
                    "name": "author",
                    "title": "Author",
                    "type": "`$OBJECT`",
                    "req": true
                },
                {
                    "name": "breakpoint",
                    "title": "Breakpoint",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "The breakpoint the comment was left on"
                },
                {
                    "name": "content",
                    "title": "Content",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "The content of the comment reply"
                },
                {
                    "name": "createdOn",
                    "title": "Created On",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "The date the item was created",
                    "format": "date-string"
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Unique identifier for the comment thread"
                },
                {
                    "name": "isResolved",
                    "title": "Is Resolved",
                    "type": "`$BOOLEAN`",
                    "req": true,
                    "short": "Boolean determining if the comment thread is resolved"
                },
                {
                    "name": "itemId",
                    "title": "Item Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "The item unique identifier",
                    "readOnly": true
                },
                {
                    "name": "lastUpdated",
                    "title": "Last Updated",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "The date the item was last updated",
                    "format": "date-string"
                },
                {
                    "name": "localeId",
                    "title": "Locale Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "The locale unique identifier",
                    "readOnly": true
                },
                {
                    "name": "mentionedUsers",
                    "title": "Mentioned Users",
                    "type": "`$ARRAY`",
                    "req": true,
                    "short": "List of mentioned users."
                },
                {
                    "name": "pageId",
                    "title": "Page Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "The page unique identifier"
                },
                {
                    "name": "resolved",
                    "title": "Resolved",
                    "type": "`$BOOLEAN`",
                    "req": true,
                    "short": "Set to `true` to resolve the thread, or `false` to unresolve it"
                },
                {
                    "name": "siteId",
                    "title": "Site Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "The site unique identifier"
                },
                {
                    "name": "url",
                    "title": "Url",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "The URL of the page the comment was left on"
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
                            "kind": "http",
                            "method": "POST",
                            "orig": "/sites/{site_id}/comments/{comment_thread_id}/replies",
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "comments",
                                "{id}",
                                "replies"
                            ],
                            "rename": {
                                "param": {
                                    "comment_thread_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "comment_thread_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    },
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "$action": "reply",
                                "exist": [
                                    "id",
                                    "site_id"
                                ]
                            }
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/comments/{comment_thread_id}/replies",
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "comments",
                                "{id}",
                                "replies"
                            ],
                            "rename": {
                                "param": {
                                    "comment_thread_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "comment_thread_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    },
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 100
                                    },
                                    {
                                        "name": "locale_id",
                                        "orig": "locale_id",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "65427cf400e02b306eaa04a0"
                                    },
                                    {
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 0
                                    },
                                    {
                                        "name": "sort_by",
                                        "orig": "sort_by",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "sort_order",
                                        "orig": "sort_order",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    }
                                ]
                            },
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
                            }
                        },
                        {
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "comments"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 100
                                    },
                                    {
                                        "name": "locale_id",
                                        "orig": "locale_id",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "65427cf400e02b306eaa04a0"
                                    },
                                    {
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 0
                                    },
                                    {
                                        "name": "sort_by",
                                        "orig": "sort_by",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "sort_order",
                                        "orig": "sort_order",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "limit",
                                    "locale_id",
                                    "offset",
                                    "site_id",
                                    "sort_by",
                                    "sort_order"
                                ]
                            }
                        }
                    ]
                },
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/comments/{comment_thread_id}",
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "comments",
                                "{id}"
                            ],
                            "rename": {
                                "param": {
                                    "comment_thread_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "comment_thread_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    },
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 100
                                    },
                                    {
                                        "name": "locale_id",
                                        "orig": "locale_id",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "65427cf400e02b306eaa04a0"
                                    },
                                    {
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 0
                                    },
                                    {
                                        "name": "sort_by",
                                        "orig": "sort_by",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "sort_order",
                                        "orig": "sort_order",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    }
                                ]
                            },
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
                            }
                        }
                    ]
                },
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
                            "kind": "http",
                            "method": "PATCH",
                            "orig": "/sites/{site_id}/comments/{comment_thread_id}",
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "comments",
                                "{id}"
                            ],
                            "rename": {
                                "param": {
                                    "comment_thread_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "comment_thread_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    },
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "id",
                                    "site_id"
                                ]
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        "$.main.kit.entity.site"
                    ]
                ]
            }
        },
        "component": {
            "fields": [
                {
                    "name": "description",
                    "title": "Description",
                    "type": "`$STRING`",
                    "short": "Component Description",
                    "readOnly": true
                },
                {
                    "name": "group",
                    "title": "Group",
                    "type": "`$STRING`",
                    "short": "The group that the component belongs to",
                    "readOnly": true
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Unique identifier for the Component"
                },
                {
                    "name": "name",
                    "title": "Name",
                    "type": "`$STRING`",
                    "short": "Component Name",
                    "readOnly": true
                },
                {
                    "name": "readonly",
                    "title": "Readonly",
                    "type": "`$BOOLEAN`",
                    "short": "Indicates whether the component is read-only.",
                    "readOnly": true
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
                            "kind": "http",
                            "method": "POST",
                            "orig": "/sites/{site_id}/components/{component_id}/dom",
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "components",
                                "{id}",
                                "dom"
                            ],
                            "rename": {
                                "param": {
                                    "component_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "component_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "8505ba55-ef72-629e-f85c-33e4b703d48b"
                                    },
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "branch_id",
                                        "orig": "branch_id",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "68026fa68ef6dc744c75b833"
                                    },
                                    {
                                        "name": "locale_id",
                                        "orig": "locale_id",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "65427cf400e02b306eaa04a0"
                                    }
                                ]
                            },
                            "select": {
                                "$action": "dom",
                                "exist": [
                                    "branch_id",
                                    "id",
                                    "locale_id",
                                    "site_id"
                                ]
                            }
                        },
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/sites/{site_id}/components/{component_id}/properties",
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "components",
                                "{id}",
                                "properties"
                            ],
                            "rename": {
                                "param": {
                                    "component_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "component_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "8505ba55-ef72-629e-f85c-33e4b703d48b"
                                    },
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "branch_id",
                                        "orig": "branch_id",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "68026fa68ef6dc744c75b833"
                                    },
                                    {
                                        "name": "locale_id",
                                        "orig": "locale_id",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "65427cf400e02b306eaa04a0"
                                    }
                                ]
                            },
                            "select": {
                                "$action": "property",
                                "exist": [
                                    "branch_id",
                                    "id",
                                    "locale_id",
                                    "site_id"
                                ]
                            }
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/components/{component_id}/dom",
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "components",
                                "{id}",
                                "dom"
                            ],
                            "rename": {
                                "param": {
                                    "component_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "component_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "8505ba55-ef72-629e-f85c-33e4b703d48b"
                                    },
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "branch_id",
                                        "orig": "branch_id",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "68026fa68ef6dc744c75b833"
                                    },
                                    {
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 100
                                    },
                                    {
                                        "name": "locale_id",
                                        "orig": "locale_id",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "65427cf400e02b306eaa04a0"
                                    },
                                    {
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 0
                                    },
                                    {
                                        "name": "translatable",
                                        "orig": "translatable",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "65427cf400e02b306eaa04a0"
                                    }
                                ]
                            },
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
                            }
                        },
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/components/{component_id}/properties",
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "components",
                                "{id}",
                                "properties"
                            ],
                            "rename": {
                                "param": {
                                    "component_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "component_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "8505ba55-ef72-629e-f85c-33e4b703d48b"
                                    },
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "branch_id",
                                        "orig": "branch_id",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "68026fa68ef6dc744c75b833"
                                    },
                                    {
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 100
                                    },
                                    {
                                        "name": "locale_id",
                                        "orig": "locale_id",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "65427cf400e02b306eaa04a0"
                                    },
                                    {
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 0
                                    },
                                    {
                                        "name": "translatable",
                                        "orig": "translatable",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "65427cf400e02b306eaa04a0"
                                    }
                                ]
                            },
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
                            }
                        },
                        {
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "components"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "branch_id",
                                        "orig": "branch_id",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "68026fa68ef6dc744c75b833"
                                    },
                                    {
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 100
                                    },
                                    {
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 0
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "branch_id",
                                    "limit",
                                    "offset",
                                    "site_id"
                                ]
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        "$.main.kit.entity.site"
                    ]
                ]
            }
        },
        "custom_code": {
            "fields": [
                {
                    "name": "attributes",
                    "title": "Attributes",
                    "type": "`$OBJECT`",
                    "short": "Developer-specified key/value pairs to be applied as attributes to the script"
                },
                {
                    "name": "canCopy",
                    "title": "Can Copy",
                    "type": "`$BOOLEAN`",
                    "short": "Define whether the script can be copied on site duplication and transfer"
                },
                {
                    "name": "createdOn",
                    "title": "Created On",
                    "type": "`$STRING`",
                    "short": "Date when the Site's scripts were created",
                    "readOnly": true,
                    "format": "date-string"
                },
                {
                    "name": "displayName",
                    "title": "Display Name",
                    "type": "`$STRING`",
                    "req": true,
                    "op": {
                        "list": {
                            "type": "`$STRING`"
                        }
                    },
                    "short": "User-facing name for the script."
                },
                {
                    "name": "hostedLocation",
                    "title": "Hosted Location",
                    "type": "`$STRING`",
                    "req": true,
                    "op": {
                        "list": {
                            "type": "`$STRING`"
                        }
                    },
                    "short": "URI for an externally hosted script location"
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`",
                    "req": true,
                    "op": {
                        "list": {
                            "type": "`$STRING`"
                        }
                    },
                    "short": "ID of the registered custom code script",
                    "readOnly": true,
                    "format": "objectId"
                },
                {
                    "name": "integrityHash",
                    "title": "Integrity Hash",
                    "type": "`$STRING`",
                    "req": true,
                    "op": {
                        "create": {
                            "type": "`$STRING`"
                        },
                        "list": {
                            "type": "`$STRING`"
                        }
                    },
                    "short": "Sub-Resource Integrity Hash",
                    "format": "hash"
                },
                {
                    "name": "lastUpdated",
                    "title": "Last Updated",
                    "type": "`$STRING`",
                    "short": "Date when the Site's scripts were last updated",
                    "readOnly": true,
                    "format": "date-string"
                },
                {
                    "name": "location",
                    "title": "Location",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Location of the script, either in the header or footer of the published site"
                },
                {
                    "name": "scripts",
                    "title": "Scripts",
                    "type": "`$ARRAY`",
                    "short": "A list of scripts applied to a Site or a Page"
                },
                {
                    "name": "sourceCode",
                    "title": "Source Code",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "The code to be added to the site (to be hosted by Webflow)."
                },
                {
                    "name": "version",
                    "title": "Version",
                    "type": "`$STRING`",
                    "req": true,
                    "op": {
                        "list": {
                            "type": "`$STRING`"
                        }
                    },
                    "short": "A Semantic Version (SemVer) string, denoting the version of the script"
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "registered_scripts",
                                "hosted"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "site_id"
                                ]
                            }
                        },
                        {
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "registered_scripts",
                                "inline"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "site_id"
                                ]
                            }
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "custom_code",
                                "blocks"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 100
                                    },
                                    {
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 0
                                    }
                                ]
                            },
                            "select": {
                                "$action": "block",
                                "exist": [
                                    "limit",
                                    "offset",
                                    "site_id"
                                ]
                            }
                        },
                        {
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
                            "parts": [
                                "pages",
                                "{page_id}",
                                "custom_code"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.scripts`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "page_id",
                                        "orig": "page_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "63c720f9347c2139b248e552"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "page_id"
                                ]
                            }
                        },
                        {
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "custom_code"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.scripts`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "site_id"
                                ]
                            }
                        },
                        {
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "registered_scripts"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "site_id"
                                ]
                            }
                        }
                    ]
                },
                "remove": {
                    "input": "data",
                    "name": "remove",
                    "points": [
                        {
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "custom_code"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "site_id"
                                ]
                            }
                        }
                    ]
                },
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "custom_code"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "site_id"
                                ]
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        "$.main.kit.entity.page"
                    ],
                    [
                        "$.main.kit.entity.site"
                    ]
                ]
            }
        },
        "custom_font": {
            "fields": [
                {
                    "name": "axes",
                    "title": "Axes",
                    "type": "`$ARRAY`",
                    "req": true,
                    "op": {
                        "create": {
                            "type": "`$ARRAY`"
                        }
                    },
                    "short": "Variable font axes."
                },
                {
                    "name": "fileHash",
                    "title": "File Hash",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Lowercase hex MD5 hash of the font binary (exactly 32 characters)"
                },
                {
                    "name": "fileName",
                    "title": "File Name",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "The file name supplied at upload time",
                    "readOnly": true
                },
                {
                    "name": "fontDisplay",
                    "title": "Font Display",
                    "type": "`$STRING`",
                    "req": true,
                    "op": {
                        "update": {
                            "type": "`$STRING`"
                        }
                    },
                    "short": "The CSS font-display value"
                },
                {
                    "name": "fontFamily",
                    "title": "Font Family",
                    "type": "`$STRING`",
                    "req": true,
                    "op": {
                        "update": {
                            "type": "`$STRING`"
                        }
                    },
                    "short": "The CSS font-family name."
                },
                {
                    "name": "format",
                    "title": "Format",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "The font file format, derived from the file extension.",
                    "readOnly": true
                },
                {
                    "name": "hostedUrl",
                    "title": "Hosted Url",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "CDN URL for the font binary",
                    "readOnly": true,
                    "format": "uri"
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Unique identifier for the custom font",
                    "readOnly": true,
                    "format": "objectid"
                },
                {
                    "name": "italic",
                    "title": "Italic",
                    "type": "`$BOOLEAN`",
                    "req": true,
                    "op": {
                        "update": {
                            "type": "`$BOOLEAN`"
                        }
                    },
                    "short": "Whether the font is italic"
                },
                {
                    "name": "weight",
                    "title": "Weight",
                    "type": "`$INTEGER`",
                    "req": true,
                    "op": {
                        "update": {
                            "type": "`$INTEGER`"
                        }
                    },
                    "short": "The CSS font-weight value (1–1000)"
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "custom_fonts"
                            ],
                            "rename": {},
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
                            "args": {
                                "params": [
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "site_id"
                                ]
                            }
                        },
                        {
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "custom_fonts",
                                "batchCreate"
                            ],
                            "rename": {},
                            "transform": {
                                "req": {
                                    "items": "`reqdata.item`"
                                },
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "$action": "batch_create",
                                "exist": [
                                    "site_id"
                                ]
                            }
                        },
                        {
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "custom_fonts",
                                "batchDelete"
                            ],
                            "rename": {},
                            "transform": {
                                "req": {
                                    "items": "`reqdata.item`"
                                },
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "$action": "batch_delete",
                                "exist": [
                                    "site_id"
                                ]
                            }
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "custom_fonts"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 100
                                    },
                                    {
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 0
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "limit",
                                    "offset",
                                    "site_id"
                                ]
                            }
                        }
                    ]
                },
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/custom_fonts/{font_id}",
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "custom_fonts",
                                "{id}"
                            ],
                            "rename": {
                                "param": {
                                    "font_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.customFont`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "font_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "66f3a1b2c4d5e6f7a8b9c0d1"
                                    },
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "id",
                                    "site_id"
                                ]
                            }
                        }
                    ]
                },
                "remove": {
                    "input": "data",
                    "name": "remove",
                    "points": [
                        {
                            "kind": "http",
                            "method": "DELETE",
                            "orig": "/sites/{site_id}/custom_fonts/{font_id}",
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "custom_fonts",
                                "{id}"
                            ],
                            "rename": {
                                "param": {
                                    "font_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "font_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "66f3a1b2c4d5e6f7a8b9c0d1"
                                    },
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "id",
                                    "site_id"
                                ]
                            }
                        }
                    ]
                },
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
                            "kind": "http",
                            "method": "PATCH",
                            "orig": "/sites/{site_id}/custom_fonts/{font_id}",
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "custom_fonts",
                                "{id}"
                            ],
                            "rename": {
                                "param": {
                                    "font_id": "id"
                                }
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
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "font_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "66f3a1b2c4d5e6f7a8b9c0d1"
                                    },
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "id",
                                    "site_id"
                                ]
                            }
                        },
                        {
                            "kind": "http",
                            "method": "PUT",
                            "orig": "/sites/{site_id}/custom_fonts/{font_id}/file",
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "custom_fonts",
                                "{id}",
                                "file"
                            ],
                            "rename": {
                                "param": {
                                    "font_id": "id"
                                }
                            },
                            "transform": {
                                "req": {
                                    "axes": "`reqdata.axis`",
                                    "fileHash": "`reqdata.file_hash`",
                                    "fileName": "`reqdata.file_name`"
                                },
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "font_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "66f3a1b2c4d5e6f7a8b9c0d1"
                                    },
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "$action": "file",
                                "exist": [
                                    "id",
                                    "site_id"
                                ]
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        "$.main.kit.entity.site"
                    ]
                ]
            }
        },
        "form": {
            "fields": [
                {
                    "name": "createdOn",
                    "title": "Created On",
                    "type": "`$STRING`",
                    "short": "Date that the Form was created on",
                    "format": "date-time"
                },
                {
                    "name": "dateSubmitted",
                    "title": "Date Submitted",
                    "type": "`$STRING`",
                    "short": "Date that the Form was submitted on",
                    "format": "date-time"
                },
                {
                    "name": "displayName",
                    "title": "Display Name",
                    "type": "`$STRING`",
                    "short": "The Form name displayed on the site"
                },
                {
                    "name": "fields",
                    "title": "Fields",
                    "type": "`$OBJECT`",
                    "short": "A collection of form field objects"
                },
                {
                    "name": "formElementId",
                    "title": "Form Element Id",
                    "type": "`$STRING`",
                    "short": "The unique ID of the Form element"
                },
                {
                    "name": "formId",
                    "title": "Form Id",
                    "type": "`$STRING`"
                },
                {
                    "name": "formResponse",
                    "title": "Form Response",
                    "type": "`$OBJECT`",
                    "short": "The data submitted in the Form"
                },
                {
                    "name": "formSubmissionData",
                    "title": "Form Submission Data",
                    "type": "`$OBJECT`",
                    "short": "An existing **hidden field** defined on the form schema, and the corresponding value to set"
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`",
                    "short": "The unique ID for the Form",
                    "format": "objectid"
                },
                {
                    "name": "lastUpdated",
                    "title": "Last Updated",
                    "type": "`$STRING`",
                    "short": "Date that the Form was last updated on",
                    "format": "date-time"
                },
                {
                    "name": "localeId",
                    "title": "Locale Id",
                    "type": "`$STRING`",
                    "short": "The ID of the locale the form was submitted from.",
                    "format": "objectid"
                },
                {
                    "name": "pageId",
                    "title": "Page Id",
                    "type": "`$STRING`",
                    "short": "The unique ID for the Page on which the Form is placed",
                    "format": "objectid"
                },
                {
                    "name": "pageName",
                    "title": "Page Name",
                    "type": "`$STRING`",
                    "short": "The user-visible name of the Page where the Form is placed"
                },
                {
                    "name": "responseSettings",
                    "title": "Response Settings",
                    "type": "`$OBJECT`",
                    "short": "Settings for form responses"
                },
                {
                    "name": "siteDomainId",
                    "title": "Site Domain Id",
                    "type": "`$STRING`",
                    "short": "The unique ID corresponding to the site's Domain name",
                    "format": "objectid"
                },
                {
                    "name": "siteId",
                    "title": "Site Id",
                    "type": "`$STRING`",
                    "short": "The unique ID of the Site the Form belongs to",
                    "format": "objectid"
                },
                {
                    "name": "workspaceId",
                    "title": "Workspace Id",
                    "type": "`$STRING`",
                    "short": "The unique ID of the Workspace the Site belongs to",
                    "format": "objectid"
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "form_submissions"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "element_id",
                                        "orig": "element_id",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "18259716-3e5a-646a-5f41-5dc4b9405aa0"
                                    },
                                    {
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 100
                                    },
                                    {
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 0
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "element_id",
                                    "limit",
                                    "offset",
                                    "site_id"
                                ]
                            }
                        },
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/forms/{form_id}/submissions",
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "forms",
                                "{id}",
                                "submissions"
                            ],
                            "rename": {
                                "param": {
                                    "form_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "form_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    },
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 100
                                    },
                                    {
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 0
                                    }
                                ]
                            },
                            "select": {
                                "$action": "submission",
                                "exist": [
                                    "id",
                                    "limit",
                                    "offset",
                                    "site_id"
                                ]
                            }
                        },
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/forms/{form_id}/submissions",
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
                            "parts": [
                                "forms",
                                "{id}",
                                "submissions"
                            ],
                            "rename": {
                                "param": {
                                    "form_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "form_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 100
                                    },
                                    {
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 0
                                    }
                                ]
                            },
                            "select": {
                                "$action": "submission",
                                "exist": [
                                    "id",
                                    "limit",
                                    "offset"
                                ]
                            }
                        },
                        {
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "forms"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 100
                                    },
                                    {
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 0
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "limit",
                                    "offset",
                                    "site_id"
                                ]
                            }
                        }
                    ]
                },
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "form_submissions",
                                "{form_submission_id}"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.formResponse`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "form_submission_id",
                                        "orig": "form_submission_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    },
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "form_submission_id",
                                    "site_id"
                                ]
                            }
                        },
                        {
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
                            "parts": [
                                "form_submissions",
                                "{form_submission_id}"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.formResponse`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "form_submission_id",
                                        "orig": "form_submission_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "form_submission_id"
                                ]
                            }
                        },
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/forms/{form_id}",
                            "segments": [
                                {
                                    "lit": "forms"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "parts": [
                                "forms",
                                "{id}"
                            ],
                            "rename": {
                                "param": {
                                    "form_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "form_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "id"
                                ]
                            }
                        }
                    ]
                },
                "remove": {
                    "input": "data",
                    "name": "remove",
                    "points": [
                        {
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "form_submissions",
                                "{form_submission_id}"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "form_submission_id",
                                        "orig": "form_submission_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    },
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "form_submission_id",
                                    "site_id"
                                ]
                            }
                        },
                        {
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
                            "parts": [
                                "form_submissions",
                                "{form_submission_id}"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "form_submission_id",
                                        "orig": "form_submission_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "form_submission_id"
                                ]
                            }
                        }
                    ]
                },
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "form_submissions",
                                "{form_submission_id}"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.formResponse`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "form_submission_id",
                                        "orig": "form_submission_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    },
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "form_submission_id",
                                    "site_id"
                                ]
                            }
                        },
                        {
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
                            "parts": [
                                "form_submissions",
                                "{form_submission_id}"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.formResponse`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "form_submission_id",
                                        "orig": "form_submission_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "form_submission_id"
                                ]
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        "$.main.kit.entity.site"
                    ],
                    [
                        "$.main.kit.entity.site"
                    ]
                ]
            }
        },
        "inventory": {
            "fields": [
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`",
                    "short": "Unique identifier for a SKU item",
                    "readOnly": true,
                    "format": "objectid"
                },
                {
                    "name": "inventoryType",
                    "title": "Inventory Type",
                    "type": "`$STRING`",
                    "op": {
                        "update": {
                            "req": true,
                            "type": "`$STRING`"
                        }
                    },
                    "short": "infinite or finite"
                },
                {
                    "name": "quantity",
                    "title": "Quantity",
                    "type": "`$NUMBER`",
                    "short": "Total quantity of items remaining in inventory (if inventoryType is finite)"
                },
                {
                    "name": "updateQuantity",
                    "title": "Update Quantity",
                    "type": "`$NUMBER`",
                    "short": "Adds this quantity to currently store quantity."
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
                            "kind": "http",
                            "method": "GET",
                            "orig": "/collections/{sku_collection_id}/items/{sku_id}/inventory",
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
                            "parts": [
                                "collections",
                                "{collection_id}",
                                "items",
                                "{item_id}",
                                "inventory"
                            ],
                            "rename": {
                                "param": {
                                    "sku_collection_id": "collection_id",
                                    "sku_id": "item_id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "collection_id",
                                        "orig": "sku_collection_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "6377a7c4b7a79608c34a46f7"
                                    },
                                    {
                                        "name": "item_id",
                                        "orig": "sku_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "5e8518516e147040726cc415"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "collection_id",
                                    "item_id"
                                ]
                            }
                        }
                    ]
                },
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
                            "kind": "http",
                            "method": "PATCH",
                            "orig": "/collections/{sku_collection_id}/items/{sku_id}/inventory",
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
                            "parts": [
                                "collections",
                                "{collection_id}",
                                "items",
                                "{item_id}",
                                "inventory"
                            ],
                            "rename": {
                                "param": {
                                    "sku_collection_id": "collection_id",
                                    "sku_id": "item_id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "collection_id",
                                        "orig": "sku_collection_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "6377a7c4b7a79608c34a46f7"
                                    },
                                    {
                                        "name": "item_id",
                                        "orig": "sku_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "5e8518516e147040726cc415"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "collection_id",
                                    "item_id"
                                ]
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        "$.main.kit.entity.collection",
                        "$.main.kit.entity.item"
                    ]
                ]
            }
        },
        "item": {
            "fields": [
                {
                    "name": "cmsLocaleId",
                    "title": "Cms Locale Id",
                    "type": "`$STRING`",
                    "short": "Identifier for the locale of the CMS item"
                },
                {
                    "name": "createdOn",
                    "title": "Created On",
                    "type": "`$STRING`",
                    "op": {
                        "list": {
                            "req": true,
                            "type": "`$STRING`"
                        }
                    },
                    "short": "The date the item was created",
                    "readOnly": true,
                    "format": "date-string"
                },
                {
                    "name": "fieldData",
                    "title": "Field Data",
                    "type": "`$OBJECT`",
                    "op": {
                        "list": {
                            "req": true,
                            "type": "`$OBJECT`"
                        }
                    }
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`",
                    "op": {
                        "list": {
                            "req": true,
                            "type": "`$STRING`"
                        }
                    },
                    "short": "Unique identifier for the Item",
                    "readOnly": true
                },
                {
                    "name": "isArchived",
                    "title": "Is Archived",
                    "type": "`$BOOLEAN`",
                    "short": "Boolean determining if the Item is set to archived"
                },
                {
                    "name": "isDraft",
                    "title": "Is Draft",
                    "type": "`$BOOLEAN`",
                    "short": "Sets the item's draft state."
                },
                {
                    "name": "items",
                    "title": "Items",
                    "type": "`$ARRAY`"
                },
                {
                    "name": "lastPublished",
                    "title": "Last Published",
                    "type": "`$STRING`",
                    "op": {
                        "list": {
                            "req": true,
                            "type": "`$STRING`"
                        }
                    },
                    "short": "The date the item was last published",
                    "readOnly": true,
                    "format": "date-string"
                },
                {
                    "name": "lastUpdated",
                    "title": "Last Updated",
                    "type": "`$STRING`",
                    "op": {
                        "list": {
                            "req": true,
                            "type": "`$STRING`"
                        }
                    },
                    "short": "The date the item was last updated",
                    "readOnly": true,
                    "format": "date-string"
                },
                {
                    "name": "name",
                    "title": "Name",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Name of the Item"
                },
                {
                    "name": "slug",
                    "title": "Slug",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "URL structure of the Item in your site."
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
                            "parts": [
                                "collections",
                                "{collection_id}",
                                "items"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "collection_id",
                                        "orig": "collection_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63fc8c9a982ac9b8b745"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "skip_invalid_file",
                                        "orig": "skip_invalid_file",
                                        "type": "`$BOOLEAN`",
                                        "kind": "query",
                                        "example": true
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "collection_id",
                                    "skip_invalid_file"
                                ]
                            }
                        },
                        {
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
                            "parts": [
                                "collections",
                                "{collection_id}",
                                "items",
                                "bulk"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "collection_id",
                                        "orig": "collection_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63fc8c9a982ac9b8b745"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "skip_invalid_file",
                                        "orig": "skip_invalid_file",
                                        "type": "`$BOOLEAN`",
                                        "kind": "query",
                                        "example": true
                                    }
                                ]
                            },
                            "select": {
                                "$action": "bulk",
                                "exist": [
                                    "collection_id",
                                    "skip_invalid_file"
                                ]
                            }
                        },
                        {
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
                            "parts": [
                                "collections",
                                "{collection_id}",
                                "items",
                                "live"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "collection_id",
                                        "orig": "collection_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63fc8c9a982ac9b8b745"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "skip_invalid_file",
                                        "orig": "skip_invalid_file",
                                        "type": "`$BOOLEAN`",
                                        "kind": "query",
                                        "example": true
                                    }
                                ]
                            },
                            "select": {
                                "$action": "live",
                                "exist": [
                                    "collection_id",
                                    "skip_invalid_file"
                                ]
                            }
                        },
                        {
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
                            "parts": [
                                "collections",
                                "{collection_id}",
                                "items",
                                "publish"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "collection_id",
                                        "orig": "collection_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63fc8c9a982ac9b8b745"
                                    }
                                ]
                            },
                            "select": {
                                "$action": "publish",
                                "exist": [
                                    "collection_id"
                                ]
                            }
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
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
                            "parts": [
                                "collections",
                                "{collection_id}",
                                "items"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "collection_id",
                                        "orig": "collection_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63fc8c9a982ac9b8b745"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "cms_locale_id",
                                        "orig": "cms_locale_id",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "created_on",
                                        "orig": "created_on",
                                        "type": "`$OBJECT`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "filter",
                                        "orig": "filter",
                                        "type": "`$OBJECT`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "last_published",
                                        "orig": "last_published",
                                        "type": "`$OBJECT`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "last_updated",
                                        "orig": "last_updated",
                                        "type": "`$OBJECT`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 100
                                    },
                                    {
                                        "name": "name",
                                        "orig": "name",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 0
                                    },
                                    {
                                        "name": "slug",
                                        "orig": "slug",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "sort",
                                        "orig": "sort",
                                        "type": "`$OBJECT`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "sort_by",
                                        "orig": "sort_by",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "sort_order",
                                        "orig": "sort_order",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "translatable",
                                        "orig": "translatable",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "65427cf400e02b306eaa04a0"
                                    }
                                ]
                            },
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
                            }
                        },
                        {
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
                            "parts": [
                                "collections",
                                "{collection_id}",
                                "items",
                                "live"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "collection_id",
                                        "orig": "collection_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63fc8c9a982ac9b8b745"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "cms_locale_id",
                                        "orig": "cms_locale_id",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "created_on",
                                        "orig": "created_on",
                                        "type": "`$OBJECT`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "filter",
                                        "orig": "filter",
                                        "type": "`$OBJECT`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "last_published",
                                        "orig": "last_published",
                                        "type": "`$OBJECT`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "last_updated",
                                        "orig": "last_updated",
                                        "type": "`$OBJECT`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 100
                                    },
                                    {
                                        "name": "name",
                                        "orig": "name",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 0
                                    },
                                    {
                                        "name": "slug",
                                        "orig": "slug",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "sort",
                                        "orig": "sort",
                                        "type": "`$OBJECT`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "sort_by",
                                        "orig": "sort_by",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "sort_order",
                                        "orig": "sort_order",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "translatable",
                                        "orig": "translatable",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "65427cf400e02b306eaa04a0"
                                    }
                                ]
                            },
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
                            }
                        }
                    ]
                },
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/collections/{collection_id}/items/{item_id}",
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
                            "parts": [
                                "collections",
                                "{collection_id}",
                                "items",
                                "{id}"
                            ],
                            "rename": {
                                "param": {
                                    "item_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.fieldData`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "collection_id",
                                        "orig": "collection_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63fc8c9a982ac9b8b745"
                                    },
                                    {
                                        "name": "id",
                                        "orig": "item_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e64008c9a982ac9b8b754"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "cms_locale_id",
                                        "orig": "cms_locale_id",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "translatable",
                                        "orig": "translatable",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "65427cf400e02b306eaa04a0"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "cms_locale_id",
                                    "collection_id",
                                    "id",
                                    "translatable"
                                ]
                            }
                        },
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/collections/{collection_id}/items/{item_id}/live",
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
                            "parts": [
                                "collections",
                                "{collection_id}",
                                "items",
                                "{id}",
                                "live"
                            ],
                            "rename": {
                                "param": {
                                    "item_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.fieldData`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "collection_id",
                                        "orig": "collection_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63fc8c9a982ac9b8b745"
                                    },
                                    {
                                        "name": "id",
                                        "orig": "item_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e64008c9a982ac9b8b754"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "cms_locale_id",
                                        "orig": "cms_locale_id",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "translatable",
                                        "orig": "translatable",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "65427cf400e02b306eaa04a0"
                                    }
                                ]
                            },
                            "select": {
                                "$action": "live",
                                "exist": [
                                    "cms_locale_id",
                                    "collection_id",
                                    "id",
                                    "translatable"
                                ]
                            }
                        }
                    ]
                },
                "remove": {
                    "input": "data",
                    "name": "remove",
                    "points": [
                        {
                            "kind": "http",
                            "method": "DELETE",
                            "orig": "/collections/{collection_id}/items/{item_id}",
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
                            "parts": [
                                "collections",
                                "{collection_id}",
                                "items",
                                "{id}"
                            ],
                            "rename": {
                                "param": {
                                    "item_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "collection_id",
                                        "orig": "collection_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63fc8c9a982ac9b8b745"
                                    },
                                    {
                                        "name": "id",
                                        "orig": "item_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e64008c9a982ac9b8b754"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "cms_locale_id",
                                        "orig": "cms_locale_id",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "cms_locale_id",
                                    "collection_id",
                                    "id"
                                ]
                            }
                        },
                        {
                            "kind": "http",
                            "method": "DELETE",
                            "orig": "/collections/{collection_id}/items/{item_id}/live",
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
                            "parts": [
                                "collections",
                                "{collection_id}",
                                "items",
                                "{id}",
                                "live"
                            ],
                            "rename": {
                                "param": {
                                    "item_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "collection_id",
                                        "orig": "collection_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63fc8c9a982ac9b8b745"
                                    },
                                    {
                                        "name": "id",
                                        "orig": "item_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e64008c9a982ac9b8b754"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "cms_locale_id",
                                        "orig": "cms_locale_id",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    }
                                ]
                            },
                            "select": {
                                "$action": "live",
                                "exist": [
                                    "cms_locale_id",
                                    "collection_id",
                                    "id"
                                ]
                            }
                        },
                        {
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
                            "parts": [
                                "collections",
                                "{collection_id}",
                                "items"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "collection_id",
                                        "orig": "collection_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63fc8c9a982ac9b8b745"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "collection_id"
                                ]
                            }
                        },
                        {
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
                            "parts": [
                                "collections",
                                "{collection_id}",
                                "items",
                                "live"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "collection_id",
                                        "orig": "collection_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63fc8c9a982ac9b8b745"
                                    }
                                ]
                            },
                            "select": {
                                "$action": "live",
                                "exist": [
                                    "collection_id"
                                ]
                            }
                        }
                    ]
                },
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
                            "kind": "http",
                            "method": "PATCH",
                            "orig": "/collections/{collection_id}/items/{item_id}",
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
                            "parts": [
                                "collections",
                                "{collection_id}",
                                "items",
                                "{id}"
                            ],
                            "rename": {
                                "param": {
                                    "item_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.fieldData`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "collection_id",
                                        "orig": "collection_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63fc8c9a982ac9b8b745"
                                    },
                                    {
                                        "name": "id",
                                        "orig": "item_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e64008c9a982ac9b8b754"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "skip_invalid_file",
                                        "orig": "skip_invalid_file",
                                        "type": "`$BOOLEAN`",
                                        "kind": "query",
                                        "example": true
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "collection_id",
                                    "id",
                                    "skip_invalid_file"
                                ]
                            }
                        },
                        {
                            "kind": "http",
                            "method": "PATCH",
                            "orig": "/collections/{collection_id}/items/{item_id}/live",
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
                            "parts": [
                                "collections",
                                "{collection_id}",
                                "items",
                                "{id}",
                                "live"
                            ],
                            "rename": {
                                "param": {
                                    "item_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.fieldData`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "collection_id",
                                        "orig": "collection_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63fc8c9a982ac9b8b745"
                                    },
                                    {
                                        "name": "id",
                                        "orig": "item_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e64008c9a982ac9b8b754"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "skip_invalid_file",
                                        "orig": "skip_invalid_file",
                                        "type": "`$BOOLEAN`",
                                        "kind": "query",
                                        "example": true
                                    }
                                ]
                            },
                            "select": {
                                "$action": "live",
                                "exist": [
                                    "collection_id",
                                    "id",
                                    "skip_invalid_file"
                                ]
                            }
                        },
                        {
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
                            "parts": [
                                "collections",
                                "{collection_id}",
                                "items"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "collection_id",
                                        "orig": "collection_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63fc8c9a982ac9b8b745"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "skip_invalid_file",
                                        "orig": "skip_invalid_file",
                                        "type": "`$BOOLEAN`",
                                        "kind": "query",
                                        "example": true
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "collection_id",
                                    "skip_invalid_file"
                                ]
                            }
                        },
                        {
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
                            "parts": [
                                "collections",
                                "{collection_id}",
                                "items",
                                "live"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "collection_id",
                                        "orig": "collection_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63fc8c9a982ac9b8b745"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "skip_invalid_file",
                                        "orig": "skip_invalid_file",
                                        "type": "`$BOOLEAN`",
                                        "kind": "query",
                                        "example": true
                                    }
                                ]
                            },
                            "select": {
                                "$action": "live",
                                "exist": [
                                    "collection_id",
                                    "skip_invalid_file"
                                ]
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        "$.main.kit.entity.collection"
                    ]
                ]
            }
        },
        "meta": {
            "fields": [
                {
                    "name": "application",
                    "title": "Application",
                    "type": "`$OBJECT`"
                },
                {
                    "name": "authorization",
                    "title": "Authorization",
                    "type": "`$OBJECT`",
                    "short": "The Authorization object"
                },
                {
                    "name": "email",
                    "title": "Email",
                    "type": "`$STRING`",
                    "short": "The user's email address",
                    "format": "email"
                },
                {
                    "name": "firstName",
                    "title": "First Name",
                    "type": "`$STRING`",
                    "short": "The user's first name"
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`",
                    "short": "The unique ID of the user",
                    "format": "objectid"
                },
                {
                    "name": "lastName",
                    "title": "Last Name",
                    "type": "`$STRING`",
                    "short": "The user's last name"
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
                            "parts": [
                                "token",
                                "authorized_by"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {}
                        },
                        {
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
                            "parts": [
                                "token",
                                "introspect"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {}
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
                    "name": "acceptedOn",
                    "title": "Accepted On",
                    "type": "`$STRING`",
                    "short": "The ISO8601 timestamp that an Order was placed.",
                    "format": "date-time"
                },
                {
                    "name": "allAddresses",
                    "title": "All Addresses",
                    "type": "`$ARRAY`",
                    "short": "All addresses provided by the customer during the ordering flow."
                },
                {
                    "name": "applicationFee",
                    "title": "Application Fee",
                    "type": "`$ANY`",
                    "short": "The application fee assessed by the platform"
                },
                {
                    "name": "billingAddress",
                    "title": "Billing Address",
                    "type": "`$ANY`",
                    "short": "The billing address"
                },
                {
                    "name": "comment",
                    "title": "Comment",
                    "type": "`$STRING`",
                    "short": "A comment string for this Order, which is editable by API user (not used by Webflow)."
                },
                {
                    "name": "customData",
                    "title": "Custom Data",
                    "type": "`$ARRAY`",
                    "short": "An array of additional inputs for custom order data gathering."
                },
                {
                    "name": "customerInfo",
                    "title": "Customer Info",
                    "type": "`$ANY`",
                    "short": "An object with the keys `fullName` and `email`."
                },
                {
                    "name": "customerPaid",
                    "title": "Customer Paid",
                    "type": "`$ANY`",
                    "short": "The total paid by the customer"
                },
                {
                    "name": "disputeLastStatus",
                    "title": "Dispute Last Status",
                    "type": "`$STRING`",
                    "short": "If an order was disputed by the customer, then this key will be set with the [dispute's status](https://stripe.com/docs/api#dispute_object-status)."
                },
                {
                    "name": "disputeUpdatedOn",
                    "title": "Dispute Updated On",
                    "type": "`$STRING`",
                    "short": "If an Order has been disputed by the customer, this key will be set to the ISO8601 timestamp of the last update received.",
                    "format": "date-time"
                },
                {
                    "name": "disputedOn",
                    "title": "Disputed On",
                    "type": "`$STRING`",
                    "short": "When an Order is marked as 'disputed', this field represents the timestamp of the fulfillment in ISO8601 format.",
                    "format": "date-time"
                },
                {
                    "name": "downloadFiles",
                    "title": "Download Files",
                    "type": "`$ARRAY`",
                    "short": "An array of downloadable file objects."
                },
                {
                    "name": "fulfilledOn",
                    "title": "Fulfilled On",
                    "type": "`$STRING`",
                    "short": "When an Order is marked as 'fulfilled', this field represents the timestamp of the fulfillment in ISO8601 format.",
                    "format": "date-time"
                },
                {
                    "name": "hasDownloads",
                    "title": "Has Downloads",
                    "type": "`$BOOLEAN`",
                    "short": "A boolean indicating whether the order contains one or more purchased items that are downloadable."
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`"
                },
                {
                    "name": "isCustomerDeleted",
                    "title": "Is Customer Deleted",
                    "type": "`$BOOLEAN`",
                    "short": "A boolean indicating whether the customer has been deleted from the site."
                },
                {
                    "name": "isShippingRequired",
                    "title": "Is Shipping Required",
                    "type": "`$BOOLEAN`",
                    "short": "A boolean indicating whether the order contains one or more purchased items that require shipping."
                },
                {
                    "name": "metadata",
                    "title": "Metadata",
                    "type": "`$OBJECT`"
                },
                {
                    "name": "netAmount",
                    "title": "Net Amount",
                    "type": "`$ANY`",
                    "short": "The net amount after application fees"
                },
                {
                    "name": "orderComment",
                    "title": "Order Comment",
                    "type": "`$STRING`",
                    "short": "A comment that the customer left when making their Order"
                },
                {
                    "name": "orderId",
                    "title": "Order Id",
                    "type": "`$STRING`",
                    "short": "The order ID.",
                    "readOnly": true
                },
                {
                    "name": "paymentProcessor",
                    "title": "Payment Processor",
                    "type": "`$STRING`",
                    "short": "A string indicating the payment processor used for this order."
                },
                {
                    "name": "paypalDetails",
                    "title": "Paypal Details",
                    "type": "`$OBJECT`"
                },
                {
                    "name": "purchasedItems",
                    "title": "Purchased Items",
                    "type": "`$ARRAY`",
                    "short": "An array of all things that the Customer purchased."
                },
                {
                    "name": "purchasedItemsCount",
                    "title": "Purchased Items Count",
                    "type": "`$NUMBER`",
                    "short": "The sum of all 'count' fields in 'purchasedItems'."
                },
                {
                    "name": "refundedOn",
                    "title": "Refunded On",
                    "type": "`$STRING`",
                    "short": "When an Order is marked as 'refunded', this field represents the timestamp of the fulfillment in ISO8601 format.",
                    "format": "date-time"
                },
                {
                    "name": "shippingAddress",
                    "title": "Shipping Address",
                    "type": "`$ANY`",
                    "short": "The shipping address"
                },
                {
                    "name": "shippingProvider",
                    "title": "Shipping Provider",
                    "type": "`$STRING`",
                    "short": "A string editable by the API user to note the shipping provider used (not used by Webflow)."
                },
                {
                    "name": "shippingTracking",
                    "title": "Shipping Tracking",
                    "type": "`$STRING`",
                    "short": "A string editable by the API user to note the shipping tracking number for the order (not used by Webflow)."
                },
                {
                    "name": "shippingTrackingURL",
                    "title": "Shipping Tracking Url",
                    "type": "`$STRING`",
                    "short": "URL to track order shipment",
                    "format": "uri"
                },
                {
                    "name": "status",
                    "title": "Status",
                    "type": "`$STRING`",
                    "short": "The status of the Order"
                },
                {
                    "name": "stripeCard",
                    "title": "Stripe Card",
                    "type": "`$ANY`",
                    "short": "Details on the card used to fulfill this order, if this order was finalized with Stripe."
                },
                {
                    "name": "stripeDetails",
                    "title": "Stripe Details",
                    "type": "`$ANY`",
                    "short": "An object with various Stripe IDs, useful for linking into the stripe dashboard."
                },
                {
                    "name": "totals",
                    "title": "Totals",
                    "type": "`$ANY`",
                    "short": "An object describing various pricing totals"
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
                            "kind": "http",
                            "method": "POST",
                            "orig": "/sites/{site_id}/orders/{order_id}/fulfill",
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "orders",
                                "{id}",
                                "fulfill"
                            ],
                            "rename": {
                                "param": {
                                    "order_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "order_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "5e8518516e147040726cc415"
                                    },
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "$action": "fulfill",
                                "exist": [
                                    "id",
                                    "site_id"
                                ]
                            }
                        },
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/sites/{site_id}/orders/{order_id}/refund",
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "orders",
                                "{id}",
                                "refund"
                            ],
                            "rename": {
                                "param": {
                                    "order_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "order_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "5e8518516e147040726cc415"
                                    },
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "$action": "refund",
                                "exist": [
                                    "id",
                                    "site_id"
                                ]
                            }
                        },
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/sites/{site_id}/orders/{order_id}/unfulfill",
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "orders",
                                "{id}",
                                "unfulfill"
                            ],
                            "rename": {
                                "param": {
                                    "order_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "order_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "5e8518516e147040726cc415"
                                    },
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "$action": "unfulfill",
                                "exist": [
                                    "id",
                                    "site_id"
                                ]
                            }
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "orders"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 100
                                    },
                                    {
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 0
                                    },
                                    {
                                        "name": "status",
                                        "orig": "status",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "limit",
                                    "offset",
                                    "site_id",
                                    "status"
                                ]
                            }
                        }
                    ]
                },
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/orders/{order_id}",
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "orders",
                                "{id}"
                            ],
                            "rename": {
                                "param": {
                                    "order_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "order_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "5e8518516e147040726cc415"
                                    },
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "id",
                                    "site_id"
                                ]
                            }
                        }
                    ]
                },
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
                            "kind": "http",
                            "method": "PATCH",
                            "orig": "/sites/{site_id}/orders/{order_id}",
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "orders",
                                "{id}"
                            ],
                            "rename": {
                                "param": {
                                    "order_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "order_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "5e8518516e147040726cc415"
                                    },
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "id",
                                    "site_id"
                                ]
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        "$.main.kit.entity.site"
                    ]
                ]
            }
        },
        "page": {
            "fields": [
                {
                    "name": "archived",
                    "title": "Archived",
                    "type": "`$BOOLEAN`",
                    "short": "Whether the Page has been archived",
                    "readOnly": true
                },
                {
                    "name": "branchId",
                    "title": "Branch Id",
                    "type": "`$STRING`",
                    "short": "If the Page is a Branch of another Page, this is the ID of the Branch",
                    "format": "objectid"
                },
                {
                    "name": "canBranch",
                    "title": "Can Branch",
                    "type": "`$BOOLEAN`",
                    "short": "Indicates whether the Page supports [Page Branching](https://university.webflow.com/lesson/page-branching).",
                    "readOnly": true
                },
                {
                    "name": "collectionId",
                    "title": "Collection Id",
                    "type": "`$STRING`",
                    "short": "Unique identifier for a linked Collection, value will be null if the Page is not part of a Collection.",
                    "readOnly": true,
                    "format": "objectid"
                },
                {
                    "name": "createdOn",
                    "title": "Created On",
                    "type": "`$STRING`",
                    "short": "The date the Page was created",
                    "readOnly": true,
                    "format": "date-time"
                },
                {
                    "name": "draft",
                    "title": "Draft",
                    "type": "`$BOOLEAN`",
                    "short": "Whether the Page is a draft",
                    "readOnly": true
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Unique identifier for the Page",
                    "format": "objectid"
                },
                {
                    "name": "isBranch",
                    "title": "Is Branch",
                    "type": "`$BOOLEAN`",
                    "short": "Indicates whether the Page is a Branch of another Page [Page Branching](https://university.webflow.com/lesson/page-branching)",
                    "readOnly": true
                },
                {
                    "name": "lastUpdated",
                    "title": "Last Updated",
                    "type": "`$STRING`",
                    "short": "The date the Page was most recently updated",
                    "readOnly": true,
                    "format": "date-time"
                },
                {
                    "name": "localeId",
                    "title": "Locale Id",
                    "type": "`$STRING`",
                    "short": "Unique ID of the page locale",
                    "readOnly": true,
                    "format": "objectid"
                },
                {
                    "name": "openGraph",
                    "title": "Open Graph",
                    "type": "`$OBJECT`",
                    "short": "Open Graph fields for the Page"
                },
                {
                    "name": "parentId",
                    "title": "Parent Id",
                    "type": "`$STRING`",
                    "short": "Identifier of the parent folder",
                    "readOnly": true,
                    "format": "objectid"
                },
                {
                    "name": "publishedPath",
                    "title": "Published Path",
                    "type": "`$STRING`",
                    "short": "Relative path of the published page URL",
                    "readOnly": true
                },
                {
                    "name": "seo",
                    "title": "Seo",
                    "type": "`$OBJECT`",
                    "short": "SEO-related fields for the Page"
                },
                {
                    "name": "siteId",
                    "title": "Site Id",
                    "type": "`$STRING`",
                    "short": "Unique identifier for the Site",
                    "readOnly": true,
                    "format": "objectid"
                },
                {
                    "name": "slug",
                    "title": "Slug",
                    "type": "`$STRING`",
                    "short": "slug of the Page (derived from title)"
                },
                {
                    "name": "title",
                    "title": "Title",
                    "type": "`$STRING`",
                    "short": "Title of the Page"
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
                            "kind": "http",
                            "method": "POST",
                            "orig": "/pages/{page_id}/dom",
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
                            "parts": [
                                "pages",
                                "{id}",
                                "dom"
                            ],
                            "rename": {
                                "param": {
                                    "page_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "page_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "63c720f9347c2139b248e552"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "locale_id",
                                        "orig": "locale_id",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "reqd": true
                                    }
                                ]
                            },
                            "select": {
                                "$action": "dom",
                                "exist": [
                                    "id",
                                    "locale_id"
                                ]
                            }
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/pages/{page_id}/dom",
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
                            "parts": [
                                "pages",
                                "{id}",
                                "dom"
                            ],
                            "rename": {
                                "param": {
                                    "page_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "page_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "63c720f9347c2139b248e552"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 100
                                    },
                                    {
                                        "name": "locale_id",
                                        "orig": "locale_id",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "65427cf400e02b306eaa04a0"
                                    },
                                    {
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 0
                                    },
                                    {
                                        "name": "translatable",
                                        "orig": "translatable",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "65427cf400e02b306eaa04a0"
                                    }
                                ]
                            },
                            "select": {
                                "$action": "dom",
                                "exist": [
                                    "id",
                                    "limit",
                                    "locale_id",
                                    "offset",
                                    "translatable"
                                ]
                            }
                        },
                        {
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "pages"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 100
                                    },
                                    {
                                        "name": "locale_id",
                                        "orig": "locale_id",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "65427cf400e02b306eaa04a0"
                                    },
                                    {
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 0
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "limit",
                                    "locale_id",
                                    "offset",
                                    "site_id"
                                ]
                            }
                        }
                    ]
                },
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/pages/{page_id}",
                            "segments": [
                                {
                                    "lit": "pages"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "parts": [
                                "pages",
                                "{id}"
                            ],
                            "rename": {
                                "param": {
                                    "page_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "page_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "63c720f9347c2139b248e552"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "locale_id",
                                        "orig": "locale_id",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "65427cf400e02b306eaa04a0"
                                    },
                                    {
                                        "name": "translatable",
                                        "orig": "translatable",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "65427cf400e02b306eaa04a0"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "id",
                                    "locale_id",
                                    "translatable"
                                ]
                            }
                        }
                    ]
                },
                "remove": {
                    "input": "data",
                    "name": "remove",
                    "points": [
                        {
                            "kind": "http",
                            "method": "DELETE",
                            "orig": "/pages/{page_id}/custom_code",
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
                            "parts": [
                                "pages",
                                "{id}",
                                "custom_code"
                            ],
                            "rename": {
                                "param": {
                                    "page_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "page_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "63c720f9347c2139b248e552"
                                    }
                                ]
                            },
                            "select": {
                                "$action": "custom_code",
                                "exist": [
                                    "id"
                                ]
                            }
                        }
                    ]
                },
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
                            "kind": "http",
                            "method": "PUT",
                            "orig": "/pages/{page_id}",
                            "segments": [
                                {
                                    "lit": "pages"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "parts": [
                                "pages",
                                "{id}"
                            ],
                            "rename": {
                                "param": {
                                    "page_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "page_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "63c720f9347c2139b248e552"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "locale_id",
                                        "orig": "locale_id",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "65427cf400e02b306eaa04a0"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "id",
                                    "locale_id"
                                ]
                            }
                        },
                        {
                            "kind": "http",
                            "method": "PUT",
                            "orig": "/pages/{page_id}/custom_code",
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
                            "parts": [
                                "pages",
                                "{id}",
                                "custom_code"
                            ],
                            "rename": {
                                "param": {
                                    "page_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "page_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "63c720f9347c2139b248e552"
                                    }
                                ]
                            },
                            "select": {
                                "$action": "custom_code",
                                "exist": [
                                    "id"
                                ]
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        "$.main.kit.entity.site"
                    ]
                ]
            }
        },
        "product": {
            "fields": [
                {
                    "name": "category",
                    "title": "Category",
                    "type": "`$ARRAY`",
                    "short": "The category your product belongs to."
                },
                {
                    "name": "defaultsku",
                    "title": "Defaultsku",
                    "type": "`$STRING`",
                    "short": "The default SKU associated with this product.",
                    "format": "objectid"
                },
                {
                    "name": "description",
                    "title": "Description",
                    "type": "`$STRING`",
                    "short": "A description of your product"
                },
                {
                    "name": "ecproducttype",
                    "title": "Ecproducttype",
                    "type": "`$STRING`",
                    "short": "<a href=\"https://university.webflow.com/lesson/add-and-manage-products-and-categories?topics=ecommerce#how-to-understand-product-types\">Product types.</a> Enums reflect the following values in order: Physical, Digital, Service, Advanced\""
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`"
                },
                {
                    "name": "name",
                    "title": "Name",
                    "type": "`$STRING`",
                    "short": "Name of the Product"
                },
                {
                    "name": "product",
                    "title": "Product",
                    "type": "`$OBJECT`",
                    "op": {
                        "create": {
                            "req": true,
                            "type": "`$OBJECT`"
                        }
                    },
                    "short": "The Product object"
                },
                {
                    "name": "publishStatus",
                    "title": "Publish Status",
                    "type": "`$STRING`",
                    "short": "Indicate whether your Product should be set as \"staging\" or \"live\""
                },
                {
                    "name": "shippable",
                    "title": "Shippable",
                    "type": "`$BOOLEAN`",
                    "short": "Boolean determining if the Product is shippable"
                },
                {
                    "name": "sku",
                    "title": "Sku",
                    "type": "`$OBJECT`",
                    "req": true,
                    "op": {
                        "update": {
                            "type": "`$OBJECT`"
                        }
                    },
                    "short": "The SKU object"
                },
                {
                    "name": "skuproperties",
                    "title": "Skuproperties",
                    "type": "`$ARRAY`",
                    "short": "Variant types to include in SKUs"
                },
                {
                    "name": "skus",
                    "title": "Skus",
                    "type": "`$ARRAY`",
                    "short": "A list of SKU Objects"
                },
                {
                    "name": "slug",
                    "title": "Slug",
                    "type": "`$STRING`",
                    "short": "URL structure of the Product in your site."
                },
                {
                    "name": "taxcategory",
                    "title": "Taxcategory",
                    "type": "`$STRING`",
                    "short": "Product tax class"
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "products"
                            ],
                            "rename": {},
                            "transform": {
                                "req": {
                                    "product": "`reqdata`"
                                },
                                "res": "`body.product`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "site_id"
                                ]
                            }
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "products"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 100
                                    },
                                    {
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 0
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "limit",
                                    "offset",
                                    "site_id"
                                ]
                            }
                        }
                    ]
                },
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/products/{product_id}",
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "products",
                                "{id}"
                            ],
                            "rename": {
                                "param": {
                                    "product_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.product`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "product_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63fc8c9a982ac9b8b745"
                                    },
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "id",
                                    "site_id"
                                ]
                            }
                        }
                    ]
                },
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
                            "kind": "http",
                            "method": "PATCH",
                            "orig": "/sites/{site_id}/products/{product_id}",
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "products",
                                "{id}"
                            ],
                            "rename": {
                                "param": {
                                    "product_id": "id"
                                }
                            },
                            "transform": {
                                "req": {
                                    "product": "`reqdata`"
                                },
                                "res": "`body.fieldData`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "product_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63fc8c9a982ac9b8b745"
                                    },
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "id",
                                    "site_id"
                                ]
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        "$.main.kit.entity.site"
                    ]
                ]
            }
        },
        "products__skus": {
            "fields": [
                {
                    "name": "compareatprice",
                    "title": "Compareatprice",
                    "type": "`$OBJECT`",
                    "short": "comparison price of SKU"
                },
                {
                    "name": "ecskubillingmethod",
                    "title": "Ecskubillingmethod",
                    "type": "`$STRING`",
                    "short": "[Billing method](https://help.webflow.com/hc/en-us/articles/33961432087955-Add-and-manage-products-and-categories#billing-methods)for the SKU"
                },
                {
                    "name": "ecskusubscriptionplan",
                    "title": "Ecskusubscriptionplan",
                    "type": "`$OBJECT`",
                    "short": "[Subscription plan](https://help.webflow.com/hc/en-us/articles/33961432087955-Add-and-manage-products-and-categories#subscription) for the SKU"
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`"
                },
                {
                    "name": "mainimage",
                    "title": "Mainimage",
                    "type": "`$STRING`",
                    "short": "The URL for the main image of the SKU"
                },
                {
                    "name": "name",
                    "title": "Name",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Name of the Product"
                },
                {
                    "name": "price",
                    "title": "Price",
                    "type": "`$OBJECT`",
                    "req": true,
                    "short": "price of SKU"
                },
                {
                    "name": "publishStatus",
                    "title": "Publish Status",
                    "type": "`$STRING`",
                    "short": "Indicate whether your Product should be set as \"staging\" or \"live\""
                },
                {
                    "name": "sku",
                    "title": "Sku",
                    "type": "`$STRING`",
                    "op": {
                        "update": {
                            "req": true,
                            "type": "`$OBJECT`"
                        }
                    },
                    "short": "A unique identifier for the SKU"
                },
                {
                    "name": "skuproperties",
                    "title": "Skuproperties",
                    "type": "`$ARRAY`",
                    "short": "The properties of the SKU"
                },
                {
                    "name": "skus",
                    "title": "Skus",
                    "type": "`$ARRAY`",
                    "req": true,
                    "short": "An array of the SKU data your are adding"
                },
                {
                    "name": "skuvalues",
                    "title": "Skuvalues",
                    "type": "`$OBJECT`",
                    "short": "A mapping between SKU properties and their values, represented as key-value pairs."
                },
                {
                    "name": "slug",
                    "title": "Slug",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "URL structure of the Product in your site."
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "products",
                                "{product_id}",
                                "skus"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "product_id",
                                        "orig": "product_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63fc8c9a982ac9b8b745"
                                    },
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "product_id",
                                    "site_id"
                                ]
                            }
                        }
                    ]
                },
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
                            "kind": "http",
                            "method": "PATCH",
                            "orig": "/sites/{site_id}/products/{product_id}/skus/{sku_id}",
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "products",
                                "{product_id}",
                                "skus",
                                "{id}"
                            ],
                            "rename": {
                                "param": {
                                    "sku_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.fieldData`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "sku_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "5e8518516e147040726cc415"
                                    },
                                    {
                                        "name": "product_id",
                                        "orig": "product_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63fc8c9a982ac9b8b745"
                                    },
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "id",
                                    "product_id",
                                    "site_id"
                                ]
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        "$.main.kit.entity.site",
                        "$.main.kit.entity.product"
                    ]
                ]
            }
        },
        "setting": {
            "fields": [
                {
                    "name": "createdOn",
                    "title": "Created On",
                    "type": "`$STRING`",
                    "short": "Date that the Site was created on",
                    "readOnly": true,
                    "format": "date-time"
                },
                {
                    "name": "defaultCurrency",
                    "title": "Default Currency",
                    "type": "`$STRING`",
                    "short": "The three-letter ISO currency code for the Site"
                },
                {
                    "name": "siteId",
                    "title": "Site Id",
                    "type": "`$STRING`",
                    "short": "The identifier of the Site",
                    "readOnly": true,
                    "format": "objectid"
                }
            ],
            "name": "setting",
            "op": {
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "ecommerce",
                                "settings"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "site_id"
                                ]
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        "$.main.kit.entity.site"
                    ]
                ]
            }
        },
        "site": {
            "fields": [
                {
                    "name": "createdOn",
                    "title": "Created On",
                    "type": "`$STRING`",
                    "short": "Date the Site was created",
                    "format": "date-time"
                },
                {
                    "name": "customDomains",
                    "title": "Custom Domains",
                    "type": "`$ARRAY`"
                },
                {
                    "name": "dataCollectionEnabled",
                    "title": "Data Collection Enabled",
                    "type": "`$BOOLEAN`",
                    "short": "Indicates if data collection is enabled for the site."
                },
                {
                    "name": "dataCollectionType",
                    "title": "Data Collection Type",
                    "type": "`$STRING`",
                    "short": "The type of data collection enabled for the site."
                },
                {
                    "name": "displayName",
                    "title": "Display Name",
                    "type": "`$STRING`",
                    "short": "Name given to Site"
                },
                {
                    "name": "fromUrl",
                    "title": "From Url",
                    "type": "`$STRING`",
                    "short": "The source URL path that will be redirected."
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`",
                    "req": true,
                    "op": {
                        "update": {
                            "type": "`$STRING`"
                        }
                    },
                    "short": "Unique identifier for the Site",
                    "readOnly": true,
                    "format": "objectid"
                },
                {
                    "name": "lastPublished",
                    "title": "Last Published",
                    "type": "`$STRING`",
                    "short": "Date the Site was last published",
                    "format": "date-time"
                },
                {
                    "name": "lastUpdated",
                    "title": "Last Updated",
                    "type": "`$STRING`",
                    "short": "Date the Site was last updated",
                    "format": "date-time"
                },
                {
                    "name": "locales",
                    "title": "Locales",
                    "type": "`$OBJECT`"
                },
                {
                    "name": "name",
                    "title": "Name",
                    "type": "`$STRING`",
                    "req": true,
                    "op": {
                        "update": {
                            "type": "`$STRING`"
                        }
                    },
                    "short": "The name of the site"
                },
                {
                    "name": "parentFolderId",
                    "title": "Parent Folder Id",
                    "type": "`$STRING`",
                    "short": "The ID of the parent folder the Site exists in",
                    "format": "objectid"
                },
                {
                    "name": "previewUrl",
                    "title": "Preview Url",
                    "type": "`$STRING`",
                    "short": "URL of a generated image for the given Site",
                    "format": "uri"
                },
                {
                    "name": "shortName",
                    "title": "Short Name",
                    "type": "`$STRING`",
                    "short": "Slugified version of name"
                },
                {
                    "name": "templateName",
                    "title": "Template Name",
                    "type": "`$STRING`",
                    "short": "The workspace or marketplace template to use"
                },
                {
                    "name": "timeZone",
                    "title": "Time Zone",
                    "type": "`$STRING`",
                    "short": "Site timezone set under Site Settings"
                },
                {
                    "name": "toUrl",
                    "title": "To Url",
                    "type": "`$STRING`",
                    "short": "The target URL path where the user or client will be redirected."
                },
                {
                    "name": "workspaceId",
                    "title": "Workspace Id",
                    "type": "`$STRING`",
                    "short": "Unique identifier for the Workspace",
                    "format": "objectid"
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
                            "kind": "http",
                            "method": "POST",
                            "orig": "/sites/{site_id}/publish",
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
                            "parts": [
                                "sites",
                                "{id}",
                                "publish"
                            ],
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "$action": "publish",
                                "exist": [
                                    "id"
                                ]
                            }
                        },
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/sites/{site_id}/redirects",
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
                            "parts": [
                                "sites",
                                "{id}",
                                "redirects"
                            ],
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "$action": "redirect",
                                "exist": [
                                    "id"
                                ]
                            }
                        },
                        {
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
                            "parts": [
                                "workspaces",
                                "{workspace_id}",
                                "sites"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "workspace_id",
                                        "orig": "workspace_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "workspace_id"
                                ]
                            }
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/custom_domains",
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
                            "parts": [
                                "sites",
                                "{id}",
                                "custom_domains"
                            ],
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.customDomains`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "$action": "custom_domain",
                                "exist": [
                                    "id"
                                ]
                            }
                        },
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/integrations/google_tags",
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
                            "parts": [
                                "sites",
                                "{id}",
                                "integrations",
                                "google_tags"
                            ],
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.googleTagIds`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "$action": "integration_google_tag",
                                "exist": [
                                    "id"
                                ]
                            }
                        },
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/redirects",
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
                            "parts": [
                                "sites",
                                "{id}",
                                "redirects"
                            ],
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "$action": "redirect",
                                "exist": [
                                    "id"
                                ]
                            }
                        },
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/robots_txt",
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
                            "parts": [
                                "sites",
                                "{id}",
                                "robots_txt"
                            ],
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.rules`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "$action": "robots_txt",
                                "exist": [
                                    "id"
                                ]
                            }
                        },
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites",
                            "segments": [
                                {
                                    "lit": "sites"
                                }
                            ],
                            "parts": [
                                "sites"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.sites`"
                            },
                            "args": {},
                            "select": {}
                        }
                    ]
                },
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "parts": [
                                "sites",
                                "{id}"
                            ],
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "id"
                                ]
                            }
                        },
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/plan",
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
                            "parts": [
                                "sites",
                                "{id}",
                                "plan"
                            ],
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "$action": "plan",
                                "exist": [
                                    "id"
                                ]
                            }
                        }
                    ]
                },
                "remove": {
                    "input": "data",
                    "name": "remove",
                    "points": [
                        {
                            "kind": "http",
                            "method": "DELETE",
                            "orig": "/sites/{site_id}/redirects/{redirect_id}",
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
                            "parts": [
                                "sites",
                                "{id}",
                                "redirects",
                                "{redirect_id}"
                            ],
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    },
                                    {
                                        "name": "redirect_id",
                                        "orig": "redirect_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "66c4cb9a20cac35ed19500e6"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "id",
                                    "redirect_id"
                                ]
                            }
                        },
                        {
                            "kind": "http",
                            "method": "DELETE",
                            "orig": "/sites/{site_id}/integrations/google_tags/{tag_id}",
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
                            "parts": [
                                "sites",
                                "{id}",
                                "integrations",
                                "google_tags",
                                "{tag_id}"
                            ],
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    },
                                    {
                                        "name": "tag_id",
                                        "orig": "tag_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "G-XXXXXXXXXX"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "id",
                                    "tag_id"
                                ]
                            }
                        },
                        {
                            "kind": "http",
                            "method": "DELETE",
                            "orig": "/sites/{site_id}",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "parts": [
                                "sites",
                                "{id}"
                            ],
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "id"
                                ]
                            }
                        },
                        {
                            "kind": "http",
                            "method": "DELETE",
                            "orig": "/sites/{site_id}/integrations/google_tags",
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
                            "parts": [
                                "sites",
                                "{id}",
                                "integrations",
                                "google_tags"
                            ],
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "$action": "integration_google_tag",
                                "exist": [
                                    "id"
                                ]
                            }
                        },
                        {
                            "kind": "http",
                            "method": "DELETE",
                            "orig": "/sites/{site_id}/robots_txt",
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
                            "parts": [
                                "sites",
                                "{id}",
                                "robots_txt"
                            ],
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "$action": "robots_txt",
                                "exist": [
                                    "id"
                                ]
                            }
                        },
                        {
                            "kind": "http",
                            "method": "DELETE",
                            "orig": "/sites/{site_id}/well_known",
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
                            "parts": [
                                "sites",
                                "{id}",
                                "well_known"
                            ],
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "$action": "well_known",
                                "exist": [
                                    "id"
                                ]
                            }
                        }
                    ]
                },
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
                            "kind": "http",
                            "method": "PATCH",
                            "orig": "/sites/{site_id}/redirects/{redirect_id}",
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
                            "parts": [
                                "sites",
                                "{id}",
                                "redirects",
                                "{redirect_id}"
                            ],
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    },
                                    {
                                        "name": "redirect_id",
                                        "orig": "redirect_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "66c4cb9a20cac35ed19500e6"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "id",
                                    "redirect_id"
                                ]
                            }
                        },
                        {
                            "kind": "http",
                            "method": "PATCH",
                            "orig": "/sites/{site_id}",
                            "segments": [
                                {
                                    "lit": "sites"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "parts": [
                                "sites",
                                "{id}"
                            ],
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "id"
                                ]
                            }
                        },
                        {
                            "kind": "http",
                            "method": "PATCH",
                            "orig": "/sites/{site_id}/integrations/google_tags",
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
                            "parts": [
                                "sites",
                                "{id}",
                                "integrations",
                                "google_tags"
                            ],
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "$action": "integration_google_tag",
                                "exist": [
                                    "id"
                                ]
                            }
                        },
                        {
                            "kind": "http",
                            "method": "PATCH",
                            "orig": "/sites/{site_id}/robots_txt",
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
                            "parts": [
                                "sites",
                                "{id}",
                                "robots_txt"
                            ],
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "$action": "robots_txt",
                                "exist": [
                                    "id"
                                ]
                            }
                        },
                        {
                            "kind": "http",
                            "method": "PUT",
                            "orig": "/sites/{site_id}/robots_txt",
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
                            "parts": [
                                "sites",
                                "{id}",
                                "robots_txt"
                            ],
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "$action": "robots_txt",
                                "exist": [
                                    "id"
                                ]
                            }
                        },
                        {
                            "kind": "http",
                            "method": "PUT",
                            "orig": "/sites/{site_id}/well_known",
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
                            "parts": [
                                "sites",
                                "{id}",
                                "well_known"
                            ],
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "$action": "well_known",
                                "exist": [
                                    "id"
                                ]
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "site_activity": {
            "fields": [
                {
                    "name": "id",
                    "title": "Id",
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
                            "kind": "http",
                            "method": "GET",
                            "orig": "/sites/{site_id}/activity_logs",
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
                            "parts": [
                                "sites",
                                "{id}",
                                "activity_logs"
                            ],
                            "rename": {
                                "param": {
                                    "site_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 100
                                    },
                                    {
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 0
                                    }
                                ]
                            },
                            "select": {
                                "$action": "activity_logs",
                                "exist": [
                                    "id",
                                    "limit",
                                    "offset"
                                ]
                            }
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
                    "name": "createdOn",
                    "title": "Created On",
                    "type": "`$STRING`",
                    "short": "Date the Webhook registration was created",
                    "readOnly": true,
                    "format": "date-time"
                },
                {
                    "name": "filter",
                    "title": "Filter",
                    "type": "`$OBJECT`",
                    "short": "Only supported for the `form_submission` trigger type."
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`",
                    "short": "Unique identifier for the Webhook registration",
                    "readOnly": true,
                    "format": "objectid"
                },
                {
                    "name": "lastTriggered",
                    "title": "Last Triggered",
                    "type": "`$STRING`",
                    "short": "Date the Webhook instance was last triggered",
                    "readOnly": true,
                    "format": "date-time"
                },
                {
                    "name": "name",
                    "title": "Name",
                    "type": "`$STRING`",
                    "short": "The name of the form you'd like to recieve notifications for."
                },
                {
                    "name": "siteId",
                    "title": "Site Id",
                    "type": "`$STRING`",
                    "short": "Unique identifier for the Site the Webhook is registered in",
                    "readOnly": true,
                    "format": "objectid"
                },
                {
                    "name": "triggerType",
                    "title": "Trigger Type",
                    "type": "`$STRING`",
                    "short": "The type of event that triggered the request."
                },
                {
                    "name": "url",
                    "title": "Url",
                    "type": "`$STRING`",
                    "short": "URL to send the Webhook payload to"
                },
                {
                    "name": "workspaceId",
                    "title": "Workspace Id",
                    "type": "`$STRING`",
                    "short": "Unique identifier for the Workspace the Webhook is registered in",
                    "readOnly": true,
                    "format": "objectid"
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "webhooks"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.filter`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "site_id"
                                ]
                            }
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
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
                            "parts": [
                                "sites",
                                "{site_id}",
                                "webhooks"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "site_id",
                                        "orig": "site_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e63e98c9a982ac9b8b741"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "site_id"
                                ]
                            }
                        }
                    ]
                },
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/webhooks/{webhook_id}",
                            "segments": [
                                {
                                    "lit": "webhooks"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "parts": [
                                "webhooks",
                                "{id}"
                            ],
                            "rename": {
                                "param": {
                                    "webhook_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.filter`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "webhook_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e64008c9a982ac9b8b754"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "id"
                                ]
                            }
                        }
                    ]
                },
                "remove": {
                    "input": "data",
                    "name": "remove",
                    "points": [
                        {
                            "kind": "http",
                            "method": "DELETE",
                            "orig": "/webhooks/{webhook_id}",
                            "segments": [
                                {
                                    "lit": "webhooks"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "parts": [
                                "webhooks",
                                "{id}"
                            ],
                            "rename": {
                                "param": {
                                    "webhook_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "webhook_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "580e64008c9a982ac9b8b754"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "id"
                                ]
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        "$.main.kit.entity.site"
                    ]
                ]
            }
        },
        "workspce_audit_log": {
            "fields": [
                {
                    "name": "actor",
                    "title": "Actor",
                    "type": "`$OBJECT`"
                },
                {
                    "name": "timestamp",
                    "title": "Timestamp",
                    "type": "`$STRING`",
                    "format": "date-time"
                },
                {
                    "name": "workspace",
                    "title": "Workspace",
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
                            "parts": [
                                "workspaces",
                                "{workspace_id_or_slug}",
                                "audit_logs"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "workspace_id_or_slug",
                                        "orig": "workspace_id_or_slug",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "hitchhikers-workspace"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "event_type",
                                        "orig": "event_type",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "user_access"
                                    },
                                    {
                                        "name": "from",
                                        "orig": "from",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "2025-06-22T16:00:31Z"
                                    },
                                    {
                                        "name": "limit",
                                        "orig": "limit",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 100
                                    },
                                    {
                                        "name": "offset",
                                        "orig": "offset",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 0
                                    },
                                    {
                                        "name": "sort_order",
                                        "orig": "sort_order",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "to",
                                        "orig": "to",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "2025-07-22T16:00:31Z"
                                    }
                                ]
                            },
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
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        }
    };
}
const config = new Config();
exports.config = config;
//# sourceMappingURL=Config.js.map