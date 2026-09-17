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
						"req": true,
						"short": "Identifier for the dimension value.",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "averageSeconds",
						"req": true,
						"short": "Average time on page for this bucket, in seconds, in units of the request's `metricScope`.",
						"type": "`$NUMBER`",
					},
					map[string]any{
						"name": "cmsContext",
						"short": "CMS collection-list rendering context for the event.",
						"type": "`$ARRAY`",
					},
					map[string]any{
						"name": "collectionId",
						"short": "Identifier of the CMS collection this page belongs to.",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "componentContext",
						"short": "Component rendering context for the event.",
						"type": "`$ARRAY`",
					},
					map[string]any{
						"name": "count",
						"req": true,
						"short": "Non-negative count for this dimension value, in units of the request's `metricScope`.",
						"type": "`$INTEGER`",
					},
					map[string]any{
						"name": "eventId",
						"req": true,
						"short": "Opaque identifier of the event.",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "itemSlug",
						"short": "Slug of the CMS item this row represents.",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "name",
						"op": map[string]any{
							"list": map[string]any{
								"type": "`$STRING`",
							},
						},
						"req": true,
						"short": "Display label for the dimension value.",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "pageId",
						"op": map[string]any{
							"list": map[string]any{
								"type": "`$STRING`",
							},
						},
						"req": true,
						"short": "Identifier of the Webflow page.",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "pageName",
						"short": "Display name of the associated page.",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "pageviewCount",
						"req": true,
						"short": "Pageviews recorded for this page during the requested window.",
						"type": "`$INTEGER`",
					},
					map[string]any{
						"name": "sessionCount",
						"req": true,
						"short": "Sessions attributed to this page during the requested window.",
						"type": "`$INTEGER`",
					},
					map[string]any{
						"name": "timeseries",
						"short": "Daily pageview timeseries for this page over the requested window.",
						"type": "`$ARRAY`",
					},
					map[string]any{
						"format": "date-time",
						"name": "timestamp",
						"req": true,
						"short": "Start of the daily bucket, in ISO 8601 / RFC 3339 format.",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "title",
						"req": true,
						"short": "Display title for the page.",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "userCount",
						"req": true,
						"short": "Unique users that visited this page during the requested window.",
						"type": "`$INTEGER`",
					},
				},
				"name": "analyze",
				"op": map[string]any{
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"example": "Chrome",
											"kind": "query",
											"name": "browser",
											"orig": "browser",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "US",
											"kind": "query",
											"name": "country",
											"orig": "country",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "desktop",
											"kind": "query",
											"name": "device_type",
											"orig": "device_type",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "region",
											"kind": "query",
											"name": "dimension",
											"orig": "dimension",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "2026-04-08T00:00:00Z",
											"kind": "query",
											"name": "end_time",
											"orig": "end_time",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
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
											"kind": "query",
											"name": "filter",
											"orig": "filter",
											"type": "`$OBJECT`",
										},
										map[string]any{
											"example": 10,
											"kind": "query",
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
										},
										map[string]any{
											"example": "session",
											"kind": "query",
											"name": "metric_scope",
											"orig": "metric_scope",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "/towels",
											"kind": "query",
											"name": "page_path",
											"orig": "page_path",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "google.com",
											"kind": "query",
											"name": "referrer",
											"orig": "referrer",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "2026-04-01T00:00:00Z",
											"kind": "query",
											"name": "start_time",
											"orig": "start_time",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "SO",
											"kind": "query",
											"name": "traffic_source",
											"orig": "traffic_source",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "dont-panic-2026",
											"kind": "query",
											"name": "utm_campaign",
											"orig": "utm_campaign",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "email",
											"kind": "query",
											"name": "utm_medium",
											"orig": "utm_medium",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "hitchhikers-guide",
											"kind": "query",
											"name": "utm_source",
											"orig": "utm_source",
											"type": "`$STRING`",
										},
									},
								},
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
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"analyze",
									"reports",
									"top_dimensions",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"example": "Chrome",
											"kind": "query",
											"name": "browser",
											"orig": "browser",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "US",
											"kind": "query",
											"name": "country",
											"orig": "country",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "desktop",
											"kind": "query",
											"name": "device_type",
											"orig": "device_type",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "2026-04-08T00:00:00Z",
											"kind": "query",
											"name": "end_time",
											"orig": "end_time",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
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
											"kind": "query",
											"name": "filter",
											"orig": "filter",
											"type": "`$OBJECT`",
										},
										map[string]any{
											"example": 25,
											"kind": "query",
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
										},
										map[string]any{
											"example": "/towels",
											"kind": "query",
											"name": "page_path",
											"orig": "page_path",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "google.com",
											"kind": "query",
											"name": "referrer",
											"orig": "referrer",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "session",
											"kind": "query",
											"name": "sort_by",
											"orig": "sort_by",
											"type": "`$ANY`",
										},
										map[string]any{
											"example": "2026-04-01T00:00:00Z",
											"kind": "query",
											"name": "start_time",
											"orig": "start_time",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": map[string]any{
												"bucketTimeZone": "UTC",
											},
											"kind": "query",
											"name": "timeseries",
											"orig": "timeseries",
											"type": "`$OBJECT`",
										},
										map[string]any{
											"example": "SO",
											"kind": "query",
											"name": "traffic_source",
											"orig": "traffic_source",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "dont-panic-2026",
											"kind": "query",
											"name": "utm_campaign",
											"orig": "utm_campaign",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "email",
											"kind": "query",
											"name": "utm_medium",
											"orig": "utm_medium",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "hitchhikers-guide",
											"kind": "query",
											"name": "utm_source",
											"orig": "utm_source",
											"type": "`$STRING`",
										},
									},
								},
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
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"analyze",
									"reports",
									"top_pages",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"example": "Chrome",
											"kind": "query",
											"name": "browser",
											"orig": "browser",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "UTC",
											"kind": "query",
											"name": "bucket_time_zone",
											"orig": "bucket_time_zone",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "US",
											"kind": "query",
											"name": "country",
											"orig": "country",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "desktop",
											"kind": "query",
											"name": "device_type",
											"orig": "device_type",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "2026-04-08T00:00:00Z",
											"kind": "query",
											"name": "end_time",
											"orig": "end_time",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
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
											"kind": "query",
											"name": "filter",
											"orig": "filter",
											"type": "`$OBJECT`",
										},
										map[string]any{
											"example": "session",
											"kind": "query",
											"name": "metric_scope",
											"orig": "metric_scope",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "/towels",
											"kind": "query",
											"name": "page_path",
											"orig": "page_path",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "google.com",
											"kind": "query",
											"name": "referrer",
											"orig": "referrer",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "2026-04-01T00:00:00Z",
											"kind": "query",
											"name": "start_time",
											"orig": "start_time",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "SO",
											"kind": "query",
											"name": "traffic_source",
											"orig": "traffic_source",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "dont-panic-2026",
											"kind": "query",
											"name": "utm_campaign",
											"orig": "utm_campaign",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "email",
											"kind": "query",
											"name": "utm_medium",
											"orig": "utm_medium",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "hitchhikers-guide",
											"kind": "query",
											"name": "utm_source",
											"orig": "utm_source",
											"type": "`$STRING`",
										},
									},
								},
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
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"analyze",
									"reports",
									"traffic",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"example": "Chrome",
											"kind": "query",
											"name": "browser",
											"orig": "browser",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "US",
											"kind": "query",
											"name": "country",
											"orig": "country",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "desktop",
											"kind": "query",
											"name": "device_type",
											"orig": "device_type",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "2026-04-08T00:00:00Z",
											"kind": "query",
											"name": "end_time",
											"orig": "end_time",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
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
											"kind": "query",
											"name": "filter",
											"orig": "filter",
											"type": "`$OBJECT`",
										},
										map[string]any{
											"example": "session",
											"kind": "query",
											"name": "metric_scope",
											"orig": "metric_scope",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "/towels",
											"kind": "query",
											"name": "page_path",
											"orig": "page_path",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "google.com",
											"kind": "query",
											"name": "referrer",
											"orig": "referrer",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "2026-04-01T00:00:00Z",
											"kind": "query",
											"name": "start_time",
											"orig": "start_time",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": map[string]any{
												"bucketTimeZone": "UTC",
												"granularityPeriod": "day",
											},
											"kind": "query",
											"name": "timeseries",
											"orig": "timeseries",
											"type": "`$OBJECT`",
										},
										map[string]any{
											"example": "SO",
											"kind": "query",
											"name": "traffic_source",
											"orig": "traffic_source",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "dont-panic-2026",
											"kind": "query",
											"name": "utm_campaign",
											"orig": "utm_campaign",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "email",
											"kind": "query",
											"name": "utm_medium",
											"orig": "utm_medium",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "hitchhikers-guide",
											"kind": "query",
											"name": "utm_source",
											"orig": "utm_source",
											"type": "`$STRING`",
										},
									},
								},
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
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"analyze",
									"reports",
									"time_on_page",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"example": "Chrome",
											"kind": "query",
											"name": "browser",
											"orig": "browser",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "US",
											"kind": "query",
											"name": "country",
											"orig": "country",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "desktop",
											"kind": "query",
											"name": "device_type",
											"orig": "device_type",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "2026-04-08T00:00:00Z",
											"kind": "query",
											"name": "end_time",
											"orig": "end_time",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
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
											"kind": "query",
											"name": "filter",
											"orig": "filter",
											"type": "`$OBJECT`",
										},
										map[string]any{
											"example": 25,
											"kind": "query",
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
										},
										map[string]any{
											"example": "/towels",
											"kind": "query",
											"name": "page_path",
											"orig": "page_path",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "2026-04-01T00:00:00Z",
											"kind": "query",
											"name": "start_time",
											"orig": "start_time",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": map[string]any{
												"bucketTimeZone": "UTC",
											},
											"kind": "query",
											"name": "timeseries",
											"orig": "timeseries",
											"type": "`$OBJECT`",
										},
										map[string]any{
											"example": "SO",
											"kind": "query",
											"name": "traffic_source",
											"orig": "traffic_source",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "dont-panic-2026",
											"kind": "query",
											"name": "utm_campaign",
											"orig": "utm_campaign",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "email",
											"kind": "query",
											"name": "utm_medium",
											"orig": "utm_medium",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "hitchhikers-guide",
											"kind": "query",
											"name": "utm_source",
											"orig": "utm_source",
											"type": "`$STRING`",
										},
									},
								},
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
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"analyze",
									"reports",
									"top_events",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{
						[]any{
							"site",
						},
					},
				},
			},
			"asset": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "CacheControl",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "Policy",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "XAmzAlgorithm",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "XAmzCredential",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "XAmzDate",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "XAmzSignature",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "acl",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "altText",
						"op": map[string]any{
							"update": map[string]any{
								"type": "`$STRING`",
							},
						},
						"req": true,
						"short": "The visual description of the asset",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "bucket",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "mime-type",
						"name": "contentType",
						"readOnly": true,
						"req": true,
						"short": "File format type",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "mime-type",
						"name": "contenttype",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "date-time",
						"name": "createdOn",
						"readOnly": true,
						"req": true,
						"short": "Date the asset metadata was created",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "displayName",
						"op": map[string]any{
							"update": map[string]any{
								"type": "`$STRING`",
							},
						},
						"req": true,
						"short": "Display name of the asset",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "fileHash",
						"req": true,
						"short": "MD5 hash of the file",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "fileName",
						"req": true,
						"short": "File name including file extension.",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "objectid",
						"name": "folderId",
						"short": "The ID of the folder the asset belongs to, or `null` if the asset is at the site root.",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "uri",
						"name": "hostedUrl",
						"readOnly": true,
						"req": true,
						"short": "Link to the asset",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "objectid",
						"name": "id",
						"readOnly": true,
						"req": true,
						"short": "Unique identifier for this asset",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "key",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "date-time",
						"name": "lastUpdated",
						"readOnly": true,
						"req": true,
						"short": "Date the asset metadata was last updated",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "originalFileName",
						"readOnly": true,
						"req": true,
						"short": "Original file name at the time of upload",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "parentFolder",
						"short": "ID of the Asset folder (optional)",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "objectid",
						"name": "siteId",
						"readOnly": true,
						"req": true,
						"short": "Unique identifier for the site that hosts this asset",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "size",
						"readOnly": true,
						"req": true,
						"short": "size in bytes",
						"type": "`$INTEGER`",
					},
					map[string]any{
						"name": "success_action_status",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "variants",
						"req": true,
						"short": "A list of [asset variants](https://help.webflow.com/hc/en-us/articles/33961378697107-Responsive-images) created by Webflow to serve your site responsively.",
						"type": "`$ARRAY`",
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
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.uploadDetails`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"assets",
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"kind": "query",
											"name": "folder_id",
											"orig": "folder_id",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": 100,
											"kind": "query",
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
										},
										map[string]any{
											"example": "65427cf400e02b306eaa04a0",
											"kind": "query",
											"name": "locale_id",
											"orig": "locale_id",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": 0,
											"kind": "query",
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
										},
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"folder_id",
										"limit",
										"locale_id",
										"offset",
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"assets",
								},
							},
						},
					},
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63fc8c9a982ac9b8b745",
											"kind": "param",
											"name": "id",
											"orig": "asset_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"example": "65427cf400e02b306eaa04a0",
											"kind": "query",
											"name": "locale_id",
											"orig": "locale_id",
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "GET",
								"orig": "/assets/{asset_id}",
								"rename": map[string]any{
									"param": map[string]any{
										"asset_id": "id",
									},
								},
								"segments": []any{
									map[string]any{
										"lit": "assets",
									},
									map[string]any{
										"var": "id",
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
										"locale_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"assets",
									"{id}",
								},
							},
						},
					},
					"remove": map[string]any{
						"input": "data",
						"name": "remove",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63fc8c9a982ac9b8b745",
											"kind": "param",
											"name": "id",
											"orig": "asset_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "DELETE",
								"orig": "/assets/{asset_id}",
								"rename": map[string]any{
									"param": map[string]any{
										"asset_id": "id",
									},
								},
								"segments": []any{
									map[string]any{
										"lit": "assets",
									},
									map[string]any{
										"var": "id",
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"assets",
									"{id}",
								},
							},
						},
					},
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63fc8c9a982ac9b8b745",
											"kind": "param",
											"name": "id",
											"orig": "asset_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"example": "65427cf400e02b306eaa04a0",
											"kind": "query",
											"name": "locale_id",
											"orig": "locale_id",
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "PATCH",
								"orig": "/assets/{asset_id}",
								"rename": map[string]any{
									"param": map[string]any{
										"asset_id": "id",
									},
								},
								"segments": []any{
									map[string]any{
										"lit": "assets",
									},
									map[string]any{
										"var": "id",
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
										"locale_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"assets",
									"{id}",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{
						[]any{
							"site",
						},
					},
				},
			},
			"asset_folder": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "assets",
						"short": "Array of Asset instances in the folder",
						"type": "`$ARRAY`",
					},
					map[string]any{
						"format": "date-time",
						"name": "createdOn",
						"short": "Date that the Asset Folder was created on",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "displayName",
						"op": map[string]any{
							"create": map[string]any{
								"req": true,
								"type": "`$STRING`",
							},
						},
						"short": "User visible name for the Asset Folder",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "objectid",
						"name": "id",
						"short": "Unique identifier for the Asset Folder",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "date-time",
						"name": "lastUpdated",
						"short": "Date that the Asset Folder was last updated on",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "parentFolder",
						"short": "Pointer to parent Asset Folder (or null if root)",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "objectid",
						"name": "siteId",
						"short": "The unique ID of the site the Asset Folder belongs to",
						"type": "`$STRING`",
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
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"asset_folders",
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"asset_folders",
								},
							},
						},
					},
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "6390c49774a71f0e3c1a08ee",
											"kind": "param",
											"name": "id",
											"orig": "asset_folder_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "GET",
								"orig": "/asset_folders/{asset_folder_id}",
								"rename": map[string]any{
									"param": map[string]any{
										"asset_folder_id": "id",
									},
								},
								"segments": []any{
									map[string]any{
										"lit": "asset_folders",
									},
									map[string]any{
										"var": "id",
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"asset_folders",
									"{id}",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{
						[]any{
							"site",
						},
					},
				},
			},
			"collection": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "additionalProperties",
						"type": "`$ANY`",
						"union": map[string]any{
							"branches": 5,
							"count": 1,
							"depth": 0,
						},
					},
					map[string]any{
						"format": "date-time",
						"name": "createdOn",
						"readOnly": true,
						"short": "The date the collection was created",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "displayName",
						"op": map[string]any{
							"list": map[string]any{
								"type": "`$STRING`",
							},
							"update": map[string]any{
								"type": "`$STRING`",
							},
						},
						"req": true,
						"short": "Name given to the Collection",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "fieldGroups",
						"short": "The list of field groups in the Collection",
						"type": "`$ARRAY`",
					},
					map[string]any{
						"name": "fields",
						"op": map[string]any{
							"create": map[string]any{
								"type": "`$ARRAY`",
							},
						},
						"req": true,
						"short": "The list of fields in the Collection",
						"type": "`$ARRAY`",
						"union": map[string]any{
							"branches": 5,
							"count": 1,
							"depth": 5,
						},
					},
					map[string]any{
						"name": "helpText",
						"short": "Additional text to help anyone filling out this field",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "objectid",
						"name": "id",
						"req": true,
						"short": "Unique identifier for a Collection",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "isRequired",
						"short": "Define whether a field is required in a collection",
						"type": "`$BOOLEAN`",
					},
					map[string]any{
						"format": "date-time",
						"name": "lastUpdated",
						"readOnly": true,
						"short": "The date the collection was last updated",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "singularName",
						"op": map[string]any{
							"list": map[string]any{
								"type": "`$STRING`",
							},
							"update": map[string]any{
								"type": "`$STRING`",
							},
						},
						"req": true,
						"short": "The name of one Item in Collection (e.g.",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "slug",
						"short": "Slug of Collection in Site URL structure",
						"type": "`$STRING`",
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
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63fc8c9a982ac9b8b745",
											"kind": "param",
											"name": "id",
											"orig": "collection_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "POST",
								"orig": "/collections/{collection_id}/fields",
								"rename": map[string]any{
									"param": map[string]any{
										"collection_id": "id",
									},
								},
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
								"select": map[string]any{
									"$action": "field",
									"exist": []any{
										"id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"collections",
									"{id}",
									"fields",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"collections",
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.collections`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"collections",
								},
							},
						},
					},
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63fc8c9a982ac9b8b745",
											"kind": "param",
											"name": "id",
											"orig": "collection_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "GET",
								"orig": "/collections/{collection_id}",
								"rename": map[string]any{
									"param": map[string]any{
										"collection_id": "id",
									},
								},
								"segments": []any{
									map[string]any{
										"lit": "collections",
									},
									map[string]any{
										"var": "id",
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"collections",
									"{id}",
								},
							},
						},
					},
					"remove": map[string]any{
						"input": "data",
						"name": "remove",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63fc8c9a982ac9b8b745",
											"kind": "param",
											"name": "field_id",
											"orig": "field_id",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "580e63fc8c9a982ac9b8b745",
											"kind": "param",
											"name": "id",
											"orig": "collection_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "DELETE",
								"orig": "/collections/{collection_id}/fields/{field_id}",
								"rename": map[string]any{
									"param": map[string]any{
										"collection_id": "id",
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"field_id",
										"id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"collections",
									"{id}",
									"fields",
									"{field_id}",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63fc8c9a982ac9b8b745",
											"kind": "param",
											"name": "id",
											"orig": "collection_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "DELETE",
								"orig": "/collections/{collection_id}",
								"rename": map[string]any{
									"param": map[string]any{
										"collection_id": "id",
									},
								},
								"segments": []any{
									map[string]any{
										"lit": "collections",
									},
									map[string]any{
										"var": "id",
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"collections",
									"{id}",
								},
							},
						},
					},
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63fc8c9a982ac9b8b745",
											"kind": "param",
											"name": "field_id",
											"orig": "field_id",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "580e63fc8c9a982ac9b8b745",
											"kind": "param",
											"name": "id",
											"orig": "collection_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "PATCH",
								"orig": "/collections/{collection_id}/fields/{field_id}",
								"rename": map[string]any{
									"param": map[string]any{
										"collection_id": "id",
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"field_id",
										"id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.validations`",
								},
								"parts": []any{
									"collections",
									"{id}",
									"fields",
									"{field_id}",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63fc8c9a982ac9b8b745",
											"kind": "param",
											"name": "id",
											"orig": "collection_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "PATCH",
								"orig": "/collections/{collection_id}",
								"rename": map[string]any{
									"param": map[string]any{
										"collection_id": "id",
									},
								},
								"segments": []any{
									map[string]any{
										"lit": "collections",
									},
									map[string]any{
										"var": "id",
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"collections",
									"{id}",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{
						[]any{
							"field",
						},
						[]any{
							"site",
						},
					},
				},
			},
			"comment": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "author",
						"req": true,
						"type": "`$OBJECT`",
					},
					map[string]any{
						"name": "breakpoint",
						"req": true,
						"short": "The breakpoint the comment was left on",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "content",
						"req": true,
						"short": "The content of the comment reply",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "date-string",
						"name": "createdOn",
						"req": true,
						"short": "The date the item was created",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "id",
						"req": true,
						"short": "Unique identifier for the comment thread",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "isResolved",
						"req": true,
						"short": "Boolean determining if the comment thread is resolved",
						"type": "`$BOOLEAN`",
					},
					map[string]any{
						"name": "itemId",
						"readOnly": true,
						"req": true,
						"short": "The item unique identifier",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "date-string",
						"name": "lastUpdated",
						"req": true,
						"short": "The date the item was last updated",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "localeId",
						"readOnly": true,
						"req": true,
						"short": "The locale unique identifier",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "mentionedUsers",
						"req": true,
						"short": "List of mentioned users.",
						"type": "`$ARRAY`",
					},
					map[string]any{
						"name": "pageId",
						"req": true,
						"short": "The page unique identifier",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "resolved",
						"req": true,
						"short": "Set to `true` to resolve the thread, or `false` to unresolve it",
						"type": "`$BOOLEAN`",
					},
					map[string]any{
						"name": "siteId",
						"req": true,
						"short": "The site unique identifier",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "url",
						"req": true,
						"short": "The URL of the page the comment was left on",
						"type": "`$STRING`",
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
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "id",
											"orig": "comment_thread_id",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "POST",
								"orig": "/sites/{site_id}/comments/{comment_thread_id}/replies",
								"rename": map[string]any{
									"param": map[string]any{
										"comment_thread_id": "id",
									},
								},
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
								"select": map[string]any{
									"$action": "reply",
									"exist": []any{
										"id",
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"comments",
									"{id}",
									"replies",
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "id",
											"orig": "comment_thread_id",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"example": 100,
											"kind": "query",
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
										},
										map[string]any{
											"example": "65427cf400e02b306eaa04a0",
											"kind": "query",
											"name": "locale_id",
											"orig": "locale_id",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": 0,
											"kind": "query",
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
										},
										map[string]any{
											"kind": "query",
											"name": "sort_by",
											"orig": "sort_by",
											"type": "`$STRING`",
										},
										map[string]any{
											"kind": "query",
											"name": "sort_order",
											"orig": "sort_order",
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/comments/{comment_thread_id}/replies",
								"rename": map[string]any{
									"param": map[string]any{
										"comment_thread_id": "id",
									},
								},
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
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"comments",
									"{id}",
									"replies",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"example": 100,
											"kind": "query",
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
										},
										map[string]any{
											"example": "65427cf400e02b306eaa04a0",
											"kind": "query",
											"name": "locale_id",
											"orig": "locale_id",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": 0,
											"kind": "query",
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
										},
										map[string]any{
											"kind": "query",
											"name": "sort_by",
											"orig": "sort_by",
											"type": "`$STRING`",
										},
										map[string]any{
											"kind": "query",
											"name": "sort_order",
											"orig": "sort_order",
											"type": "`$STRING`",
										},
									},
								},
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
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"comments",
								},
							},
						},
					},
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "id",
											"orig": "comment_thread_id",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"example": 100,
											"kind": "query",
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
										},
										map[string]any{
											"example": "65427cf400e02b306eaa04a0",
											"kind": "query",
											"name": "locale_id",
											"orig": "locale_id",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": 0,
											"kind": "query",
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
										},
										map[string]any{
											"kind": "query",
											"name": "sort_by",
											"orig": "sort_by",
											"type": "`$STRING`",
										},
										map[string]any{
											"kind": "query",
											"name": "sort_order",
											"orig": "sort_order",
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/comments/{comment_thread_id}",
								"rename": map[string]any{
									"param": map[string]any{
										"comment_thread_id": "id",
									},
								},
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
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"comments",
									"{id}",
								},
							},
						},
					},
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "id",
											"orig": "comment_thread_id",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "PATCH",
								"orig": "/sites/{site_id}/comments/{comment_thread_id}",
								"rename": map[string]any{
									"param": map[string]any{
										"comment_thread_id": "id",
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"id",
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"comments",
									"{id}",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{
						[]any{
							"site",
						},
					},
				},
			},
			"component": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "description",
						"readOnly": true,
						"short": "Component Description",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "group",
						"readOnly": true,
						"short": "The group that the component belongs to",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "id",
						"req": true,
						"short": "Unique identifier for the Component",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "name",
						"readOnly": true,
						"short": "Component Name",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "readonly",
						"readOnly": true,
						"short": "Indicates whether the component is read-only.",
						"type": "`$BOOLEAN`",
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
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "8505ba55-ef72-629e-f85c-33e4b703d48b",
											"kind": "param",
											"name": "id",
											"orig": "component_id",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"example": "68026fa68ef6dc744c75b833",
											"kind": "query",
											"name": "branch_id",
											"orig": "branch_id",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "65427cf400e02b306eaa04a0",
											"kind": "query",
											"name": "locale_id",
											"orig": "locale_id",
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "POST",
								"orig": "/sites/{site_id}/components/{component_id}/dom",
								"rename": map[string]any{
									"param": map[string]any{
										"component_id": "id",
									},
								},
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
								"select": map[string]any{
									"$action": "dom",
									"exist": []any{
										"branch_id",
										"id",
										"locale_id",
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"components",
									"{id}",
									"dom",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "8505ba55-ef72-629e-f85c-33e4b703d48b",
											"kind": "param",
											"name": "id",
											"orig": "component_id",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"example": "68026fa68ef6dc744c75b833",
											"kind": "query",
											"name": "branch_id",
											"orig": "branch_id",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "65427cf400e02b306eaa04a0",
											"kind": "query",
											"name": "locale_id",
											"orig": "locale_id",
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "POST",
								"orig": "/sites/{site_id}/components/{component_id}/properties",
								"rename": map[string]any{
									"param": map[string]any{
										"component_id": "id",
									},
								},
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
								"select": map[string]any{
									"$action": "property",
									"exist": []any{
										"branch_id",
										"id",
										"locale_id",
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"components",
									"{id}",
									"properties",
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "8505ba55-ef72-629e-f85c-33e4b703d48b",
											"kind": "param",
											"name": "id",
											"orig": "component_id",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"example": "68026fa68ef6dc744c75b833",
											"kind": "query",
											"name": "branch_id",
											"orig": "branch_id",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": 100,
											"kind": "query",
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
										},
										map[string]any{
											"example": "65427cf400e02b306eaa04a0",
											"kind": "query",
											"name": "locale_id",
											"orig": "locale_id",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": 0,
											"kind": "query",
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
										},
										map[string]any{
											"example": "65427cf400e02b306eaa04a0",
											"kind": "query",
											"name": "translatable",
											"orig": "translatable",
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/components/{component_id}/dom",
								"rename": map[string]any{
									"param": map[string]any{
										"component_id": "id",
									},
								},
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
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"components",
									"{id}",
									"dom",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "8505ba55-ef72-629e-f85c-33e4b703d48b",
											"kind": "param",
											"name": "id",
											"orig": "component_id",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"example": "68026fa68ef6dc744c75b833",
											"kind": "query",
											"name": "branch_id",
											"orig": "branch_id",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": 100,
											"kind": "query",
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
										},
										map[string]any{
											"example": "65427cf400e02b306eaa04a0",
											"kind": "query",
											"name": "locale_id",
											"orig": "locale_id",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": 0,
											"kind": "query",
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
										},
										map[string]any{
											"example": "65427cf400e02b306eaa04a0",
											"kind": "query",
											"name": "translatable",
											"orig": "translatable",
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/components/{component_id}/properties",
								"rename": map[string]any{
									"param": map[string]any{
										"component_id": "id",
									},
								},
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
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"components",
									"{id}",
									"properties",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"example": "68026fa68ef6dc744c75b833",
											"kind": "query",
											"name": "branch_id",
											"orig": "branch_id",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": 100,
											"kind": "query",
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
										},
										map[string]any{
											"example": 0,
											"kind": "query",
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
										},
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"branch_id",
										"limit",
										"offset",
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"components",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{
						[]any{
							"site",
						},
					},
				},
			},
			"custom_code": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "attributes",
						"short": "Developer-specified key/value pairs to be applied as attributes to the script",
						"type": "`$OBJECT`",
					},
					map[string]any{
						"name": "canCopy",
						"short": "Define whether the script can be copied on site duplication and transfer",
						"type": "`$BOOLEAN`",
					},
					map[string]any{
						"format": "date-string",
						"name": "createdOn",
						"readOnly": true,
						"short": "Date when the Site's scripts were created",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "displayName",
						"op": map[string]any{
							"list": map[string]any{
								"type": "`$STRING`",
							},
						},
						"req": true,
						"short": "User-facing name for the script.",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "hostedLocation",
						"op": map[string]any{
							"list": map[string]any{
								"type": "`$STRING`",
							},
						},
						"req": true,
						"short": "URI for an externally hosted script location",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "objectId",
						"name": "id",
						"op": map[string]any{
							"list": map[string]any{
								"type": "`$STRING`",
							},
						},
						"readOnly": true,
						"req": true,
						"short": "ID of the registered custom code script",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "hash",
						"name": "integrityHash",
						"op": map[string]any{
							"create": map[string]any{
								"type": "`$STRING`",
							},
							"list": map[string]any{
								"type": "`$STRING`",
							},
						},
						"req": true,
						"short": "Sub-Resource Integrity Hash",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "date-string",
						"name": "lastUpdated",
						"readOnly": true,
						"short": "Date when the Site's scripts were last updated",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "location",
						"req": true,
						"short": "Location of the script, either in the header or footer of the published site",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "scripts",
						"short": "A list of scripts applied to a Site or a Page",
						"type": "`$ARRAY`",
					},
					map[string]any{
						"name": "sourceCode",
						"req": true,
						"short": "The code to be added to the site (to be hosted by Webflow).",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "version",
						"op": map[string]any{
							"list": map[string]any{
								"type": "`$STRING`",
							},
						},
						"req": true,
						"short": "A Semantic Version (SemVer) string, denoting the version of the script",
						"type": "`$STRING`",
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
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"registered_scripts",
									"hosted",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"registered_scripts",
									"inline",
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"example": 100,
											"kind": "query",
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
										},
										map[string]any{
											"example": 0,
											"kind": "query",
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
										},
									},
								},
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
								"select": map[string]any{
									"$action": "block",
									"exist": []any{
										"limit",
										"offset",
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"custom_code",
									"blocks",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "63c720f9347c2139b248e552",
											"kind": "param",
											"name": "page_id",
											"orig": "page_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"page_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.scripts`",
								},
								"parts": []any{
									"pages",
									"{page_id}",
									"custom_code",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.scripts`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"custom_code",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"registered_scripts",
								},
							},
						},
					},
					"remove": map[string]any{
						"input": "data",
						"name": "remove",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"custom_code",
								},
							},
						},
					},
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"custom_code",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{
						[]any{
							"page",
						},
						[]any{
							"site",
						},
					},
				},
			},
			"custom_font": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "axes",
						"op": map[string]any{
							"create": map[string]any{
								"type": "`$ARRAY`",
							},
						},
						"req": true,
						"short": "Variable font axes.",
						"type": "`$ARRAY`",
					},
					map[string]any{
						"name": "fileHash",
						"req": true,
						"short": "Lowercase hex MD5 hash of the font binary (exactly 32 characters)",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "fileName",
						"readOnly": true,
						"req": true,
						"short": "The file name supplied at upload time",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "fontDisplay",
						"op": map[string]any{
							"update": map[string]any{
								"type": "`$STRING`",
							},
						},
						"req": true,
						"short": "The CSS font-display value",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "fontFamily",
						"op": map[string]any{
							"update": map[string]any{
								"type": "`$STRING`",
							},
						},
						"req": true,
						"short": "The CSS font-family name.",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "format",
						"readOnly": true,
						"req": true,
						"short": "The font file format, derived from the file extension.",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "uri",
						"name": "hostedUrl",
						"readOnly": true,
						"req": true,
						"short": "CDN URL for the font binary",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "objectid",
						"name": "id",
						"readOnly": true,
						"req": true,
						"short": "Unique identifier for the custom font",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "italic",
						"op": map[string]any{
							"update": map[string]any{
								"type": "`$BOOLEAN`",
							},
						},
						"req": true,
						"short": "Whether the font is italic",
						"type": "`$BOOLEAN`",
					},
					map[string]any{
						"name": "weight",
						"op": map[string]any{
							"update": map[string]any{
								"type": "`$INTEGER`",
							},
						},
						"req": true,
						"short": "The CSS font-weight value (1–1000)",
						"type": "`$INTEGER`",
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
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"site_id",
									},
								},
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
								"parts": []any{
									"sites",
									"{site_id}",
									"custom_fonts",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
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
								"select": map[string]any{
									"$action": "batch_create",
									"exist": []any{
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": map[string]any{
										"items": "`reqdata.item`",
									},
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"custom_fonts",
									"batchCreate",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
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
								"select": map[string]any{
									"$action": "batch_delete",
									"exist": []any{
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": map[string]any{
										"items": "`reqdata.item`",
									},
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"custom_fonts",
									"batchDelete",
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"example": 100,
											"kind": "query",
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
										},
										map[string]any{
											"example": 0,
											"kind": "query",
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
										},
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"limit",
										"offset",
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"custom_fonts",
								},
							},
						},
					},
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "66f3a1b2c4d5e6f7a8b9c0d1",
											"kind": "param",
											"name": "id",
											"orig": "font_id",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/custom_fonts/{font_id}",
								"rename": map[string]any{
									"param": map[string]any{
										"font_id": "id",
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"id",
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.customFont`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"custom_fonts",
									"{id}",
								},
							},
						},
					},
					"remove": map[string]any{
						"input": "data",
						"name": "remove",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "66f3a1b2c4d5e6f7a8b9c0d1",
											"kind": "param",
											"name": "id",
											"orig": "font_id",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "DELETE",
								"orig": "/sites/{site_id}/custom_fonts/{font_id}",
								"rename": map[string]any{
									"param": map[string]any{
										"font_id": "id",
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"id",
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"custom_fonts",
									"{id}",
								},
							},
						},
					},
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "66f3a1b2c4d5e6f7a8b9c0d1",
											"kind": "param",
											"name": "id",
											"orig": "font_id",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "PATCH",
								"orig": "/sites/{site_id}/custom_fonts/{font_id}",
								"rename": map[string]any{
									"param": map[string]any{
										"font_id": "id",
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"id",
										"site_id",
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
								"parts": []any{
									"sites",
									"{site_id}",
									"custom_fonts",
									"{id}",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "66f3a1b2c4d5e6f7a8b9c0d1",
											"kind": "param",
											"name": "id",
											"orig": "font_id",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "PUT",
								"orig": "/sites/{site_id}/custom_fonts/{font_id}/file",
								"rename": map[string]any{
									"param": map[string]any{
										"font_id": "id",
									},
								},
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
								"select": map[string]any{
									"$action": "file",
									"exist": []any{
										"id",
										"site_id",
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
								"parts": []any{
									"sites",
									"{site_id}",
									"custom_fonts",
									"{id}",
									"file",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{
						[]any{
							"site",
						},
					},
				},
			},
			"form": map[string]any{
				"fields": []any{
					map[string]any{
						"format": "date-time",
						"name": "createdOn",
						"short": "Date that the Form was created on",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "date-time",
						"name": "dateSubmitted",
						"short": "Date that the Form was submitted on",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "displayName",
						"short": "The Form name displayed on the site",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "fields",
						"short": "A collection of form field objects",
						"type": "`$OBJECT`",
					},
					map[string]any{
						"name": "formElementId",
						"short": "The unique ID of the Form element",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "formId",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "formResponse",
						"short": "The data submitted in the Form",
						"type": "`$OBJECT`",
					},
					map[string]any{
						"name": "formSubmissionData",
						"short": "An existing **hidden field** defined on the form schema, and the corresponding value to set",
						"type": "`$OBJECT`",
					},
					map[string]any{
						"format": "objectid",
						"name": "id",
						"short": "The unique ID for the Form",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "date-time",
						"name": "lastUpdated",
						"short": "Date that the Form was last updated on",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "objectid",
						"name": "localeId",
						"short": "The ID of the locale the form was submitted from.",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "objectid",
						"name": "pageId",
						"short": "The unique ID for the Page on which the Form is placed",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "pageName",
						"short": "The user-visible name of the Page where the Form is placed",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "responseSettings",
						"short": "Settings for form responses",
						"type": "`$OBJECT`",
					},
					map[string]any{
						"format": "objectid",
						"name": "siteDomainId",
						"short": "The unique ID corresponding to the site's Domain name",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "objectid",
						"name": "siteId",
						"short": "The unique ID of the Site the Form belongs to",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "objectid",
						"name": "workspaceId",
						"short": "The unique ID of the Workspace the Site belongs to",
						"type": "`$STRING`",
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
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"example": "18259716-3e5a-646a-5f41-5dc4b9405aa0",
											"kind": "query",
											"name": "element_id",
											"orig": "element_id",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": 100,
											"kind": "query",
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
										},
										map[string]any{
											"example": 0,
											"kind": "query",
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
										},
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"element_id",
										"limit",
										"offset",
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"form_submissions",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "id",
											"orig": "form_id",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"example": 100,
											"kind": "query",
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
										},
										map[string]any{
											"example": 0,
											"kind": "query",
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
										},
									},
								},
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/forms/{form_id}/submissions",
								"rename": map[string]any{
									"param": map[string]any{
										"form_id": "id",
									},
								},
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
								"select": map[string]any{
									"$action": "submission",
									"exist": []any{
										"id",
										"limit",
										"offset",
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"forms",
									"{id}",
									"submissions",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "id",
											"orig": "form_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"example": 100,
											"kind": "query",
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
										},
										map[string]any{
											"example": 0,
											"kind": "query",
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
										},
									},
								},
								"kind": "http",
								"method": "GET",
								"orig": "/forms/{form_id}/submissions",
								"rename": map[string]any{
									"param": map[string]any{
										"form_id": "id",
									},
								},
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
								"select": map[string]any{
									"$action": "submission",
									"exist": []any{
										"id",
										"limit",
										"offset",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"forms",
									"{id}",
									"submissions",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"example": 100,
											"kind": "query",
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
										},
										map[string]any{
											"example": 0,
											"kind": "query",
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
										},
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"limit",
										"offset",
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"forms",
								},
							},
						},
					},
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "form_submission_id",
											"orig": "form_submission_id",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"form_submission_id",
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.formResponse`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"form_submissions",
									"{form_submission_id}",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "form_submission_id",
											"orig": "form_submission_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"form_submission_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.formResponse`",
								},
								"parts": []any{
									"form_submissions",
									"{form_submission_id}",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "id",
											"orig": "form_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "GET",
								"orig": "/forms/{form_id}",
								"rename": map[string]any{
									"param": map[string]any{
										"form_id": "id",
									},
								},
								"segments": []any{
									map[string]any{
										"lit": "forms",
									},
									map[string]any{
										"var": "id",
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"forms",
									"{id}",
								},
							},
						},
					},
					"remove": map[string]any{
						"input": "data",
						"name": "remove",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "form_submission_id",
											"orig": "form_submission_id",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"form_submission_id",
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"form_submissions",
									"{form_submission_id}",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "form_submission_id",
											"orig": "form_submission_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"form_submission_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"form_submissions",
									"{form_submission_id}",
								},
							},
						},
					},
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "form_submission_id",
											"orig": "form_submission_id",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"form_submission_id",
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.formResponse`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"form_submissions",
									"{form_submission_id}",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "form_submission_id",
											"orig": "form_submission_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"form_submission_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.formResponse`",
								},
								"parts": []any{
									"form_submissions",
									"{form_submission_id}",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{
						[]any{
							"site",
						},
						[]any{
							"site",
							"form_submission",
						},
					},
				},
			},
			"inventory": map[string]any{
				"fields": []any{
					map[string]any{
						"format": "objectid",
						"name": "id",
						"readOnly": true,
						"short": "Unique identifier for a SKU item",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "inventoryType",
						"op": map[string]any{
							"update": map[string]any{
								"req": true,
								"type": "`$STRING`",
							},
						},
						"short": "infinite or finite",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "quantity",
						"short": "Total quantity of items remaining in inventory (if inventoryType is finite)",
						"type": "`$NUMBER`",
					},
					map[string]any{
						"name": "updateQuantity",
						"short": "Adds this quantity to currently store quantity.",
						"type": "`$NUMBER`",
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
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "6377a7c4b7a79608c34a46f7",
											"kind": "param",
											"name": "collection_id",
											"orig": "sku_collection_id",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "5e8518516e147040726cc415",
											"kind": "param",
											"name": "item_id",
											"orig": "sku_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "GET",
								"orig": "/collections/{sku_collection_id}/items/{sku_id}/inventory",
								"rename": map[string]any{
									"param": map[string]any{
										"sku_collection_id": "collection_id",
										"sku_id": "item_id",
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"collection_id",
										"item_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"collections",
									"{collection_id}",
									"items",
									"{item_id}",
									"inventory",
								},
							},
						},
					},
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "6377a7c4b7a79608c34a46f7",
											"kind": "param",
											"name": "collection_id",
											"orig": "sku_collection_id",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "5e8518516e147040726cc415",
											"kind": "param",
											"name": "item_id",
											"orig": "sku_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "PATCH",
								"orig": "/collections/{sku_collection_id}/items/{sku_id}/inventory",
								"rename": map[string]any{
									"param": map[string]any{
										"sku_collection_id": "collection_id",
										"sku_id": "item_id",
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"collection_id",
										"item_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"collections",
									"{collection_id}",
									"items",
									"{item_id}",
									"inventory",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{
						[]any{
							"collection",
							"item",
						},
					},
				},
			},
			"item": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "cmsLocaleId",
						"short": "Identifier for the locale of the CMS item",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "date-string",
						"name": "createdOn",
						"op": map[string]any{
							"list": map[string]any{
								"req": true,
								"type": "`$STRING`",
							},
						},
						"readOnly": true,
						"short": "The date the item was created",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "fieldData",
						"op": map[string]any{
							"list": map[string]any{
								"req": true,
								"type": "`$OBJECT`",
							},
						},
						"type": "`$OBJECT`",
					},
					map[string]any{
						"name": "id",
						"op": map[string]any{
							"list": map[string]any{
								"req": true,
								"type": "`$STRING`",
							},
						},
						"readOnly": true,
						"short": "Unique identifier for the Item",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "isArchived",
						"short": "Boolean determining if the Item is set to archived",
						"type": "`$BOOLEAN`",
					},
					map[string]any{
						"name": "isDraft",
						"short": "Sets the item's draft state.",
						"type": "`$BOOLEAN`",
					},
					map[string]any{
						"name": "items",
						"type": "`$ARRAY`",
					},
					map[string]any{
						"format": "date-string",
						"name": "lastPublished",
						"op": map[string]any{
							"list": map[string]any{
								"req": true,
								"type": "`$STRING`",
							},
						},
						"readOnly": true,
						"short": "The date the item was last published",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "date-string",
						"name": "lastUpdated",
						"op": map[string]any{
							"list": map[string]any{
								"req": true,
								"type": "`$STRING`",
							},
						},
						"readOnly": true,
						"short": "The date the item was last updated",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "name",
						"req": true,
						"short": "Name of the Item",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "slug",
						"req": true,
						"short": "URL structure of the Item in your site.",
						"type": "`$STRING`",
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
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63fc8c9a982ac9b8b745",
											"kind": "param",
											"name": "collection_id",
											"orig": "collection_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"example": true,
											"kind": "query",
											"name": "skip_invalid_file",
											"orig": "skip_invalid_file",
											"type": "`$BOOLEAN`",
										},
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"collection_id",
										"skip_invalid_file",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"collections",
									"{collection_id}",
									"items",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63fc8c9a982ac9b8b745",
											"kind": "param",
											"name": "collection_id",
											"orig": "collection_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"example": true,
											"kind": "query",
											"name": "skip_invalid_file",
											"orig": "skip_invalid_file",
											"type": "`$BOOLEAN`",
										},
									},
								},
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
								"select": map[string]any{
									"$action": "bulk",
									"exist": []any{
										"collection_id",
										"skip_invalid_file",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"collections",
									"{collection_id}",
									"items",
									"bulk",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63fc8c9a982ac9b8b745",
											"kind": "param",
											"name": "collection_id",
											"orig": "collection_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"example": true,
											"kind": "query",
											"name": "skip_invalid_file",
											"orig": "skip_invalid_file",
											"type": "`$BOOLEAN`",
										},
									},
								},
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
								"select": map[string]any{
									"$action": "live",
									"exist": []any{
										"collection_id",
										"skip_invalid_file",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"collections",
									"{collection_id}",
									"items",
									"live",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63fc8c9a982ac9b8b745",
											"kind": "param",
											"name": "collection_id",
											"orig": "collection_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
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
								"select": map[string]any{
									"$action": "publish",
									"exist": []any{
										"collection_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"collections",
									"{collection_id}",
									"items",
									"publish",
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63fc8c9a982ac9b8b745",
											"kind": "param",
											"name": "collection_id",
											"orig": "collection_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"kind": "query",
											"name": "cms_locale_id",
											"orig": "cms_locale_id",
											"type": "`$STRING`",
										},
										map[string]any{
											"kind": "query",
											"name": "created_on",
											"orig": "created_on",
											"type": "`$OBJECT`",
										},
										map[string]any{
											"kind": "query",
											"name": "filter",
											"orig": "filter",
											"type": "`$OBJECT`",
										},
										map[string]any{
											"kind": "query",
											"name": "last_published",
											"orig": "last_published",
											"type": "`$OBJECT`",
										},
										map[string]any{
											"kind": "query",
											"name": "last_updated",
											"orig": "last_updated",
											"type": "`$OBJECT`",
										},
										map[string]any{
											"example": 100,
											"kind": "query",
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
										},
										map[string]any{
											"kind": "query",
											"name": "name",
											"orig": "name",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": 0,
											"kind": "query",
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
										},
										map[string]any{
											"kind": "query",
											"name": "slug",
											"orig": "slug",
											"type": "`$STRING`",
										},
										map[string]any{
											"kind": "query",
											"name": "sort",
											"orig": "sort",
											"type": "`$OBJECT`",
										},
										map[string]any{
											"kind": "query",
											"name": "sort_by",
											"orig": "sort_by",
											"type": "`$STRING`",
										},
										map[string]any{
											"kind": "query",
											"name": "sort_order",
											"orig": "sort_order",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "65427cf400e02b306eaa04a0",
											"kind": "query",
											"name": "translatable",
											"orig": "translatable",
											"type": "`$STRING`",
										},
									},
								},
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
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"collections",
									"{collection_id}",
									"items",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63fc8c9a982ac9b8b745",
											"kind": "param",
											"name": "collection_id",
											"orig": "collection_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"kind": "query",
											"name": "cms_locale_id",
											"orig": "cms_locale_id",
											"type": "`$STRING`",
										},
										map[string]any{
											"kind": "query",
											"name": "created_on",
											"orig": "created_on",
											"type": "`$OBJECT`",
										},
										map[string]any{
											"kind": "query",
											"name": "filter",
											"orig": "filter",
											"type": "`$OBJECT`",
										},
										map[string]any{
											"kind": "query",
											"name": "last_published",
											"orig": "last_published",
											"type": "`$OBJECT`",
										},
										map[string]any{
											"kind": "query",
											"name": "last_updated",
											"orig": "last_updated",
											"type": "`$OBJECT`",
										},
										map[string]any{
											"example": 100,
											"kind": "query",
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
										},
										map[string]any{
											"kind": "query",
											"name": "name",
											"orig": "name",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": 0,
											"kind": "query",
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
										},
										map[string]any{
											"kind": "query",
											"name": "slug",
											"orig": "slug",
											"type": "`$STRING`",
										},
										map[string]any{
											"kind": "query",
											"name": "sort",
											"orig": "sort",
											"type": "`$OBJECT`",
										},
										map[string]any{
											"kind": "query",
											"name": "sort_by",
											"orig": "sort_by",
											"type": "`$STRING`",
										},
										map[string]any{
											"kind": "query",
											"name": "sort_order",
											"orig": "sort_order",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "65427cf400e02b306eaa04a0",
											"kind": "query",
											"name": "translatable",
											"orig": "translatable",
											"type": "`$STRING`",
										},
									},
								},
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
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"collections",
									"{collection_id}",
									"items",
									"live",
								},
							},
						},
					},
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63fc8c9a982ac9b8b745",
											"kind": "param",
											"name": "collection_id",
											"orig": "collection_id",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "580e64008c9a982ac9b8b754",
											"kind": "param",
											"name": "id",
											"orig": "item_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"kind": "query",
											"name": "cms_locale_id",
											"orig": "cms_locale_id",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "65427cf400e02b306eaa04a0",
											"kind": "query",
											"name": "translatable",
											"orig": "translatable",
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "GET",
								"orig": "/collections/{collection_id}/items/{item_id}",
								"rename": map[string]any{
									"param": map[string]any{
										"item_id": "id",
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"cms_locale_id",
										"collection_id",
										"id",
										"translatable",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.fieldData`",
								},
								"parts": []any{
									"collections",
									"{collection_id}",
									"items",
									"{id}",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63fc8c9a982ac9b8b745",
											"kind": "param",
											"name": "collection_id",
											"orig": "collection_id",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "580e64008c9a982ac9b8b754",
											"kind": "param",
											"name": "id",
											"orig": "item_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"kind": "query",
											"name": "cms_locale_id",
											"orig": "cms_locale_id",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "65427cf400e02b306eaa04a0",
											"kind": "query",
											"name": "translatable",
											"orig": "translatable",
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "GET",
								"orig": "/collections/{collection_id}/items/{item_id}/live",
								"rename": map[string]any{
									"param": map[string]any{
										"item_id": "id",
									},
								},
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
								"select": map[string]any{
									"$action": "live",
									"exist": []any{
										"cms_locale_id",
										"collection_id",
										"id",
										"translatable",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.fieldData`",
								},
								"parts": []any{
									"collections",
									"{collection_id}",
									"items",
									"{id}",
									"live",
								},
							},
						},
					},
					"remove": map[string]any{
						"input": "data",
						"name": "remove",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63fc8c9a982ac9b8b745",
											"kind": "param",
											"name": "collection_id",
											"orig": "collection_id",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "580e64008c9a982ac9b8b754",
											"kind": "param",
											"name": "id",
											"orig": "item_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"kind": "query",
											"name": "cms_locale_id",
											"orig": "cms_locale_id",
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "DELETE",
								"orig": "/collections/{collection_id}/items/{item_id}",
								"rename": map[string]any{
									"param": map[string]any{
										"item_id": "id",
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"cms_locale_id",
										"collection_id",
										"id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"collections",
									"{collection_id}",
									"items",
									"{id}",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63fc8c9a982ac9b8b745",
											"kind": "param",
											"name": "collection_id",
											"orig": "collection_id",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "580e64008c9a982ac9b8b754",
											"kind": "param",
											"name": "id",
											"orig": "item_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"kind": "query",
											"name": "cms_locale_id",
											"orig": "cms_locale_id",
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "DELETE",
								"orig": "/collections/{collection_id}/items/{item_id}/live",
								"rename": map[string]any{
									"param": map[string]any{
										"item_id": "id",
									},
								},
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
								"select": map[string]any{
									"$action": "live",
									"exist": []any{
										"cms_locale_id",
										"collection_id",
										"id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"collections",
									"{collection_id}",
									"items",
									"{id}",
									"live",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63fc8c9a982ac9b8b745",
											"kind": "param",
											"name": "collection_id",
											"orig": "collection_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"collection_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"collections",
									"{collection_id}",
									"items",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63fc8c9a982ac9b8b745",
											"kind": "param",
											"name": "collection_id",
											"orig": "collection_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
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
								"select": map[string]any{
									"$action": "live",
									"exist": []any{
										"collection_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"collections",
									"{collection_id}",
									"items",
									"live",
								},
							},
						},
					},
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63fc8c9a982ac9b8b745",
											"kind": "param",
											"name": "collection_id",
											"orig": "collection_id",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "580e64008c9a982ac9b8b754",
											"kind": "param",
											"name": "id",
											"orig": "item_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"example": true,
											"kind": "query",
											"name": "skip_invalid_file",
											"orig": "skip_invalid_file",
											"type": "`$BOOLEAN`",
										},
									},
								},
								"kind": "http",
								"method": "PATCH",
								"orig": "/collections/{collection_id}/items/{item_id}",
								"rename": map[string]any{
									"param": map[string]any{
										"item_id": "id",
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"collection_id",
										"id",
										"skip_invalid_file",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.fieldData`",
								},
								"parts": []any{
									"collections",
									"{collection_id}",
									"items",
									"{id}",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63fc8c9a982ac9b8b745",
											"kind": "param",
											"name": "collection_id",
											"orig": "collection_id",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "580e64008c9a982ac9b8b754",
											"kind": "param",
											"name": "id",
											"orig": "item_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"example": true,
											"kind": "query",
											"name": "skip_invalid_file",
											"orig": "skip_invalid_file",
											"type": "`$BOOLEAN`",
										},
									},
								},
								"kind": "http",
								"method": "PATCH",
								"orig": "/collections/{collection_id}/items/{item_id}/live",
								"rename": map[string]any{
									"param": map[string]any{
										"item_id": "id",
									},
								},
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
								"select": map[string]any{
									"$action": "live",
									"exist": []any{
										"collection_id",
										"id",
										"skip_invalid_file",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.fieldData`",
								},
								"parts": []any{
									"collections",
									"{collection_id}",
									"items",
									"{id}",
									"live",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63fc8c9a982ac9b8b745",
											"kind": "param",
											"name": "collection_id",
											"orig": "collection_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"example": true,
											"kind": "query",
											"name": "skip_invalid_file",
											"orig": "skip_invalid_file",
											"type": "`$BOOLEAN`",
										},
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"collection_id",
										"skip_invalid_file",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"collections",
									"{collection_id}",
									"items",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63fc8c9a982ac9b8b745",
											"kind": "param",
											"name": "collection_id",
											"orig": "collection_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"example": true,
											"kind": "query",
											"name": "skip_invalid_file",
											"orig": "skip_invalid_file",
											"type": "`$BOOLEAN`",
										},
									},
								},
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
								"select": map[string]any{
									"$action": "live",
									"exist": []any{
										"collection_id",
										"skip_invalid_file",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"collections",
									"{collection_id}",
									"items",
									"live",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{
						[]any{
							"collection",
						},
					},
				},
			},
			"meta": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "application",
						"type": "`$OBJECT`",
					},
					map[string]any{
						"name": "authorization",
						"short": "The Authorization object",
						"type": "`$OBJECT`",
					},
					map[string]any{
						"format": "email",
						"name": "email",
						"short": "The user's email address",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "firstName",
						"short": "The user's first name",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "objectid",
						"name": "id",
						"short": "The unique ID of the user",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "lastName",
						"short": "The user's last name",
						"type": "`$STRING`",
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
								"args": map[string]any{},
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
								"select": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"token",
									"authorized_by",
								},
							},
							map[string]any{
								"args": map[string]any{},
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
								"select": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"token",
									"introspect",
								},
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
						"format": "date-time",
						"name": "acceptedOn",
						"short": "The ISO8601 timestamp that an Order was placed.",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "allAddresses",
						"short": "All addresses provided by the customer during the ordering flow.",
						"type": "`$ARRAY`",
					},
					map[string]any{
						"name": "applicationFee",
						"short": "The application fee assessed by the platform",
						"type": "`$ANY`",
					},
					map[string]any{
						"name": "billingAddress",
						"short": "The billing address",
						"type": "`$ANY`",
					},
					map[string]any{
						"name": "comment",
						"short": "A comment string for this Order, which is editable by API user (not used by Webflow).",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "customData",
						"short": "An array of additional inputs for custom order data gathering.",
						"type": "`$ARRAY`",
					},
					map[string]any{
						"name": "customerInfo",
						"short": "An object with the keys `fullName` and `email`.",
						"type": "`$ANY`",
					},
					map[string]any{
						"name": "customerPaid",
						"short": "The total paid by the customer",
						"type": "`$ANY`",
					},
					map[string]any{
						"name": "disputeLastStatus",
						"short": "If an order was disputed by the customer, then this key will be set with the [dispute's status](https://stripe.com/docs/api#dispute_object-status).",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "date-time",
						"name": "disputeUpdatedOn",
						"short": "If an Order has been disputed by the customer, this key will be set to the ISO8601 timestamp of the last update received.",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "date-time",
						"name": "disputedOn",
						"short": "When an Order is marked as 'disputed', this field represents the timestamp of the fulfillment in ISO8601 format.",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "downloadFiles",
						"short": "An array of downloadable file objects.",
						"type": "`$ARRAY`",
					},
					map[string]any{
						"format": "date-time",
						"name": "fulfilledOn",
						"short": "When an Order is marked as 'fulfilled', this field represents the timestamp of the fulfillment in ISO8601 format.",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "hasDownloads",
						"short": "A boolean indicating whether the order contains one or more purchased items that are downloadable.",
						"type": "`$BOOLEAN`",
					},
					map[string]any{
						"name": "id",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "isCustomerDeleted",
						"short": "A boolean indicating whether the customer has been deleted from the site.",
						"type": "`$BOOLEAN`",
					},
					map[string]any{
						"name": "isShippingRequired",
						"short": "A boolean indicating whether the order contains one or more purchased items that require shipping.",
						"type": "`$BOOLEAN`",
					},
					map[string]any{
						"name": "metadata",
						"type": "`$OBJECT`",
					},
					map[string]any{
						"name": "netAmount",
						"short": "The net amount after application fees",
						"type": "`$ANY`",
					},
					map[string]any{
						"name": "orderComment",
						"short": "A comment that the customer left when making their Order",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "orderId",
						"readOnly": true,
						"short": "The order ID.",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "paymentProcessor",
						"short": "A string indicating the payment processor used for this order.",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "paypalDetails",
						"type": "`$OBJECT`",
					},
					map[string]any{
						"name": "purchasedItems",
						"short": "An array of all things that the Customer purchased.",
						"type": "`$ARRAY`",
					},
					map[string]any{
						"name": "purchasedItemsCount",
						"short": "The sum of all 'count' fields in 'purchasedItems'.",
						"type": "`$NUMBER`",
					},
					map[string]any{
						"format": "date-time",
						"name": "refundedOn",
						"short": "When an Order is marked as 'refunded', this field represents the timestamp of the fulfillment in ISO8601 format.",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "shippingAddress",
						"short": "The shipping address",
						"type": "`$ANY`",
					},
					map[string]any{
						"name": "shippingProvider",
						"short": "A string editable by the API user to note the shipping provider used (not used by Webflow).",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "shippingTracking",
						"short": "A string editable by the API user to note the shipping tracking number for the order (not used by Webflow).",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "uri",
						"name": "shippingTrackingURL",
						"short": "URL to track order shipment",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "status",
						"short": "The status of the Order",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "stripeCard",
						"short": "Details on the card used to fulfill this order, if this order was finalized with Stripe.",
						"type": "`$ANY`",
					},
					map[string]any{
						"name": "stripeDetails",
						"short": "An object with various Stripe IDs, useful for linking into the stripe dashboard.",
						"type": "`$ANY`",
					},
					map[string]any{
						"name": "totals",
						"short": "An object describing various pricing totals",
						"type": "`$ANY`",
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
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "5e8518516e147040726cc415",
											"kind": "param",
											"name": "id",
											"orig": "order_id",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "POST",
								"orig": "/sites/{site_id}/orders/{order_id}/fulfill",
								"rename": map[string]any{
									"param": map[string]any{
										"order_id": "id",
									},
								},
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
								"select": map[string]any{
									"$action": "fulfill",
									"exist": []any{
										"id",
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"orders",
									"{id}",
									"fulfill",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "5e8518516e147040726cc415",
											"kind": "param",
											"name": "id",
											"orig": "order_id",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "POST",
								"orig": "/sites/{site_id}/orders/{order_id}/refund",
								"rename": map[string]any{
									"param": map[string]any{
										"order_id": "id",
									},
								},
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
								"select": map[string]any{
									"$action": "refund",
									"exist": []any{
										"id",
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"orders",
									"{id}",
									"refund",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "5e8518516e147040726cc415",
											"kind": "param",
											"name": "id",
											"orig": "order_id",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "POST",
								"orig": "/sites/{site_id}/orders/{order_id}/unfulfill",
								"rename": map[string]any{
									"param": map[string]any{
										"order_id": "id",
									},
								},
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
								"select": map[string]any{
									"$action": "unfulfill",
									"exist": []any{
										"id",
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"orders",
									"{id}",
									"unfulfill",
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"example": 100,
											"kind": "query",
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
										},
										map[string]any{
											"example": 0,
											"kind": "query",
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
										},
										map[string]any{
											"kind": "query",
											"name": "status",
											"orig": "status",
											"type": "`$STRING`",
										},
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"limit",
										"offset",
										"site_id",
										"status",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"orders",
								},
							},
						},
					},
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "5e8518516e147040726cc415",
											"kind": "param",
											"name": "id",
											"orig": "order_id",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/orders/{order_id}",
								"rename": map[string]any{
									"param": map[string]any{
										"order_id": "id",
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"id",
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"orders",
									"{id}",
								},
							},
						},
					},
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "5e8518516e147040726cc415",
											"kind": "param",
											"name": "id",
											"orig": "order_id",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "PATCH",
								"orig": "/sites/{site_id}/orders/{order_id}",
								"rename": map[string]any{
									"param": map[string]any{
										"order_id": "id",
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"id",
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"orders",
									"{id}",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{
						[]any{
							"site",
						},
					},
				},
			},
			"page": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "archived",
						"readOnly": true,
						"short": "Whether the Page has been archived",
						"type": "`$BOOLEAN`",
					},
					map[string]any{
						"format": "objectid",
						"name": "branchId",
						"short": "If the Page is a Branch of another Page, this is the ID of the Branch",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "canBranch",
						"readOnly": true,
						"short": "Indicates whether the Page supports [Page Branching](https://university.webflow.com/lesson/page-branching).",
						"type": "`$BOOLEAN`",
					},
					map[string]any{
						"format": "objectid",
						"name": "collectionId",
						"readOnly": true,
						"short": "Unique identifier for a linked Collection, value will be null if the Page is not part of a Collection.",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "date-time",
						"name": "createdOn",
						"readOnly": true,
						"short": "The date the Page was created",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "draft",
						"readOnly": true,
						"short": "Whether the Page is a draft",
						"type": "`$BOOLEAN`",
					},
					map[string]any{
						"format": "objectid",
						"name": "id",
						"req": true,
						"short": "Unique identifier for the Page",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "isBranch",
						"readOnly": true,
						"short": "Indicates whether the Page is a Branch of another Page [Page Branching](https://university.webflow.com/lesson/page-branching)",
						"type": "`$BOOLEAN`",
					},
					map[string]any{
						"format": "date-time",
						"name": "lastUpdated",
						"readOnly": true,
						"short": "The date the Page was most recently updated",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "objectid",
						"name": "localeId",
						"readOnly": true,
						"short": "Unique ID of the page locale",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "openGraph",
						"short": "Open Graph fields for the Page",
						"type": "`$OBJECT`",
					},
					map[string]any{
						"format": "objectid",
						"name": "parentId",
						"readOnly": true,
						"short": "Identifier of the parent folder",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "publishedPath",
						"readOnly": true,
						"short": "Relative path of the published page URL",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "seo",
						"short": "SEO-related fields for the Page",
						"type": "`$OBJECT`",
					},
					map[string]any{
						"format": "objectid",
						"name": "siteId",
						"readOnly": true,
						"short": "Unique identifier for the Site",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "slug",
						"short": "slug of the Page (derived from title)",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "title",
						"short": "Title of the Page",
						"type": "`$STRING`",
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
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "63c720f9347c2139b248e552",
											"kind": "param",
											"name": "id",
											"orig": "page_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"kind": "query",
											"name": "locale_id",
											"orig": "locale_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "POST",
								"orig": "/pages/{page_id}/dom",
								"rename": map[string]any{
									"param": map[string]any{
										"page_id": "id",
									},
								},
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
								"select": map[string]any{
									"$action": "dom",
									"exist": []any{
										"id",
										"locale_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"pages",
									"{id}",
									"dom",
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "63c720f9347c2139b248e552",
											"kind": "param",
											"name": "id",
											"orig": "page_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"example": 100,
											"kind": "query",
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
										},
										map[string]any{
											"example": "65427cf400e02b306eaa04a0",
											"kind": "query",
											"name": "locale_id",
											"orig": "locale_id",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": 0,
											"kind": "query",
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
										},
										map[string]any{
											"example": "65427cf400e02b306eaa04a0",
											"kind": "query",
											"name": "translatable",
											"orig": "translatable",
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "GET",
								"orig": "/pages/{page_id}/dom",
								"rename": map[string]any{
									"param": map[string]any{
										"page_id": "id",
									},
								},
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
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"pages",
									"{id}",
									"dom",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"example": 100,
											"kind": "query",
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
										},
										map[string]any{
											"example": "65427cf400e02b306eaa04a0",
											"kind": "query",
											"name": "locale_id",
											"orig": "locale_id",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": 0,
											"kind": "query",
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
										},
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"limit",
										"locale_id",
										"offset",
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"pages",
								},
							},
						},
					},
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "63c720f9347c2139b248e552",
											"kind": "param",
											"name": "id",
											"orig": "page_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"example": "65427cf400e02b306eaa04a0",
											"kind": "query",
											"name": "locale_id",
											"orig": "locale_id",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "65427cf400e02b306eaa04a0",
											"kind": "query",
											"name": "translatable",
											"orig": "translatable",
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "GET",
								"orig": "/pages/{page_id}",
								"rename": map[string]any{
									"param": map[string]any{
										"page_id": "id",
									},
								},
								"segments": []any{
									map[string]any{
										"lit": "pages",
									},
									map[string]any{
										"var": "id",
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
										"locale_id",
										"translatable",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"pages",
									"{id}",
								},
							},
						},
					},
					"remove": map[string]any{
						"input": "data",
						"name": "remove",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "63c720f9347c2139b248e552",
											"kind": "param",
											"name": "id",
											"orig": "page_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "DELETE",
								"orig": "/pages/{page_id}/custom_code",
								"rename": map[string]any{
									"param": map[string]any{
										"page_id": "id",
									},
								},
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
								"select": map[string]any{
									"$action": "custom_code",
									"exist": []any{
										"id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"pages",
									"{id}",
									"custom_code",
								},
							},
						},
					},
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "63c720f9347c2139b248e552",
											"kind": "param",
											"name": "id",
											"orig": "page_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"example": "65427cf400e02b306eaa04a0",
											"kind": "query",
											"name": "locale_id",
											"orig": "locale_id",
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "PUT",
								"orig": "/pages/{page_id}",
								"rename": map[string]any{
									"param": map[string]any{
										"page_id": "id",
									},
								},
								"segments": []any{
									map[string]any{
										"lit": "pages",
									},
									map[string]any{
										"var": "id",
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
										"locale_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"pages",
									"{id}",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "63c720f9347c2139b248e552",
											"kind": "param",
											"name": "id",
											"orig": "page_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "PUT",
								"orig": "/pages/{page_id}/custom_code",
								"rename": map[string]any{
									"param": map[string]any{
										"page_id": "id",
									},
								},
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
								"select": map[string]any{
									"$action": "custom_code",
									"exist": []any{
										"id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"pages",
									"{id}",
									"custom_code",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{
						[]any{
							"site",
						},
					},
				},
			},
			"product": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "category",
						"short": "The category your product belongs to.",
						"type": "`$ARRAY`",
					},
					map[string]any{
						"format": "objectid",
						"name": "defaultsku",
						"short": "The default SKU associated with this product.",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "description",
						"short": "A description of your product",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "ecproducttype",
						"short": "<a href=\"https://university.webflow.com/lesson/add-and-manage-products-and-categories?topics=ecommerce#how-to-understand-product-types\">Product types.</a> Enums reflect the following values in order: Physical, Digital, Service, Advanced\"",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "id",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "name",
						"short": "Name of the Product",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "product",
						"op": map[string]any{
							"create": map[string]any{
								"req": true,
								"type": "`$OBJECT`",
							},
						},
						"short": "The Product object",
						"type": "`$OBJECT`",
					},
					map[string]any{
						"name": "publishStatus",
						"short": "Indicate whether your Product should be set as \"staging\" or \"live\"",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "shippable",
						"short": "Boolean determining if the Product is shippable",
						"type": "`$BOOLEAN`",
					},
					map[string]any{
						"name": "sku",
						"op": map[string]any{
							"update": map[string]any{
								"type": "`$OBJECT`",
							},
						},
						"req": true,
						"short": "The SKU object",
						"type": "`$OBJECT`",
					},
					map[string]any{
						"name": "skuproperties",
						"short": "Variant types to include in SKUs",
						"type": "`$ARRAY`",
					},
					map[string]any{
						"name": "skus",
						"short": "A list of SKU Objects",
						"type": "`$ARRAY`",
					},
					map[string]any{
						"name": "slug",
						"short": "URL structure of the Product in your site.",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "taxcategory",
						"short": "Product tax class",
						"type": "`$STRING`",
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
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": map[string]any{
										"product": "`reqdata`",
									},
									"res": "`body.product`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"products",
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"example": 100,
											"kind": "query",
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
										},
										map[string]any{
											"example": 0,
											"kind": "query",
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
										},
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"limit",
										"offset",
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"products",
								},
							},
						},
					},
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63fc8c9a982ac9b8b745",
											"kind": "param",
											"name": "id",
											"orig": "product_id",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/products/{product_id}",
								"rename": map[string]any{
									"param": map[string]any{
										"product_id": "id",
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"id",
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.product`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"products",
									"{id}",
								},
							},
						},
					},
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63fc8c9a982ac9b8b745",
											"kind": "param",
											"name": "id",
											"orig": "product_id",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "PATCH",
								"orig": "/sites/{site_id}/products/{product_id}",
								"rename": map[string]any{
									"param": map[string]any{
										"product_id": "id",
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"id",
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": map[string]any{
										"product": "`reqdata`",
									},
									"res": "`body.fieldData`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"products",
									"{id}",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{
						[]any{
							"site",
						},
					},
				},
			},
			"products__skus": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "compareatprice",
						"short": "comparison price of SKU",
						"type": "`$OBJECT`",
					},
					map[string]any{
						"name": "ecskubillingmethod",
						"short": "[Billing method](https://help.webflow.com/hc/en-us/articles/33961432087955-Add-and-manage-products-and-categories#billing-methods)for the SKU",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "ecskusubscriptionplan",
						"short": "[Subscription plan](https://help.webflow.com/hc/en-us/articles/33961432087955-Add-and-manage-products-and-categories#subscription) for the SKU",
						"type": "`$OBJECT`",
					},
					map[string]any{
						"name": "id",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "mainimage",
						"short": "The URL for the main image of the SKU",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "name",
						"req": true,
						"short": "Name of the Product",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "price",
						"req": true,
						"short": "price of SKU",
						"type": "`$OBJECT`",
					},
					map[string]any{
						"name": "publishStatus",
						"short": "Indicate whether your Product should be set as \"staging\" or \"live\"",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "sku",
						"op": map[string]any{
							"update": map[string]any{
								"req": true,
								"type": "`$OBJECT`",
							},
						},
						"short": "A unique identifier for the SKU",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "skuproperties",
						"short": "The properties of the SKU",
						"type": "`$ARRAY`",
					},
					map[string]any{
						"name": "skus",
						"req": true,
						"short": "An array of the SKU data your are adding",
						"type": "`$ARRAY`",
					},
					map[string]any{
						"name": "skuvalues",
						"short": "A mapping between SKU properties and their values, represented as key-value pairs.",
						"type": "`$OBJECT`",
					},
					map[string]any{
						"name": "slug",
						"req": true,
						"short": "URL structure of the Product in your site.",
						"type": "`$STRING`",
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
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63fc8c9a982ac9b8b745",
											"kind": "param",
											"name": "product_id",
											"orig": "product_id",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"product_id",
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"products",
									"{product_id}",
									"skus",
								},
							},
						},
					},
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "5e8518516e147040726cc415",
											"kind": "param",
											"name": "id",
											"orig": "sku_id",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "580e63fc8c9a982ac9b8b745",
											"kind": "param",
											"name": "product_id",
											"orig": "product_id",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "PATCH",
								"orig": "/sites/{site_id}/products/{product_id}/skus/{sku_id}",
								"rename": map[string]any{
									"param": map[string]any{
										"sku_id": "id",
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"id",
										"product_id",
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.fieldData`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"products",
									"{product_id}",
									"skus",
									"{id}",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{
						[]any{
							"site",
							"product",
						},
					},
				},
			},
			"setting": map[string]any{
				"fields": []any{
					map[string]any{
						"format": "date-time",
						"name": "createdOn",
						"readOnly": true,
						"short": "Date that the Site was created on",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "defaultCurrency",
						"short": "The three-letter ISO currency code for the Site",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "objectid",
						"name": "siteId",
						"readOnly": true,
						"short": "The identifier of the Site",
						"type": "`$STRING`",
					},
				},
				"name": "setting",
				"op": map[string]any{
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"ecommerce",
									"settings",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{
						[]any{
							"site",
						},
					},
				},
			},
			"site": map[string]any{
				"fields": []any{
					map[string]any{
						"format": "date-time",
						"name": "createdOn",
						"short": "Date the Site was created",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "customDomains",
						"type": "`$ARRAY`",
					},
					map[string]any{
						"name": "dataCollectionEnabled",
						"short": "Indicates if data collection is enabled for the site.",
						"type": "`$BOOLEAN`",
					},
					map[string]any{
						"name": "dataCollectionType",
						"short": "The type of data collection enabled for the site.",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "displayName",
						"short": "Name given to Site",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "fromUrl",
						"short": "The source URL path that will be redirected.",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "objectid",
						"name": "id",
						"op": map[string]any{
							"update": map[string]any{
								"type": "`$STRING`",
							},
						},
						"readOnly": true,
						"req": true,
						"short": "Unique identifier for the Site",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "date-time",
						"name": "lastPublished",
						"short": "Date the Site was last published",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "date-time",
						"name": "lastUpdated",
						"short": "Date the Site was last updated",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "locales",
						"type": "`$OBJECT`",
					},
					map[string]any{
						"name": "name",
						"op": map[string]any{
							"update": map[string]any{
								"type": "`$STRING`",
							},
						},
						"req": true,
						"short": "The name of the site",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "objectid",
						"name": "parentFolderId",
						"short": "The ID of the parent folder the Site exists in",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "uri",
						"name": "previewUrl",
						"short": "URL of a generated image for the given Site",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "shortName",
						"short": "Slugified version of name",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "templateName",
						"short": "The workspace or marketplace template to use",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "timeZone",
						"short": "Site timezone set under Site Settings",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "toUrl",
						"short": "The target URL path where the user or client will be redirected.",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "objectid",
						"name": "workspaceId",
						"short": "Unique identifier for the Workspace",
						"type": "`$STRING`",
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
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "POST",
								"orig": "/sites/{site_id}/publish",
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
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
								"select": map[string]any{
									"$action": "publish",
									"exist": []any{
										"id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{id}",
									"publish",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "POST",
								"orig": "/sites/{site_id}/redirects",
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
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
								"select": map[string]any{
									"$action": "redirect",
									"exist": []any{
										"id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{id}",
									"redirects",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "workspace_id",
											"orig": "workspace_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"workspace_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"workspaces",
									"{workspace_id}",
									"sites",
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/custom_domains",
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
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
								"select": map[string]any{
									"$action": "custom_domain",
									"exist": []any{
										"id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.customDomains`",
								},
								"parts": []any{
									"sites",
									"{id}",
									"custom_domains",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/integrations/google_tags",
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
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
								"select": map[string]any{
									"$action": "integration_google_tag",
									"exist": []any{
										"id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.googleTagIds`",
								},
								"parts": []any{
									"sites",
									"{id}",
									"integrations",
									"google_tags",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/redirects",
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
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
								"select": map[string]any{
									"$action": "redirect",
									"exist": []any{
										"id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{id}",
									"redirects",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/robots_txt",
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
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
								"select": map[string]any{
									"$action": "robots_txt",
									"exist": []any{
										"id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.rules`",
								},
								"parts": []any{
									"sites",
									"{id}",
									"robots_txt",
								},
							},
							map[string]any{
								"args": map[string]any{},
								"kind": "http",
								"method": "GET",
								"orig": "/sites",
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
								},
								"select": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.sites`",
								},
								"parts": []any{
									"sites",
								},
							},
						},
					},
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}",
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "id",
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{id}",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/plan",
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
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
								"select": map[string]any{
									"$action": "plan",
									"exist": []any{
										"id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{id}",
									"plan",
								},
							},
						},
					},
					"remove": map[string]any{
						"input": "data",
						"name": "remove",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "66c4cb9a20cac35ed19500e6",
											"kind": "param",
											"name": "redirect_id",
											"orig": "redirect_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "DELETE",
								"orig": "/sites/{site_id}/redirects/{redirect_id}",
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"id",
										"redirect_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{id}",
									"redirects",
									"{redirect_id}",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "G-XXXXXXXXXX",
											"kind": "param",
											"name": "tag_id",
											"orig": "tag_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "DELETE",
								"orig": "/sites/{site_id}/integrations/google_tags/{tag_id}",
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"id",
										"tag_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{id}",
									"integrations",
									"google_tags",
									"{tag_id}",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "DELETE",
								"orig": "/sites/{site_id}",
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "id",
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{id}",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "DELETE",
								"orig": "/sites/{site_id}/integrations/google_tags",
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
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
								"select": map[string]any{
									"$action": "integration_google_tag",
									"exist": []any{
										"id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{id}",
									"integrations",
									"google_tags",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "DELETE",
								"orig": "/sites/{site_id}/robots_txt",
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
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
								"select": map[string]any{
									"$action": "robots_txt",
									"exist": []any{
										"id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{id}",
									"robots_txt",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "DELETE",
								"orig": "/sites/{site_id}/well_known",
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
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
								"select": map[string]any{
									"$action": "well_known",
									"exist": []any{
										"id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{id}",
									"well_known",
								},
							},
						},
					},
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "66c4cb9a20cac35ed19500e6",
											"kind": "param",
											"name": "redirect_id",
											"orig": "redirect_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "PATCH",
								"orig": "/sites/{site_id}/redirects/{redirect_id}",
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"id",
										"redirect_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{id}",
									"redirects",
									"{redirect_id}",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "PATCH",
								"orig": "/sites/{site_id}",
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
								"segments": []any{
									map[string]any{
										"lit": "sites",
									},
									map[string]any{
										"var": "id",
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{id}",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "PATCH",
								"orig": "/sites/{site_id}/integrations/google_tags",
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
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
								"select": map[string]any{
									"$action": "integration_google_tag",
									"exist": []any{
										"id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{id}",
									"integrations",
									"google_tags",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "PATCH",
								"orig": "/sites/{site_id}/robots_txt",
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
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
								"select": map[string]any{
									"$action": "robots_txt",
									"exist": []any{
										"id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{id}",
									"robots_txt",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "PUT",
								"orig": "/sites/{site_id}/robots_txt",
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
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
								"select": map[string]any{
									"$action": "robots_txt",
									"exist": []any{
										"id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{id}",
									"robots_txt",
								},
							},
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "PUT",
								"orig": "/sites/{site_id}/well_known",
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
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
								"select": map[string]any{
									"$action": "well_known",
									"exist": []any{
										"id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{id}",
									"well_known",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{
						[]any{
							"google_tag",
						},
						[]any{
							"redirect",
						},
						[]any{
							"workspace",
						},
					},
				},
			},
			"site_activity": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "id",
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
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"example": 100,
											"kind": "query",
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
										},
										map[string]any{
											"example": 0,
											"kind": "query",
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
										},
									},
								},
								"kind": "http",
								"method": "GET",
								"orig": "/sites/{site_id}/activity_logs",
								"rename": map[string]any{
									"param": map[string]any{
										"site_id": "id",
									},
								},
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
								"select": map[string]any{
									"$action": "activity_logs",
									"exist": []any{
										"id",
										"limit",
										"offset",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{id}",
									"activity_logs",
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
						"format": "date-time",
						"name": "createdOn",
						"readOnly": true,
						"short": "Date the Webhook registration was created",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "filter",
						"short": "Only supported for the `form_submission` trigger type.",
						"type": "`$OBJECT`",
					},
					map[string]any{
						"format": "objectid",
						"name": "id",
						"readOnly": true,
						"short": "Unique identifier for the Webhook registration",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "date-time",
						"name": "lastTriggered",
						"readOnly": true,
						"short": "Date the Webhook instance was last triggered",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "name",
						"short": "The name of the form you'd like to recieve notifications for.",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "objectid",
						"name": "siteId",
						"readOnly": true,
						"short": "Unique identifier for the Site the Webhook is registered in",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "triggerType",
						"short": "The type of event that triggered the request.",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "url",
						"short": "URL to send the Webhook payload to",
						"type": "`$STRING`",
					},
					map[string]any{
						"format": "objectid",
						"name": "workspaceId",
						"readOnly": true,
						"short": "Unique identifier for the Workspace the Webhook is registered in",
						"type": "`$STRING`",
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
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.filter`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"webhooks",
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e63e98c9a982ac9b8b741",
											"kind": "param",
											"name": "site_id",
											"orig": "site_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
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
								"select": map[string]any{
									"exist": []any{
										"site_id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"sites",
									"{site_id}",
									"webhooks",
								},
							},
						},
					},
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e64008c9a982ac9b8b754",
											"kind": "param",
											"name": "id",
											"orig": "webhook_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "GET",
								"orig": "/webhooks/{webhook_id}",
								"rename": map[string]any{
									"param": map[string]any{
										"webhook_id": "id",
									},
								},
								"segments": []any{
									map[string]any{
										"lit": "webhooks",
									},
									map[string]any{
										"var": "id",
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.filter`",
								},
								"parts": []any{
									"webhooks",
									"{id}",
								},
							},
						},
					},
					"remove": map[string]any{
						"input": "data",
						"name": "remove",
						"points": []any{
							map[string]any{
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "580e64008c9a982ac9b8b754",
											"kind": "param",
											"name": "id",
											"orig": "webhook_id",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
								},
								"kind": "http",
								"method": "DELETE",
								"orig": "/webhooks/{webhook_id}",
								"rename": map[string]any{
									"param": map[string]any{
										"webhook_id": "id",
									},
								},
								"segments": []any{
									map[string]any{
										"lit": "webhooks",
									},
									map[string]any{
										"var": "id",
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"webhooks",
									"{id}",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{
						[]any{
							"site",
						},
					},
				},
			},
			"workspce_audit_log": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "actor",
						"type": "`$OBJECT`",
					},
					map[string]any{
						"format": "date-time",
						"name": "timestamp",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "workspace",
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
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"example": "hitchhikers-workspace",
											"kind": "param",
											"name": "workspace_id_or_slug",
											"orig": "workspace_id_or_slug",
											"reqd": true,
											"type": "`$STRING`",
										},
									},
									"query": []any{
										map[string]any{
											"example": "user_access",
											"kind": "query",
											"name": "event_type",
											"orig": "event_type",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "2025-06-22T16:00:31Z",
											"kind": "query",
											"name": "from",
											"orig": "from",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": 100,
											"kind": "query",
											"name": "limit",
											"orig": "limit",
											"type": "`$INTEGER`",
										},
										map[string]any{
											"example": 0,
											"kind": "query",
											"name": "offset",
											"orig": "offset",
											"type": "`$INTEGER`",
										},
										map[string]any{
											"kind": "query",
											"name": "sort_order",
											"orig": "sort_order",
											"type": "`$STRING`",
										},
										map[string]any{
											"example": "2025-07-22T16:00:31Z",
											"kind": "query",
											"name": "to",
											"orig": "to",
											"type": "`$STRING`",
										},
									},
								},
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
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"parts": []any{
									"workspaces",
									"{workspace_id_or_slug}",
									"audit_logs",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{
						[]any{
							"workspace",
						},
					},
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
