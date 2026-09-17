# ProductsSkus entity test

import json
import os
import time

import pytest

from webflow_sdk.utility.voxgig_struct import voxgig_struct as vs
from webflow_sdk import WebflowSDK
from webflow_sdk.core import helpers

_TEST_DIR = os.path.dirname(os.path.abspath(__file__))
from test import runner


class TestProductsSkusEntity:

    def test_should_create_instance(self):
        testsdk = WebflowSDK.test(None, None)
        ent = testsdk.ProductsSkus(None)
        assert ent is not None

    def test_should_run_basic_flow(self):
        setup = _products__skus_basic_setup(None)
        # Per-op sdk-test-control.json skip — basic test exercises a flow with
        # multiple ops; skipping any one skips the whole flow (steps depend
        # on each other).
        _live = setup.get("live", False)
        for _op in ["create", "update"]:
            _skip, _reason = runner.is_control_skipped("entityOp", "products__skus." + _op, "live" if _live else "unit")
            if _skip:
                pytest.skip(_reason or "skipped via sdk-test-control.json")
                return
        # The basic flow consumes synthetic IDs from the fixture. In live mode
        # without an *_ENTID env override, those IDs hit the live API and 4xx.
        if setup.get("synthetic_only"):
            pytest.skip("live entity test uses synthetic IDs from fixture — "
                        "set WEBFLOW_TEST_PRODUCTS_SKUS_ENTID JSON to run live")
        client = setup["client"]

        # CREATE
        products__skus_ref01_ent = client.ProductsSkus(None)
        products__skus_ref01_data = helpers.to_map(vs.getprop(
            vs.getpath(setup["data"], "new.products__skus"), "products__skus_ref01"))
        products__skus_ref01_data["product_id"] = setup["idmap"]["product01"]
        products__skus_ref01_data["site_id"] = setup["idmap"]["site01"]

        products__skus_ref01_data = helpers.to_map(runner.entity_data(products__skus_ref01_ent.create(products__skus_ref01_data, None)))
        assert products__skus_ref01_data is not None
        assert products__skus_ref01_data["id"] is not None

        # UPDATE
        products__skus_ref01_data_up0_up = {
            "id": products__skus_ref01_data["id"],
            "product_id": setup["idmap"]["product_id"],
            "site_id": setup["idmap"]["site_id"],
        }

        products__skus_ref01_markdef_up0_name = "ecskubillingmethod"
        products__skus_ref01_markdef_up0_value = "Mark01-products__skus_ref01_" + str(setup["now"])
        products__skus_ref01_data_up0_up[products__skus_ref01_markdef_up0_name] = products__skus_ref01_markdef_up0_value

        products__skus_ref01_resdata_up0 = helpers.to_map(runner.entity_data(products__skus_ref01_ent.update(products__skus_ref01_data_up0_up, None)))
        assert products__skus_ref01_resdata_up0 is not None
        assert products__skus_ref01_resdata_up0["id"] == products__skus_ref01_data_up0_up["id"]
        assert products__skus_ref01_resdata_up0[products__skus_ref01_markdef_up0_name] == products__skus_ref01_markdef_up0_value



def _products__skus_basic_setup(extra):
    runner.load_env_local()

    entity_data_file = os.path.join(_TEST_DIR, "../../.sdk/test/entity/products__skus/ProductsSkusTestData.json")
    with open(entity_data_file, "r") as f:
        entity_data_source = f.read()

    entity_data = json.loads(entity_data_source)

    options = {}
    options["entity"] = entity_data.get("existing")

    client = WebflowSDK.test(options, extra)

    # Generate idmap via transform.
    idmap = vs.transform(
        ["products__skus01", "products__skus02", "products__skus03", "site01", "site02", "site03", "product01", "product02", "product03"],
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
        "WEBFLOW_TEST_PRODUCTS_SKUS_ENTID")
    _idmap_overridden = _entid_env_raw is not None and _entid_env_raw.strip().startswith("{")

    env = runner.env_override({
        "WEBFLOW_TEST_PRODUCTS_SKUS_ENTID": idmap,
        "WEBFLOW_TEST_LIVE": "FALSE",
        "WEBFLOW_TEST_EXPLAIN": "FALSE",
        "WEBFLOW_APIKEY": "",
    })

    idmap_resolved = helpers.to_map(
        env.get("WEBFLOW_TEST_PRODUCTS_SKUS_ENTID"))
    if idmap_resolved is None:
        idmap_resolved = helpers.to_map(idmap)
    if idmap_resolved.get("product_id") is None:
        idmap_resolved["product_id"] = idmap_resolved.get("product01")
    if idmap_resolved.get("site_id") is None:
        idmap_resolved["site_id"] = idmap_resolved.get("site01")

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
