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

func TestCustomFontEntity(t *testing.T) {
	t.Run("instance", func(t *testing.T) {
		testsdk := sdk.TestSDK(nil, nil)
		ent := testsdk.CustomFont(nil)
		if ent == nil {
			t.Fatal("expected non-nil CustomFontEntity")
		}
	})

	// Feature #4: the entity Stream(action, ...) method runs the op pipeline and
	// returns a channel over result items. With the streaming feature active it
	// yields the feature's incremental output; otherwise it falls back to the
	// materialised list so Stream always yields.
	t.Run("stream", func(t *testing.T) {
		seed := map[string]any{
			"entity": map[string]any{
				"custom_font": map[string]any{
					"s1": map[string]any{"id": "s1"},
					"s2": map[string]any{"id": "s2"},
					"s3": map[string]any{"id": "s3"},
				},
			},
		}

		// Fallback: streaming inactive -> yields the materialised list items.
		base := sdk.TestSDK(seed, nil)
		var seen []any
		for item := range base.CustomFont(nil).Stream("list", nil, nil) {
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
			for item := range streamSdk.CustomFont(nil).Stream("list", nil, nil) {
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
		setup := custom_fontBasicSetup(nil)
		// Per-op sdk-test-control.json skip — basic test exercises a flow
		// with multiple ops; skipping any op skips the whole flow.
		_mode := "unit"
		if setup.live {
			_mode = "live"
		}
		for _, _op := range []string{"create", "list", "update", "load", "remove"} {
			if _shouldSkip, _reason := isControlSkipped("entityOp", "custom_font." + _op, _mode); _shouldSkip {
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
			t.Skip("live entity test uses synthetic IDs from fixture — set WEBFLOW_TEST_CUSTOM_FONT_ENTID JSON to run live")
			return
		}
		client := setup.client

		// CREATE
		customFontRef01Ent := client.CustomFont(nil)
		customFontRef01Data := core.ToMapAny(vs.GetProp(
			vs.GetPath(setup.data, []any{"new", "custom_font"}), "custom_font_ref01"))
		customFontRef01Data["site_id"] = setup.idmap["site01"]

		customFontRef01DataResult, err := customFontRef01Ent.Create(customFontRef01Data, nil)
		if err != nil {
			t.Fatalf("create failed: %v", err)
		}
		customFontRef01Data = core.ToMapAny(entityData(customFontRef01DataResult))
		if customFontRef01Data == nil {
			t.Fatal("expected create result to be a map")
		}
		if customFontRef01Data["id"] == nil {
			t.Fatal("expected created entity to have an id")
		}

		// LIST
		customFontRef01Match := map[string]any{
			"site_id": setup.idmap["site01"],
		}

		customFontRef01ListResult, err := customFontRef01Ent.List(customFontRef01Match, nil)
		if err != nil {
			t.Fatalf("list failed: %v", err)
		}
		customFontRef01List, customFontRef01ListOk := customFontRef01ListResult.([]any)
		if !customFontRef01ListOk {
			t.Fatalf("expected list result to be an array, got %T", customFontRef01ListResult)
		}

		foundItem := vs.Select(entityListToData(customFontRef01List), map[string]any{"id": customFontRef01Data["id"]})
		if vs.IsEmpty(foundItem) {
			t.Fatal("expected to find created entity in list")
		}

		// UPDATE
		customFontRef01DataUp0Up := map[string]any{
			"id": customFontRef01Data["id"],
			"site_id": setup.idmap["site_id"],
		}

		customFontRef01MarkdefUp0Name := "fileHash"
		customFontRef01MarkdefUp0Value := fmt.Sprintf("Mark01-custom_font_ref01_%d", setup.now)
		customFontRef01DataUp0Up[customFontRef01MarkdefUp0Name] = customFontRef01MarkdefUp0Value

		customFontRef01ResdataUp0Result, err := customFontRef01Ent.Update(customFontRef01DataUp0Up, nil)
		if err != nil {
			t.Fatalf("update failed: %v", err)
		}
		customFontRef01ResdataUp0 := core.ToMapAny(entityData(customFontRef01ResdataUp0Result))
		if customFontRef01ResdataUp0 == nil {
			t.Fatal("expected update result to be a map")
		}
		if customFontRef01ResdataUp0["id"] != customFontRef01DataUp0Up["id"] {
			t.Fatal("expected update result id to match")
		}
		if customFontRef01ResdataUp0[customFontRef01MarkdefUp0Name] != customFontRef01MarkdefUp0Value {
			t.Fatalf("expected %s to be updated, got %v", customFontRef01MarkdefUp0Name, customFontRef01ResdataUp0[customFontRef01MarkdefUp0Name])
		}

		// LOAD
		customFontRef01MatchDt0 := map[string]any{
			"id": customFontRef01Data["id"],
		}
		customFontRef01DataDt0Loaded, err := customFontRef01Ent.Load(customFontRef01MatchDt0, nil)
		if err != nil {
			t.Fatalf("load failed: %v", err)
		}
		customFontRef01DataDt0LoadResult := core.ToMapAny(entityData(customFontRef01DataDt0Loaded))
		if customFontRef01DataDt0LoadResult == nil {
			t.Fatal("expected load result to be a map")
		}
		if customFontRef01DataDt0LoadResult["id"] != customFontRef01Data["id"] {
			t.Fatal("expected load result id to match")
		}

		// REMOVE
		customFontRef01MatchRm0 := map[string]any{
			"id": customFontRef01Data["id"],
		}
		_, err = customFontRef01Ent.Remove(customFontRef01MatchRm0, nil)
		if err != nil {
			t.Fatalf("remove failed: %v", err)
		}

		// LIST
		customFontRef01MatchRt0 := map[string]any{
			"site_id": setup.idmap["site01"],
		}

		customFontRef01ListRt0Result, err := customFontRef01Ent.List(customFontRef01MatchRt0, nil)
		if err != nil {
			t.Fatalf("list failed: %v", err)
		}
		customFontRef01ListRt0, customFontRef01ListRt0Ok := customFontRef01ListRt0Result.([]any)
		if !customFontRef01ListRt0Ok {
			t.Fatalf("expected list result to be an array, got %T", customFontRef01ListRt0Result)
		}

		notFoundItem := vs.Select(entityListToData(customFontRef01ListRt0), map[string]any{"id": customFontRef01Data["id"]})
		if !vs.IsEmpty(notFoundItem) {
			t.Fatal("expected removed entity to not be in list")
		}

	})
}

func custom_fontBasicSetup(extra map[string]any) *entityTestSetup {
	loadEnvLocal()

	_, filename, _, _ := runtime.Caller(0)
	dir := filepath.Dir(filename)

	entityDataFile := filepath.Join(dir, "..", "..", ".sdk", "test", "entity", "custom_font", "CustomFontTestData.json")

	entityDataSource, err := os.ReadFile(entityDataFile)
	if err != nil {
		panic("failed to read custom_font test data: " + err.Error())
	}

	var entityData map[string]any
	if err := json.Unmarshal(entityDataSource, &entityData); err != nil {
		panic("failed to parse custom_font test data: " + err.Error())
	}

	options := map[string]any{}
	options["entity"] = entityData["existing"]

	client := sdk.TestSDK(options, extra)

	// Generate idmap via transform, matching TS pattern.
	idmap, _ := vs.Transform(
		[]any{"custom_font01", "custom_font02", "custom_font03", "site01", "site02", "site03"},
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
	entidEnvRaw := os.Getenv("WEBFLOW_TEST_CUSTOM_FONT_ENTID")
	idmapOverridden := entidEnvRaw != "" && strings.HasPrefix(strings.TrimSpace(entidEnvRaw), "{")

	env := envOverride(map[string]any{
		"WEBFLOW_TEST_CUSTOM_FONT_ENTID": idmap,
		"WEBFLOW_TEST_LIVE":      "FALSE",
		"WEBFLOW_TEST_EXPLAIN":   "FALSE",
		"WEBFLOW_APIKEY":         "",
	})

	idmapResolved := core.ToMapAny(env["WEBFLOW_TEST_CUSTOM_FONT_ENTID"])
	if idmapResolved == nil {
		idmapResolved = core.ToMapAny(idmap)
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
