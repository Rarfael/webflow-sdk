package main

import (
	"context"
	"encoding/json"
	"fmt"
	"strings"

	"github.com/modelcontextprotocol/go-sdk/mcp"
	sdk "github.com/voxgig-sdk/webflow-sdk/go"
)

// Args is the common argument shape for both tools. `entity` selects
// the SDK entity to operate on; `query` is the optional reqmatch /
// reqdata map passed through to the SDK. For load, `query` should be
// `{"id": <value>}`. For list, omit `query` or pass an empty map.
type Args struct {
	Entity string         `json:"entity" jsonschema:"analyze | asset | asset_folder | collection | comment | component | custom_code | custom_font | form | inventory | item | meta | order | page | product | products__skus | setting | site | site_activity | webhook | workspce_audit_log"`
	Query  map[string]any `json:"query,omitempty" jsonschema:"optional match map e.g. {\"id\":1} for load, omit for list"`
}

func registerTools(server *mcp.Server, client *sdk.WebflowSDK) {
	mcp.AddTool(server, &mcp.Tool{
		Name: "webflow_list",
		Description: "List records from Webflow. " +
			"Args: entity (one of the supported SDK entities), query (optional filter map). " +
			"Returns the first page of records as JSON.",
	}, func(ctx context.Context, req *mcp.CallToolRequest, args Args) (*mcp.CallToolResult, any, error) {
		return runOp(client, "list", args)
	})

	mcp.AddTool(server, &mcp.Tool{
		Name: "webflow_load",
		Description: "Load a single record from Webflow. " +
			"Args: entity, query ({\"id\":N} required). Returns the record as JSON.",
	}, func(ctx context.Context, req *mcp.CallToolRequest, args Args) (*mcp.CallToolResult, any, error) {
		return runOp(client, "load", args)
	})
}

func runOp(client *sdk.WebflowSDK, op string, args Args) (*mcp.CallToolResult, any, error) {
	ent, err := entityFor(client, args.Entity)
	if err != nil {
		return toolError(err.Error())
	}

	var result any
	switch op {
	case "list":
		result, err = ent.List(args.Query, nil)
	case "load":
		result, err = ent.Load(args.Query, nil)
	default:
		return toolError(fmt.Sprintf("unknown op %q", op))
	}
	if err != nil {
		return toolError(err.Error())
	}

	// SDK returns *Entity wrappers; unwrap each via .Data() to get a
	// plain map[string]any (or []any of maps for list) suitable for
	// JSON marshalling.
	data := extractData(result)
	body, err := json.MarshalIndent(data, "", "  ")
	if err != nil {
		return toolError(fmt.Sprintf("marshal: %v", err))
	}
	return &mcp.CallToolResult{
		Content: []mcp.Content{
			&mcp.TextContent{Text: string(body)},
		},
	}, data, nil
}

// entityFor dispatches on the lowercase entity name. The generator
// emits one `case "<name>":` per entity defined in the SDK model.
func entityFor(client *sdk.WebflowSDK, name string) (sdk.WebflowEntity, error) {
	switch strings.ToLower(name) {
	case "analyze":
		return client.Analyze(nil), nil
	case "asset":
		return client.Asset(nil), nil
	case "asset_folder":
		return client.AssetFolder(nil), nil
	case "collection":
		return client.Collection(nil), nil
	case "comment":
		return client.Comment(nil), nil
	case "component":
		return client.Component(nil), nil
	case "custom_code":
		return client.CustomCode(nil), nil
	case "custom_font":
		return client.CustomFont(nil), nil
	case "form":
		return client.Form(nil), nil
	case "inventory":
		return client.Inventory(nil), nil
	case "item":
		return client.Item(nil), nil
	case "meta":
		return client.Meta(nil), nil
	case "order":
		return client.Order(nil), nil
	case "page":
		return client.Page(nil), nil
	case "product":
		return client.Product(nil), nil
	case "products__skus":
		return client.ProductsSkus(nil), nil
	case "setting":
		return client.Setting(nil), nil
	case "site":
		return client.Site(nil), nil
	case "site_activity":
		return client.SiteActivity(nil), nil
	case "webhook":
		return client.Webhook(nil), nil
	case "workspce_audit_log":
		return client.WorkspceAuditLog(nil), nil

	}
	return nil, fmt.Errorf("unknown entity %q", name)
}

func extractData(x any) any {
	switch v := x.(type) {
	case sdk.Entity:
		return extractData(v.Data())
	case []any:
		out := make([]any, len(v))
		for i, e := range v {
			out[i] = extractData(e)
		}
		return out
	case map[string]any:
		out := make(map[string]any, len(v))
		for k, vv := range v {
			out[k] = extractData(vv)
		}
		return out
	}
	return x
}

func toolError(msg string) (*mcp.CallToolResult, any, error) {
	return &mcp.CallToolResult{
		IsError: true,
		Content: []mcp.Content{
			&mcp.TextContent{Text: msg},
		},
	}, nil, nil
}
