package core

import (
	"sync"
)

// MakeConfig builds a fresh, fully materialised config map. Every call
// rebuilds the whole structure, so prefer SharedConfig unless you need a
// private copy you intend to mutate.
func MakeConfig() map[string]any {
	return map[string]any{
		"main": map[string]any{
			"name": "Webflow",
			"slug": "webflow",
			"version": "0.0.1",
			"target": "go",
		},
		"feature": map[string]any{
			"debug": map[string]any{
				"options": map[string]any{
					"active": false,
					"max": 100,
					"redact": []any{
						"authorization",
						"cookie",
						"set-cookie",
						"api-key",
						"apikey",
						"x-api-key",
						"idempotency-key",
					},
				},
				"optspec": map[string]any{
					"now": "`$FUNCTION`",
					"onEntry": "`$FUNCTION`",
				},
				"strict": false,
				"transport": "none",
			},
			"idempotency": map[string]any{
				"options": map[string]any{
					"active": false,
					"header": "Idempotency-Key",
					"methods": []any{
						"POST",
						"PUT",
						"PATCH",
						"DELETE",
					},
					"ops": []any{
						"create",
						"update",
						"remove",
					},
				},
				"optspec": map[string]any{
					"keygen": "`$FUNCTION`",
				},
				"strict": false,
				"transport": "none",
			},
			"metrics": map[string]any{
				"options": map[string]any{
					"active": false,
				},
				"optspec": map[string]any{
					"now": "`$FUNCTION`",
				},
				"strict": false,
				"transport": "none",
			},
			"paging": map[string]any{
				"options": map[string]any{
					"active": false,
					"afterVar": "after",
					"cursorParam": "cursor",
					"firstVar": "first",
					"limitParam": "limit",
					"pageParam": "page",
					"startPage": 1,
				},
				"optspec": map[string]any{
					"limit": "`$NUMBER`",
					"ops": "`$LIST`",
				},
				"strict": false,
				"transport": "none",
			},
			"ratelimit": map[string]any{
				"options": map[string]any{
					"active": false,
					"burst": 5,
					"rate": 5,
				},
				"optspec": map[string]any{
					"now": "`$FUNCTION`",
					"sleep": "`$FUNCTION`",
				},
				"strict": false,
				"transport": "wrap",
			},
			"retry": map[string]any{
				"options": map[string]any{
					"active": false,
					"factor": 2,
					"maxDelay": 2000,
					"minDelay": 50,
					"retries": 2,
					"statuses": []any{
						408,
						425,
						429,
						500,
						502,
						503,
						504,
					},
				},
				"optspec": map[string]any{
					"jitter": "`$BOOLEAN`",
					"sleep": "`$FUNCTION`",
				},
				"strict": false,
				"transport": "wrap",
			},
			"test": map[string]any{
				"options": map[string]any{
					"active": false,
				},
				"optspec": map[string]any{
					"entity": "`$MAP`",
					"net": "`$MAP`",
				},
				"strict": false,
				"transport": "base",
			},
			"timeout": map[string]any{
				"options": map[string]any{
					"active": false,
					"ms": 30000,
				},
				"optspec": map[string]any{
					"clearTimer": "`$FUNCTION`",
					"setTimer": "`$FUNCTION`",
				},
				"strict": false,
				"transport": "wrap",
			},
		},
		"options": map[string]any{
			"base": "https://api.webflow.com/v2",
			"auth": map[string]any{
				"prefix": "Bearer",
			},
			"headers": map[string]any{
				"content-type": "application/json",
			},
			"entity": map[string]any{
				"analyze": map[string]any{},
				"asset": map[string]any{},
				"asset_folder": map[string]any{},
				"collection": map[string]any{},
				"comment": map[string]any{},
				"component": map[string]any{},
				"custom_code": map[string]any{},
				"custom_font": map[string]any{},
				"form": map[string]any{},
				"inventory": map[string]any{},
				"item": map[string]any{},
				"meta": map[string]any{},
				"order": map[string]any{},
				"page": map[string]any{},
				"product": map[string]any{},
				"products__skus": map[string]any{},
				"setting": map[string]any{},
				"site": map[string]any{},
				"site_activity": map[string]any{},
				"webhook": map[string]any{},
				"workspce_audit_log": map[string]any{},
			},
		},
		"entity": map[string]any{
			"analyze": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "attributeKey",
						"title": "Attribute Key",
						"type": "`$STRING`",
						"req": true,
						"short": "Identifier for the dimension value.",
					},
					map[string]any{
						"name": "averageSeconds",
						"title": "Average Seconds",
						"type": "`$NUMBER`",
						"req": true,
						"short": "Average time on page for this bucket, in seconds, in units of the request's `metricScope`.",
					},
					map[string]any{
						"name": "cmsContext",
						"title": "Cms Context",
						"type": "`$ARRAY`",
						"short": "CMS collection-list rendering context for the event.",
					},
					map[string]any{
						"name": "collectionId",
						"title": "Collection Id",
						"type": "`$STRING`",
						"short": "Identifier of the CMS collection this page belongs to.",
					},
					map[string]any{
						"name": "componentContext",
						"title": "Component Context",
						"type": "`$ARRAY`",
						"short": "Component rendering context for the event.",
					},
					map[string]any{
						"name": "count",
						"title": "Count",
						"type": "`$INTEGER`",
						"req": true,
						"short": "Non-negative count for this dimension value, in units of the request's `metricScope`.",
					},
					map[string]any{
						"name": "eventId",
						"title": "Event Id",
						"type": "`$STRING`",
						"req": true,
						"short": "Opaque identifier of the event.",
					},
					map[string]any{
						"name": "itemSlug",
						"title": "Item Slug",
						"type": "`$STRING`",
						"short": "Slug of the CMS item this row represents.",
					},
					map[string]any{
						"name": "name",
						"title": "Name",
						"type": "`$STRING`",
						"req": true,
						"op": map[string]any{
							"list": map[string]any{
								"type": "`$STRING`",
							},
						},
						"short": "Display label for the dimension value.",
					},
					map[string]any{
						"name": "pageId",
						"title": "Page Id",
						"type": "`$STRING`",
						"req": true,
						"op": map[string]any{
							"list": map[string]any{
								"type": "`$STRING`",
							},
						},
						"short": "Identifier of the Webflow page.",
					},
					map[string]any{
						"name": "pageName",
						"title": "Page Name",
						"type": "`$STRING`",
						"short": "Display name of the associated page.",
					},
					map[string]any{
						"name": "pageviewCount",
						"title": "Pageview Count",
						"type": "`$INTEGER`",
						"req": true,
						"short": "Pageviews recorded for this page during the requested window.",
					},
					map[string]any{
						"name": "sessionCount",
						"title": "Session Count",
						"type": "`$INTEGER`",
						"req": true,
						"short": "Sessions attributed to this page during the requested window.",
					},
					map[string]any{
						"name": "timeseries",
						"title": "Timeseries",
						"type": "`$ARRAY`",
						"short": "Daily pageview timeseries for this page over the requested window.",
					},
					map[string]any{
						"name": "timestamp",
						"title": "Timestamp",
						"type": "`$STRING`",
						"req": true,
						"short": "Start of the daily bucket, in ISO 8601 / RFC 3339 format.",
						"format": "date-time",
					},
					map[string]any{
						"name": "title",
						"title": "Title",
						"type": "`$STRING`",
						"req": true,
						"short": "Display title for the page.",
					},
					map[string]any{
						"name": "userCount",
						"title": "User Count",
						"type": "`$INTEGER`",
						"req": true,
						"short": "Unique users that visited this page during the requested window.",
					},
				},
				"name": "analyze",
				"op": map[string]any{
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/analyze/reports/top_dimensions",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "analyze",
									},
									map[string]any{
										"lit": "reports",
									},
									map[string]any{
										"lit": "top_dimensions",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"analyze",
									"reports",
									"top_dimensions",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
									"query": []any{
										map[string]any{
											"name": "browser",
											"orig": "browser",
											"type": "`$STRING`",
											"kind": "query",
											"example": "Chrome",
										},
										map[string]any{
											"name": "country",
											"orig": "country",
											"type": "`$STRING`",
											"kind": "query",
											"example": "US",
										},
										map[string]any{
											"name": "device_type",
											"orig": "device_type",
											"type": "`$STRING`",
											"kind": "query",
											"example": "desktop",
										},
										map[string]any{
											"name": "dimension",
											"orig": "dimension",
											"type": "`$STRING`",
											"kind": "query",
											"reqd": true,
											"example": "region",
										},
										map[string]any{
											"name": "end_time",
											"orig": "end_time",
											"type": "`$STRING`",
											"kind": "query",
											"reqd": true,
											"example": "2026-04-08T00:00:00Z",
										},
										map[string]any{
											"name": "filter",
											"orig": "filter",
											"type": "`$OBJECT`",
											"kind": "query",
											"example": map[string]any{
												"country": map[string]any{
													"eq": "US",
												},
												"deviceType": map[string]any{
													"in": []any{
														"desktop",
														"tablet",
													},
												},
											},
										},
										map[string]any{
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 10,
										},
										map[string]any{
											"name": "metric_scope",
											"orig": "metric_scope",
											"type": "`$STRING`",
											"kind": "query",
											"reqd": true,
											"example": "session",
										},
										map[string]any{
											"name": "page_path",
											"orig": "page_path",
											"type": "`$STRING`",
											"kind": "query",
											"example": "/towels",
										},
										map[string]any{
											"name": "referrer",
											"orig": "referrer",
											"type": "`$STRING`",
											"kind": "query",
											"example": "google.com",
										},
										map[string]any{
											"name": "start_time",
											"orig": "start_time",
											"type": "`$STRING`",
											"kind": "query",
											"reqd": true,
											"example": "2026-04-01T00:00:00Z",
										},
										map[string]any{
											"name": "traffic_source",
											"orig": "traffic_source",
											"type": "`$STRING`",
											"kind": "query",
											"example": "SO",
										},
										map[string]any{
											"name": "utm_campaign",
											"orig": "utm_campaign",
											"type": "`$STRING`",
											"kind": "query",
											"example": "dont-panic-2026",
										},
										map[string]any{
											"name": "utm_medium",
											"orig": "utm_medium",
											"type": "`$STRING`",
											"kind": "query",
											"example": "email",
										},
										map[string]any{
											"name": "utm_source",
											"orig": "utm_source",
											"type": "`$STRING`",
											"kind": "query",
											"example": "hitchhikers-guide",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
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
										"utm_source",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/analyze/reports/top_pages",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "analyze",
									},
									map[string]any{
										"lit": "reports",
									},
									map[string]any{
										"lit": "top_pages",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"analyze",
									"reports",
									"top_pages",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
									"query": []any{
										map[string]any{
											"name": "browser",
											"orig": "browser",
											"type": "`$STRING`",
											"kind": "query",
											"example": "Chrome",
										},
										map[string]any{
											"name": "country",
											"orig": "country",
											"type": "`$STRING`",
											"kind": "query",
											"example": "US",
										},
										map[string]any{
											"name": "device_type",
											"orig": "device_type",
											"type": "`$STRING`",
											"kind": "query",
											"example": "desktop",
										},
										map[string]any{
											"name": "end_time",
											"orig": "end_time",
											"type": "`$STRING`",
											"kind": "query",
											"reqd": true,
											"example": "2026-04-08T00:00:00Z",
										},
										map[string]any{
											"name": "filter",
											"orig": "filter",
											"type": "`$OBJECT`",
											"kind": "query",
											"example": map[string]any{
												"country": map[string]any{
													"eq": "US",
												},
												"deviceType": map[string]any{
													"in": []any{
														"desktop",
														"tablet",
													},
												},
											},
										},
										map[string]any{
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 25,
										},
										map[string]any{
											"name": "page_path",
											"orig": "page_path",
											"type": "`$STRING`",
											"kind": "query",
											"example": "/towels",
										},
										map[string]any{
											"name": "referrer",
											"orig": "referrer",
											"type": "`$STRING`",
											"kind": "query",
											"example": "google.com",
										},
										map[string]any{
											"name": "sort_by",
											"orig": "sort_by",
											"type": "`$ANY`",
											"kind": "query",
											"example": "session",
										},
										map[string]any{
											"name": "start_time",
											"orig": "start_time",
											"type": "`$STRING`",
											"kind": "query",
											"reqd": true,
											"example": "2026-04-01T00:00:00Z",
										},
										map[string]any{
											"name": "timeseries",
											"orig": "timeseries",
											"type": "`$OBJECT`",
											"kind": "query",
											"example": map[string]any{
												"bucketTimeZone": "UTC",
											},
										},
										map[string]any{
											"name": "traffic_source",
											"orig": "traffic_source",
											"type": "`$STRING`",
											"kind": "query",
											"example": "SO",
										},
										map[string]any{
											"name": "utm_campaign",
											"orig": "utm_campaign",
											"type": "`$STRING`",
											"kind": "query",
											"example": "dont-panic-2026",
										},
										map[string]any{
											"name": "utm_medium",
											"orig": "utm_medium",
											"type": "`$STRING`",
											"kind": "query",
											"example": "email",
										},
										map[string]any{
											"name": "utm_source",
											"orig": "utm_source",
											"type": "`$STRING`",
											"kind": "query",
											"example": "hitchhikers-guide",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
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
										"utm_source",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/analyze/reports/traffic",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "analyze",
									},
									map[string]any{
										"lit": "reports",
									},
									map[string]any{
										"lit": "traffic",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"analyze",
									"reports",
									"traffic",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
									"query": []any{
										map[string]any{
											"name": "browser",
											"orig": "browser",
											"type": "`$STRING`",
											"kind": "query",
											"example": "Chrome",
										},
										map[string]any{
											"name": "bucket_time_zone",
											"orig": "bucket_time_zone",
											"type": "`$STRING`",
											"kind": "query",
											"reqd": true,
											"example": "UTC",
										},
										map[string]any{
											"name": "country",
											"orig": "country",
											"type": "`$STRING`",
											"kind": "query",
											"example": "US",
										},
										map[string]any{
											"name": "device_type",
											"orig": "device_type",
											"type": "`$STRING`",
											"kind": "query",
											"example": "desktop",
										},
										map[string]any{
											"name": "end_time",
											"orig": "end_time",
											"type": "`$STRING`",
											"kind": "query",
											"reqd": true,
											"example": "2026-04-08T00:00:00Z",
										},
										map[string]any{
											"name": "filter",
											"orig": "filter",
											"type": "`$OBJECT`",
											"kind": "query",
											"example": map[string]any{
												"country": map[string]any{
													"eq": "US",
												},
												"deviceType": map[string]any{
													"in": []any{
														"desktop",
														"tablet",
													},
												},
											},
										},
										map[string]any{
											"name": "metric_scope",
											"orig": "metric_scope",
											"type": "`$STRING`",
											"kind": "query",
											"reqd": true,
											"example": "session",
										},
										map[string]any{
											"name": "page_path",
											"orig": "page_path",
											"type": "`$STRING`",
											"kind": "query",
											"example": "/towels",
										},
										map[string]any{
											"name": "referrer",
											"orig": "referrer",
											"type": "`$STRING`",
											"kind": "query",
											"example": "google.com",
										},
										map[string]any{
											"name": "start_time",
											"orig": "start_time",
											"type": "`$STRING`",
											"kind": "query",
											"reqd": true,
											"example": "2026-04-01T00:00:00Z",
										},
										map[string]any{
											"name": "traffic_source",
											"orig": "traffic_source",
											"type": "`$STRING`",
											"kind": "query",
											"example": "SO",
										},
										map[string]any{
											"name": "utm_campaign",
											"orig": "utm_campaign",
											"type": "`$STRING`",
											"kind": "query",
											"example": "dont-panic-2026",
										},
										map[string]any{
											"name": "utm_medium",
											"orig": "utm_medium",
											"type": "`$STRING`",
											"kind": "query",
											"example": "email",
										},
										map[string]any{
											"name": "utm_source",
											"orig": "utm_source",
											"type": "`$STRING`",
											"kind": "query",
											"example": "hitchhikers-guide",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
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
										"utm_source",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/analyze/reports/time_on_page",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "analyze",
									},
									map[string]any{
										"lit": "reports",
									},
									map[string]any{
										"lit": "time_on_page",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"analyze",
									"reports",
									"time_on_page",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
									"query": []any{
										map[string]any{
											"name": "browser",
											"orig": "browser",
											"type": "`$STRING`",
											"kind": "query",
											"example": "Chrome",
										},
										map[string]any{
											"name": "country",
											"orig": "country",
											"type": "`$STRING`",
											"kind": "query",
											"example": "US",
										},
										map[string]any{
											"name": "device_type",
											"orig": "device_type",
											"type": "`$STRING`",
											"kind": "query",
											"example": "desktop",
										},
										map[string]any{
											"name": "end_time",
											"orig": "end_time",
											"type": "`$STRING`",
											"kind": "query",
											"reqd": true,
											"example": "2026-04-08T00:00:00Z",
										},
										map[string]any{
											"name": "filter",
											"orig": "filter",
											"type": "`$OBJECT`",
											"kind": "query",
											"example": map[string]any{
												"country": map[string]any{
													"eq": "US",
												},
												"deviceType": map[string]any{
													"in": []any{
														"desktop",
														"tablet",
													},
												},
											},
										},
										map[string]any{
											"name": "metric_scope",
											"orig": "metric_scope",
											"type": "`$STRING`",
											"kind": "query",
											"reqd": true,
											"example": "session",
										},
										map[string]any{
											"name": "page_path",
											"orig": "page_path",
											"type": "`$STRING`",
											"kind": "query",
											"example": "/towels",
										},
										map[string]any{
											"name": "referrer",
											"orig": "referrer",
											"type": "`$STRING`",
											"kind": "query",
											"example": "google.com",
										},
										map[string]any{
											"name": "start_time",
											"orig": "start_time",
											"type": "`$STRING`",
											"kind": "query",
											"reqd": true,
											"example": "2026-04-01T00:00:00Z",
										},
										map[string]any{
											"name": "timeseries",
											"orig": "timeseries",
											"type": "`$OBJECT`",
											"kind": "query",
											"example": map[string]any{
												"bucketTimeZone": "UTC",
												"granularityPeriod": "day",
											},
										},
										map[string]any{
											"name": "traffic_source",
											"orig": "traffic_source",
											"type": "`$STRING`",
											"kind": "query",
											"example": "SO",
										},
										map[string]any{
											"name": "utm_campaign",
											"orig": "utm_campaign",
											"type": "`$STRING`",
											"kind": "query",
											"example": "dont-panic-2026",
										},
										map[string]any{
											"name": "utm_medium",
											"orig": "utm_medium",
											"type": "`$STRING`",
											"kind": "query",
											"example": "email",
										},
										map[string]any{
											"name": "utm_source",
											"orig": "utm_source",
											"type": "`$STRING`",
											"kind": "query",
											"example": "hitchhikers-guide",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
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
										"utm_source",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/analyze/reports/top_events",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "analyze",
									},
									map[string]any{
										"lit": "reports",
									},
									map[string]any{
										"lit": "top_events",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"analyze",
									"reports",
									"top_events",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
									"query": []any{
										map[string]any{
											"name": "browser",
											"orig": "browser",
											"type": "`$STRING`",
											"kind": "query",
											"example": "Chrome",
										},
										map[string]any{
											"name": "country",
											"orig": "country",
											"type": "`$STRING`",
											"kind": "query",
											"example": "US",
										},
										map[string]any{
											"name": "device_type",
											"orig": "device_type",
											"type": "`$STRING`",
											"kind": "query",
											"example": "desktop",
										},
										map[string]any{
											"name": "end_time",
											"orig": "end_time",
											"type": "`$STRING`",
											"kind": "query",
											"reqd": true,
											"example": "2026-04-08T00:00:00Z",
										},
										map[string]any{
											"name": "filter",
											"orig": "filter",
											"type": "`$OBJECT`",
											"kind": "query",
											"example": map[string]any{
												"country": map[string]any{
													"eq": "US",
												},
												"deviceType": map[string]any{
													"in": []any{
														"desktop",
														"tablet",
													},
												},
											},
										},
										map[string]any{
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 25,
										},
										map[string]any{
											"name": "page_path",
											"orig": "page_path",
											"type": "`$STRING`",
											"kind": "query",
											"example": "/towels",
										},
										map[string]any{
											"name": "start_time",
											"orig": "start_time",
											"type": "`$STRING`",
											"kind": "query",
											"reqd": true,
											"example": "2026-04-01T00:00:00Z",
										},
										map[string]any{
											"name": "timeseries",
											"orig": "timeseries",
											"type": "`$OBJECT`",
											"kind": "query",
											"example": map[string]any{
												"bucketTimeZone": "UTC",
											},
										},
										map[string]any{
											"name": "traffic_source",
											"orig": "traffic_source",
											"type": "`$STRING`",
											"kind": "query",
											"example": "SO",
										},
										map[string]any{
											"name": "utm_campaign",
											"orig": "utm_campaign",
											"type": "`$STRING`",
											"kind": "query",
											"example": "dont-panic-2026",
										},
										map[string]any{
											"name": "utm_medium",
											"orig": "utm_medium",
											"type": "`$STRING`",
											"kind": "query",
											"example": "email",
										},
										map[string]any{
											"name": "utm_source",
											"orig": "utm_source",
											"type": "`$STRING`",
											"kind": "query",
											"example": "hitchhikers-guide",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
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
										"utm_source",
									},
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{
						[]any{
							"$.main.kit.entity.site",
						},
					},
				},
			},
			"asset": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "CacheControl",
						"title": "Cache Control",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "Policy",
						"title": "Policy",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "XAmzAlgorithm",
						"title": "X Amz Algorithm",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "XAmzCredential",
						"title": "X Amz Credential",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "XAmzDate",
						"title": "X Amz Date",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "XAmzSignature",
						"title": "X Amz Signature",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "acl",
						"title": "Acl",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "altText",
						"title": "Alt Text",
						"type": "`$STRING`",
						"req": true,
						"op": map[string]any{
							"update": map[string]any{
								"type": "`$STRING`",
							},
						},
						"short": "The visual description of the asset",
					},
					map[string]any{
						"name": "bucket",
						"title": "Bucket",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "contentType",
						"title": "Content Type",
						"type": "`$STRING`",
						"req": true,
						"short": "File format type",
						"readOnly": true,
						"format": "mime-type",
					},
					map[string]any{
						"name": "contenttype",
						"title": "Contenttype",
						"type": "`$STRING`",
						"format": "mime-type",
					},
					map[string]any{
						"name": "createdOn",
						"title": "Created On",
						"type": "`$STRING`",
						"req": true,
						"short": "Date the asset metadata was created",
						"readOnly": true,
						"format": "date-time",
					},
					map[string]any{
						"name": "displayName",
						"title": "Display Name",
						"type": "`$STRING`",
						"req": true,
						"op": map[string]any{
							"update": map[string]any{
								"type": "`$STRING`",
							},
						},
						"short": "Display name of the asset",
					},
					map[string]any{
						"name": "fileHash",
						"title": "File Hash",
						"type": "`$STRING`",
						"req": true,
						"short": "MD5 hash of the file",
					},
					map[string]any{
						"name": "fileName",
						"title": "File Name",
						"type": "`$STRING`",
						"req": true,
						"short": "File name including file extension.",
					},
					map[string]any{
						"name": "folderId",
						"title": "Folder Id",
						"type": "`$STRING`",
						"short": "The ID of the folder the asset belongs to, or `null` if the asset is at the site root.",
						"format": "objectid",
					},
					map[string]any{
						"name": "hostedUrl",
						"title": "Hosted Url",
						"type": "`$STRING`",
						"req": true,
						"short": "Link to the asset",
						"readOnly": true,
						"format": "uri",
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
						"req": true,
						"short": "Unique identifier for this asset",
						"readOnly": true,
						"format": "objectid",
					},
					map[string]any{
						"name": "key",
						"title": "Key",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "lastUpdated",
						"title": "Last Updated",
						"type": "`$STRING`",
						"req": true,
						"short": "Date the asset metadata was last updated",
						"readOnly": true,
						"format": "date-time",
					},
					map[string]any{
						"name": "originalFileName",
						"title": "Original File Name",
						"type": "`$STRING`",
						"req": true,
						"short": "Original file name at the time of upload",
						"readOnly": true,
					},
					map[string]any{
						"name": "parentFolder",
						"title": "Parent Folder",
						"type": "`$STRING`",
						"short": "ID of the Asset folder (optional)",
					},
					map[string]any{
						"name": "siteId",
						"title": "Site Id",
						"type": "`$STRING`",
						"req": true,
						"short": "Unique identifier for the site that hosts this asset",
						"readOnly": true,
						"format": "objectid",
					},
					map[string]any{
						"name": "size",
						"title": "Size",
						"type": "`$INTEGER`",
						"req": true,
						"short": "size in bytes",
						"readOnly": true,
					},
					map[string]any{
						"name": "success_action_status",
						"title": "Success Action Status",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "variants",
						"title": "Variants",
						"type": "`$ARRAY`",
						"req": true,
						"short": "A list of [asset variants](https://help.webflow.com/hc/en-us/articles/33961378697107-Responsive-images) created by Webflow to serve your site responsively.",
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "asset",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/sites/{site_id}/assets",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "assets",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"assets",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.uploadDetails`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"site_id",
									},
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/assets",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "assets",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"assets",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
									"query": []any{
										map[string]any{
											"name": "folder_id",
											"orig": "folder_id",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 100,
										},
										map[string]any{
											"name": "locale_id",
											"orig": "locale_id",
											"type": "`$STRING`",
											"kind": "query",
											"example": "65427cf400e02b306eaa04a0",
										},
										map[string]any{
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 0,
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"folder_id",
										"limit",
										"locale_id",
										"offset",
										"site_id",
									},
								},
							},
						},
					},
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/assets/{asset_id}",
								"segments": []any{
									map[string]any{
										"lit": "assets",
									},
									map[string]any{
										"var": "id",
									},
								},
								"parts": []any{
									"assets",
									"{id}",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"asset_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "asset_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63fc8c9a982ac9b8b745",
										},
									},
									"query": []any{
										map[string]any{
											"name": "locale_id",
											"orig": "locale_id",
											"type": "`$STRING`",
											"kind": "query",
											"example": "65427cf400e02b306eaa04a0",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
										"locale_id",
									},
								},
							},
						},
					},
					"remove": map[string]any{
						"input": "data",
						"name": "remove",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "DELETE",
								"orig": "/assets/{asset_id}",
								"segments": []any{
									map[string]any{
										"lit": "assets",
									},
									map[string]any{
										"var": "id",
									},
								},
								"parts": []any{
									"assets",
									"{id}",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"asset_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "asset_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63fc8c9a982ac9b8b745",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
									},
								},
							},
						},
					},
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "PATCH",
								"orig": "/assets/{asset_id}",
								"segments": []any{
									map[string]any{
										"lit": "assets",
									},
									map[string]any{
										"var": "id",
									},
								},
								"parts": []any{
									"assets",
									"{id}",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"asset_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "asset_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63fc8c9a982ac9b8b745",
										},
									},
									"query": []any{
										map[string]any{
											"name": "locale_id",
											"orig": "locale_id",
											"type": "`$STRING`",
											"kind": "query",
											"example": "65427cf400e02b306eaa04a0",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
										"locale_id",
									},
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{
						[]any{
							"$.main.kit.entity.site",
						},
					},
				},
			},
			"asset_folder": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "assets",
						"title": "Assets",
						"type": "`$ARRAY`",
						"short": "Array of Asset instances in the folder",
					},
					map[string]any{
						"name": "createdOn",
						"title": "Created On",
						"type": "`$STRING`",
						"short": "Date that the Asset Folder was created on",
						"format": "date-time",
					},
					map[string]any{
						"name": "displayName",
						"title": "Display Name",
						"type": "`$STRING`",
						"op": map[string]any{
							"create": map[string]any{
								"req": true,
								"type": "`$STRING`",
							},
						},
						"short": "User visible name for the Asset Folder",
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
						"short": "Unique identifier for the Asset Folder",
						"format": "objectid",
					},
					map[string]any{
						"name": "lastUpdated",
						"title": "Last Updated",
						"type": "`$STRING`",
						"short": "Date that the Asset Folder was last updated on",
						"format": "date-time",
					},
					map[string]any{
						"name": "parentFolder",
						"title": "Parent Folder",
						"type": "`$STRING`",
						"short": "Pointer to parent Asset Folder (or null if root)",
					},
					map[string]any{
						"name": "siteId",
						"title": "Site Id",
						"type": "`$STRING`",
						"short": "The unique ID of the site the Asset Folder belongs to",
						"format": "objectid",
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "asset_folder",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/sites/{site_id}/asset_folders",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "asset_folders",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"asset_folders",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"site_id",
									},
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/asset_folders",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "asset_folders",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"asset_folders",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"site_id",
									},
								},
							},
						},
					},
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/asset_folders/{asset_folder_id}",
								"segments": []any{
									map[string]any{
										"lit": "asset_folders",
									},
									map[string]any{
										"var": "id",
									},
								},
								"parts": []any{
									"asset_folders",
									"{id}",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"asset_folder_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "asset_folder_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "6390c49774a71f0e3c1a08ee",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
									},
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{
						[]any{
							"$.main.kit.entity.site",
						},
					},
				},
			},
			"collection": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "additionalProperties",
						"title": "Additional Properties",
						"type": "`$ANY`",
					},
					map[string]any{
						"name": "createdOn",
						"title": "Created On",
						"type": "`$STRING`",
						"short": "The date the collection was created",
						"readOnly": true,
						"format": "date-time",
					},
					map[string]any{
						"name": "displayName",
						"title": "Display Name",
						"type": "`$STRING`",
						"req": true,
						"op": map[string]any{
							"list": map[string]any{
								"type": "`$STRING`",
							},
							"update": map[string]any{
								"type": "`$STRING`",
							},
						},
						"short": "Name given to the Collection",
					},
					map[string]any{
						"name": "fieldGroups",
						"title": "Field Groups",
						"type": "`$ARRAY`",
						"short": "The list of field groups in the Collection",
					},
					map[string]any{
						"name": "fields",
						"title": "Fields",
						"type": "`$ARRAY`",
						"req": true,
						"op": map[string]any{
							"create": map[string]any{
								"type": "`$ARRAY`",
							},
						},
						"short": "The list of fields in the Collection",
					},
					map[string]any{
						"name": "helpText",
						"title": "Help Text",
						"type": "`$STRING`",
						"short": "Additional text to help anyone filling out this field",
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
						"req": true,
						"short": "Unique identifier for a Collection",
						"format": "objectid",
					},
					map[string]any{
						"name": "isRequired",
						"title": "Is Required",
						"type": "`$BOOLEAN`",
						"short": "Define whether a field is required in a collection",
					},
					map[string]any{
						"name": "lastUpdated",
						"title": "Last Updated",
						"type": "`$STRING`",
						"short": "The date the collection was last updated",
						"readOnly": true,
						"format": "date-time",
					},
					map[string]any{
						"name": "singularName",
						"title": "Singular Name",
						"type": "`$STRING`",
						"req": true,
						"op": map[string]any{
							"list": map[string]any{
								"type": "`$STRING`",
							},
							"update": map[string]any{
								"type": "`$STRING`",
							},
						},
						"short": "The name of one Item in Collection (e.g.",
					},
					map[string]any{
						"name": "slug",
						"title": "Slug",
						"type": "`$STRING`",
						"short": "Slug of Collection in Site URL structure",
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "collection",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/collections/{collection_id}/fields",
								"segments": []any{
									map[string]any{
										"lit": "collections",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "fields",
									},
								},
								"parts": []any{
									"collections",
									"{id}",
									"fields",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"collection_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "collection_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63fc8c9a982ac9b8b745",
										},
									},
								},
								"select": map[string]any{
									"$action": "field",
									"exist": []any{
										"id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/sites/{site_id}/collections",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "collections",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"collections",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"site_id",
									},
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/collections",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "collections",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"collections",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.collections`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"site_id",
									},
								},
							},
						},
					},
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/collections/{collection_id}",
								"segments": []any{
									map[string]any{
										"lit": "collections",
									},
									map[string]any{
										"var": "id",
									},
								},
								"parts": []any{
									"collections",
									"{id}",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"collection_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "collection_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63fc8c9a982ac9b8b745",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
									},
								},
							},
						},
					},
					"remove": map[string]any{
						"input": "data",
						"name": "remove",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "DELETE",
								"orig": "/collections/{collection_id}/fields/{field_id}",
								"segments": []any{
									map[string]any{
										"lit": "collections",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "fields",
									},
									map[string]any{
										"var": "field_id",
									},
								},
								"parts": []any{
									"collections",
									"{id}",
									"fields",
									"{field_id}",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"collection_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "field_id",
											"orig": "field_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63fc8c9a982ac9b8b745",
										},
										map[string]any{
											"name": "id",
											"orig": "collection_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63fc8c9a982ac9b8b745",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"field_id",
										"id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "DELETE",
								"orig": "/collections/{collection_id}",
								"segments": []any{
									map[string]any{
										"lit": "collections",
									},
									map[string]any{
										"var": "id",
									},
								},
								"parts": []any{
									"collections",
									"{id}",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"collection_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "collection_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63fc8c9a982ac9b8b745",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
									},
								},
							},
						},
					},
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "PATCH",
								"orig": "/collections/{collection_id}/fields/{field_id}",
								"segments": []any{
									map[string]any{
										"lit": "collections",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "fields",
									},
									map[string]any{
										"var": "field_id",
									},
								},
								"parts": []any{
									"collections",
									"{id}",
									"fields",
									"{field_id}",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"collection_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.validations`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "field_id",
											"orig": "field_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63fc8c9a982ac9b8b745",
										},
										map[string]any{
											"name": "id",
											"orig": "collection_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63fc8c9a982ac9b8b745",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"field_id",
										"id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "PATCH",
								"orig": "/collections/{collection_id}",
								"segments": []any{
									map[string]any{
										"lit": "collections",
									},
									map[string]any{
										"var": "id",
									},
								},
								"parts": []any{
									"collections",
									"{id}",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"collection_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "collection_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63fc8c9a982ac9b8b745",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
									},
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{
						[]any{
							"$.main.kit.entity.site",
						},
					},
				},
			},
			"comment": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "author",
						"title": "Author",
						"type": "`$OBJECT`",
						"req": true,
					},
					map[string]any{
						"name": "breakpoint",
						"title": "Breakpoint",
						"type": "`$STRING`",
						"req": true,
						"short": "The breakpoint the comment was left on",
					},
					map[string]any{
						"name": "content",
						"title": "Content",
						"type": "`$STRING`",
						"req": true,
						"short": "The content of the comment reply",
					},
					map[string]any{
						"name": "createdOn",
						"title": "Created On",
						"type": "`$STRING`",
						"req": true,
						"short": "The date the item was created",
						"format": "date-string",
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
						"req": true,
						"short": "Unique identifier for the comment thread",
					},
					map[string]any{
						"name": "isResolved",
						"title": "Is Resolved",
						"type": "`$BOOLEAN`",
						"req": true,
						"short": "Boolean determining if the comment thread is resolved",
					},
					map[string]any{
						"name": "itemId",
						"title": "Item Id",
						"type": "`$STRING`",
						"req": true,
						"short": "The item unique identifier",
						"readOnly": true,
					},
					map[string]any{
						"name": "lastUpdated",
						"title": "Last Updated",
						"type": "`$STRING`",
						"req": true,
						"short": "The date the item was last updated",
						"format": "date-string",
					},
					map[string]any{
						"name": "localeId",
						"title": "Locale Id",
						"type": "`$STRING`",
						"req": true,
						"short": "The locale unique identifier",
						"readOnly": true,
					},
					map[string]any{
						"name": "mentionedUsers",
						"title": "Mentioned Users",
						"type": "`$ARRAY`",
						"req": true,
						"short": "List of mentioned users.",
					},
					map[string]any{
						"name": "pageId",
						"title": "Page Id",
						"type": "`$STRING`",
						"req": true,
						"short": "The page unique identifier",
					},
					map[string]any{
						"name": "resolved",
						"title": "Resolved",
						"type": "`$BOOLEAN`",
						"req": true,
						"short": "Set to `true` to resolve the thread, or `false` to unresolve it",
					},
					map[string]any{
						"name": "siteId",
						"title": "Site Id",
						"type": "`$STRING`",
						"req": true,
						"short": "The site unique identifier",
					},
					map[string]any{
						"name": "url",
						"title": "Url",
						"type": "`$STRING`",
						"req": true,
						"short": "The URL of the page the comment was left on",
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "comment",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/sites/{site_id}/comments/{comment_thread_id}/replies",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "comments",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "replies",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"comments",
									"{id}",
									"replies",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"comment_thread_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "comment_thread_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"$action": "reply",
									"exist": []any{
										"id",
										"site_id",
									},
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/comments/{comment_thread_id}/replies",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "comments",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "replies",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"comments",
									"{id}",
									"replies",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"comment_thread_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "comment_thread_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
									"query": []any{
										map[string]any{
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 100,
										},
										map[string]any{
											"name": "locale_id",
											"orig": "locale_id",
											"type": "`$STRING`",
											"kind": "query",
											"example": "65427cf400e02b306eaa04a0",
										},
										map[string]any{
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 0,
										},
										map[string]any{
											"name": "sort_by",
											"orig": "sort_by",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "sort_order",
											"orig": "sort_order",
											"type": "`$STRING`",
											"kind": "query",
										},
									},
								},
								"select": map[string]any{
									"$action": "reply",
									"exist": []any{
										"id",
										"limit",
										"locale_id",
										"offset",
										"site_id",
										"sort_by",
										"sort_order",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/comments",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "comments",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"comments",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
									"query": []any{
										map[string]any{
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 100,
										},
										map[string]any{
											"name": "locale_id",
											"orig": "locale_id",
											"type": "`$STRING`",
											"kind": "query",
											"example": "65427cf400e02b306eaa04a0",
										},
										map[string]any{
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 0,
										},
										map[string]any{
											"name": "sort_by",
											"orig": "sort_by",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "sort_order",
											"orig": "sort_order",
											"type": "`$STRING`",
											"kind": "query",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"limit",
										"locale_id",
										"offset",
										"site_id",
										"sort_by",
										"sort_order",
									},
								},
							},
						},
					},
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/comments/{comment_thread_id}",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "comments",
									},
									map[string]any{
										"var": "id",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"comments",
									"{id}",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"comment_thread_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "comment_thread_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
									"query": []any{
										map[string]any{
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 100,
										},
										map[string]any{
											"name": "locale_id",
											"orig": "locale_id",
											"type": "`$STRING`",
											"kind": "query",
											"example": "65427cf400e02b306eaa04a0",
										},
										map[string]any{
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 0,
										},
										map[string]any{
											"name": "sort_by",
											"orig": "sort_by",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "sort_order",
											"orig": "sort_order",
											"type": "`$STRING`",
											"kind": "query",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
										"limit",
										"locale_id",
										"offset",
										"site_id",
										"sort_by",
										"sort_order",
									},
								},
							},
						},
					},
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "PATCH",
								"orig": "/sites/{site_id}/comments/{comment_thread_id}",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "comments",
									},
									map[string]any{
										"var": "id",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"comments",
									"{id}",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"comment_thread_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "comment_thread_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
										"site_id",
									},
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{
						[]any{
							"$.main.kit.entity.site",
						},
					},
				},
			},
			"component": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "description",
						"title": "Description",
						"type": "`$STRING`",
						"short": "Component Description",
						"readOnly": true,
					},
					map[string]any{
						"name": "group",
						"title": "Group",
						"type": "`$STRING`",
						"short": "The group that the component belongs to",
						"readOnly": true,
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
						"req": true,
						"short": "Unique identifier for the Component",
					},
					map[string]any{
						"name": "name",
						"title": "Name",
						"type": "`$STRING`",
						"short": "Component Name",
						"readOnly": true,
					},
					map[string]any{
						"name": "readonly",
						"title": "Readonly",
						"type": "`$BOOLEAN`",
						"short": "Indicates whether the component is read-only.",
						"readOnly": true,
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "component",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/sites/{site_id}/components/{component_id}/dom",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "components",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "dom",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"components",
									"{id}",
									"dom",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"component_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "component_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "8505ba55-ef72-629e-f85c-33e4b703d48b",
										},
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
									"query": []any{
										map[string]any{
											"name": "branch_id",
											"orig": "branch_id",
											"type": "`$STRING`",
											"kind": "query",
											"example": "68026fa68ef6dc744c75b833",
										},
										map[string]any{
											"name": "locale_id",
											"orig": "locale_id",
											"type": "`$STRING`",
											"kind": "query",
											"example": "65427cf400e02b306eaa04a0",
										},
									},
								},
								"select": map[string]any{
									"$action": "dom",
									"exist": []any{
										"branch_id",
										"id",
										"locale_id",
										"site_id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/sites/{site_id}/components/{component_id}/properties",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "components",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "properties",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"components",
									"{id}",
									"properties",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"component_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "component_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "8505ba55-ef72-629e-f85c-33e4b703d48b",
										},
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
									"query": []any{
										map[string]any{
											"name": "branch_id",
											"orig": "branch_id",
											"type": "`$STRING`",
											"kind": "query",
											"example": "68026fa68ef6dc744c75b833",
										},
										map[string]any{
											"name": "locale_id",
											"orig": "locale_id",
											"type": "`$STRING`",
											"kind": "query",
											"example": "65427cf400e02b306eaa04a0",
										},
									},
								},
								"select": map[string]any{
									"$action": "property",
									"exist": []any{
										"branch_id",
										"id",
										"locale_id",
										"site_id",
									},
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/components/{component_id}/dom",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "components",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "dom",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"components",
									"{id}",
									"dom",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"component_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "component_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "8505ba55-ef72-629e-f85c-33e4b703d48b",
										},
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
									"query": []any{
										map[string]any{
											"name": "branch_id",
											"orig": "branch_id",
											"type": "`$STRING`",
											"kind": "query",
											"example": "68026fa68ef6dc744c75b833",
										},
										map[string]any{
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 100,
										},
										map[string]any{
											"name": "locale_id",
											"orig": "locale_id",
											"type": "`$STRING`",
											"kind": "query",
											"example": "65427cf400e02b306eaa04a0",
										},
										map[string]any{
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 0,
										},
										map[string]any{
											"name": "translatable",
											"orig": "translatable",
											"type": "`$STRING`",
											"kind": "query",
											"example": "65427cf400e02b306eaa04a0",
										},
									},
								},
								"select": map[string]any{
									"$action": "dom",
									"exist": []any{
										"branch_id",
										"id",
										"limit",
										"locale_id",
										"offset",
										"site_id",
										"translatable",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/components/{component_id}/properties",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "components",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "properties",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"components",
									"{id}",
									"properties",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"component_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "component_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "8505ba55-ef72-629e-f85c-33e4b703d48b",
										},
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
									"query": []any{
										map[string]any{
											"name": "branch_id",
											"orig": "branch_id",
											"type": "`$STRING`",
											"kind": "query",
											"example": "68026fa68ef6dc744c75b833",
										},
										map[string]any{
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 100,
										},
										map[string]any{
											"name": "locale_id",
											"orig": "locale_id",
											"type": "`$STRING`",
											"kind": "query",
											"example": "65427cf400e02b306eaa04a0",
										},
										map[string]any{
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 0,
										},
										map[string]any{
											"name": "translatable",
											"orig": "translatable",
											"type": "`$STRING`",
											"kind": "query",
											"example": "65427cf400e02b306eaa04a0",
										},
									},
								},
								"select": map[string]any{
									"$action": "property",
									"exist": []any{
										"branch_id",
										"id",
										"limit",
										"locale_id",
										"offset",
										"site_id",
										"translatable",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/components",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "components",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"components",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
									"query": []any{
										map[string]any{
											"name": "branch_id",
											"orig": "branch_id",
											"type": "`$STRING`",
											"kind": "query",
											"example": "68026fa68ef6dc744c75b833",
										},
										map[string]any{
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 100,
										},
										map[string]any{
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 0,
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"branch_id",
										"limit",
										"offset",
										"site_id",
									},
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{
						[]any{
							"$.main.kit.entity.site",
						},
					},
				},
			},
			"custom_code": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "attributes",
						"title": "Attributes",
						"type": "`$OBJECT`",
						"short": "Developer-specified key/value pairs to be applied as attributes to the script",
					},
					map[string]any{
						"name": "canCopy",
						"title": "Can Copy",
						"type": "`$BOOLEAN`",
						"short": "Define whether the script can be copied on site duplication and transfer",
					},
					map[string]any{
						"name": "createdOn",
						"title": "Created On",
						"type": "`$STRING`",
						"short": "Date when the Site's scripts were created",
						"readOnly": true,
						"format": "date-string",
					},
					map[string]any{
						"name": "displayName",
						"title": "Display Name",
						"type": "`$STRING`",
						"req": true,
						"op": map[string]any{
							"list": map[string]any{
								"type": "`$STRING`",
							},
						},
						"short": "User-facing name for the script.",
					},
					map[string]any{
						"name": "hostedLocation",
						"title": "Hosted Location",
						"type": "`$STRING`",
						"req": true,
						"op": map[string]any{
							"list": map[string]any{
								"type": "`$STRING`",
							},
						},
						"short": "URI for an externally hosted script location",
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
						"req": true,
						"op": map[string]any{
							"list": map[string]any{
								"type": "`$STRING`",
							},
						},
						"short": "ID of the registered custom code script",
						"readOnly": true,
						"format": "objectId",
					},
					map[string]any{
						"name": "integrityHash",
						"title": "Integrity Hash",
						"type": "`$STRING`",
						"req": true,
						"op": map[string]any{
							"create": map[string]any{
								"type": "`$STRING`",
							},
							"list": map[string]any{
								"type": "`$STRING`",
							},
						},
						"short": "Sub-Resource Integrity Hash",
						"format": "hash",
					},
					map[string]any{
						"name": "lastUpdated",
						"title": "Last Updated",
						"type": "`$STRING`",
						"short": "Date when the Site's scripts were last updated",
						"readOnly": true,
						"format": "date-string",
					},
					map[string]any{
						"name": "location",
						"title": "Location",
						"type": "`$STRING`",
						"req": true,
						"short": "Location of the script, either in the header or footer of the published site",
					},
					map[string]any{
						"name": "scripts",
						"title": "Scripts",
						"type": "`$ARRAY`",
						"short": "A list of scripts applied to a Site or a Page",
					},
					map[string]any{
						"name": "sourceCode",
						"title": "Source Code",
						"type": "`$STRING`",
						"req": true,
						"short": "The code to be added to the site (to be hosted by Webflow).",
					},
					map[string]any{
						"name": "version",
						"title": "Version",
						"type": "`$STRING`",
						"req": true,
						"op": map[string]any{
							"list": map[string]any{
								"type": "`$STRING`",
							},
						},
						"short": "A Semantic Version (SemVer) string, denoting the version of the script",
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "custom_code",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/sites/{site_id}/registered_scripts/hosted",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "registered_scripts",
									},
									map[string]any{
										"lit": "hosted",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"registered_scripts",
									"hosted",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"site_id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/sites/{site_id}/registered_scripts/inline",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "registered_scripts",
									},
									map[string]any{
										"lit": "inline",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"registered_scripts",
									"inline",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"site_id",
									},
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/custom_code/blocks",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "custom_code",
									},
									map[string]any{
										"lit": "blocks",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"custom_code",
									"blocks",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
									"query": []any{
										map[string]any{
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 100,
										},
										map[string]any{
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 0,
										},
									},
								},
								"select": map[string]any{
									"$action": "block",
									"exist": []any{
										"limit",
										"offset",
										"site_id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/pages/{page_id}/custom_code",
								"segments": []any{
									map[string]any{
										"lit": "pages",
									},
									map[string]any{
										"var": "page_id",
									},
									map[string]any{
										"lit": "custom_code",
									},
								},
								"parts": []any{
									"pages",
									"{page_id}",
									"custom_code",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.scripts`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "page_id",
											"orig": "page_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "63c720f9347c2139b248e552",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"page_id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/custom_code",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "custom_code",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"custom_code",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.scripts`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"site_id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/registered_scripts",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "registered_scripts",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"registered_scripts",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"site_id",
									},
								},
							},
						},
					},
					"remove": map[string]any{
						"input": "data",
						"name": "remove",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "DELETE",
								"orig": "/sites/{site_id}/custom_code",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "custom_code",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"custom_code",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"site_id",
									},
								},
							},
						},
					},
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "PUT",
								"orig": "/sites/{site_id}/custom_code",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "custom_code",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"custom_code",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"site_id",
									},
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{
						[]any{
							"$.main.kit.entity.page",
						},
						[]any{
							"$.main.kit.entity.site",
						},
					},
				},
			},
			"custom_font": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "axes",
						"title": "Axes",
						"type": "`$ARRAY`",
						"req": true,
						"op": map[string]any{
							"create": map[string]any{
								"type": "`$ARRAY`",
							},
						},
						"short": "Variable font axes.",
					},
					map[string]any{
						"name": "fileHash",
						"title": "File Hash",
						"type": "`$STRING`",
						"req": true,
						"short": "Lowercase hex MD5 hash of the font binary (exactly 32 characters)",
					},
					map[string]any{
						"name": "fileName",
						"title": "File Name",
						"type": "`$STRING`",
						"req": true,
						"short": "The file name supplied at upload time",
						"readOnly": true,
					},
					map[string]any{
						"name": "fontDisplay",
						"title": "Font Display",
						"type": "`$STRING`",
						"req": true,
						"op": map[string]any{
							"update": map[string]any{
								"type": "`$STRING`",
							},
						},
						"short": "The CSS font-display value",
					},
					map[string]any{
						"name": "fontFamily",
						"title": "Font Family",
						"type": "`$STRING`",
						"req": true,
						"op": map[string]any{
							"update": map[string]any{
								"type": "`$STRING`",
							},
						},
						"short": "The CSS font-family name.",
					},
					map[string]any{
						"name": "format",
						"title": "Format",
						"type": "`$STRING`",
						"req": true,
						"short": "The font file format, derived from the file extension.",
						"readOnly": true,
					},
					map[string]any{
						"name": "hostedUrl",
						"title": "Hosted Url",
						"type": "`$STRING`",
						"req": true,
						"short": "CDN URL for the font binary",
						"readOnly": true,
						"format": "uri",
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
						"req": true,
						"short": "Unique identifier for the custom font",
						"readOnly": true,
						"format": "objectid",
					},
					map[string]any{
						"name": "italic",
						"title": "Italic",
						"type": "`$BOOLEAN`",
						"req": true,
						"op": map[string]any{
							"update": map[string]any{
								"type": "`$BOOLEAN`",
							},
						},
						"short": "Whether the font is italic",
					},
					map[string]any{
						"name": "weight",
						"title": "Weight",
						"type": "`$INTEGER`",
						"req": true,
						"op": map[string]any{
							"update": map[string]any{
								"type": "`$INTEGER`",
							},
						},
						"short": "The CSS font-weight value (1–1000)",
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "custom_font",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/sites/{site_id}/custom_fonts",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "custom_fonts",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"custom_fonts",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": map[string]any{
										"axes": "`reqdata.axis`",
										"fileHash": "`reqdata.file_hash`",
										"fileName": "`reqdata.file_name`",
										"fontDisplay": "`reqdata.font_display`",
										"fontFamily": "`reqdata.font_family`",
										"italic": "`reqdata.italic`",
										"weight": "`reqdata.weight`",
									},
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"site_id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/sites/{site_id}/custom_fonts/batchCreate",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "custom_fonts",
									},
									map[string]any{
										"lit": "batchCreate",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"custom_fonts",
									"batchCreate",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": map[string]any{
										"items": "`reqdata.item`",
									},
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"$action": "batch_create",
									"exist": []any{
										"site_id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/sites/{site_id}/custom_fonts/batchDelete",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "custom_fonts",
									},
									map[string]any{
										"lit": "batchDelete",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"custom_fonts",
									"batchDelete",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": map[string]any{
										"items": "`reqdata.item`",
									},
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"$action": "batch_delete",
									"exist": []any{
										"site_id",
									},
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/custom_fonts",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "custom_fonts",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"custom_fonts",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
									"query": []any{
										map[string]any{
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 100,
										},
										map[string]any{
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 0,
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"limit",
										"offset",
										"site_id",
									},
								},
							},
						},
					},
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/custom_fonts/{font_id}",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "custom_fonts",
									},
									map[string]any{
										"var": "id",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"custom_fonts",
									"{id}",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"font_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.customFont`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "font_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "66f3a1b2c4d5e6f7a8b9c0d1",
										},
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
										"site_id",
									},
								},
							},
						},
					},
					"remove": map[string]any{
						"input": "data",
						"name": "remove",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "DELETE",
								"orig": "/sites/{site_id}/custom_fonts/{font_id}",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "custom_fonts",
									},
									map[string]any{
										"var": "id",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"custom_fonts",
									"{id}",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"font_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "font_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "66f3a1b2c4d5e6f7a8b9c0d1",
										},
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
										"site_id",
									},
								},
							},
						},
					},
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "PATCH",
								"orig": "/sites/{site_id}/custom_fonts/{font_id}",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "custom_fonts",
									},
									map[string]any{
										"var": "id",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"custom_fonts",
									"{id}",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"font_id": "id",
									},
								},
								"transform": map[string]any{
									"req": map[string]any{
										"fontDisplay": "`reqdata.font_display`",
										"fontFamily": "`reqdata.font_family`",
										"italic": "`reqdata.italic`",
										"weight": "`reqdata.weight`",
									},
									"res": "`body.customFont`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "font_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "66f3a1b2c4d5e6f7a8b9c0d1",
										},
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
										"site_id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "PUT",
								"orig": "/sites/{site_id}/custom_fonts/{font_id}/file",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "custom_fonts",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "file",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"custom_fonts",
									"{id}",
									"file",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"font_id": "id",
									},
								},
								"transform": map[string]any{
									"req": map[string]any{
										"axes": "`reqdata.axis`",
										"fileHash": "`reqdata.file_hash`",
										"fileName": "`reqdata.file_name`",
									},
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "font_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "66f3a1b2c4d5e6f7a8b9c0d1",
										},
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"$action": "file",
									"exist": []any{
										"id",
										"site_id",
									},
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{
						[]any{
							"$.main.kit.entity.site",
						},
					},
				},
			},
			"form": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "createdOn",
						"title": "Created On",
						"type": "`$STRING`",
						"short": "Date that the Form was created on",
						"format": "date-time",
					},
					map[string]any{
						"name": "dateSubmitted",
						"title": "Date Submitted",
						"type": "`$STRING`",
						"short": "Date that the Form was submitted on",
						"format": "date-time",
					},
					map[string]any{
						"name": "displayName",
						"title": "Display Name",
						"type": "`$STRING`",
						"short": "The Form name displayed on the site",
					},
					map[string]any{
						"name": "fields",
						"title": "Fields",
						"type": "`$OBJECT`",
						"short": "A collection of form field objects",
					},
					map[string]any{
						"name": "formElementId",
						"title": "Form Element Id",
						"type": "`$STRING`",
						"short": "The unique ID of the Form element",
					},
					map[string]any{
						"name": "formId",
						"title": "Form Id",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "formResponse",
						"title": "Form Response",
						"type": "`$OBJECT`",
						"short": "The data submitted in the Form",
					},
					map[string]any{
						"name": "formSubmissionData",
						"title": "Form Submission Data",
						"type": "`$OBJECT`",
						"short": "An existing **hidden field** defined on the form schema, and the corresponding value to set",
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
						"short": "The unique ID for the Form",
						"format": "objectid",
					},
					map[string]any{
						"name": "lastUpdated",
						"title": "Last Updated",
						"type": "`$STRING`",
						"short": "Date that the Form was last updated on",
						"format": "date-time",
					},
					map[string]any{
						"name": "localeId",
						"title": "Locale Id",
						"type": "`$STRING`",
						"short": "The ID of the locale the form was submitted from.",
						"format": "objectid",
					},
					map[string]any{
						"name": "pageId",
						"title": "Page Id",
						"type": "`$STRING`",
						"short": "The unique ID for the Page on which the Form is placed",
						"format": "objectid",
					},
					map[string]any{
						"name": "pageName",
						"title": "Page Name",
						"type": "`$STRING`",
						"short": "The user-visible name of the Page where the Form is placed",
					},
					map[string]any{
						"name": "responseSettings",
						"title": "Response Settings",
						"type": "`$OBJECT`",
						"short": "Settings for form responses",
					},
					map[string]any{
						"name": "siteDomainId",
						"title": "Site Domain Id",
						"type": "`$STRING`",
						"short": "The unique ID corresponding to the site's Domain name",
						"format": "objectid",
					},
					map[string]any{
						"name": "siteId",
						"title": "Site Id",
						"type": "`$STRING`",
						"short": "The unique ID of the Site the Form belongs to",
						"format": "objectid",
					},
					map[string]any{
						"name": "workspaceId",
						"title": "Workspace Id",
						"type": "`$STRING`",
						"short": "The unique ID of the Workspace the Site belongs to",
						"format": "objectid",
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "form",
				"op": map[string]any{
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/form_submissions",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "form_submissions",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"form_submissions",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
									"query": []any{
										map[string]any{
											"name": "element_id",
											"orig": "element_id",
											"type": "`$STRING`",
											"kind": "query",
											"example": "18259716-3e5a-646a-5f41-5dc4b9405aa0",
										},
										map[string]any{
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 100,
										},
										map[string]any{
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 0,
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"element_id",
										"limit",
										"offset",
										"site_id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/forms/{form_id}/submissions",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "forms",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "submissions",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"forms",
									"{id}",
									"submissions",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"form_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "form_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
									"query": []any{
										map[string]any{
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 100,
										},
										map[string]any{
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 0,
										},
									},
								},
								"select": map[string]any{
									"$action": "submission",
									"exist": []any{
										"id",
										"limit",
										"offset",
										"site_id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/forms/{form_id}/submissions",
								"segments": []any{
									map[string]any{
										"lit": "forms",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "submissions",
									},
								},
								"parts": []any{
									"forms",
									"{id}",
									"submissions",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"form_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "form_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
									"query": []any{
										map[string]any{
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 100,
										},
										map[string]any{
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 0,
										},
									},
								},
								"select": map[string]any{
									"$action": "submission",
									"exist": []any{
										"id",
										"limit",
										"offset",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/forms",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "forms",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"forms",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
									"query": []any{
										map[string]any{
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 100,
										},
										map[string]any{
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 0,
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"limit",
										"offset",
										"site_id",
									},
								},
							},
						},
					},
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/form_submissions/{form_submission_id}",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "form_submissions",
									},
									map[string]any{
										"var": "form_submission_id",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"form_submissions",
									"{form_submission_id}",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.formResponse`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "form_submission_id",
											"orig": "form_submission_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"form_submission_id",
										"site_id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/form_submissions/{form_submission_id}",
								"segments": []any{
									map[string]any{
										"lit": "form_submissions",
									},
									map[string]any{
										"var": "form_submission_id",
									},
								},
								"parts": []any{
									"form_submissions",
									"{form_submission_id}",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.formResponse`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "form_submission_id",
											"orig": "form_submission_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"form_submission_id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/forms/{form_id}",
								"segments": []any{
									map[string]any{
										"lit": "forms",
									},
									map[string]any{
										"var": "id",
									},
								},
								"parts": []any{
									"forms",
									"{id}",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"form_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "form_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
									},
								},
							},
						},
					},
					"remove": map[string]any{
						"input": "data",
						"name": "remove",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "DELETE",
								"orig": "/sites/{site_id}/form_submissions/{form_submission_id}",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "form_submissions",
									},
									map[string]any{
										"var": "form_submission_id",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"form_submissions",
									"{form_submission_id}",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "form_submission_id",
											"orig": "form_submission_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"form_submission_id",
										"site_id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "DELETE",
								"orig": "/form_submissions/{form_submission_id}",
								"segments": []any{
									map[string]any{
										"lit": "form_submissions",
									},
									map[string]any{
										"var": "form_submission_id",
									},
								},
								"parts": []any{
									"form_submissions",
									"{form_submission_id}",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "form_submission_id",
											"orig": "form_submission_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"form_submission_id",
									},
								},
							},
						},
					},
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "PATCH",
								"orig": "/sites/{site_id}/form_submissions/{form_submission_id}",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "form_submissions",
									},
									map[string]any{
										"var": "form_submission_id",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"form_submissions",
									"{form_submission_id}",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.formResponse`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "form_submission_id",
											"orig": "form_submission_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"form_submission_id",
										"site_id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "PATCH",
								"orig": "/form_submissions/{form_submission_id}",
								"segments": []any{
									map[string]any{
										"lit": "form_submissions",
									},
									map[string]any{
										"var": "form_submission_id",
									},
								},
								"parts": []any{
									"form_submissions",
									"{form_submission_id}",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.formResponse`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "form_submission_id",
											"orig": "form_submission_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"form_submission_id",
									},
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{
						[]any{
							"$.main.kit.entity.site",
						},
						[]any{
							"$.main.kit.entity.site",
						},
					},
				},
			},
			"inventory": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
						"short": "Unique identifier for a SKU item",
						"readOnly": true,
						"format": "objectid",
					},
					map[string]any{
						"name": "inventoryType",
						"title": "Inventory Type",
						"type": "`$STRING`",
						"op": map[string]any{
							"update": map[string]any{
								"req": true,
								"type": "`$STRING`",
							},
						},
						"short": "infinite or finite",
					},
					map[string]any{
						"name": "quantity",
						"title": "Quantity",
						"type": "`$NUMBER`",
						"short": "Total quantity of items remaining in inventory (if inventoryType is finite)",
					},
					map[string]any{
						"name": "updateQuantity",
						"title": "Update Quantity",
						"type": "`$NUMBER`",
						"short": "Adds this quantity to currently store quantity.",
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "inventory",
				"op": map[string]any{
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/collections/{sku_collection_id}/items/{sku_id}/inventory",
								"segments": []any{
									map[string]any{
										"lit": "collections",
									},
									map[string]any{
										"var": "collection_id",
									},
									map[string]any{
										"lit": "items",
									},
									map[string]any{
										"var": "item_id",
									},
									map[string]any{
										"lit": "inventory",
									},
								},
								"parts": []any{
									"collections",
									"{collection_id}",
									"items",
									"{item_id}",
									"inventory",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"sku_collection_id": "collection_id",
										"sku_id": "item_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "collection_id",
											"orig": "sku_collection_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "6377a7c4b7a79608c34a46f7",
										},
										map[string]any{
											"name": "item_id",
											"orig": "sku_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "5e8518516e147040726cc415",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"collection_id",
										"item_id",
									},
								},
							},
						},
					},
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "PATCH",
								"orig": "/collections/{sku_collection_id}/items/{sku_id}/inventory",
								"segments": []any{
									map[string]any{
										"lit": "collections",
									},
									map[string]any{
										"var": "collection_id",
									},
									map[string]any{
										"lit": "items",
									},
									map[string]any{
										"var": "item_id",
									},
									map[string]any{
										"lit": "inventory",
									},
								},
								"parts": []any{
									"collections",
									"{collection_id}",
									"items",
									"{item_id}",
									"inventory",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"sku_collection_id": "collection_id",
										"sku_id": "item_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "collection_id",
											"orig": "sku_collection_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "6377a7c4b7a79608c34a46f7",
										},
										map[string]any{
											"name": "item_id",
											"orig": "sku_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "5e8518516e147040726cc415",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"collection_id",
										"item_id",
									},
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{
						[]any{
							"$.main.kit.entity.collection",
							"$.main.kit.entity.item",
						},
					},
				},
			},
			"item": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "cmsLocaleId",
						"title": "Cms Locale Id",
						"type": "`$STRING`",
						"short": "Identifier for the locale of the CMS item",
					},
					map[string]any{
						"name": "createdOn",
						"title": "Created On",
						"type": "`$STRING`",
						"op": map[string]any{
							"list": map[string]any{
								"req": true,
								"type": "`$STRING`",
							},
						},
						"short": "The date the item was created",
						"readOnly": true,
						"format": "date-string",
					},
					map[string]any{
						"name": "fieldData",
						"title": "Field Data",
						"type": "`$OBJECT`",
						"op": map[string]any{
							"list": map[string]any{
								"req": true,
								"type": "`$OBJECT`",
							},
						},
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
						"op": map[string]any{
							"list": map[string]any{
								"req": true,
								"type": "`$STRING`",
							},
						},
						"short": "Unique identifier for the Item",
						"readOnly": true,
					},
					map[string]any{
						"name": "isArchived",
						"title": "Is Archived",
						"type": "`$BOOLEAN`",
						"short": "Boolean determining if the Item is set to archived",
					},
					map[string]any{
						"name": "isDraft",
						"title": "Is Draft",
						"type": "`$BOOLEAN`",
						"short": "Sets the item's draft state.",
					},
					map[string]any{
						"name": "items",
						"title": "Items",
						"type": "`$ARRAY`",
					},
					map[string]any{
						"name": "lastPublished",
						"title": "Last Published",
						"type": "`$STRING`",
						"op": map[string]any{
							"list": map[string]any{
								"req": true,
								"type": "`$STRING`",
							},
						},
						"short": "The date the item was last published",
						"readOnly": true,
						"format": "date-string",
					},
					map[string]any{
						"name": "lastUpdated",
						"title": "Last Updated",
						"type": "`$STRING`",
						"op": map[string]any{
							"list": map[string]any{
								"req": true,
								"type": "`$STRING`",
							},
						},
						"short": "The date the item was last updated",
						"readOnly": true,
						"format": "date-string",
					},
					map[string]any{
						"name": "name",
						"title": "Name",
						"type": "`$STRING`",
						"req": true,
						"short": "Name of the Item",
					},
					map[string]any{
						"name": "slug",
						"title": "Slug",
						"type": "`$STRING`",
						"req": true,
						"short": "URL structure of the Item in your site.",
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "item",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/collections/{collection_id}/items",
								"segments": []any{
									map[string]any{
										"lit": "collections",
									},
									map[string]any{
										"var": "collection_id",
									},
									map[string]any{
										"lit": "items",
									},
								},
								"parts": []any{
									"collections",
									"{collection_id}",
									"items",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "collection_id",
											"orig": "collection_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63fc8c9a982ac9b8b745",
										},
									},
									"query": []any{
										map[string]any{
											"name": "skip_invalid_file",
											"orig": "skip_invalid_file",
											"type": "`$BOOLEAN`",
											"kind": "query",
											"example": true,
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"collection_id",
										"skip_invalid_file",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/collections/{collection_id}/items/bulk",
								"segments": []any{
									map[string]any{
										"lit": "collections",
									},
									map[string]any{
										"var": "collection_id",
									},
									map[string]any{
										"lit": "items",
									},
									map[string]any{
										"lit": "bulk",
									},
								},
								"parts": []any{
									"collections",
									"{collection_id}",
									"items",
									"bulk",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "collection_id",
											"orig": "collection_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63fc8c9a982ac9b8b745",
										},
									},
									"query": []any{
										map[string]any{
											"name": "skip_invalid_file",
											"orig": "skip_invalid_file",
											"type": "`$BOOLEAN`",
											"kind": "query",
											"example": true,
										},
									},
								},
								"select": map[string]any{
									"$action": "bulk",
									"exist": []any{
										"collection_id",
										"skip_invalid_file",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/collections/{collection_id}/items/live",
								"segments": []any{
									map[string]any{
										"lit": "collections",
									},
									map[string]any{
										"var": "collection_id",
									},
									map[string]any{
										"lit": "items",
									},
									map[string]any{
										"lit": "live",
									},
								},
								"parts": []any{
									"collections",
									"{collection_id}",
									"items",
									"live",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "collection_id",
											"orig": "collection_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63fc8c9a982ac9b8b745",
										},
									},
									"query": []any{
										map[string]any{
											"name": "skip_invalid_file",
											"orig": "skip_invalid_file",
											"type": "`$BOOLEAN`",
											"kind": "query",
											"example": true,
										},
									},
								},
								"select": map[string]any{
									"$action": "live",
									"exist": []any{
										"collection_id",
										"skip_invalid_file",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/collections/{collection_id}/items/publish",
								"segments": []any{
									map[string]any{
										"lit": "collections",
									},
									map[string]any{
										"var": "collection_id",
									},
									map[string]any{
										"lit": "items",
									},
									map[string]any{
										"lit": "publish",
									},
								},
								"parts": []any{
									"collections",
									"{collection_id}",
									"items",
									"publish",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "collection_id",
											"orig": "collection_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63fc8c9a982ac9b8b745",
										},
									},
								},
								"select": map[string]any{
									"$action": "publish",
									"exist": []any{
										"collection_id",
									},
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/collections/{collection_id}/items",
								"segments": []any{
									map[string]any{
										"lit": "collections",
									},
									map[string]any{
										"var": "collection_id",
									},
									map[string]any{
										"lit": "items",
									},
								},
								"parts": []any{
									"collections",
									"{collection_id}",
									"items",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "collection_id",
											"orig": "collection_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63fc8c9a982ac9b8b745",
										},
									},
									"query": []any{
										map[string]any{
											"name": "cms_locale_id",
											"orig": "cms_locale_id",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "created_on",
											"orig": "created_on",
											"type": "`$OBJECT`",
											"kind": "query",
										},
										map[string]any{
											"name": "filter",
											"orig": "filter",
											"type": "`$OBJECT`",
											"kind": "query",
										},
										map[string]any{
											"name": "last_published",
											"orig": "last_published",
											"type": "`$OBJECT`",
											"kind": "query",
										},
										map[string]any{
											"name": "last_updated",
											"orig": "last_updated",
											"type": "`$OBJECT`",
											"kind": "query",
										},
										map[string]any{
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 100,
										},
										map[string]any{
											"name": "name",
											"orig": "name",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 0,
										},
										map[string]any{
											"name": "slug",
											"orig": "slug",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "sort",
											"orig": "sort",
											"type": "`$OBJECT`",
											"kind": "query",
										},
										map[string]any{
											"name": "sort_by",
											"orig": "sort_by",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "sort_order",
											"orig": "sort_order",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "translatable",
											"orig": "translatable",
											"type": "`$STRING`",
											"kind": "query",
											"example": "65427cf400e02b306eaa04a0",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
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
										"translatable",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/collections/{collection_id}/items/live",
								"segments": []any{
									map[string]any{
										"lit": "collections",
									},
									map[string]any{
										"var": "collection_id",
									},
									map[string]any{
										"lit": "items",
									},
									map[string]any{
										"lit": "live",
									},
								},
								"parts": []any{
									"collections",
									"{collection_id}",
									"items",
									"live",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "collection_id",
											"orig": "collection_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63fc8c9a982ac9b8b745",
										},
									},
									"query": []any{
										map[string]any{
											"name": "cms_locale_id",
											"orig": "cms_locale_id",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "created_on",
											"orig": "created_on",
											"type": "`$OBJECT`",
											"kind": "query",
										},
										map[string]any{
											"name": "filter",
											"orig": "filter",
											"type": "`$OBJECT`",
											"kind": "query",
										},
										map[string]any{
											"name": "last_published",
											"orig": "last_published",
											"type": "`$OBJECT`",
											"kind": "query",
										},
										map[string]any{
											"name": "last_updated",
											"orig": "last_updated",
											"type": "`$OBJECT`",
											"kind": "query",
										},
										map[string]any{
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 100,
										},
										map[string]any{
											"name": "name",
											"orig": "name",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 0,
										},
										map[string]any{
											"name": "slug",
											"orig": "slug",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "sort",
											"orig": "sort",
											"type": "`$OBJECT`",
											"kind": "query",
										},
										map[string]any{
											"name": "sort_by",
											"orig": "sort_by",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "sort_order",
											"orig": "sort_order",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "translatable",
											"orig": "translatable",
											"type": "`$STRING`",
											"kind": "query",
											"example": "65427cf400e02b306eaa04a0",
										},
									},
								},
								"select": map[string]any{
									"$action": "live",
									"exist": []any{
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
										"translatable",
									},
								},
							},
						},
					},
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/collections/{collection_id}/items/{item_id}",
								"segments": []any{
									map[string]any{
										"lit": "collections",
									},
									map[string]any{
										"var": "collection_id",
									},
									map[string]any{
										"lit": "items",
									},
									map[string]any{
										"var": "id",
									},
								},
								"parts": []any{
									"collections",
									"{collection_id}",
									"items",
									"{id}",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"item_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.fieldData`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "collection_id",
											"orig": "collection_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63fc8c9a982ac9b8b745",
										},
										map[string]any{
											"name": "id",
											"orig": "item_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e64008c9a982ac9b8b754",
										},
									},
									"query": []any{
										map[string]any{
											"name": "cms_locale_id",
											"orig": "cms_locale_id",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "translatable",
											"orig": "translatable",
											"type": "`$STRING`",
											"kind": "query",
											"example": "65427cf400e02b306eaa04a0",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"cms_locale_id",
										"collection_id",
										"id",
										"translatable",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/collections/{collection_id}/items/{item_id}/live",
								"segments": []any{
									map[string]any{
										"lit": "collections",
									},
									map[string]any{
										"var": "collection_id",
									},
									map[string]any{
										"lit": "items",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "live",
									},
								},
								"parts": []any{
									"collections",
									"{collection_id}",
									"items",
									"{id}",
									"live",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"item_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.fieldData`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "collection_id",
											"orig": "collection_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63fc8c9a982ac9b8b745",
										},
										map[string]any{
											"name": "id",
											"orig": "item_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e64008c9a982ac9b8b754",
										},
									},
									"query": []any{
										map[string]any{
											"name": "cms_locale_id",
											"orig": "cms_locale_id",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "translatable",
											"orig": "translatable",
											"type": "`$STRING`",
											"kind": "query",
											"example": "65427cf400e02b306eaa04a0",
										},
									},
								},
								"select": map[string]any{
									"$action": "live",
									"exist": []any{
										"cms_locale_id",
										"collection_id",
										"id",
										"translatable",
									},
								},
							},
						},
					},
					"remove": map[string]any{
						"input": "data",
						"name": "remove",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "DELETE",
								"orig": "/collections/{collection_id}/items/{item_id}",
								"segments": []any{
									map[string]any{
										"lit": "collections",
									},
									map[string]any{
										"var": "collection_id",
									},
									map[string]any{
										"lit": "items",
									},
									map[string]any{
										"var": "id",
									},
								},
								"parts": []any{
									"collections",
									"{collection_id}",
									"items",
									"{id}",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"item_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "collection_id",
											"orig": "collection_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63fc8c9a982ac9b8b745",
										},
										map[string]any{
											"name": "id",
											"orig": "item_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e64008c9a982ac9b8b754",
										},
									},
									"query": []any{
										map[string]any{
											"name": "cms_locale_id",
											"orig": "cms_locale_id",
											"type": "`$STRING`",
											"kind": "query",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"cms_locale_id",
										"collection_id",
										"id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "DELETE",
								"orig": "/collections/{collection_id}/items/{item_id}/live",
								"segments": []any{
									map[string]any{
										"lit": "collections",
									},
									map[string]any{
										"var": "collection_id",
									},
									map[string]any{
										"lit": "items",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "live",
									},
								},
								"parts": []any{
									"collections",
									"{collection_id}",
									"items",
									"{id}",
									"live",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"item_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "collection_id",
											"orig": "collection_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63fc8c9a982ac9b8b745",
										},
										map[string]any{
											"name": "id",
											"orig": "item_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e64008c9a982ac9b8b754",
										},
									},
									"query": []any{
										map[string]any{
											"name": "cms_locale_id",
											"orig": "cms_locale_id",
											"type": "`$STRING`",
											"kind": "query",
										},
									},
								},
								"select": map[string]any{
									"$action": "live",
									"exist": []any{
										"cms_locale_id",
										"collection_id",
										"id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "DELETE",
								"orig": "/collections/{collection_id}/items",
								"segments": []any{
									map[string]any{
										"lit": "collections",
									},
									map[string]any{
										"var": "collection_id",
									},
									map[string]any{
										"lit": "items",
									},
								},
								"parts": []any{
									"collections",
									"{collection_id}",
									"items",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "collection_id",
											"orig": "collection_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63fc8c9a982ac9b8b745",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"collection_id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "DELETE",
								"orig": "/collections/{collection_id}/items/live",
								"segments": []any{
									map[string]any{
										"lit": "collections",
									},
									map[string]any{
										"var": "collection_id",
									},
									map[string]any{
										"lit": "items",
									},
									map[string]any{
										"lit": "live",
									},
								},
								"parts": []any{
									"collections",
									"{collection_id}",
									"items",
									"live",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "collection_id",
											"orig": "collection_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63fc8c9a982ac9b8b745",
										},
									},
								},
								"select": map[string]any{
									"$action": "live",
									"exist": []any{
										"collection_id",
									},
								},
							},
						},
					},
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "PATCH",
								"orig": "/collections/{collection_id}/items/{item_id}",
								"segments": []any{
									map[string]any{
										"lit": "collections",
									},
									map[string]any{
										"var": "collection_id",
									},
									map[string]any{
										"lit": "items",
									},
									map[string]any{
										"var": "id",
									},
								},
								"parts": []any{
									"collections",
									"{collection_id}",
									"items",
									"{id}",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"item_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.fieldData`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "collection_id",
											"orig": "collection_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63fc8c9a982ac9b8b745",
										},
										map[string]any{
											"name": "id",
											"orig": "item_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e64008c9a982ac9b8b754",
										},
									},
									"query": []any{
										map[string]any{
											"name": "skip_invalid_file",
											"orig": "skip_invalid_file",
											"type": "`$BOOLEAN`",
											"kind": "query",
											"example": true,
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"collection_id",
										"id",
										"skip_invalid_file",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "PATCH",
								"orig": "/collections/{collection_id}/items/{item_id}/live",
								"segments": []any{
									map[string]any{
										"lit": "collections",
									},
									map[string]any{
										"var": "collection_id",
									},
									map[string]any{
										"lit": "items",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "live",
									},
								},
								"parts": []any{
									"collections",
									"{collection_id}",
									"items",
									"{id}",
									"live",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"item_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.fieldData`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "collection_id",
											"orig": "collection_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63fc8c9a982ac9b8b745",
										},
										map[string]any{
											"name": "id",
											"orig": "item_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e64008c9a982ac9b8b754",
										},
									},
									"query": []any{
										map[string]any{
											"name": "skip_invalid_file",
											"orig": "skip_invalid_file",
											"type": "`$BOOLEAN`",
											"kind": "query",
											"example": true,
										},
									},
								},
								"select": map[string]any{
									"$action": "live",
									"exist": []any{
										"collection_id",
										"id",
										"skip_invalid_file",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "PATCH",
								"orig": "/collections/{collection_id}/items",
								"segments": []any{
									map[string]any{
										"lit": "collections",
									},
									map[string]any{
										"var": "collection_id",
									},
									map[string]any{
										"lit": "items",
									},
								},
								"parts": []any{
									"collections",
									"{collection_id}",
									"items",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "collection_id",
											"orig": "collection_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63fc8c9a982ac9b8b745",
										},
									},
									"query": []any{
										map[string]any{
											"name": "skip_invalid_file",
											"orig": "skip_invalid_file",
											"type": "`$BOOLEAN`",
											"kind": "query",
											"example": true,
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"collection_id",
										"skip_invalid_file",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "PATCH",
								"orig": "/collections/{collection_id}/items/live",
								"segments": []any{
									map[string]any{
										"lit": "collections",
									},
									map[string]any{
										"var": "collection_id",
									},
									map[string]any{
										"lit": "items",
									},
									map[string]any{
										"lit": "live",
									},
								},
								"parts": []any{
									"collections",
									"{collection_id}",
									"items",
									"live",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "collection_id",
											"orig": "collection_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63fc8c9a982ac9b8b745",
										},
									},
									"query": []any{
										map[string]any{
											"name": "skip_invalid_file",
											"orig": "skip_invalid_file",
											"type": "`$BOOLEAN`",
											"kind": "query",
											"example": true,
										},
									},
								},
								"select": map[string]any{
									"$action": "live",
									"exist": []any{
										"collection_id",
										"skip_invalid_file",
									},
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{
						[]any{
							"$.main.kit.entity.collection",
						},
					},
				},
			},
			"meta": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "application",
						"title": "Application",
						"type": "`$OBJECT`",
					},
					map[string]any{
						"name": "authorization",
						"title": "Authorization",
						"type": "`$OBJECT`",
						"short": "The Authorization object",
					},
					map[string]any{
						"name": "email",
						"title": "Email",
						"type": "`$STRING`",
						"short": "The user's email address",
						"format": "email",
					},
					map[string]any{
						"name": "firstName",
						"title": "First Name",
						"type": "`$STRING`",
						"short": "The user's first name",
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
						"short": "The unique ID of the user",
						"format": "objectid",
					},
					map[string]any{
						"name": "lastName",
						"title": "Last Name",
						"type": "`$STRING`",
						"short": "The user's last name",
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "meta",
				"op": map[string]any{
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/token/authorized_by",
								"segments": []any{
									map[string]any{
										"lit": "token",
									},
									map[string]any{
										"lit": "authorized_by",
									},
								},
								"parts": []any{
									"token",
									"authorized_by",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
							},
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/token/introspect",
								"segments": []any{
									map[string]any{
										"lit": "token",
									},
									map[string]any{
										"lit": "introspect",
									},
								},
								"parts": []any{
									"token",
									"introspect",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"order": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "acceptedOn",
						"title": "Accepted On",
						"type": "`$STRING`",
						"short": "The ISO8601 timestamp that an Order was placed.",
						"format": "date-time",
					},
					map[string]any{
						"name": "allAddresses",
						"title": "All Addresses",
						"type": "`$ARRAY`",
						"short": "All addresses provided by the customer during the ordering flow.",
					},
					map[string]any{
						"name": "applicationFee",
						"title": "Application Fee",
						"type": "`$ANY`",
						"short": "The application fee assessed by the platform",
					},
					map[string]any{
						"name": "billingAddress",
						"title": "Billing Address",
						"type": "`$ANY`",
						"short": "The billing address",
					},
					map[string]any{
						"name": "comment",
						"title": "Comment",
						"type": "`$STRING`",
						"short": "A comment string for this Order, which is editable by API user (not used by Webflow).",
					},
					map[string]any{
						"name": "customData",
						"title": "Custom Data",
						"type": "`$ARRAY`",
						"short": "An array of additional inputs for custom order data gathering.",
					},
					map[string]any{
						"name": "customerInfo",
						"title": "Customer Info",
						"type": "`$ANY`",
						"short": "An object with the keys `fullName` and `email`.",
					},
					map[string]any{
						"name": "customerPaid",
						"title": "Customer Paid",
						"type": "`$ANY`",
						"short": "The total paid by the customer",
					},
					map[string]any{
						"name": "disputeLastStatus",
						"title": "Dispute Last Status",
						"type": "`$STRING`",
						"short": "If an order was disputed by the customer, then this key will be set with the [dispute's status](https://stripe.com/docs/api#dispute_object-status).",
					},
					map[string]any{
						"name": "disputeUpdatedOn",
						"title": "Dispute Updated On",
						"type": "`$STRING`",
						"short": "If an Order has been disputed by the customer, this key will be set to the ISO8601 timestamp of the last update received.",
						"format": "date-time",
					},
					map[string]any{
						"name": "disputedOn",
						"title": "Disputed On",
						"type": "`$STRING`",
						"short": "When an Order is marked as 'disputed', this field represents the timestamp of the fulfillment in ISO8601 format.",
						"format": "date-time",
					},
					map[string]any{
						"name": "downloadFiles",
						"title": "Download Files",
						"type": "`$ARRAY`",
						"short": "An array of downloadable file objects.",
					},
					map[string]any{
						"name": "fulfilledOn",
						"title": "Fulfilled On",
						"type": "`$STRING`",
						"short": "When an Order is marked as 'fulfilled', this field represents the timestamp of the fulfillment in ISO8601 format.",
						"format": "date-time",
					},
					map[string]any{
						"name": "hasDownloads",
						"title": "Has Downloads",
						"type": "`$BOOLEAN`",
						"short": "A boolean indicating whether the order contains one or more purchased items that are downloadable.",
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "isCustomerDeleted",
						"title": "Is Customer Deleted",
						"type": "`$BOOLEAN`",
						"short": "A boolean indicating whether the customer has been deleted from the site.",
					},
					map[string]any{
						"name": "isShippingRequired",
						"title": "Is Shipping Required",
						"type": "`$BOOLEAN`",
						"short": "A boolean indicating whether the order contains one or more purchased items that require shipping.",
					},
					map[string]any{
						"name": "metadata",
						"title": "Metadata",
						"type": "`$OBJECT`",
					},
					map[string]any{
						"name": "netAmount",
						"title": "Net Amount",
						"type": "`$ANY`",
						"short": "The net amount after application fees",
					},
					map[string]any{
						"name": "orderComment",
						"title": "Order Comment",
						"type": "`$STRING`",
						"short": "A comment that the customer left when making their Order",
					},
					map[string]any{
						"name": "orderId",
						"title": "Order Id",
						"type": "`$STRING`",
						"short": "The order ID.",
						"readOnly": true,
					},
					map[string]any{
						"name": "paymentProcessor",
						"title": "Payment Processor",
						"type": "`$STRING`",
						"short": "A string indicating the payment processor used for this order.",
					},
					map[string]any{
						"name": "paypalDetails",
						"title": "Paypal Details",
						"type": "`$OBJECT`",
					},
					map[string]any{
						"name": "purchasedItems",
						"title": "Purchased Items",
						"type": "`$ARRAY`",
						"short": "An array of all things that the Customer purchased.",
					},
					map[string]any{
						"name": "purchasedItemsCount",
						"title": "Purchased Items Count",
						"type": "`$NUMBER`",
						"short": "The sum of all 'count' fields in 'purchasedItems'.",
					},
					map[string]any{
						"name": "refundedOn",
						"title": "Refunded On",
						"type": "`$STRING`",
						"short": "When an Order is marked as 'refunded', this field represents the timestamp of the fulfillment in ISO8601 format.",
						"format": "date-time",
					},
					map[string]any{
						"name": "shippingAddress",
						"title": "Shipping Address",
						"type": "`$ANY`",
						"short": "The shipping address",
					},
					map[string]any{
						"name": "shippingProvider",
						"title": "Shipping Provider",
						"type": "`$STRING`",
						"short": "A string editable by the API user to note the shipping provider used (not used by Webflow).",
					},
					map[string]any{
						"name": "shippingTracking",
						"title": "Shipping Tracking",
						"type": "`$STRING`",
						"short": "A string editable by the API user to note the shipping tracking number for the order (not used by Webflow).",
					},
					map[string]any{
						"name": "shippingTrackingURL",
						"title": "Shipping Tracking Url",
						"type": "`$STRING`",
						"short": "URL to track order shipment",
						"format": "uri",
					},
					map[string]any{
						"name": "status",
						"title": "Status",
						"type": "`$STRING`",
						"short": "The status of the Order",
					},
					map[string]any{
						"name": "stripeCard",
						"title": "Stripe Card",
						"type": "`$ANY`",
						"short": "Details on the card used to fulfill this order, if this order was finalized with Stripe.",
					},
					map[string]any{
						"name": "stripeDetails",
						"title": "Stripe Details",
						"type": "`$ANY`",
						"short": "An object with various Stripe IDs, useful for linking into the stripe dashboard.",
					},
					map[string]any{
						"name": "totals",
						"title": "Totals",
						"type": "`$ANY`",
						"short": "An object describing various pricing totals",
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "order",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/sites/{site_id}/orders/{order_id}/fulfill",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "orders",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "fulfill",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"orders",
									"{id}",
									"fulfill",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"order_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "order_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "5e8518516e147040726cc415",
										},
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"$action": "fulfill",
									"exist": []any{
										"id",
										"site_id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/sites/{site_id}/orders/{order_id}/refund",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "orders",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "refund",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"orders",
									"{id}",
									"refund",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"order_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "order_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "5e8518516e147040726cc415",
										},
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"$action": "refund",
									"exist": []any{
										"id",
										"site_id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/sites/{site_id}/orders/{order_id}/unfulfill",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "orders",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "unfulfill",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"orders",
									"{id}",
									"unfulfill",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"order_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "order_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "5e8518516e147040726cc415",
										},
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"$action": "unfulfill",
									"exist": []any{
										"id",
										"site_id",
									},
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/orders",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "orders",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"orders",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
									"query": []any{
										map[string]any{
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 100,
										},
										map[string]any{
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 0,
										},
										map[string]any{
											"name": "status",
											"orig": "status",
											"type": "`$STRING`",
											"kind": "query",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"limit",
										"offset",
										"site_id",
										"status",
									},
								},
							},
						},
					},
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/orders/{order_id}",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "orders",
									},
									map[string]any{
										"var": "id",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"orders",
									"{id}",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"order_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "order_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "5e8518516e147040726cc415",
										},
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
										"site_id",
									},
								},
							},
						},
					},
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "PATCH",
								"orig": "/sites/{site_id}/orders/{order_id}",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "orders",
									},
									map[string]any{
										"var": "id",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"orders",
									"{id}",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"order_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "order_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "5e8518516e147040726cc415",
										},
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
										"site_id",
									},
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{
						[]any{
							"$.main.kit.entity.site",
						},
					},
				},
			},
			"page": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "archived",
						"title": "Archived",
						"type": "`$BOOLEAN`",
						"short": "Whether the Page has been archived",
						"readOnly": true,
					},
					map[string]any{
						"name": "branchId",
						"title": "Branch Id",
						"type": "`$STRING`",
						"short": "If the Page is a Branch of another Page, this is the ID of the Branch",
						"format": "objectid",
					},
					map[string]any{
						"name": "canBranch",
						"title": "Can Branch",
						"type": "`$BOOLEAN`",
						"short": "Indicates whether the Page supports [Page Branching](https://university.webflow.com/lesson/page-branching).",
						"readOnly": true,
					},
					map[string]any{
						"name": "collectionId",
						"title": "Collection Id",
						"type": "`$STRING`",
						"short": "Unique identifier for a linked Collection, value will be null if the Page is not part of a Collection.",
						"readOnly": true,
						"format": "objectid",
					},
					map[string]any{
						"name": "createdOn",
						"title": "Created On",
						"type": "`$STRING`",
						"short": "The date the Page was created",
						"readOnly": true,
						"format": "date-time",
					},
					map[string]any{
						"name": "draft",
						"title": "Draft",
						"type": "`$BOOLEAN`",
						"short": "Whether the Page is a draft",
						"readOnly": true,
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
						"req": true,
						"short": "Unique identifier for the Page",
						"format": "objectid",
					},
					map[string]any{
						"name": "isBranch",
						"title": "Is Branch",
						"type": "`$BOOLEAN`",
						"short": "Indicates whether the Page is a Branch of another Page [Page Branching](https://university.webflow.com/lesson/page-branching)",
						"readOnly": true,
					},
					map[string]any{
						"name": "lastUpdated",
						"title": "Last Updated",
						"type": "`$STRING`",
						"short": "The date the Page was most recently updated",
						"readOnly": true,
						"format": "date-time",
					},
					map[string]any{
						"name": "localeId",
						"title": "Locale Id",
						"type": "`$STRING`",
						"short": "Unique ID of the page locale",
						"readOnly": true,
						"format": "objectid",
					},
					map[string]any{
						"name": "openGraph",
						"title": "Open Graph",
						"type": "`$OBJECT`",
						"short": "Open Graph fields for the Page",
					},
					map[string]any{
						"name": "parentId",
						"title": "Parent Id",
						"type": "`$STRING`",
						"short": "Identifier of the parent folder",
						"readOnly": true,
						"format": "objectid",
					},
					map[string]any{
						"name": "publishedPath",
						"title": "Published Path",
						"type": "`$STRING`",
						"short": "Relative path of the published page URL",
						"readOnly": true,
					},
					map[string]any{
						"name": "seo",
						"title": "Seo",
						"type": "`$OBJECT`",
						"short": "SEO-related fields for the Page",
					},
					map[string]any{
						"name": "siteId",
						"title": "Site Id",
						"type": "`$STRING`",
						"short": "Unique identifier for the Site",
						"readOnly": true,
						"format": "objectid",
					},
					map[string]any{
						"name": "slug",
						"title": "Slug",
						"type": "`$STRING`",
						"short": "slug of the Page (derived from title)",
					},
					map[string]any{
						"name": "title",
						"title": "Title",
						"type": "`$STRING`",
						"short": "Title of the Page",
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "page",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/pages/{page_id}/dom",
								"segments": []any{
									map[string]any{
										"lit": "pages",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "dom",
									},
								},
								"parts": []any{
									"pages",
									"{id}",
									"dom",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"page_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "page_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "63c720f9347c2139b248e552",
										},
									},
									"query": []any{
										map[string]any{
											"name": "locale_id",
											"orig": "locale_id",
											"type": "`$STRING`",
											"kind": "query",
											"reqd": true,
										},
									},
								},
								"select": map[string]any{
									"$action": "dom",
									"exist": []any{
										"id",
										"locale_id",
									},
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/pages/{page_id}/dom",
								"segments": []any{
									map[string]any{
										"lit": "pages",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "dom",
									},
								},
								"parts": []any{
									"pages",
									"{id}",
									"dom",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"page_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "page_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "63c720f9347c2139b248e552",
										},
									},
									"query": []any{
										map[string]any{
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 100,
										},
										map[string]any{
											"name": "locale_id",
											"orig": "locale_id",
											"type": "`$STRING`",
											"kind": "query",
											"example": "65427cf400e02b306eaa04a0",
										},
										map[string]any{
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 0,
										},
										map[string]any{
											"name": "translatable",
											"orig": "translatable",
											"type": "`$STRING`",
											"kind": "query",
											"example": "65427cf400e02b306eaa04a0",
										},
									},
								},
								"select": map[string]any{
									"$action": "dom",
									"exist": []any{
										"id",
										"limit",
										"locale_id",
										"offset",
										"translatable",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/pages",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "pages",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"pages",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
									"query": []any{
										map[string]any{
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 100,
										},
										map[string]any{
											"name": "locale_id",
											"orig": "locale_id",
											"type": "`$STRING`",
											"kind": "query",
											"example": "65427cf400e02b306eaa04a0",
										},
										map[string]any{
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 0,
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"limit",
										"locale_id",
										"offset",
										"site_id",
									},
								},
							},
						},
					},
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/pages/{page_id}",
								"segments": []any{
									map[string]any{
										"lit": "pages",
									},
									map[string]any{
										"var": "id",
									},
								},
								"parts": []any{
									"pages",
									"{id}",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"page_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "page_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "63c720f9347c2139b248e552",
										},
									},
									"query": []any{
										map[string]any{
											"name": "locale_id",
											"orig": "locale_id",
											"type": "`$STRING`",
											"kind": "query",
											"example": "65427cf400e02b306eaa04a0",
										},
										map[string]any{
											"name": "translatable",
											"orig": "translatable",
											"type": "`$STRING`",
											"kind": "query",
											"example": "65427cf400e02b306eaa04a0",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
										"locale_id",
										"translatable",
									},
								},
							},
						},
					},
					"remove": map[string]any{
						"input": "data",
						"name": "remove",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "DELETE",
								"orig": "/pages/{page_id}/custom_code",
								"segments": []any{
									map[string]any{
										"lit": "pages",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "custom_code",
									},
								},
								"parts": []any{
									"pages",
									"{id}",
									"custom_code",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"page_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "page_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "63c720f9347c2139b248e552",
										},
									},
								},
								"select": map[string]any{
									"$action": "custom_code",
									"exist": []any{
										"id",
									},
								},
							},
						},
					},
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "PUT",
								"orig": "/pages/{page_id}",
								"segments": []any{
									map[string]any{
										"lit": "pages",
									},
									map[string]any{
										"var": "id",
									},
								},
								"parts": []any{
									"pages",
									"{id}",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"page_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "page_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "63c720f9347c2139b248e552",
										},
									},
									"query": []any{
										map[string]any{
											"name": "locale_id",
											"orig": "locale_id",
											"type": "`$STRING`",
											"kind": "query",
											"example": "65427cf400e02b306eaa04a0",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
										"locale_id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "PUT",
								"orig": "/pages/{page_id}/custom_code",
								"segments": []any{
									map[string]any{
										"lit": "pages",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "custom_code",
									},
								},
								"parts": []any{
									"pages",
									"{id}",
									"custom_code",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"page_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "page_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "63c720f9347c2139b248e552",
										},
									},
								},
								"select": map[string]any{
									"$action": "custom_code",
									"exist": []any{
										"id",
									},
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{
						[]any{
							"$.main.kit.entity.site",
						},
					},
				},
			},
			"product": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "category",
						"title": "Category",
						"type": "`$ARRAY`",
						"short": "The category your product belongs to.",
					},
					map[string]any{
						"name": "defaultsku",
						"title": "Defaultsku",
						"type": "`$STRING`",
						"short": "The default SKU associated with this product.",
						"format": "objectid",
					},
					map[string]any{
						"name": "description",
						"title": "Description",
						"type": "`$STRING`",
						"short": "A description of your product",
					},
					map[string]any{
						"name": "ecproducttype",
						"title": "Ecproducttype",
						"type": "`$STRING`",
						"short": "<a href=\"https://university.webflow.com/lesson/add-and-manage-products-and-categories?topics=ecommerce#how-to-understand-product-types\">Product types.</a> Enums reflect the following values in order: Physical, Digital, Service, Advanced\"",
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "name",
						"title": "Name",
						"type": "`$STRING`",
						"short": "Name of the Product",
					},
					map[string]any{
						"name": "product",
						"title": "Product",
						"type": "`$OBJECT`",
						"op": map[string]any{
							"create": map[string]any{
								"req": true,
								"type": "`$OBJECT`",
							},
						},
						"short": "The Product object",
					},
					map[string]any{
						"name": "publishStatus",
						"title": "Publish Status",
						"type": "`$STRING`",
						"short": "Indicate whether your Product should be set as \"staging\" or \"live\"",
					},
					map[string]any{
						"name": "shippable",
						"title": "Shippable",
						"type": "`$BOOLEAN`",
						"short": "Boolean determining if the Product is shippable",
					},
					map[string]any{
						"name": "sku",
						"title": "Sku",
						"type": "`$OBJECT`",
						"req": true,
						"op": map[string]any{
							"update": map[string]any{
								"type": "`$OBJECT`",
							},
						},
						"short": "The SKU object",
					},
					map[string]any{
						"name": "skuproperties",
						"title": "Skuproperties",
						"type": "`$ARRAY`",
						"short": "Variant types to include in SKUs",
					},
					map[string]any{
						"name": "skus",
						"title": "Skus",
						"type": "`$ARRAY`",
						"short": "A list of SKU Objects",
					},
					map[string]any{
						"name": "slug",
						"title": "Slug",
						"type": "`$STRING`",
						"short": "URL structure of the Product in your site.",
					},
					map[string]any{
						"name": "taxcategory",
						"title": "Taxcategory",
						"type": "`$STRING`",
						"short": "Product tax class",
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "product",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/sites/{site_id}/products",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "products",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"products",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": map[string]any{
										"product": "`reqdata`",
									},
									"res": "`body.product`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"site_id",
									},
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/products",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "products",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"products",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
									"query": []any{
										map[string]any{
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 100,
										},
										map[string]any{
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 0,
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"limit",
										"offset",
										"site_id",
									},
								},
							},
						},
					},
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/products/{product_id}",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "products",
									},
									map[string]any{
										"var": "id",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"products",
									"{id}",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"product_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.product`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "product_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63fc8c9a982ac9b8b745",
										},
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
										"site_id",
									},
								},
							},
						},
					},
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "PATCH",
								"orig": "/sites/{site_id}/products/{product_id}",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "products",
									},
									map[string]any{
										"var": "id",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"products",
									"{id}",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"product_id": "id",
									},
								},
								"transform": map[string]any{
									"req": map[string]any{
										"product": "`reqdata`",
									},
									"res": "`body.fieldData`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "product_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63fc8c9a982ac9b8b745",
										},
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
										"site_id",
									},
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{
						[]any{
							"$.main.kit.entity.site",
						},
					},
				},
			},
			"products__skus": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "compareatprice",
						"title": "Compareatprice",
						"type": "`$OBJECT`",
						"short": "comparison price of SKU",
					},
					map[string]any{
						"name": "ecskubillingmethod",
						"title": "Ecskubillingmethod",
						"type": "`$STRING`",
						"short": "[Billing method](https://help.webflow.com/hc/en-us/articles/33961432087955-Add-and-manage-products-and-categories#billing-methods)for the SKU",
					},
					map[string]any{
						"name": "ecskusubscriptionplan",
						"title": "Ecskusubscriptionplan",
						"type": "`$OBJECT`",
						"short": "[Subscription plan](https://help.webflow.com/hc/en-us/articles/33961432087955-Add-and-manage-products-and-categories#subscription) for the SKU",
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "mainimage",
						"title": "Mainimage",
						"type": "`$STRING`",
						"short": "The URL for the main image of the SKU",
					},
					map[string]any{
						"name": "name",
						"title": "Name",
						"type": "`$STRING`",
						"req": true,
						"short": "Name of the Product",
					},
					map[string]any{
						"name": "price",
						"title": "Price",
						"type": "`$OBJECT`",
						"req": true,
						"short": "price of SKU",
					},
					map[string]any{
						"name": "publishStatus",
						"title": "Publish Status",
						"type": "`$STRING`",
						"short": "Indicate whether your Product should be set as \"staging\" or \"live\"",
					},
					map[string]any{
						"name": "sku",
						"title": "Sku",
						"type": "`$STRING`",
						"op": map[string]any{
							"update": map[string]any{
								"req": true,
								"type": "`$OBJECT`",
							},
						},
						"short": "A unique identifier for the SKU",
					},
					map[string]any{
						"name": "skuproperties",
						"title": "Skuproperties",
						"type": "`$ARRAY`",
						"short": "The properties of the SKU",
					},
					map[string]any{
						"name": "skus",
						"title": "Skus",
						"type": "`$ARRAY`",
						"req": true,
						"short": "An array of the SKU data your are adding",
					},
					map[string]any{
						"name": "skuvalues",
						"title": "Skuvalues",
						"type": "`$OBJECT`",
						"short": "A mapping between SKU properties and their values, represented as key-value pairs.",
					},
					map[string]any{
						"name": "slug",
						"title": "Slug",
						"type": "`$STRING`",
						"req": true,
						"short": "URL structure of the Product in your site.",
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "products__skus",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/sites/{site_id}/products/{product_id}/skus",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "products",
									},
									map[string]any{
										"var": "product_id",
									},
									map[string]any{
										"lit": "skus",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"products",
									"{product_id}",
									"skus",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "product_id",
											"orig": "product_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63fc8c9a982ac9b8b745",
										},
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"product_id",
										"site_id",
									},
								},
							},
						},
					},
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "PATCH",
								"orig": "/sites/{site_id}/products/{product_id}/skus/{sku_id}",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "products",
									},
									map[string]any{
										"var": "product_id",
									},
									map[string]any{
										"lit": "skus",
									},
									map[string]any{
										"var": "id",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"products",
									"{product_id}",
									"skus",
									"{id}",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"sku_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.fieldData`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "sku_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "5e8518516e147040726cc415",
										},
										map[string]any{
											"name": "product_id",
											"orig": "product_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63fc8c9a982ac9b8b745",
										},
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
										"product_id",
										"site_id",
									},
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{
						[]any{
							"$.main.kit.entity.site",
							"$.main.kit.entity.product",
						},
					},
				},
			},
			"setting": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "createdOn",
						"title": "Created On",
						"type": "`$STRING`",
						"short": "Date that the Site was created on",
						"readOnly": true,
						"format": "date-time",
					},
					map[string]any{
						"name": "defaultCurrency",
						"title": "Default Currency",
						"type": "`$STRING`",
						"short": "The three-letter ISO currency code for the Site",
					},
					map[string]any{
						"name": "siteId",
						"title": "Site Id",
						"type": "`$STRING`",
						"short": "The identifier of the Site",
						"readOnly": true,
						"format": "objectid",
					},
				},
				"name": "setting",
				"op": map[string]any{
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/ecommerce/settings",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "ecommerce",
									},
									map[string]any{
										"lit": "settings",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"ecommerce",
									"settings",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"site_id",
									},
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{
						[]any{
							"$.main.kit.entity.site",
						},
					},
				},
			},
			"site": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "createdOn",
						"title": "Created On",
						"type": "`$STRING`",
						"short": "Date the Site was created",
						"format": "date-time",
					},
					map[string]any{
						"name": "customDomains",
						"title": "Custom Domains",
						"type": "`$ARRAY`",
					},
					map[string]any{
						"name": "dataCollectionEnabled",
						"title": "Data Collection Enabled",
						"type": "`$BOOLEAN`",
						"short": "Indicates if data collection is enabled for the site.",
					},
					map[string]any{
						"name": "dataCollectionType",
						"title": "Data Collection Type",
						"type": "`$STRING`",
						"short": "The type of data collection enabled for the site.",
					},
					map[string]any{
						"name": "displayName",
						"title": "Display Name",
						"type": "`$STRING`",
						"short": "Name given to Site",
					},
					map[string]any{
						"name": "fromUrl",
						"title": "From Url",
						"type": "`$STRING`",
						"short": "The source URL path that will be redirected.",
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
						"req": true,
						"op": map[string]any{
							"update": map[string]any{
								"type": "`$STRING`",
							},
						},
						"short": "Unique identifier for the Site",
						"readOnly": true,
						"format": "objectid",
					},
					map[string]any{
						"name": "lastPublished",
						"title": "Last Published",
						"type": "`$STRING`",
						"short": "Date the Site was last published",
						"format": "date-time",
					},
					map[string]any{
						"name": "lastUpdated",
						"title": "Last Updated",
						"type": "`$STRING`",
						"short": "Date the Site was last updated",
						"format": "date-time",
					},
					map[string]any{
						"name": "locales",
						"title": "Locales",
						"type": "`$OBJECT`",
					},
					map[string]any{
						"name": "name",
						"title": "Name",
						"type": "`$STRING`",
						"req": true,
						"op": map[string]any{
							"update": map[string]any{
								"type": "`$STRING`",
							},
						},
						"short": "The name of the site",
					},
					map[string]any{
						"name": "parentFolderId",
						"title": "Parent Folder Id",
						"type": "`$STRING`",
						"short": "The ID of the parent folder the Site exists in",
						"format": "objectid",
					},
					map[string]any{
						"name": "previewUrl",
						"title": "Preview Url",
						"type": "`$STRING`",
						"short": "URL of a generated image for the given Site",
						"format": "uri",
					},
					map[string]any{
						"name": "shortName",
						"title": "Short Name",
						"type": "`$STRING`",
						"short": "Slugified version of name",
					},
					map[string]any{
						"name": "templateName",
						"title": "Template Name",
						"type": "`$STRING`",
						"short": "The workspace or marketplace template to use",
					},
					map[string]any{
						"name": "timeZone",
						"title": "Time Zone",
						"type": "`$STRING`",
						"short": "Site timezone set under Site Settings",
					},
					map[string]any{
						"name": "toUrl",
						"title": "To Url",
						"type": "`$STRING`",
						"short": "The target URL path where the user or client will be redirected.",
					},
					map[string]any{
						"name": "workspaceId",
						"title": "Workspace Id",
						"type": "`$STRING`",
						"short": "Unique identifier for the Workspace",
						"format": "objectid",
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "site",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/sites/{site_id}/publish",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "publish",
									},
								},
								"parts": []any{
									"sites",
									"{id}",
									"publish",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"$action": "publish",
									"exist": []any{
										"id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/sites/{site_id}/redirects",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "redirects",
									},
								},
								"parts": []any{
									"sites",
									"{id}",
									"redirects",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"$action": "redirect",
									"exist": []any{
										"id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/workspaces/{workspace_id}/sites",
								"segments": []any{
									map[string]any{
										"lit": "workspaces",
									},
									map[string]any{
										"var": "workspace_id",
									},
									map[string]any{
										"lit": "sites",
									},
								},
								"parts": []any{
									"workspaces",
									"{workspace_id}",
									"sites",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "workspace_id",
											"orig": "workspace_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"workspace_id",
									},
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/custom_domains",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "custom_domains",
									},
								},
								"parts": []any{
									"sites",
									"{id}",
									"custom_domains",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.customDomains`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"$action": "custom_domain",
									"exist": []any{
										"id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/integrations/google_tags",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "integrations",
									},
									map[string]any{
										"lit": "google_tags",
									},
								},
								"parts": []any{
									"sites",
									"{id}",
									"integrations",
									"google_tags",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.googleTagIds`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"$action": "integration_google_tag",
									"exist": []any{
										"id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/redirects",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "redirects",
									},
								},
								"parts": []any{
									"sites",
									"{id}",
									"redirects",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"$action": "redirect",
									"exist": []any{
										"id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/robots_txt",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "robots_txt",
									},
								},
								"parts": []any{
									"sites",
									"{id}",
									"robots_txt",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.rules`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"$action": "robots_txt",
									"exist": []any{
										"id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/sites",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
								},
								"parts": []any{
									"sites",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.sites`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
							},
						},
					},
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "id",
									},
								},
								"parts": []any{
									"sites",
									"{id}",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/plan",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "plan",
									},
								},
								"parts": []any{
									"sites",
									"{id}",
									"plan",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"$action": "plan",
									"exist": []any{
										"id",
									},
								},
							},
						},
					},
					"remove": map[string]any{
						"input": "data",
						"name": "remove",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "DELETE",
								"orig": "/sites/{site_id}/redirects/{redirect_id}",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "redirects",
									},
									map[string]any{
										"var": "redirect_id",
									},
								},
								"parts": []any{
									"sites",
									"{id}",
									"redirects",
									"{redirect_id}",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
										map[string]any{
											"name": "redirect_id",
											"orig": "redirect_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "66c4cb9a20cac35ed19500e6",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
										"redirect_id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "DELETE",
								"orig": "/sites/{site_id}/integrations/google_tags/{tag_id}",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "integrations",
									},
									map[string]any{
										"lit": "google_tags",
									},
									map[string]any{
										"var": "tag_id",
									},
								},
								"parts": []any{
									"sites",
									"{id}",
									"integrations",
									"google_tags",
									"{tag_id}",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
										map[string]any{
											"name": "tag_id",
											"orig": "tag_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "G-XXXXXXXXXX",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
										"tag_id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "DELETE",
								"orig": "/sites/{site_id}",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "id",
									},
								},
								"parts": []any{
									"sites",
									"{id}",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "DELETE",
								"orig": "/sites/{site_id}/integrations/google_tags",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "integrations",
									},
									map[string]any{
										"lit": "google_tags",
									},
								},
								"parts": []any{
									"sites",
									"{id}",
									"integrations",
									"google_tags",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"$action": "integration_google_tag",
									"exist": []any{
										"id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "DELETE",
								"orig": "/sites/{site_id}/robots_txt",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "robots_txt",
									},
								},
								"parts": []any{
									"sites",
									"{id}",
									"robots_txt",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"$action": "robots_txt",
									"exist": []any{
										"id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "DELETE",
								"orig": "/sites/{site_id}/well_known",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "well_known",
									},
								},
								"parts": []any{
									"sites",
									"{id}",
									"well_known",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"$action": "well_known",
									"exist": []any{
										"id",
									},
								},
							},
						},
					},
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "PATCH",
								"orig": "/sites/{site_id}/redirects/{redirect_id}",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "redirects",
									},
									map[string]any{
										"var": "redirect_id",
									},
								},
								"parts": []any{
									"sites",
									"{id}",
									"redirects",
									"{redirect_id}",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
										map[string]any{
											"name": "redirect_id",
											"orig": "redirect_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "66c4cb9a20cac35ed19500e6",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
										"redirect_id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "PATCH",
								"orig": "/sites/{site_id}",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "id",
									},
								},
								"parts": []any{
									"sites",
									"{id}",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "PATCH",
								"orig": "/sites/{site_id}/integrations/google_tags",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "integrations",
									},
									map[string]any{
										"lit": "google_tags",
									},
								},
								"parts": []any{
									"sites",
									"{id}",
									"integrations",
									"google_tags",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"$action": "integration_google_tag",
									"exist": []any{
										"id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "PATCH",
								"orig": "/sites/{site_id}/robots_txt",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "robots_txt",
									},
								},
								"parts": []any{
									"sites",
									"{id}",
									"robots_txt",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"$action": "robots_txt",
									"exist": []any{
										"id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "PUT",
								"orig": "/sites/{site_id}/robots_txt",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "robots_txt",
									},
								},
								"parts": []any{
									"sites",
									"{id}",
									"robots_txt",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"$action": "robots_txt",
									"exist": []any{
										"id",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "PUT",
								"orig": "/sites/{site_id}/well_known",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "well_known",
									},
								},
								"parts": []any{
									"sites",
									"{id}",
									"well_known",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"$action": "well_known",
									"exist": []any{
										"id",
									},
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"site_activity": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "site_activity",
				"op": map[string]any{
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/activity_logs",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "id",
									},
									map[string]any{
										"lit": "activity_logs",
									},
								},
								"parts": []any{
									"sites",
									"{id}",
									"activity_logs",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
									"query": []any{
										map[string]any{
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 100,
										},
										map[string]any{
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 0,
										},
									},
								},
								"select": map[string]any{
									"$action": "activity_logs",
									"exist": []any{
										"id",
										"limit",
										"offset",
									},
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"webhook": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "createdOn",
						"title": "Created On",
						"type": "`$STRING`",
						"short": "Date the Webhook registration was created",
						"readOnly": true,
						"format": "date-time",
					},
					map[string]any{
						"name": "filter",
						"title": "Filter",
						"type": "`$OBJECT`",
						"short": "Only supported for the `form_submission` trigger type.",
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
						"short": "Unique identifier for the Webhook registration",
						"readOnly": true,
						"format": "objectid",
					},
					map[string]any{
						"name": "lastTriggered",
						"title": "Last Triggered",
						"type": "`$STRING`",
						"short": "Date the Webhook instance was last triggered",
						"readOnly": true,
						"format": "date-time",
					},
					map[string]any{
						"name": "name",
						"title": "Name",
						"type": "`$STRING`",
						"short": "The name of the form you'd like to recieve notifications for.",
					},
					map[string]any{
						"name": "siteId",
						"title": "Site Id",
						"type": "`$STRING`",
						"short": "Unique identifier for the Site the Webhook is registered in",
						"readOnly": true,
						"format": "objectid",
					},
					map[string]any{
						"name": "triggerType",
						"title": "Trigger Type",
						"type": "`$STRING`",
						"short": "The type of event that triggered the request.",
					},
					map[string]any{
						"name": "url",
						"title": "Url",
						"type": "`$STRING`",
						"short": "URL to send the Webhook payload to",
					},
					map[string]any{
						"name": "workspaceId",
						"title": "Workspace Id",
						"type": "`$STRING`",
						"short": "Unique identifier for the Workspace the Webhook is registered in",
						"readOnly": true,
						"format": "objectid",
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "webhook",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/sites/{site_id}/webhooks",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "webhooks",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"webhooks",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.filter`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"site_id",
									},
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/webhooks",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "site_id",
									},
									map[string]any{
										"lit": "webhooks",
									},
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"webhooks",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "site_id",
											"orig": "site_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e63e98c9a982ac9b8b741",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"site_id",
									},
								},
							},
						},
					},
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/webhooks/{webhook_id}",
								"segments": []any{
									map[string]any{
										"lit": "webhooks",
									},
									map[string]any{
										"var": "id",
									},
								},
								"parts": []any{
									"webhooks",
									"{id}",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"webhook_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.filter`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "webhook_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e64008c9a982ac9b8b754",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
									},
								},
							},
						},
					},
					"remove": map[string]any{
						"input": "data",
						"name": "remove",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "DELETE",
								"orig": "/webhooks/{webhook_id}",
								"segments": []any{
									map[string]any{
										"lit": "webhooks",
									},
									map[string]any{
										"var": "id",
									},
								},
								"parts": []any{
									"webhooks",
									"{id}",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"webhook_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "webhook_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "580e64008c9a982ac9b8b754",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
									},
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{
						[]any{
							"$.main.kit.entity.site",
						},
					},
				},
			},
			"workspce_audit_log": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "actor",
						"title": "Actor",
						"type": "`$OBJECT`",
					},
					map[string]any{
						"name": "timestamp",
						"title": "Timestamp",
						"type": "`$STRING`",
						"format": "date-time",
					},
					map[string]any{
						"name": "workspace",
						"title": "Workspace",
						"type": "`$OBJECT`",
					},
				},
				"name": "workspce_audit_log",
				"op": map[string]any{
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/workspaces/{workspace_id_or_slug}/audit_logs",
								"segments": []any{
									map[string]any{
										"lit": "workspaces",
									},
									map[string]any{
										"var": "workspace_id_or_slug",
									},
									map[string]any{
										"lit": "audit_logs",
									},
								},
								"parts": []any{
									"workspaces",
									"{workspace_id_or_slug}",
									"audit_logs",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "workspace_id_or_slug",
											"orig": "workspace_id_or_slug",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "hitchhikers-workspace",
										},
									},
									"query": []any{
										map[string]any{
											"name": "event_type",
											"orig": "event_type",
											"type": "`$STRING`",
											"kind": "query",
											"example": "user_access",
										},
										map[string]any{
											"name": "from",
											"orig": "from",
											"type": "`$STRING`",
											"kind": "query",
											"example": "2025-06-22T16:00:31Z",
										},
										map[string]any{
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 100,
										},
										map[string]any{
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 0,
										},
										map[string]any{
											"name": "sort_order",
											"orig": "sort_order",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "to",
											"orig": "to",
											"type": "`$STRING`",
											"kind": "query",
											"example": "2025-07-22T16:00:31Z",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"event_type",
										"from",
										"limit",
										"offset",
										"sort_order",
										"to",
										"workspace_id_or_slug",
									},
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
		},
	}
}

// The plugin definitions the model selected per feature, as []any so a
// feature package can consume them without core naming its types. Empty
// when no active feature declares active plugin groups for this target.
var featurePlugins = map[string][]any{
}

// FeaturePlugins is the definitions list for one feature's chain.
func FeaturePlugins(name string) []any {
	return featurePlugins[name]
}

var (
	sharedConfigOnce sync.Once
	sharedConfigVal  map[string]any
)

// SharedConfig returns the process-wide config, built once on first use.
// The SDK reads the config on every request and never writes to it, so one
// instance is shared by every client rather than rebuilt per client.
//
// The returned map is shared: treat it as read-only. Callers that need to
// mutate should use MakeConfig, which always returns a fresh copy.
func SharedConfig() map[string]any {
	sharedConfigOnce.Do(func() {
		sharedConfigVal = MakeConfig()
	})
	return sharedConfigVal
}

func makeFeature(name string) Feature {
	switch name {
	case "debug":
		if NewDebugFeatureFunc != nil {
			return NewDebugFeatureFunc()
		}
	case "idempotency":
		if NewIdempotencyFeatureFunc != nil {
			return NewIdempotencyFeatureFunc()
		}
	case "metrics":
		if NewMetricsFeatureFunc != nil {
			return NewMetricsFeatureFunc()
		}
	case "paging":
		if NewPagingFeatureFunc != nil {
			return NewPagingFeatureFunc()
		}
	case "ratelimit":
		if NewRatelimitFeatureFunc != nil {
			return NewRatelimitFeatureFunc()
		}
	case "retry":
		if NewRetryFeatureFunc != nil {
			return NewRetryFeatureFunc()
		}
	case "test":
		if NewTestFeatureFunc != nil {
			return NewTestFeatureFunc()
		}
	case "timeout":
		if NewTimeoutFeatureFunc != nil {
			return NewTimeoutFeatureFunc()
		}
	default:
		if NewBaseFeatureFunc != nil {
			return NewBaseFeatureFunc()
		}
	}
	return nil
}
