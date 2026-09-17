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

func TestCustomCodeEntity(t *testing.T) {
	t.Run("instance", func(t *testing.T) {
		testsdk := sdk.TestSDK(nil, nil)
		ent := testsdk.CustomCode(nil)
		if ent == nil {
			t.Fatal("expected non-nil CustomCodeEntity")
		}
	})

	// Feature #4: the entity Stream(action, ...) method runs the op pipeline and
	// returns a channel over result items. With the streaming feature active it
	// yields the feature's incremental output; otherwise it falls back to the
	// materialised list so Stream always yields.
	t.Run("stream", func(t *testing.T) {
		seed := map[string]any{
			"entity": map[string]any{
				"custom_code": map[string]any{
					"s1": map[string]any{"id": "s1"},
					"s2": map[string]any{"id": "s2"},
					"s3": map[string]any{"id": "s3"},
				},
			},
		}

		// Fallback: streaming inactive -> yields the materialised list items.
		base := sdk.TestSDK(seed, nil)
		var seen []any
		for item := range base.CustomCode(nil).Stream("list", nil, nil) {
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
			for item := range streamSdk.CustomCode(nil).Stream("list", nil, nil) {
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
		setup := custom_codeBasicSetup(nil)
		// Per-op sdk-test-control.json skip — basic test exercises a flow
		// with multiple ops; skipping any op skips the whole flow.
		_mode := "unit"
		if setup.live {
			_mode = "live"
		}
		for _, _op := range []string{"create", "list", "update", "remove"} {
			if _shouldSkip, _reason := isControlSkipped("entityOp", "custom_code." + _op, _mode); _shouldSkip {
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
			t.Skip("live entity test uses synthetic IDs from fixture — set WEBFLOW_TEST_CUSTOM_CODE_ENTID JSON to run live")
			return
		}
		client := setup.client

		// CREATE
		customCodeRef01Ent := client.CustomCode(nil)
		customCodeRef01Data := core.ToMapAny(vs.GetProp(
			vs.GetPath(setup.data, []any{"new", "custom_code"}), "custom_code_ref01"))
		customCodeRef01Data["page_id"] = setup.idmap["page01"]
		customCodeRef01Data["site_id"] = setup.idmap["site01"]

		customCodeRef01DataResult, err := customCodeRef01Ent.Create(customCodeRef01Data, nil)
		if err != nil {
			t.Fatalf("create failed: %v", err)
		}
		customCodeRef01Data = core.ToMapAny(entityData(customCodeRef01DataResult))
		if customCodeRef01Data == nil {
			t.Fatal("expected create result to be a map")
		}
		if customCodeRef01Data["id"] == nil {
			t.Fatal("expected created entity to have an id")
		}

		// LIST
		customCodeRef01Match := map[string]any{
			"site_id": setup.idmap["site01"],
		}

		customCodeRef01ListResult, err := customCodeRef01Ent.List(customCodeRef01Match, nil)
		if err != nil {
			t.Fatalf("list failed: %v", err)
		}
		customCodeRef01List, customCodeRef01ListOk := customCodeRef01ListResult.([]any)
		if !customCodeRef01ListOk {
			t.Fatalf("expected list result to be an array, got %T", customCodeRef01ListResult)
		}

		foundItem := vs.Select(entityListToData(customCodeRef01List), map[string]any{"id": customCodeRef01Data["id"]})
		if vs.IsEmpty(foundItem) {
			t.Fatal("expected to find created entity in list")
		}

		// UPDATE
		customCodeRef01DataUp0Up := map[string]any{
			"id": customCodeRef01Data["id"],
		}

		customCodeRef01MarkdefUp0Name := "displayName"
		customCodeRef01MarkdefUp0Value := fmt.Sprintf("Mark01-custom_code_ref01_%d", setup.now)
		customCodeRef01DataUp0Up[customCodeRef01MarkdefUp0Name] = customCodeRef01MarkdefUp0Value

		customCodeRef01ResdataUp0Result, err := customCodeRef01Ent.Update(customCodeRef01DataUp0Up, nil)
		if err != nil {
			t.Fatalf("update failed: %v", err)
		}
		customCodeRef01ResdataUp0 := core.ToMapAny(entityData(customCodeRef01ResdataUp0Result))
		if customCodeRef01ResdataUp0 == nil {
			t.Fatal("expected update result to be a map")
		}
		if customCodeRef01ResdataUp0["id"] != customCodeRef01DataUp0Up["id"] {
			t.Fatal("expected update result id to match")
		}
		if customCodeRef01ResdataUp0[customCodeRef01MarkdefUp0Name] != customCodeRef01MarkdefUp0Value {
			t.Fatalf("expected %s to be updated, got %v", customCodeRef01MarkdefUp0Name, customCodeRef01ResdataUp0[customCodeRef01MarkdefUp0Name])
		}

		// REMOVE
		customCodeRef01MatchRm0 := map[string]any{
			"id": customCodeRef01Data["id"],
		}
		_, err = customCodeRef01Ent.Remove(customCodeRef01MatchRm0, nil)
		if err != nil {
			t.Fatalf("remove failed: %v", err)
		}

		// LIST
		customCodeRef01MatchRt0 := map[string]any{
			"site_id": setup.idmap["site01"],
		}

		customCodeRef01ListRt0Result, err := customCodeRef01Ent.List(customCodeRef01MatchRt0, nil)
		if err != nil {
			t.Fatalf("list failed: %v", err)
		}
		customCodeRef01ListRt0, customCodeRef01ListRt0Ok := customCodeRef01ListRt0Result.([]any)
		if !customCodeRef01ListRt0Ok {
			t.Fatalf("expected list result to be an array, got %T", customCodeRef01ListRt0Result)
		}

		notFoundItem := vs.Select(entityListToData(customCodeRef01ListRt0), map[string]any{"id": customCodeRef01Data["id"]})
		if !vs.IsEmpty(notFoundItem) {
			t.Fatal("expected removed entity to not be in list")
		}

	})
}

func custom_codeBasicSetup(extra map[string]any) *entityTestSetup {
	loadEnvLocal()

	_, filename, _, _ := runtime.Caller(0)
	dir := filepath.Dir(filename)

	entityDataFile := filepath.Join(dir, "..", "..", ".sdk", "test", "entity", "custom_code", "CustomCodeTestData.json")

	entityDataSource, err := os.ReadFile(entityDataFile)
	if err != nil {
		panic("failed to read custom_code test data: " + err.Error())
	}

	var entityData map[string]any
	if err := json.Unmarshal(entityDataSource, &entityData); err != nil {
		panic("failed to parse custom_code test data: " + err.Error())
	}

	options := map[string]any{}
	options["entity"] = entityData["existing"]

	client := sdk.TestSDK(options, extra)

	// Generate idmap via transform, matching TS pattern.
	idmap, _ := vs.Transform(
		[]any{"custom_code01", "custom_code02", "custom_code03", "page01", "page02", "page03", "site01", "site02", "site03"},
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
	entidEnvRaw := os.Getenv("WEBFLOW_TEST_CUSTOM_CODE_ENTID")
	idmapOverridden := entidEnvRaw != "" && strings.HasPrefix(strings.TrimSpace(entidEnvRaw), "{")

	env := envOverride(map[string]any{
		"WEBFLOW_TEST_CUSTOM_CODE_ENTID": idmap,
		"WEBFLOW_TEST_LIVE":      "FALSE",
		"WEBFLOW_TEST_EXPLAIN":   "FALSE",
		"WEBFLOW_APIKEY":         "",
	})

	idmapResolved := core.ToMapAny(env["WEBFLOW_TEST_CUSTOM_CODE_ENTID"])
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
