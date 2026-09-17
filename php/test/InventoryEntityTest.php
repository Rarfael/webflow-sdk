<?php
declare(strict_types=1);

// Inventory entity test

require_once __DIR__ . '/../webflow_sdk.php';
require_once __DIR__ . '/Runner.php';

use PHPUnit\Framework\TestCase;
use Voxgig\Struct\Struct as Vs;

class InventoryEntityTest extends TestCase
{
    public function test_create_instance(): void
    {
        $testsdk = WebflowSDK::test(null, null);
        $ent = $testsdk->Inventory(null);
        $this->assertNotNull($ent);
    }

    public function test_basic_flow(): void
    {
        $setup = inventory_basic_setup(null);
        // Per-op sdk-test-control.json skip.
        $_live = !empty($setup["live"]);
        foreach (["update", "load"] as $_op) {
            [$_shouldSkip, $_reason] = Runner::is_control_skipped("entityOp", "inventory." . $_op, $_live ? "live" : "unit");
            if ($_shouldSkip) {
                $this->markTestSkipped($_reason ?? "skipped via sdk-test-control.json");
                return;
            }
        }
        // The basic flow consumes synthetic IDs from the fixture. In live mode
        // without an *_ENTID env override, those IDs hit the live API and 4xx.
        if (!empty($setup["synthetic_only"])) {
            $this->markTestSkipped("live entity test uses synthetic IDs from fixture — set WEBFLOW_TEST_INVENTORY_ENTID JSON to run live");
            return;
        }
        $client = $setup["client"];

        // Bootstrap entity data from existing test data.
        $inventory_ref01_data_raw = Vs::items(Helpers::to_map(
            Vs::getpath($setup["data"], "existing.inventory")));
        $inventory_ref01_data = null;
        if (count($inventory_ref01_data_raw) > 0) {
            $inventory_ref01_data = Helpers::to_map($inventory_ref01_data_raw[0][1]);
        }

        // UPDATE
        $inventory_ref01_ent = $client->Inventory(null);
        $inventory_ref01_data_up0_up = [
            "id" => $inventory_ref01_data["id"],
            "collection_id" => $setup["idmap"]["collection_id"],
        ];

        $inventory_ref01_markdef_up0_name = "inventoryType";
        $inventory_ref01_markdef_up0_value = "Mark01-inventory_ref01_" . $setup["now"];
        $inventory_ref01_data_up0_up[$inventory_ref01_markdef_up0_name] = $inventory_ref01_markdef_up0_value;

        $inventory_ref01_resdata_up0_result = $inventory_ref01_ent->update($inventory_ref01_data_up0_up, null);
        $inventory_ref01_resdata_up0 = Helpers::to_map(is_object($inventory_ref01_resdata_up0_result) && method_exists($inventory_ref01_resdata_up0_result, 'data_get') ? $inventory_ref01_resdata_up0_result->data_get() : $inventory_ref01_resdata_up0_result);
        $this->assertNotNull($inventory_ref01_resdata_up0);
        $this->assertEquals($inventory_ref01_resdata_up0["id"], $inventory_ref01_data_up0_up["id"]);
        $this->assertEquals($inventory_ref01_resdata_up0[$inventory_ref01_markdef_up0_name], $inventory_ref01_markdef_up0_value);

        // LOAD
        $inventory_ref01_match_dt0 = [
            "id" => $inventory_ref01_data["id"],
        ];
        $inventory_ref01_data_dt0_loaded = $inventory_ref01_ent->load($inventory_ref01_match_dt0, null);
        $inventory_ref01_data_dt0_load_result = Helpers::to_map(is_object($inventory_ref01_data_dt0_loaded) && method_exists($inventory_ref01_data_dt0_loaded, 'data_get') ? $inventory_ref01_data_dt0_loaded->data_get() : $inventory_ref01_data_dt0_loaded);
        $this->assertNotNull($inventory_ref01_data_dt0_load_result);
        $this->assertEquals($inventory_ref01_data_dt0_load_result["id"], $inventory_ref01_data["id"]);

    }
}

function inventory_basic_setup($extra)
{
    Runner::load_env_local();

    $entity_data_file = __DIR__ . '/../../.sdk/test/entity/inventory/InventoryTestData.json';
    $entity_data_source = file_get_contents($entity_data_file);
    $entity_data = json_decode($entity_data_source, true);

    $options = [];
    $options["entity"] = $entity_data["existing"];

    $client = WebflowSDK::test($options, $extra);

    // Generate idmap.
    $idmap = [];
    foreach (["inventory01", "inventory02", "inventory03", "collection01", "collection02", "collection03", "item01", "item02", "item03"] as $k) {
        $idmap[$k] = strtoupper($k);
    }

    // Detect ENTID env override before envOverride consumes it. When live
    // mode is on without a real override, the basic test runs against synthetic
    // IDs from the fixture and 4xx's. Surface this so the test can skip.
    $entid_env_raw = getenv("WEBFLOW_TEST_INVENTORY_ENTID");
    $idmap_overridden = $entid_env_raw !== false && str_starts_with(trim($entid_env_raw), "{");

    $env = Runner::env_override([
        "WEBFLOW_TEST_INVENTORY_ENTID" => $idmap,
        "WEBFLOW_TEST_LIVE" => "FALSE",
        "WEBFLOW_TEST_EXPLAIN" => "FALSE",
        "WEBFLOW_APIKEY" => "",
    ]);

    $idmap_resolved = Helpers::to_map(
        $env["WEBFLOW_TEST_INVENTORY_ENTID"]);
    if ($idmap_resolved === null) {
        $idmap_resolved = Helpers::to_map($idmap);
    }
    if (!isset($idmap_resolved["collection_id"])) {
        $idmap_resolved["collection_id"] = $idmap_resolved["collection01"];
    }

    if ($env["WEBFLOW_TEST_LIVE"] === "TRUE") {
        $merged_opts = Vs::merge([
            // FIRST, so the generated fields below win: sdk-test-control.json's
            // test.client.options adds to the live client, it does not redirect it.
            Runner::live_client_options(),
            [
                "apikey" => $env["WEBFLOW_APIKEY"],
            ],
            // ismap, not a plain "?? []" default: an empty PHP array is a
            // LIST, and a non-map later entry REPLACES the accumulated map in
            // merge - so the no-extras call discarded live_client_options()
            // and the apikey/server map above it.
            Vs::ismap($extra) ? $extra : new \stdClass(),
        ]);
        // "?? []" because merge legitimately answers with a stdClass when every
        // contributing entry is an EMPTY map - an SDK with no apikey and no
        // server variables generates an empty middle entry, so that is the
        // common case, not the edge one. to_map returns null for a non-array by
        // design, and the constructor takes a non-nullable array, so without the
        // fallback every such SDK died on "must be of type array, null given"
        // the moment live mode was switched on. Offline mode never reaches this
        // branch, which is why the offline suite stayed green.
        $client = new WebflowSDK(Helpers::to_map($merged_opts) ?? []);
    }

    $live = $env["WEBFLOW_TEST_LIVE"] === "TRUE";
    return [
        "client" => $client,
        "data" => $entity_data,
        "idmap" => $idmap_resolved,
        "env" => $env,
        "explain" => $env["WEBFLOW_TEST_EXPLAIN"] === "TRUE",
        "live" => $live,
        "synthetic_only" => $live && !$idmap_overridden,
        "now" => (int)(microtime(true) * 1000),
    ];
}
