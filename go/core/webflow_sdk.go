package core

import (
	"fmt"
	"strings"

	vs "github.com/voxgig-sdk/webflow-sdk/go/utility/struct"
)

type WebflowSDK struct {
	Mode     string
	options  map[string]any
	utility  *Utility
	Features []Feature
	rootctx  *Context
}

func NewWebflowSDK(options map[string]any) *WebflowSDK {
	sdk := &WebflowSDK{
		Mode:     "live",
		Features: []Feature{},
	}

	sdk.utility = NewUtility()

	config := SharedConfig()

	sdk.rootctx = sdk.utility.MakeContext(map[string]any{
		"client":  sdk,
		"utility": sdk.utility,
		"config":  config,
		"options": options,
		"shared":  map[string]any{},
	}, nil)

	sdk.options = sdk.utility.MakeOptions(sdk.rootctx)

	if vs.GetPath(sdk.options, []any{"feature", "test", "active"}) == true {
		sdk.Mode = "test"
	}

	sdk.rootctx.Options = sdk.options

	// Add features in the resolved order (MakeOptions puts an explicit array
	// order first, else defaults to test-first). Ordering matters: the `test`
	// feature installs the base mock transport and the transport features
	// (retry/cache/netsim/proxy/ratelimit) wrap whatever is current, so `test`
	// must be added before them to sit at the base of the chain.
	featureOpts := ToMapAny(vs.GetProp(sdk.options, "feature"))
	if featureOpts != nil {
		if fo, ok := vs.GetPath(sdk.options, []any{"__derived__", "featureorder"}).([]any); ok {
			for _, n := range fo {
				fname, _ := n.(string)
				fopts := ToMapAny(featureOpts[fname])
				if fopts != nil {
					if active, ok := fopts["active"]; ok {
						if ab, ok := active.(bool); ok && ab {
							sdk.utility.FeatureAdd(sdk.rootctx, makeFeature(fname))
						}
					}
				}
			}
		}
	}

	// Add extension features.
	if extend := vs.GetProp(sdk.options, "extend"); extend != nil {
		if extList, ok := extend.([]any); ok {
			for _, f := range extList {
				if feat, ok := f.(Feature); ok {
					sdk.utility.FeatureAdd(sdk.rootctx, feat)
				}
			}
		}
	}

	// Initialize features.
	for _, f := range sdk.Features {
		sdk.utility.FeatureInit(sdk.rootctx, f)
	}

	sdk.utility.FeatureHook(sdk.rootctx, "PostConstruct")

	return sdk
}

func (sdk *WebflowSDK) OptionsMap() map[string]any {
	out := vs.Clone(sdk.options)
	if om, ok := out.(map[string]any); ok {
		return om
	}
	return map[string]any{}
}

func (sdk *WebflowSDK) GetUtility() *Utility {
	return CopyUtility(sdk.utility)
}

func (sdk *WebflowSDK) GetRootCtx() *Context {
	return sdk.rootctx
}

func (sdk *WebflowSDK) Prepare(fetchargs map[string]any) (map[string]any, error) {
	utility := sdk.utility

	if fetchargs == nil {
		fetchargs = map[string]any{}
	}

	var ctrl map[string]any
	if c := vs.GetProp(fetchargs, "ctrl"); c != nil {
		if cm, ok := c.(map[string]any); ok {
			ctrl = cm
		}
	}
	if ctrl == nil {
		ctrl = map[string]any{}
	}

	ctx := utility.MakeContext(map[string]any{
		"opname": "prepare",
		"ctrl":   ctrl,
	}, sdk.rootctx)

	options := sdk.options

	path, _ := vs.GetProp(fetchargs, "path").(string)
	method, _ := vs.GetProp(fetchargs, "method").(string)
	if method == "" {
		method = "GET"
	}

	params := ToMapAny(vs.GetProp(fetchargs, "params"))
	if params == nil {
		params = map[string]any{}
	}
	query := ToMapAny(vs.GetProp(fetchargs, "query"))
	if query == nil {
		query = map[string]any{}
	}

	headers := utility.PrepareHeaders(ctx)

	base, _ := vs.GetProp(options, "base").(string)
	prefix, _ := vs.GetProp(options, "prefix").(string)
	suffix, _ := vs.GetProp(options, "suffix").(string)

	ctx.Spec = NewSpec(map[string]any{
		"base":    base,
		"prefix":  prefix,
		"suffix":  suffix,
		"path":    path,
		"method":  method,
		"params":  params,
		"query":   query,
		"headers": headers,
		"body":    vs.GetProp(fetchargs, "body"),
		"step":    "start",
	})

	// Merge user-provided headers.
	if uh := vs.GetProp(fetchargs, "headers"); uh != nil {
		if uhm, ok := uh.(map[string]any); ok {
			for k, v := range uhm {
				ctx.Spec.Headers[k] = v
			}
		}
	}

	_, err := utility.PrepareAuth(ctx)
	if err != nil {
		return nil, err
	}

	return utility.MakeFetchDef(ctx)
}

// Raw endpoint access is operator-controllable, like every entity op.
// Blocking it means denying BOTH the 'direct' and 'graphql' tokens, since
// either one reaches the same endpoint.
func (sdk *WebflowSDK) Direct(fetchargs map[string]any) (map[string]any, error) {
	if !sdk.opAllowed("direct") {
		return sdk.opDenied("direct"), nil
	}

	return sdk.rawRequest(fetchargs)
}

// Is this raw-access op permitted by the SDK's allow.op option?
func (sdk *WebflowSDK) opAllowed(op string) bool {
	allowOp, _ := vs.GetPath(sdk.options, []any{"allow", "op"}).(string)
	return strings.Contains(allowOp, op)
}

func (sdk *WebflowSDK) opDenied(op string) map[string]any {
	allowOp, _ := vs.GetPath(sdk.options, []any{"allow", "op"}).(string)
	return map[string]any{
		"ok": false,
		"err": fmt.Errorf("WebflowSDK: %s: operation not allowed by"+
			" SDK option allow.op value: \"%s\"", op, allowOp),
	}
}

// Ungated request path shared by Direct and Graphql, each of which checks
// its own allow.op token first. Unexported, rather than a flag on fetchargs:
// a caller-supplied marker would let anyone opt straight back out of the
// gate by passing it.
func (sdk *WebflowSDK) rawRequest(fetchargs map[string]any) (map[string]any, error) {
	utility := sdk.utility

	fetchdef, err := sdk.Prepare(fetchargs)
	if err != nil {
		return map[string]any{"ok": false, "err": err}, nil
	}

	if fetchargs == nil {
		fetchargs = map[string]any{}
	}

	var ctrl map[string]any
	if c := vs.GetProp(fetchargs, "ctrl"); c != nil {
		if cm, ok := c.(map[string]any); ok {
			ctrl = cm
		}
	}
	if ctrl == nil {
		ctrl = map[string]any{}
	}

	ctx := utility.MakeContext(map[string]any{
		"opname": "direct",
		"ctrl":   ctrl,
	}, sdk.rootctx)

	url, _ := fetchdef["url"].(string)
	fetched, fetchErr := utility.Fetcher(ctx, url, fetchdef)

	if fetchErr != nil {
		return map[string]any{"ok": false, "err": fetchErr}, nil
	}

	if fetched == nil {
		return map[string]any{
			"ok":  false,
			"err": ctx.MakeError("direct_no_response", "response: undefined"),
		}, nil
	}

	if fm, ok := fetched.(map[string]any); ok {
		status := ToInt(vs.GetProp(fm, "status"))
		headers := vs.GetProp(fm, "headers")

		// No-body responses (204, 304) and explicit zero content-length
		// must skip JSON parsing — calling json() on an empty body errors.
		var contentLength string
		if hm, ok := headers.(map[string]any); ok {
			if cl, ok := hm["content-length"]; ok {
				contentLength = fmt.Sprintf("%v", cl)
			}
		}
		noBody := status == 204 || status == 304 || contentLength == "0"

		var jsonData any
		if !noBody {
			if jf := vs.GetProp(fm, "json"); jf != nil {
				if f, ok := jf.(func() any); ok {
					// f() returns nil on parse error in our fetcher.
					jsonData = f()
				}
			}
		}

		return map[string]any{
			"ok":      status >= 200 && status < 300,
			"status":  status,
			"headers": headers,
			"data":    jsonData,
		}, nil
	}

	return map[string]any{"ok": false, "err": ctx.MakeError("direct_invalid", "invalid response type")}, nil
}

// Raw GraphQL access: the pressure valve that makes the generated surface's
// deliberate omissions (per-call selection sets, typed filter builders,
// batching, subscriptions) livable — the whole schema stays reachable.
//
// Thin wrapper over the same prepare/fetch path Direct uses, with the one
// thing raw Direct cannot do for GraphQL: a GraphQL failure rides HTTP 200
// as a top-level `errors` array, so status alone would report a failed query
// as ok.
//
// NOTE: like Direct, this bypasses the feature pipeline — no retry,
// ratelimit or paging features apply.
func (sdk *WebflowSDK) Graphql(
	query string, variables map[string]any, ctrl map[string]any,
) (map[string]any, error) {
	if !sdk.opAllowed("graphql") {
		return sdk.opDenied("graphql"), nil
	}

	if variables == nil {
		variables = map[string]any{}
	}
	if ctrl == nil {
		ctrl = map[string]any{}
	}

	res, err := sdk.rawRequest(map[string]any{
		"method":  "POST",
		"headers": map[string]any{"content-type": "application/json"},
		"body":    map[string]any{"query": query, "variables": variables},
		"ctrl":    ctrl,
	})

	if err != nil {
		return res, err
	}

	// Errors are read BEFORE any status check: a GraphQL parse or validation
	// failure comes back as HTTP 400 carrying the standard { errors: [...] }
	// body, and the raw path represents a non-2xx as ok:false with no err —
	// so returning early on status would discard the server's own
	// diagnostics, which are the only useful part of that response.
	errors, _ := vs.GetPath(res, []any{"data", "errors"}).([]any)

	if 0 < len(errors) {
		msg, _ := vs.GetProp(errors[0], "message").(string)
		if msg == "" {
			msg = "graphql error"
		}
		res["ok"] = false
		res["err"] = fmt.Errorf("WebflowSDK: graphql: %s", msg)
		res["graphql"] = errors
	}

	return res, nil
}


// Analyze returns a Analyze entity bound to this client.
// Idiomatic usage: client.Analyze(nil).List(nil, nil) or
// client.Analyze(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *WebflowSDK) Analyze(data map[string]any) WebflowEntity {
	return NewAnalyzeEntityFunc(sdk, data)
}


// Asset returns a Asset entity bound to this client.
// Idiomatic usage: client.Asset(nil).List(nil, nil) or
// client.Asset(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *WebflowSDK) Asset(data map[string]any) WebflowEntity {
	return NewAssetEntityFunc(sdk, data)
}


// AssetFolder returns a AssetFolder entity bound to this client.
// Idiomatic usage: client.AssetFolder(nil).List(nil, nil) or
// client.AssetFolder(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *WebflowSDK) AssetFolder(data map[string]any) WebflowEntity {
	return NewAssetFolderEntityFunc(sdk, data)
}


// Collection returns a Collection entity bound to this client.
// Idiomatic usage: client.Collection(nil).List(nil, nil) or
// client.Collection(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *WebflowSDK) Collection(data map[string]any) WebflowEntity {
	return NewCollectionEntityFunc(sdk, data)
}


// Comment returns a Comment entity bound to this client.
// Idiomatic usage: client.Comment(nil).List(nil, nil) or
// client.Comment(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *WebflowSDK) Comment(data map[string]any) WebflowEntity {
	return NewCommentEntityFunc(sdk, data)
}


// Component returns a Component entity bound to this client.
// Idiomatic usage: client.Component(nil).List(nil, nil) or
// client.Component(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *WebflowSDK) Component(data map[string]any) WebflowEntity {
	return NewComponentEntityFunc(sdk, data)
}


// CustomCode returns a CustomCode entity bound to this client.
// Idiomatic usage: client.CustomCode(nil).List(nil, nil) or
// client.CustomCode(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *WebflowSDK) CustomCode(data map[string]any) WebflowEntity {
	return NewCustomCodeEntityFunc(sdk, data)
}


// CustomFont returns a CustomFont entity bound to this client.
// Idiomatic usage: client.CustomFont(nil).List(nil, nil) or
// client.CustomFont(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *WebflowSDK) CustomFont(data map[string]any) WebflowEntity {
	return NewCustomFontEntityFunc(sdk, data)
}


// Form returns a Form entity bound to this client.
// Idiomatic usage: client.Form(nil).List(nil, nil) or
// client.Form(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *WebflowSDK) Form(data map[string]any) WebflowEntity {
	return NewFormEntityFunc(sdk, data)
}


// Inventory returns a Inventory entity bound to this client.
// Idiomatic usage: client.Inventory(nil).List(nil, nil) or
// client.Inventory(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *WebflowSDK) Inventory(data map[string]any) WebflowEntity {
	return NewInventoryEntityFunc(sdk, data)
}


// Item returns a Item entity bound to this client.
// Idiomatic usage: client.Item(nil).List(nil, nil) or
// client.Item(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *WebflowSDK) Item(data map[string]any) WebflowEntity {
	return NewItemEntityFunc(sdk, data)
}


// Meta returns a Meta entity bound to this client.
// Idiomatic usage: client.Meta(nil).List(nil, nil) or
// client.Meta(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *WebflowSDK) Meta(data map[string]any) WebflowEntity {
	return NewMetaEntityFunc(sdk, data)
}


// Order returns a Order entity bound to this client.
// Idiomatic usage: client.Order(nil).List(nil, nil) or
// client.Order(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *WebflowSDK) Order(data map[string]any) WebflowEntity {
	return NewOrderEntityFunc(sdk, data)
}


// Page returns a Page entity bound to this client.
// Idiomatic usage: client.Page(nil).List(nil, nil) or
// client.Page(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *WebflowSDK) Page(data map[string]any) WebflowEntity {
	return NewPageEntityFunc(sdk, data)
}


// Product returns a Product entity bound to this client.
// Idiomatic usage: client.Product(nil).List(nil, nil) or
// client.Product(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *WebflowSDK) Product(data map[string]any) WebflowEntity {
	return NewProductEntityFunc(sdk, data)
}


// ProductsSkus returns a ProductsSkus entity bound to this client.
// Idiomatic usage: client.ProductsSkus(nil).List(nil, nil) or
// client.ProductsSkus(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *WebflowSDK) ProductsSkus(data map[string]any) WebflowEntity {
	return NewProductsSkusEntityFunc(sdk, data)
}


// Setting returns a Setting entity bound to this client.
// Idiomatic usage: client.Setting(nil).List(nil, nil) or
// client.Setting(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *WebflowSDK) Setting(data map[string]any) WebflowEntity {
	return NewSettingEntityFunc(sdk, data)
}


// Site returns a Site entity bound to this client.
// Idiomatic usage: client.Site(nil).List(nil, nil) or
// client.Site(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *WebflowSDK) Site(data map[string]any) WebflowEntity {
	return NewSiteEntityFunc(sdk, data)
}


// SiteActivity returns a SiteActivity entity bound to this client.
// Idiomatic usage: client.SiteActivity(nil).List(nil, nil) or
// client.SiteActivity(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *WebflowSDK) SiteActivity(data map[string]any) WebflowEntity {
	return NewSiteActivityEntityFunc(sdk, data)
}


// Webhook returns a Webhook entity bound to this client.
// Idiomatic usage: client.Webhook(nil).List(nil, nil) or
// client.Webhook(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *WebflowSDK) Webhook(data map[string]any) WebflowEntity {
	return NewWebhookEntityFunc(sdk, data)
}


// WorkspceAuditLog returns a WorkspceAuditLog entity bound to this client.
// Idiomatic usage: client.WorkspceAuditLog(nil).List(nil, nil) or
// client.WorkspceAuditLog(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *WebflowSDK) WorkspceAuditLog(data map[string]any) WebflowEntity {
	return NewWorkspceAuditLogEntityFunc(sdk, data)
}



func TestSDK(testopts map[string]any, sdkopts map[string]any) *WebflowSDK {
	if sdkopts == nil {
		sdkopts = map[string]any{}
	}
	sdkopts = vs.Clone(sdkopts).(map[string]any)

	if testopts == nil {
		testopts = map[string]any{}
	}
	testopts = vs.Clone(testopts).(map[string]any)
	testopts["active"] = true

	vs.SetPath(sdkopts, []any{"feature", "test"}, testopts)

	sdk := NewWebflowSDK(sdkopts)
	sdk.Mode = "test"

	return sdk
}
