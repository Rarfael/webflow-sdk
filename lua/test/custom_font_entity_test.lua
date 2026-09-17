-- CustomFont entity test

local json = require("dkjson")
local vs = require("utility.struct.struct")
local sdk = require("webflow_sdk")
local helpers = require("core.helpers")
local runner = require("test.runner")

local _test_dir = debug.getinfo(1, "S").source:match("^@(.+/)")  or "./"

describe("CustomFontEntity", function()
  it("should create instance", function()
    local testsdk = sdk.test(nil, nil)
    local ent = testsdk:CustomFont(nil)
    assert.is_not_nil(ent)
  end)

  -- Feature #4: the entity stream(action, ...) method runs the op pipeline and
  -- returns an iterator over result items. With the streaming feature active it
  -- yields the feature's incremental output; otherwise it falls back to the
  -- materialised list so stream always yields.
  it("should stream", function()
    local seed = {
      entity = {
        ["custom_font"] = {
          s1 = { id = "s1" },
          s2 = { id = "s2" },
          s3 = { id = "s3" },
        },
      },
    }

    -- Fallback: streaming inactive -> yields the materialised list items.
    local base = sdk.test(seed, nil)
    local seen = {}
    for item in base:CustomFont(nil):stream("list", nil, nil) do
      table.insert(seen, item)
    end
    assert.are.equal(3, #seen)

    -- Inbound: streaming active -> yields each item from the feature.
    local config = require("config_shared")()
    if type(config.feature) == "table" and config.feature.streaming ~= nil then
      local streamsdk = sdk.test(seed, { feature = { streaming = { active = true } } })
      local got = {}
      for item in streamsdk:CustomFont(nil):stream("list", nil, nil) do
        if vs.islist(item) then
          for _, sub in ipairs(item) do
            table.insert(got, sub)
          end
        else
          table.insert(got, item)
        end
      end
      assert.are.equal(3, #got)
    end
  end)

  it("should run basic flow", function()
    local setup = custom_font_basic_setup(nil)
    -- Per-op sdk-test-control.json skip.
    local _live = setup.live or false
    for _, _op in ipairs({"create", "list", "update", "load", "remove"}) do
      local _should_skip, _reason = runner.is_control_skipped("entityOp", "custom_font." .. _op, _live and "live" or "unit")
      if _should_skip then
        pending(_reason or "skipped via sdk-test-control.json")
        return
      end
    end
    -- The basic flow consumes synthetic IDs from the fixture. In live mode
    -- without an *_ENTID env override, those IDs hit the live API and 4xx.
    if setup.synthetic_only then
      pending("live entity test uses synthetic IDs from fixture — set WEBFLOW_TEST_CUSTOM_FONT_ENTID JSON to run live")
      return
    end
    local client = setup.client

    -- CREATE
    local custom_font_ref01_ent = client:CustomFont(nil)
    local custom_font_ref01_data = helpers.to_map(vs.getprop(
      vs.getpath(setup.data, "new.custom_font"), "custom_font_ref01"))
    custom_font_ref01_data["site_id"] = setup.idmap["site01"]

    local custom_font_ref01_data_result, err = custom_font_ref01_ent:create(custom_font_ref01_data, nil)
    assert.is_nil(err)
    custom_font_ref01_data = helpers.to_map(type(custom_font_ref01_data_result) == 'table' and custom_font_ref01_data_result.data_get and custom_font_ref01_data_result:data_get() or custom_font_ref01_data_result)
    assert.is_not_nil(custom_font_ref01_data)
    assert.is_not_nil(custom_font_ref01_data["id"])

    -- LIST
    local custom_font_ref01_match = {
      ["site_id"] = setup.idmap["site01"],
    }

    local custom_font_ref01_list_result, err = custom_font_ref01_ent:list(custom_font_ref01_match, nil)
    assert.is_nil(err)
    assert.is_table(custom_font_ref01_list_result)

    local found_item = vs.select(
      runner.entity_list_to_data(custom_font_ref01_list_result),
      { id = custom_font_ref01_data["id"] })
    assert.is_false(vs.isempty(found_item))

    -- UPDATE
    local custom_font_ref01_data_up0_up = {
      id = custom_font_ref01_data["id"],
      ["site_id"] = setup.idmap["site_id"],
    }

    local custom_font_ref01_markdef_up0_name = "fileHash"
    local custom_font_ref01_markdef_up0_value = "Mark01-custom_font_ref01_" .. tostring(setup.now)
    custom_font_ref01_data_up0_up[custom_font_ref01_markdef_up0_name] = custom_font_ref01_markdef_up0_value

    local custom_font_ref01_resdata_up0_result, err = custom_font_ref01_ent:update(custom_font_ref01_data_up0_up, nil)
    assert.is_nil(err)
    local custom_font_ref01_resdata_up0 = helpers.to_map(type(custom_font_ref01_resdata_up0_result) == 'table' and custom_font_ref01_resdata_up0_result.data_get and custom_font_ref01_resdata_up0_result:data_get() or custom_font_ref01_resdata_up0_result)
    assert.is_not_nil(custom_font_ref01_resdata_up0)
    assert.are.equal(custom_font_ref01_resdata_up0["id"], custom_font_ref01_data_up0_up["id"])
    assert.are.equal(custom_font_ref01_resdata_up0[custom_font_ref01_markdef_up0_name], custom_font_ref01_markdef_up0_value)

    -- LOAD
    local custom_font_ref01_match_dt0 = {
      id = custom_font_ref01_data["id"],
    }
    local custom_font_ref01_data_dt0_loaded, err = custom_font_ref01_ent:load(custom_font_ref01_match_dt0, nil)
    assert.is_nil(err)
    local custom_font_ref01_data_dt0_load_result = helpers.to_map(type(custom_font_ref01_data_dt0_loaded) == 'table' and custom_font_ref01_data_dt0_loaded.data_get and custom_font_ref01_data_dt0_loaded:data_get() or custom_font_ref01_data_dt0_loaded)
    assert.is_not_nil(custom_font_ref01_data_dt0_load_result)
    assert.are.equal(custom_font_ref01_data_dt0_load_result["id"], custom_font_ref01_data["id"])

    -- REMOVE
    local custom_font_ref01_match_rm0 = {
      id = custom_font_ref01_data["id"],
    }
    local _, err = custom_font_ref01_ent:remove(custom_font_ref01_match_rm0, nil)
    assert.is_nil(err)

    -- LIST
    local custom_font_ref01_match_rt0 = {
      ["site_id"] = setup.idmap["site01"],
    }

    local custom_font_ref01_list_rt0_result, err = custom_font_ref01_ent:list(custom_font_ref01_match_rt0, nil)
    assert.is_nil(err)
    assert.is_table(custom_font_ref01_list_rt0_result)

    local not_found_item = vs.select(
      runner.entity_list_to_data(custom_font_ref01_list_rt0_result),
      { id = custom_font_ref01_data["id"] })
    assert.is_true(vs.isempty(not_found_item))

  end)
end)

function custom_font_basic_setup(extra)
  runner.load_env_local()

  local entity_data_file = _test_dir .. "../../.sdk/test/entity/custom_font/CustomFontTestData.json"
  local f = io.open(entity_data_file, "r")
  if f == nil then
    error("failed to read custom_font test data: " .. entity_data_file)
  end
  local entity_data_source = f:read("*a")
  f:close()

  local entity_data = json.decode(entity_data_source)

  local options = {}
  options["entity"] = entity_data["existing"]

  local client = sdk.test(options, extra)

  -- Generate idmap via transform.
  local idmap = vs.transform(
    { "custom_font01", "custom_font02", "custom_font03", "site01", "site02", "site03" },
    {
      ["`$PACK`"] = { "", {
        ["`$KEY`"] = "`$COPY`",
        ["`$VAL`"] = { "`$FORMAT`", "upper", "`$COPY`" },
      }},
    }
  )

  -- Detect ENTID env override before envOverride consumes it. When live
  -- mode is on without a real override, the basic test runs against synthetic
  -- IDs from the fixture and 4xx's. Surface this so the test can skip.
  local entid_env_raw = os.getenv("WEBFLOW_TEST_CUSTOM_FONT_ENTID")
  local idmap_overridden = entid_env_raw ~= nil and entid_env_raw:match("^%s*{") ~= nil

  local env = runner.env_override({
    ["WEBFLOW_TEST_CUSTOM_FONT_ENTID"] = idmap,
    ["WEBFLOW_TEST_LIVE"] = "FALSE",
    ["WEBFLOW_TEST_EXPLAIN"] = "FALSE",
    ["WEBFLOW_APIKEY"] = "",
  })

  local idmap_resolved = helpers.to_map(
    env["WEBFLOW_TEST_CUSTOM_FONT_ENTID"])
  if idmap_resolved == nil then
    idmap_resolved = helpers.to_map(idmap)
  end
  if idmap_resolved["site_id"] == nil then
    idmap_resolved["site_id"] = idmap_resolved["site01"]
  end

  if env["WEBFLOW_TEST_LIVE"] == "TRUE" then
    local merged_opts = vs.merge({
      -- FIRST, so the generated fields below win: sdk-test-control.json's
      -- test.client.options adds to the live client, it does not redirect it.
      runner.live_client_options(),
      {
        apikey = env["WEBFLOW_APIKEY"],
      },
      extra or {},
    })
    client = sdk.new(helpers.to_map(merged_opts))
  end

  local live = env["WEBFLOW_TEST_LIVE"] == "TRUE"
  return {
    client = client,
    data = entity_data,
    idmap = idmap_resolved,
    env = env,
    explain = env["WEBFLOW_TEST_EXPLAIN"] == "TRUE",
    live = live,
    synthetic_only = live and not idmap_overridden,
    now = os.time() * 1000,
  }
end
