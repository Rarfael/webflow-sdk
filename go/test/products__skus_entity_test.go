package sdktest

import (
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"runtime"
	"strings"
	"testing"
	"time"

	sdk "github.com/voxgig-sdk/webflow-sdk/go"
	"github.com/voxgig-sdk/webflow-sdk/go/core"

	vs "github.com/voxgig-sdk/webflow-sdk/go/utility/struct"
)

func TestProductsSkusEntity(t *testing.T) {
	t.Run("instance", func(t *testing.T) {
		testsdk := sdk.TestSDK(nil, nil)
		ent := testsdk.ProductsSkus(nil)
		if ent == nil {
			t.Fatal("expected non-nil ProductsSkusEntity")
		}
	})

	t.Run("basic", func(t *testing.T) {
		setup := products__skusBasicSetup(nil)
		// Per-op sdk-test-control.json skip — basic test exercises a flow
		// with multiple ops; skipping any op skips the whole flow.
		_mode := "unit"
		if setup.live {
			_mode = "live"
		}
		for _, _op := range []string{"create", "update"} {
			if _shouldSkip, _reason := isControlSkipped("entityOp", "products__skus." + _op, _mode); _shouldSkip {
				if _reason == "" {
					_reason = "skipped via sdk-test-control.json"
				}
				t.Skip(_reason)
				return
			}
		}
		// The basic flow consumes synthetic IDs from the fixture. In live mode
		// without an *_ENTID env override, those IDs hit the live API and 4xx.
		if setup.syntheticOnly {
			t.Skip("live entity test uses synthetic IDs from fixture — set WEBFLOW_TEST_PRODUCTS_SKUS_ENTID JSON to run live")
			return
		}
		client := setup.client

		// CREATE
		products_SkusRef01Ent := client.ProductsSkus(nil)
		products_SkusRef01Data := core.ToMapAny(vs.GetProp(
			vs.GetPath(setup.data, []any{"new", "products__skus"}), "products__skus_ref01"))
		products_SkusRef01Data["product_id"] = setup.idmap["product01"]
		products_SkusRef01Data["site_id"] = setup.idmap["site01"]

		products_SkusRef01DataResult, err := products_SkusRef01Ent.Create(products_SkusRef01Data, nil)
		if err != nil {
			t.Fatalf("create failed: %v", err)
		}
		products_SkusRef01Data = core.ToMapAny(entityData(products_SkusRef01DataResult))
		if products_SkusRef01Data == nil {
			t.Fatal("expected create result to be a map")
		}
		if products_SkusRef01Data["id"] == nil {
			t.Fatal("expected created entity to have an id")
		}

		// UPDATE
		products_SkusRef01DataUp0Up := map[string]any{
			"id": products_SkusRef01Data["id"],
			"product_id": setup.idmap["product_id"],
			"site_id": setup.idmap["site_id"],
		}

		products_SkusRef01MarkdefUp0Name := "ecskubillingmethod"
		products_SkusRef01MarkdefUp0Value := fmt.Sprintf("Mark01-products__skus_ref01_%d", setup.now)
		products_SkusRef01DataUp0Up[products_SkusRef01MarkdefUp0Name] = products_SkusRef01MarkdefUp0Value

		products_SkusRef01ResdataUp0Result, err := products_SkusRef01Ent.Update(products_SkusRef01DataUp0Up, nil)
		if err != nil {
			t.Fatalf("update failed: %v", err)
		}
		products_SkusRef01ResdataUp0 := core.ToMapAny(entityData(products_SkusRef01ResdataUp0Result))
		if products_SkusRef01ResdataUp0 == nil {
			t.Fatal("expected update result to be a map")
		}
		if products_SkusRef01ResdataUp0["id"] != products_SkusRef01DataUp0Up["id"] {
			t.Fatal("expected update result id to match")
		}
		if products_SkusRef01ResdataUp0[products_SkusRef01MarkdefUp0Name] != products_SkusRef01MarkdefUp0Value {
			t.Fatalf("expected %s to be updated, got %v", products_SkusRef01MarkdefUp0Name, products_SkusRef01ResdataUp0[products_SkusRef01MarkdefUp0Name])
		}

	})
}

func products__skusBasicSetup(extra map[string]any) *entityTestSetup {
	loadEnvLocal()

	_, filename, _, _ := runtime.Caller(0)
	dir := filepath.Dir(filename)

	entityDataFile := filepath.Join(dir, "..", "..", ".sdk", "test", "entity", "products__skus", "ProductsSkusTestData.json")

	entityDataSource, err := os.ReadFile(entityDataFile)
	if err != nil {
		panic("failed to read products__skus test data: " + err.Error())
	}

	var entityData map[string]any
	if err := json.Unmarshal(entityDataSource, &entityData); err != nil {
		panic("failed to parse products__skus test data: " + err.Error())
	}

	options := map[string]any{}
	options["entity"] = entityData["existing"]

	client := sdk.TestSDK(options, extra)

	// Generate idmap via transform, matching TS pattern.
	idmap, _ := vs.Transform(
		[]any{"products__skus01", "products__skus02", "products__skus03", "site01", "site02", "site03", "product01", "product02", "product03"},
		map[string]any{
			"`$PACK`": []any{"", map[string]any{
				"`$KEY`": "`$COPY`",
				"`$VAL`": []any{"`$FORMAT`", "upper", "`$COPY`"},
			}},
		},
	)

	// Detect ENTID env override before envOverride consumes it. When live
	// mode is on without a real override, the basic test runs against synthetic
	// IDs from the fixture and 4xx's. Surface this so the test can skip.
	entidEnvRaw := os.Getenv("WEBFLOW_TEST_PRODUCTS_SKUS_ENTID")
	idmapOverridden := entidEnvRaw != "" && strings.HasPrefix(strings.TrimSpace(entidEnvRaw), "{")

	env := envOverride(map[string]any{
		"WEBFLOW_TEST_PRODUCTS_SKUS_ENTID": idmap,
		"WEBFLOW_TEST_LIVE":      "FALSE",
		"WEBFLOW_TEST_EXPLAIN":   "FALSE",
		"WEBFLOW_APIKEY":         "",
	})

	idmapResolved := core.ToMapAny(env["WEBFLOW_TEST_PRODUCTS_SKUS_ENTID"])
	if idmapResolved == nil {
		idmapResolved = core.ToMapAny(idmap)
	}
	// Add product_id alias for update test.
	if idmapResolved["product_id"] == nil {
		idmapResolved["product_id"] = idmapResolved["product01"]
	}
	// Add site_id alias for update test.
	if idmapResolved["site_id"] == nil {
		idmapResolved["site_id"] = idmapResolved["site01"]
	}

	if env["WEBFLOW_TEST_LIVE"] == "TRUE" {
		// An empty map, not a nil one: Merge returns nil when its last entry
		// is nil, and BasicSetup is normally called with no extras - so a
		// bare nil silently discarded the apikey and server values below.
		extraOpts := extra
		if extraOpts == nil {
			extraOpts = map[string]any{}
		}

		mergedOpts := vs.Merge([]any{
			// liveClientOptions() FIRST, so the generated fields below win:
			// sdk-test-control.json's test.client.options adds to the live
			// client, it does not redirect it.
			liveClientOptions(),
			map[string]any{
				"apikey": env["WEBFLOW_APIKEY"],
			},
			extraOpts,
		})
		client = sdk.NewWebflowSDK(core.ToMapAny(mergedOpts))
	}

	live := env["WEBFLOW_TEST_LIVE"] == "TRUE"
	return &entityTestSetup{
		client:        client,
		data:          entityData,
		idmap:         idmapResolved,
		env:           env,
		explain:       env["WEBFLOW_TEST_EXPLAIN"] == "TRUE",
		live:          live,
		syntheticOnly: live && !idmapOverridden,
		now:           time.Now().UnixMilli(),
	}
}
