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

func TestInventoryEntity(t *testing.T) {
	t.Run("instance", func(t *testing.T) {
		testsdk := sdk.TestSDK(nil, nil)
		ent := testsdk.Inventory(nil)
		if ent == nil {
			t.Fatal("expected non-nil InventoryEntity")
		}
	})

	t.Run("basic", func(t *testing.T) {
		setup := inventoryBasicSetup(nil)
		// Per-op sdk-test-control.json skip — basic test exercises a flow
		// with multiple ops; skipping any op skips the whole flow.
		_mode := "unit"
		if setup.live {
			_mode = "live"
		}
		for _, _op := range []string{"update", "load"} {
			if _shouldSkip, _reason := isControlSkipped("entityOp", "inventory." + _op, _mode); _shouldSkip {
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
			t.Skip("live entity test uses synthetic IDs from fixture — set WEBFLOW_TEST_INVENTORY_ENTID JSON to run live")
			return
		}
		client := setup.client

		// Bootstrap entity data from existing test data (no create step in flow).
		inventoryRef01DataRaw := vs.Items(core.ToMapAny(vs.GetPath(setup.data, "existing.inventory")))
		var inventoryRef01Data map[string]any
		if len(inventoryRef01DataRaw) > 0 {
			inventoryRef01Data = core.ToMapAny(inventoryRef01DataRaw[0][1])
		}
		// Discard guards against Go's unused-var check when the flow's steps
		// happen not to consume the bootstrap data (e.g. list-only flows).
		_ = inventoryRef01Data

		// UPDATE
		inventoryRef01Ent := client.Inventory(nil)
		inventoryRef01DataUp0Up := map[string]any{
			"id": inventoryRef01Data["id"],
			"collection_id": setup.idmap["collection_id"],
		}

		inventoryRef01MarkdefUp0Name := "inventoryType"
		inventoryRef01MarkdefUp0Value := fmt.Sprintf("Mark01-inventory_ref01_%d", setup.now)
		inventoryRef01DataUp0Up[inventoryRef01MarkdefUp0Name] = inventoryRef01MarkdefUp0Value

		inventoryRef01ResdataUp0Result, err := inventoryRef01Ent.Update(inventoryRef01DataUp0Up, nil)
		if err != nil {
			t.Fatalf("update failed: %v", err)
		}
		inventoryRef01ResdataUp0 := core.ToMapAny(entityData(inventoryRef01ResdataUp0Result))
		if inventoryRef01ResdataUp0 == nil {
			t.Fatal("expected update result to be a map")
		}
		if inventoryRef01ResdataUp0["id"] != inventoryRef01DataUp0Up["id"] {
			t.Fatal("expected update result id to match")
		}
		if inventoryRef01ResdataUp0[inventoryRef01MarkdefUp0Name] != inventoryRef01MarkdefUp0Value {
			t.Fatalf("expected %s to be updated, got %v", inventoryRef01MarkdefUp0Name, inventoryRef01ResdataUp0[inventoryRef01MarkdefUp0Name])
		}

		// LOAD
		inventoryRef01MatchDt0 := map[string]any{
			"id": inventoryRef01Data["id"],
		}
		inventoryRef01DataDt0Loaded, err := inventoryRef01Ent.Load(inventoryRef01MatchDt0, nil)
		if err != nil {
			t.Fatalf("load failed: %v", err)
		}
		inventoryRef01DataDt0LoadResult := core.ToMapAny(entityData(inventoryRef01DataDt0Loaded))
		if inventoryRef01DataDt0LoadResult == nil {
			t.Fatal("expected load result to be a map")
		}
		if inventoryRef01DataDt0LoadResult["id"] != inventoryRef01Data["id"] {
			t.Fatal("expected load result id to match")
		}

	})
}

func inventoryBasicSetup(extra map[string]any) *entityTestSetup {
	loadEnvLocal()

	_, filename, _, _ := runtime.Caller(0)
	dir := filepath.Dir(filename)

	entityDataFile := filepath.Join(dir, "..", "..", ".sdk", "test", "entity", "inventory", "InventoryTestData.json")

	entityDataSource, err := os.ReadFile(entityDataFile)
	if err != nil {
		panic("failed to read inventory test data: " + err.Error())
	}

	var entityData map[string]any
	if err := json.Unmarshal(entityDataSource, &entityData); err != nil {
		panic("failed to parse inventory test data: " + err.Error())
	}

	options := map[string]any{}
	options["entity"] = entityData["existing"]

	client := sdk.TestSDK(options, extra)

	// Generate idmap via transform, matching TS pattern.
	idmap, _ := vs.Transform(
		[]any{"inventory01", "inventory02", "inventory03", "collection01", "collection02", "collection03", "item01", "item02", "item03"},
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
	entidEnvRaw := os.Getenv("WEBFLOW_TEST_INVENTORY_ENTID")
	idmapOverridden := entidEnvRaw != "" && strings.HasPrefix(strings.TrimSpace(entidEnvRaw), "{")

	env := envOverride(map[string]any{
		"WEBFLOW_TEST_INVENTORY_ENTID": idmap,
		"WEBFLOW_TEST_LIVE":      "FALSE",
		"WEBFLOW_TEST_EXPLAIN":   "FALSE",
		"WEBFLOW_APIKEY":         "",
	})

	idmapResolved := core.ToMapAny(env["WEBFLOW_TEST_INVENTORY_ENTID"])
	if idmapResolved == nil {
		idmapResolved = core.ToMapAny(idmap)
	}
	// Add collection_id alias for update test.
	if idmapResolved["collection_id"] == nil {
		idmapResolved["collection_id"] = idmapResolved["collection01"]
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
