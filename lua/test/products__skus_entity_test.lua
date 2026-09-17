-- ProductsSkus entity test

local json = require("dkjson")
local vs = require("utility.struct.struct")
local sdk = require("webflow_sdk")
local helpers = require("core.helpers")
local runner = require("test.runner")

local _test_dir = debug.getinfo(1, "S").source:match("^@(.+/)")  or "./"

describe("ProductsSkusEntity", function()
  it("should create instance", function()
    local testsdk = sdk.test(nil, nil)
    local ent = testsdk:ProductsSkus(nil)
    assert.is_not_nil(ent)
  end)

  it("should run basic flow", function()
    local setup = products__skus_basic_setup(nil)
    -- Per-op sdk-test-control.json skip.
    local _live = setup.live or false
    for _, _op in ipairs({"create", "update"}) do
      local _should_skip, _reason = runner.is_control_skipped("entityOp", "products__skus." .. _op, _live and "live" or "unit")
      if _should_skip then
        pending(_reason or "skipped via sdk-test-control.json")
        return
      end
    end
    -- The basic flow consumes synthetic IDs from the fixture. In live mode
    -- without an *_ENTID env override, those IDs hit the live API and 4xx.
    if setup.synthetic_only then
      pending("live entity test uses synthetic IDs from fixture — set WEBFLOW_TEST_PRODUCTS_SKUS_ENTID JSON to run live")
      return
    end
    local client = setup.client

    -- CREATE
    local products__skus_ref01_ent = client:ProductsSkus(nil)
    local products__skus_ref01_data = helpers.to_map(vs.getprop(
      vs.getpath(setup.data, "new.products__skus"), "products__skus_ref01"))
    products__skus_ref01_data["product_id"] = setup.idmap["product01"]
    products__skus_ref01_data["site_id"] = setup.idmap["site01"]

    local products__skus_ref01_data_result, err = products__skus_ref01_ent:create(products__skus_ref01_data, nil)
    assert.is_nil(err)
    products__skus_ref01_data = helpers.to_map(type(products__skus_ref01_data_result) == 'table' and products__skus_ref01_data_result.data_get and products__skus_ref01_data_result:data_get() or products__skus_ref01_data_result)
    assert.is_not_nil(products__skus_ref01_data)
    assert.is_not_nil(products__skus_ref01_data["id"])

    -- UPDATE
    local products__skus_ref01_data_up0_up = {
      id = products__skus_ref01_data["id"],
      ["product_id"] = setup.idmap["product_id"],
      ["site_id"] = setup.idmap["site_id"],
    }

    local products__skus_ref01_markdef_up0_name = "ecskubillingmethod"
    local products__skus_ref01_markdef_up0_value = "Mark01-products__skus_ref01_" .. tostring(setup.now)
    products__skus_ref01_data_up0_up[products__skus_ref01_markdef_up0_name] = products__skus_ref01_markdef_up0_value

    local products__skus_ref01_resdata_up0_result, err = products__skus_ref01_ent:update(products__skus_ref01_data_up0_up, nil)
    assert.is_nil(err)
    local products__skus_ref01_resdata_up0 = helpers.to_map(type(products__skus_ref01_resdata_up0_result) == 'table' and products__skus_ref01_resdata_up0_result.data_get and products__skus_ref01_resdata_up0_result:data_get() or products__skus_ref01_resdata_up0_result)
    assert.is_not_nil(products__skus_ref01_resdata_up0)
    assert.are.equal(products__skus_ref01_resdata_up0["id"], products__skus_ref01_data_up0_up["id"])
    assert.are.equal(products__skus_ref01_resdata_up0[products__skus_ref01_markdef_up0_name], products__skus_ref01_markdef_up0_value)

  end)
end)

function products__skus_basic_setup(extra)
  runner.load_env_local()

  local entity_data_file = _test_dir .. "../../.sdk/test/entity/products__skus/ProductsSkusTestData.json"
  local f = io.open(entity_data_file, "r")
  if f == nil then
    error("failed to read products__skus test data: " .. entity_data_file)
  end
  local entity_data_source = f:read("*a")
  f:close()

  local entity_data = json.decode(entity_data_source)

  local options = {}
  options["entity"] = entity_data["existing"]

  local client = sdk.test(options, extra)

  -- Generate idmap via transform.
  local idmap = vs.transform(
    { "products__skus01", "products__skus02", "products__skus03", "site01", "site02", "site03", "product01", "product02", "product03" },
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
  local entid_env_raw = os.getenv("WEBFLOW_TEST_PRODUCTS_SKUS_ENTID")
  local idmap_overridden = entid_env_raw ~= nil and entid_env_raw:match("^%s*{") ~= nil

  local env = runner.env_override({
    ["WEBFLOW_TEST_PRODUCTS_SKUS_ENTID"] = idmap,
    ["WEBFLOW_TEST_LIVE"] = "FALSE",
    ["WEBFLOW_TEST_EXPLAIN"] = "FALSE",
    ["WEBFLOW_APIKEY"] = "",
  })

  local idmap_resolved = helpers.to_map(
    env["WEBFLOW_TEST_PRODUCTS_SKUS_ENTID"])
  if idmap_resolved == nil then
    idmap_resolved = helpers.to_map(idmap)
  end
  if idmap_resolved["product_id"] == nil then
    idmap_resolved["product_id"] = idmap_resolved["product01"]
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
