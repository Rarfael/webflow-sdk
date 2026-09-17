# Inventory entity test

import json
import os
import time

import pytest

from webflow_sdk.utility.voxgig_struct import voxgig_struct as vs
from webflow_sdk import WebflowSDK
from webflow_sdk.core import helpers

_TEST_DIR = os.path.dirname(os.path.abspath(__file__))
from test import runner


class TestInventoryEntity:

    def test_should_create_instance(self):
        testsdk = WebflowSDK.test(None, None)
        ent = testsdk.Inventory(None)
        assert ent is not None

    def test_should_run_basic_flow(self):
        setup = _inventory_basic_setup(None)
        # Per-op sdk-test-control.json skip — basic test exercises a flow with
        # multiple ops; skipping any one skips the whole flow (steps depend
        # on each other).
        _live = setup.get("live", False)
        for _op in ["update", "load"]:
            _skip, _reason = runner.is_control_skipped("entityOp", "inventory." + _op, "live" if _live else "unit")
            if _skip:
                pytest.skip(_reason or "skipped via sdk-test-control.json")
                return
        # The basic flow consumes synthetic IDs from the fixture. In live mode
        # without an *_ENTID env override, those IDs hit the live API and 4xx.
        if setup.get("synthetic_only"):
            pytest.skip("live entity test uses synthetic IDs from fixture — "
                        "set WEBFLOW_TEST_INVENTORY_ENTID JSON to run live")
        client = setup["client"]

        # Bootstrap entity data from existing test data.
        inventory_ref01_data_raw = vs.items(helpers.to_map(
            vs.getpath(setup["data"], "existing.inventory")))
        inventory_ref01_data = None
        if len(inventory_ref01_data_raw) > 0:
            inventory_ref01_data = helpers.to_map(inventory_ref01_data_raw[0][1])

        # UPDATE
        inventory_ref01_ent = client.Inventory(None)
        inventory_ref01_data_up0_up = {
            "id": inventory_ref01_data["id"],
            "collection_id": setup["idmap"]["collection_id"],
        }

        inventory_ref01_markdef_up0_name = "inventoryType"
        inventory_ref01_markdef_up0_value = "Mark01-inventory_ref01_" + str(setup["now"])
        inventory_ref01_data_up0_up[inventory_ref01_markdef_up0_name] = inventory_ref01_markdef_up0_value

        inventory_ref01_resdata_up0 = helpers.to_map(runner.entity_data(inventory_ref01_ent.update(inventory_ref01_data_up0_up, None)))
        assert inventory_ref01_resdata_up0 is not None
        assert inventory_ref01_resdata_up0["id"] == inventory_ref01_data_up0_up["id"]
        assert inventory_ref01_resdata_up0[inventory_ref01_markdef_up0_name] == inventory_ref01_markdef_up0_value

        # LOAD
        inventory_ref01_match_dt0 = {
            "id": inventory_ref01_data["id"],
        }
        inventory_ref01_data_dt0_loaded = inventory_ref01_ent.load(inventory_ref01_match_dt0, None)
        inventory_ref01_data_dt0_load_result = helpers.to_map(runner.entity_data(inventory_ref01_data_dt0_loaded))
        assert inventory_ref01_data_dt0_load_result is not None
        assert inventory_ref01_data_dt0_load_result["id"] == inventory_ref01_data["id"]



def _inventory_basic_setup(extra):
    runner.load_env_local()

    entity_data_file = os.path.join(_TEST_DIR, "../../.sdk/test/entity/inventory/InventoryTestData.json")
    with open(entity_data_file, "r") as f:
        entity_data_source = f.read()

    entity_data = json.loads(entity_data_source)

    options = {}
    options["entity"] = entity_data.get("existing")

    client = WebflowSDK.test(options, extra)

    # Generate idmap via transform.
    idmap = vs.transform(
        ["inventory01", "inventory02", "inventory03", "collection01", "collection02", "collection03", "item01", "item02", "item03"],
        {
            "`$PACK`": ["", {
                "`$KEY`": "`$COPY`",
                "`$VAL`": ["`$FORMAT`", "upper", "`$COPY`"],
            }],
        }
    )

    # Detect ENTID env override before envOverride consumes it. When live
    # mode is on without a real override, the basic test runs against synthetic
    # IDs from the fixture and 4xx's. We surface this so the test can skip.
    _entid_env_raw = os.environ.get(
        "WEBFLOW_TEST_INVENTORY_ENTID")
    _idmap_overridden = _entid_env_raw is not None and _entid_env_raw.strip().startswith("{")

    env = runner.env_override({
        "WEBFLOW_TEST_INVENTORY_ENTID": idmap,
        "WEBFLOW_TEST_LIVE": "FALSE",
        "WEBFLOW_TEST_EXPLAIN": "FALSE",
        "WEBFLOW_APIKEY": "",
    })

    idmap_resolved = helpers.to_map(
        env.get("WEBFLOW_TEST_INVENTORY_ENTID"))
    if idmap_resolved is None:
        idmap_resolved = helpers.to_map(idmap)
    if idmap_resolved.get("collection_id") is None:
        idmap_resolved["collection_id"] = idmap_resolved.get("collection01")

    if env.get("WEBFLOW_TEST_LIVE") == "TRUE":
        merged_opts = vs.merge([
            # FIRST, so the generated fields below win: sdk-test-control.json's
            # test.client.options adds to the live client, it does not
            # redirect it.
            runner.live_client_options(),
            {
                "apikey": env.get("WEBFLOW_APIKEY"),
            },
            extra or {},
        ])
        client = WebflowSDK(helpers.to_map(merged_opts))

    _live = env.get("WEBFLOW_TEST_LIVE") == "TRUE"
    return {
        "client": client,
        "data": entity_data,
        "idmap": idmap_resolved,
        "env": env,
        "explain": env.get("WEBFLOW_TEST_EXPLAIN") == "TRUE",
        "live": _live,
        "synthetic_only": _live and not _idmap_overridden,
        "now": int(time.time() * 1000),
    }
