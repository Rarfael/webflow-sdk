# CustomFont entity test

import json
import os
import time

import pytest

from webflow_sdk.utility.voxgig_struct import voxgig_struct as vs
from webflow_sdk import WebflowSDK
from webflow_sdk.core import helpers

_TEST_DIR = os.path.dirname(os.path.abspath(__file__))
from test import runner


class TestCustomFontEntity:

    def test_should_create_instance(self):
        testsdk = WebflowSDK.test(None, None)
        ent = testsdk.CustomFont(None)
        assert ent is not None

    def test_should_stream(self):
        # Feature #4: the entity stream(action, ...) method runs the op
        # pipeline and yields result items. With the streaming feature active
        # it yields the feature's incremental output; otherwise it falls back
        # to the materialised list so stream always yields.
        seed = {
            "entity": {
                "custom_font": {
                    "s1": {"id": "s1"},
                    "s2": {"id": "s2"},
                    "s3": {"id": "s3"},
                }
            }
        }

        # Fallback: streaming inactive -> yields the materialised list items.
        base = WebflowSDK.test(seed, None)
        seen = list(base.CustomFont(None).stream("list", None, None))
        assert len(seen) == 3

        # Inbound: streaming active -> yields each item from the feature.
        from webflow_sdk.config import shared_config
        cfg = shared_config()
        if isinstance(cfg.get("feature"), dict) and "streaming" in cfg["feature"]:
            sdk = WebflowSDK.test(
                seed, {"feature": {"streaming": {"active": True}}})
            got = []
            for item in sdk.CustomFont(None).stream("list", None, None):
                if isinstance(item, list):
                    got.extend(item)
                else:
                    got.append(item)
            assert len(got) == 3

    def test_should_run_basic_flow(self):
        setup = _custom_font_basic_setup(None)
        # Per-op sdk-test-control.json skip — basic test exercises a flow with
        # multiple ops; skipping any one skips the whole flow (steps depend
        # on each other).
        _live = setup.get("live", False)
        for _op in ["create", "list", "update", "load", "remove"]:
            _skip, _reason = runner.is_control_skipped("entityOp", "custom_font." + _op, "live" if _live else "unit")
            if _skip:
                pytest.skip(_reason or "skipped via sdk-test-control.json")
                return
        # The basic flow consumes synthetic IDs from the fixture. In live mode
        # without an *_ENTID env override, those IDs hit the live API and 4xx.
        if setup.get("synthetic_only"):
            pytest.skip("live entity test uses synthetic IDs from fixture — "
                        "set WEBFLOW_TEST_CUSTOM_FONT_ENTID JSON to run live")
        client = setup["client"]

        # CREATE
        custom_font_ref01_ent = client.CustomFont(None)
        custom_font_ref01_data = helpers.to_map(vs.getprop(
            vs.getpath(setup["data"], "new.custom_font"), "custom_font_ref01"))
        custom_font_ref01_data["site_id"] = setup["idmap"]["site01"]

        custom_font_ref01_data = helpers.to_map(runner.entity_data(custom_font_ref01_ent.create(custom_font_ref01_data, None)))
        assert custom_font_ref01_data is not None
        assert custom_font_ref01_data["id"] is not None

        # LIST
        custom_font_ref01_match = {
            "site_id": setup["idmap"]["site01"],
        }

        custom_font_ref01_list_result = custom_font_ref01_ent.list(custom_font_ref01_match, None)
        assert isinstance(custom_font_ref01_list_result, list)

        found_item = vs.select(
            runner.entity_list_to_data(custom_font_ref01_list_result),
            {"id": custom_font_ref01_data["id"]})
        assert not vs.isempty(found_item)

        # UPDATE
        custom_font_ref01_data_up0_up = {
            "id": custom_font_ref01_data["id"],
            "site_id": setup["idmap"]["site_id"],
        }

        custom_font_ref01_markdef_up0_name = "fileHash"
        custom_font_ref01_markdef_up0_value = "Mark01-custom_font_ref01_" + str(setup["now"])
        custom_font_ref01_data_up0_up[custom_font_ref01_markdef_up0_name] = custom_font_ref01_markdef_up0_value

        custom_font_ref01_resdata_up0 = helpers.to_map(runner.entity_data(custom_font_ref01_ent.update(custom_font_ref01_data_up0_up, None)))
        assert custom_font_ref01_resdata_up0 is not None
        assert custom_font_ref01_resdata_up0["id"] == custom_font_ref01_data_up0_up["id"]
        assert custom_font_ref01_resdata_up0[custom_font_ref01_markdef_up0_name] == custom_font_ref01_markdef_up0_value

        # LOAD
        custom_font_ref01_match_dt0 = {
            "id": custom_font_ref01_data["id"],
        }
        custom_font_ref01_data_dt0_loaded = custom_font_ref01_ent.load(custom_font_ref01_match_dt0, None)
        custom_font_ref01_data_dt0_load_result = helpers.to_map(runner.entity_data(custom_font_ref01_data_dt0_loaded))
        assert custom_font_ref01_data_dt0_load_result is not None
        assert custom_font_ref01_data_dt0_load_result["id"] == custom_font_ref01_data["id"]

        # REMOVE
        custom_font_ref01_match_rm0 = {
            "id": custom_font_ref01_data["id"],
        }
        custom_font_ref01_ent.remove(custom_font_ref01_match_rm0, None)

        # LIST
        custom_font_ref01_match_rt0 = {
            "site_id": setup["idmap"]["site01"],
        }

        custom_font_ref01_list_rt0_result = custom_font_ref01_ent.list(custom_font_ref01_match_rt0, None)
        assert isinstance(custom_font_ref01_list_rt0_result, list)

        not_found_item = vs.select(
            runner.entity_list_to_data(custom_font_ref01_list_rt0_result),
            {"id": custom_font_ref01_data["id"]})
        assert vs.isempty(not_found_item)



def _custom_font_basic_setup(extra):
    runner.load_env_local()

    entity_data_file = os.path.join(_TEST_DIR, "../../.sdk/test/entity/custom_font/CustomFontTestData.json")
    with open(entity_data_file, "r") as f:
        entity_data_source = f.read()

    entity_data = json.loads(entity_data_source)

    options = {}
    options["entity"] = entity_data.get("existing")

    client = WebflowSDK.test(options, extra)

    # Generate idmap via transform.
    idmap = vs.transform(
        ["custom_font01", "custom_font02", "custom_font03", "site01", "site02", "site03"],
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
        "WEBFLOW_TEST_CUSTOM_FONT_ENTID")
    _idmap_overridden = _entid_env_raw is not None and _entid_env_raw.strip().startswith("{")

    env = runner.env_override({
        "WEBFLOW_TEST_CUSTOM_FONT_ENTID": idmap,
        "WEBFLOW_TEST_LIVE": "FALSE",
        "WEBFLOW_TEST_EXPLAIN": "FALSE",
        "WEBFLOW_APIKEY": "",
    })

    idmap_resolved = helpers.to_map(
        env.get("WEBFLOW_TEST_CUSTOM_FONT_ENTID"))
    if idmap_resolved is None:
        idmap_resolved = helpers.to_map(idmap)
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
