<?php
declare(strict_types=1);

// ProductsSkus entity test

require_once __DIR__ . '/../webflow_sdk.php';
require_once __DIR__ . '/Runner.php';

use PHPUnit\Framework\TestCase;
use Voxgig\Struct\Struct as Vs;

class ProductsSkusEntityTest extends TestCase
{
    public function test_create_instance(): void
    {
        $testsdk = WebflowSDK::test(null, null);
        $ent = $testsdk->ProductsSkus(null);
        $this->assertNotNull($ent);
    }

    public function test_basic_flow(): void
    {
        $setup = products__skus_basic_setup(null);
        // Per-op sdk-test-control.json skip.
        $_live = !empty($setup["live"]);
        foreach (["create", "update"] as $_op) {
            [$_shouldSkip, $_reason] = Runner::is_control_skipped("entityOp", "products__skus." . $_op, $_live ? "live" : "unit");
            if ($_shouldSkip) {
                $this->markTestSkipped($_reason ?? "skipped via sdk-test-control.json");
                return;
            }
        }
        // The basic flow consumes synthetic IDs from the fixture. In live mode
        // without an *_ENTID env override, those IDs hit the live API and 4xx.
        if (!empty($setup["synthetic_only"])) {
            $this->markTestSkipped("live entity test uses synthetic IDs from fixture — set WEBFLOW_TEST_PRODUCTS_SKUS_ENTID JSON to run live");
            return;
        }
        $client = $setup["client"];

        // CREATE
        $products__skus_ref01_ent = $client->ProductsSkus(null);
        $products__skus_ref01_data = Helpers::to_map(Vs::getprop(
            Vs::getpath($setup["data"], "new.products__skus"), "products__skus_ref01"));
        $products__skus_ref01_data["product_id"] = $setup["idmap"]["product01"];
        $products__skus_ref01_data["site_id"] = $setup["idmap"]["site01"];

        $products__skus_ref01_data_result = $products__skus_ref01_ent->create($products__skus_ref01_data, null);
        $products__skus_ref01_data = Helpers::to_map(is_object($products__skus_ref01_data_result) && method_exists($products__skus_ref01_data_result, 'data_get') ? $products__skus_ref01_data_result->data_get() : $products__skus_ref01_data_result);
        $this->assertNotNull($products__skus_ref01_data);
        $this->assertNotNull($products__skus_ref01_data["id"]);

        // UPDATE
        $products__skus_ref01_data_up0_up = [
            "id" => $products__skus_ref01_data["id"],
            "product_id" => $setup["idmap"]["product_id"],
            "site_id" => $setup["idmap"]["site_id"],
        ];

        $products__skus_ref01_markdef_up0_name = "ecskubillingmethod";
        $products__skus_ref01_markdef_up0_value = "Mark01-products__skus_ref01_" . $setup["now"];
        $products__skus_ref01_data_up0_up[$products__skus_ref01_markdef_up0_name] = $products__skus_ref01_markdef_up0_value;

        $products__skus_ref01_resdata_up0_result = $products__skus_ref01_ent->update($products__skus_ref01_data_up0_up, null);
        $products__skus_ref01_resdata_up0 = Helpers::to_map(is_object($products__skus_ref01_resdata_up0_result) && method_exists($products__skus_ref01_resdata_up0_result, 'data_get') ? $products__skus_ref01_resdata_up0_result->data_get() : $products__skus_ref01_resdata_up0_result);
        $this->assertNotNull($products__skus_ref01_resdata_up0);
        $this->assertEquals($products__skus_ref01_resdata_up0["id"], $products__skus_ref01_data_up0_up["id"]);
        $this->assertEquals($products__skus_ref01_resdata_up0[$products__skus_ref01_markdef_up0_name], $products__skus_ref01_markdef_up0_value);

    }
}

function products__skus_basic_setup($extra)
{
    Runner::load_env_local();

    $entity_data_file = __DIR__ . '/../../.sdk/test/entity/products__skus/ProductsSkusTestData.json';
    $entity_data_source = file_get_contents($entity_data_file);
    $entity_data = json_decode($entity_data_source, true);

    $options = [];
    $options["entity"] = $entity_data["existing"];

    $client = WebflowSDK::test($options, $extra);

    // Generate idmap.
    $idmap = [];
    foreach (["products__skus01", "products__skus02", "products__skus03", "site01", "site02", "site03", "product01", "product02", "product03"] as $k) {
        $idmap[$k] = strtoupper($k);
    }

    // Detect ENTID env override before envOverride consumes it. When live
    // mode is on without a real override, the basic test runs against synthetic
    // IDs from the fixture and 4xx's. Surface this so the test can skip.
    $entid_env_raw = getenv("WEBFLOW_TEST_PRODUCTS_SKUS_ENTID");
    $idmap_overridden = $entid_env_raw !== false && str_starts_with(trim($entid_env_raw), "{");

    $env = Runner::env_override([
        "WEBFLOW_TEST_PRODUCTS_SKUS_ENTID" => $idmap,
        "WEBFLOW_TEST_LIVE" => "FALSE",
        "WEBFLOW_TEST_EXPLAIN" => "FALSE",
        "WEBFLOW_APIKEY" => "",
    ]);

    $idmap_resolved = Helpers::to_map(
        $env["WEBFLOW_TEST_PRODUCTS_SKUS_ENTID"]);
    if ($idmap_resolved === null) {
        $idmap_resolved = Helpers::to_map($idmap);
    }
    if (!isset($idmap_resolved["product_id"])) {
        $idmap_resolved["product_id"] = $idmap_resolved["product01"];
    }
    if (!isset($idmap_resolved["site_id"])) {
        $idmap_resolved["site_id"] = $idmap_resolved["site01"];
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
