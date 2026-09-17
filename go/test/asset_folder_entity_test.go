package sdktest

import (
	"encoding/json"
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

func TestAssetFolderEntity(t *testing.T) {
	t.Run("instance", func(t *testing.T) {
		testsdk := sdk.TestSDK(nil, nil)
		ent := testsdk.AssetFolder(nil)
		if ent == nil {
			t.Fatal("expected non-nil AssetFolderEntity")
		}
	})

	// Feature #4: the entity Stream(action, ...) method runs the op pipeline and
	// returns a channel over result items. With the streaming feature active it
	// yields the feature's incremental output; otherwise it falls back to the
	// materialised list so Stream always yields.
	t.Run("stream", func(t *testing.T) {
		seed := map[string]any{
			"entity": map[string]any{
				"asset_folder": map[string]any{
					"s1": map[string]any{"id": "s1"},
					"s2": map[string]any{"id": "s2"},
					"s3": map[string]any{"id": "s3"},
				},
			},
		}

		// Fallback: streaming inactive -> yields the materialised list items.
		base := sdk.TestSDK(seed, nil)
		var seen []any
		for item := range base.AssetFolder(nil).Stream("list", nil, nil) {
			seen = append(seen, item)
		}
		if len(seen) != 3 {
			t.Fatalf("expected 3 streamed items, got %d", len(seen))
		}

		// Inbound: streaming active -> yields each item from the feature iterator.
		hasStreaming := false
		if fm, ok := core.SharedConfig()["feature"].(map[string]any); ok {
			_, hasStreaming = fm["streaming"]
		}
		if hasStreaming {
			streamSdk := sdk.TestSDK(seed, map[string]any{
				"feature": map[string]any{"streaming": map[string]any{"active": true}},
			})
			var got []any
			for item := range streamSdk.AssetFolder(nil).Stream("list", nil, nil) {
				if sub, ok := item.([]any); ok {
					got = append(got, sub...)
				} else {
					got = append(got, item)
				}
			}
			if len(got) != 3 {
				t.Fatalf("expected 3 items via streaming feature, got %d", len(got))
			}
		}
	})

	t.Run("basic", func(t *testing.T) {
		setup := asset_folderBasicSetup(nil)
		// Per-op sdk-test-control.json skip — basic test exercises a flow
		// with multiple ops; skipping any op skips the whole flow.
		_mode := "unit"
		if setup.live {
			_mode = "live"
		}
		for _, _op := range []string{"create", "list", "load"} {
			if _shouldSkip, _reason := isControlSkipped("entityOp", "asset_folder." + _op, _mode); _shouldSkip {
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
			t.Skip("live entity test uses synthetic IDs from fixture — set WEBFLOW_TEST_ASSET_FOLDER_ENTID JSON to run live")
			return
		}
		client := setup.client

		// CREATE
		assetFolderRef01Ent := client.AssetFolder(nil)
		assetFolderRef01Data := core.ToMapAny(vs.GetProp(
			vs.GetPath(setup.data, []any{"new", "asset_folder"}), "asset_folder_ref01"))
		assetFolderRef01Data["site_id"] = setup.idmap["site01"]

		assetFolderRef01DataResult, err := assetFolderRef01Ent.Create(assetFolderRef01Data, nil)
		if err != nil {
			t.Fatalf("create failed: %v", err)
		}
		assetFolderRef01Data = core.ToMapAny(entityData(assetFolderRef01DataResult))
		if assetFolderRef01Data == nil {
			t.Fatal("expected create result to be a map")
		}
		if assetFolderRef01Data["id"] == nil {
			t.Fatal("expected created entity to have an id")
		}

		// LIST
		assetFolderRef01Match := map[string]any{
			"site_id": setup.idmap["site01"],
		}

		assetFolderRef01ListResult, err := assetFolderRef01Ent.List(assetFolderRef01Match, nil)
		if err != nil {
			t.Fatalf("list failed: %v", err)
		}
		assetFolderRef01List, assetFolderRef01ListOk := assetFolderRef01ListResult.([]any)
		if !assetFolderRef01ListOk {
			t.Fatalf("expected list result to be an array, got %T", assetFolderRef01ListResult)
		}

		foundItem := vs.Select(entityListToData(assetFolderRef01List), map[string]any{"id": assetFolderRef01Data["id"]})
		if vs.IsEmpty(foundItem) {
			t.Fatal("expected to find created entity in list")
		}

		// LOAD
		assetFolderRef01MatchDt0 := map[string]any{
			"id": assetFolderRef01Data["id"],
		}
		assetFolderRef01DataDt0Loaded, err := assetFolderRef01Ent.Load(assetFolderRef01MatchDt0, nil)
		if err != nil {
			t.Fatalf("load failed: %v", err)
		}
		assetFolderRef01DataDt0LoadResult := core.ToMapAny(entityData(assetFolderRef01DataDt0Loaded))
		if assetFolderRef01DataDt0LoadResult == nil {
			t.Fatal("expected load result to be a map")
		}
		if assetFolderRef01DataDt0LoadResult["id"] != assetFolderRef01Data["id"] {
			t.Fatal("expected load result id to match")
		}

	})
}

func asset_folderBasicSetup(extra map[string]any) *entityTestSetup {
	loadEnvLocal()

	_, filename, _, _ := runtime.Caller(0)
	dir := filepath.Dir(filename)

	entityDataFile := filepath.Join(dir, "..", "..", ".sdk", "test", "entity", "asset_folder", "AssetFolderTestData.json")

	entityDataSource, err := os.ReadFile(entityDataFile)
	if err != nil {
		panic("failed to read asset_folder test data: " + err.Error())
	}

	var entityData map[string]any
	if err := json.Unmarshal(entityDataSource, &entityData); err != nil {
		panic("failed to parse asset_folder test data: " + err.Error())
	}

	options := map[string]any{}
	options["entity"] = entityData["existing"]

	client := sdk.TestSDK(options, extra)

	// Generate idmap via transform, matching TS pattern.
	idmap, _ := vs.Transform(
		[]any{"asset_folder01", "asset_folder02", "asset_folder03", "site01", "site02", "site03"},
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
	entidEnvRaw := os.Getenv("WEBFLOW_TEST_ASSET_FOLDER_ENTID")
	idmapOverridden := entidEnvRaw != "" && strings.HasPrefix(strings.TrimSpace(entidEnvRaw), "{")

	env := envOverride(map[string]any{
		"WEBFLOW_TEST_ASSET_FOLDER_ENTID": idmap,
		"WEBFLOW_TEST_LIVE":      "FALSE",
		"WEBFLOW_TEST_EXPLAIN":   "FALSE",
		"WEBFLOW_APIKEY":         "",
	})

	idmapResolved := core.ToMapAny(env["WEBFLOW_TEST_ASSET_FOLDER_ENTID"])
	if idmapResolved == nil {
		idmapResolved = core.ToMapAny(idmap)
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
