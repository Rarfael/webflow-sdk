# Webflow PHP SDK



The PHP SDK for the Webflow API — an entity-oriented client using PHP conventions.

The SDK exposes the API as capitalised, semantic **Entities** — for example `$client->Analyze()` — with named operations (`list`/`load`/`create`/`update`/`remove`) instead of raw URL paths and query strings. Working with resources and verbs keeps call sites self-describing and reduces cognitive load.

> Other languages, the CLI, and MCP server live alongside this one — see
> the [top-level README](../README.md).


## Install
This package is not yet published to Packagist. Install it from the
GitHub release tag (`php/vX.Y.Z`):

- Releases: [https://github.com/voxgig-sdk/webflow-sdk/releases](https://github.com/voxgig-sdk/webflow-sdk/releases)


## Tutorial: your first API call

This tutorial walks through creating a client, listing entities, and
loading a specific record.

### 1. Create a client

```php
<?php
require_once 'webflow_sdk.php';

$client = new WebflowSDK([
    "apikey" => getenv("WEBFLOW_APIKEY"),
]);
```

### 2. List analyze records

```php
try {
    // list() returns entity instances; data_get() reads each record.
    $analyzes = $client->Analyze()->list();
    foreach ($analyzes as $record) {
        $item = $record->data_get();
        echo $item["attributeKey"] . "\n";
    }
} catch (\Throwable $err) {
    echo "Error: " . $err->getMessage();
}
```

### 3. Load a comment

Comment is nested under site, so provide the `site_id`.

```php
try {
    // load() returns the ENTITY — call data_get() for the Comment record (throws on error).
    $comment = $client->Comment()->load(["site_id" => "example_site_id", "id" => "example_id"]);
    print_r($comment->data_get());
} catch (\Throwable $err) {
    echo "Error: " . $err->getMessage();
}
```


## Error handling

Entity operations throw a `\Throwable` on failure, so wrap them in
`try` / `catch`:

```php
try {
    $webhooks = $client->Webhook()->list();
} catch (\Throwable $err) {
    echo "Error: " . $err->getMessage();
}
```

`direct()` does **not** throw — it returns the result array. Branch on
`ok`; on failure `status` holds the HTTP status (for error responses) and
`err` holds a transport error, so read both defensively:

```php
$result = $client->direct([
    "path" => "/api/resource/{id}",
    "method" => "GET",
    "params" => ["id" => "example_id"],
]);

if (! $result["ok"]) {
    $err = $result["err"] ?? null;
    echo "request failed: " . ($err ? $err->getMessage() : "HTTP " . $result["status"]);
}
```


## How-to guides

### Make a direct HTTP request

For endpoints not covered by entity methods:

```php
// direct() is the raw-HTTP escape hatch: it returns a result array
// (it does not throw). Branch on $result["ok"].
$result = $client->direct([
    "path" => "/api/resource/{id}",
    "method" => "GET",
    "params" => ["id" => "example"],
]);

if ($result["ok"]) {
    echo $result["status"];  // 200
    print_r($result["data"]);  // response body
} else {
    // On an HTTP error status there is no err (only a transport failure sets
    // it), so fall back to the status code.
    $err = $result["err"] ?? null;
    echo "Error: " . ($err ? $err->getMessage() : "HTTP " . $result["status"]);
}
```

### Prepare a request without sending it

```php
// prepare() throws on error and returns the fetch definition.
$fetchdef = $client->prepare([
    "path" => "/api/resource/{id}",
    "method" => "DELETE",
    "params" => ["id" => "example"],
]);

echo $fetchdef["url"];
echo $fetchdef["method"];
print_r($fetchdef["headers"]);
```

### Use test mode

Create a mock client for unit testing — no server required. Seed fixture
data via the `entity` option so offline calls resolve without a live server:

```php
$client = WebflowSDK::test([
    "entity" => ["comment" => ["test01" => ["id" => "test01"]]],
]);

// list() returns entity instances (throws on error);
// call data_get() for the mock record.
$comment = $client->Comment()->list();
print_r(array_map(fn($item) => $item->data_get(), $comment));
```

### Use a custom fetch function

Replace the HTTP transport with your own function:

```php
$mock_fetch = function ($url, $init) {
    return [
        [
            "status" => 200,
            "statusText" => "OK",
            "headers" => [],
            "json" => function () { return ["id" => "mock01"]; },
        ],
        null,
    ];
};

$client = new WebflowSDK([
    "base" => "http://localhost:8080",
    "system" => [
        "fetch" => $mock_fetch,
    ],
]);
```

### Run live tests

Create a `.env.local` file at the project root:

```
WEBFLOW_TEST_LIVE=TRUE
WEBFLOW_APIKEY=<your-key>
```

Then run:

```bash
cd php && ./vendor/bin/phpunit test/
```


## Reference

### WebflowSDK

```php
require_once 'webflow_sdk.php';
$client = new WebflowSDK($options);
```

Creates a new SDK client.

| Option | Type | Description |
| --- | --- | --- |
| `apikey` | `string` | API key for authentication. |
| `base` | `string` | Base URL of the API server. |
| `prefix` | `string` | URL path prefix prepended to all requests. |
| `suffix` | `string` | URL path suffix appended to all requests. |
| `feature` | `array` | Feature activation flags. |
| `extend` | `array` | Additional Feature instances to load. |
| `system` | `array` | System overrides (e.g. custom `fetch` callable). |

### test

```php
$client = WebflowSDK::test($testopts, $sdkopts);
```

Creates a test-mode client with mock transport. Both arguments may be `null`.

### WebflowSDK methods

| Method | Signature | Description |
| --- | --- | --- |
| `options_map` | `(): array` | Deep copy of current SDK options. |
| `get_utility` | `(): Utility` | Copy of the SDK utility object. |
| `prepare` | `(array $fetchargs): array` | Build an HTTP request definition without sending. |
| `direct` | `(array $fetchargs): array` | Build and send an HTTP request. |
| `Analyze` | `($data): AnalyzeEntity` | Create an Analyze entity instance. |
| `Asset` | `($data): AssetEntity` | Create an Asset entity instance. |
| `AssetFolder` | `($data): AssetFolderEntity` | Create an AssetFolder entity instance. |
| `Collection` | `($data): CollectionEntity` | Create a Collection entity instance. |
| `Comment` | `($data): CommentEntity` | Create a Comment entity instance. |
| `Component` | `($data): ComponentEntity` | Create a Component entity instance. |
| `CustomCode` | `($data): CustomCodeEntity` | Create a CustomCode entity instance. |
| `CustomFont` | `($data): CustomFontEntity` | Create a CustomFont entity instance. |
| `Form` | `($data): FormEntity` | Create a Form entity instance. |
| `Inventory` | `($data): InventoryEntity` | Create an Inventory entity instance. |
| `Item` | `($data): ItemEntity` | Create an Item entity instance. |
| `Meta` | `($data): MetaEntity` | Create a Meta entity instance. |
| `Order` | `($data): OrderEntity` | Create an Order entity instance. |
| `Page` | `($data): PageEntity` | Create a Page entity instance. |
| `Product` | `($data): ProductEntity` | Create a Product entity instance. |
| `ProductsSkus` | `($data): ProductsSkusEntity` | Create a ProductsSkus entity instance. |
| `Setting` | `($data): SettingEntity` | Create a Setting entity instance. |
| `Site` | `($data): SiteEntity` | Create a Site entity instance. |
| `SiteActivity` | `($data): SiteActivityEntity` | Create a SiteActivity entity instance. |
| `Webhook` | `($data): WebhookEntity` | Create a Webhook entity instance. |
| `WorkspceAuditLog` | `($data): WorkspceAuditLogEntity` | Create a WorkspceAuditLog entity instance. |

### Entity interface

All entities share the same interface.

| Method | Signature | Description |
| --- | --- | --- |
| `load` | `($reqmatch, $ctrl): array` | Load a single entity by match criteria. |
| `list` | `(?array $reqmatch = null, $ctrl): array` | List entities matching the criteria (call with no argument to list all). |
| `create` | `($reqdata, $ctrl): array` | Create a new entity. |
| `update` | `($reqdata, $ctrl): array` | Update an existing entity. |
| `remove` | `($reqmatch, $ctrl): array` | Remove an entity. |
| `data_get` | `(): array` | Get entity data. |
| `data_set` | `($data): void` | Set entity data. |
| `match_get` | `(): array` | Get entity match criteria. |
| `match_set` | `($match): void` | Set entity match criteria. |
| `make` | `(): Entity` | Create a new instance with the same options. |
| `get_name` | `(): string` | Return the entity name. |

### Result shape

Entity operations return the ENTITY (call data_get() for the record) (an `array` for single-entity
ops, a `list` for `list`) and throw on error. Wrap calls in
`try`/`catch` to handle failures.

The `direct()` escape hatch never throws — it returns a result `array`
you branch on via `$result["ok"]`:

| Key | Type | Description |
| --- | --- | --- |
| `ok` | `bool` | `true` if the HTTP status is 2xx. |
| `status` | `int` | HTTP status code. |
| `headers` | `array` | Response headers. |
| `data` | `mixed` | Parsed JSON response body. |

On error, `ok` is `false` and `$err` contains the error value.

### Entities

#### Analyze

| Field | Description |
| --- | --- |
| `attributeKey` | Identifier for the dimension value. |
| `averageSeconds` | Average time on page for this bucket, in seconds, in units of the request's `metricScope`. |
| `cmsContext` | CMS collection-list rendering context for the event. |
| `collectionId` | Identifier of the CMS collection this page belongs to. |
| `componentContext` | Component rendering context for the event. |
| `count` | Non-negative count for this dimension value, in units of the request's `metricScope`. |
| `eventId` | Opaque identifier of the event. |
| `itemSlug` | Slug of the CMS item this row represents. |
| `name` | Display label for the dimension value. |
| `pageId` | Identifier of the Webflow page. |
| `pageName` | Display name of the associated page. |
| `pageviewCount` | Pageviews recorded for this page during the requested window. |
| `sessionCount` | Sessions attributed to this page during the requested window. |
| `timeseries` | Daily pageview timeseries for this page over the requested window. |
| `timestamp` | Start of the daily bucket, in ISO 8601 / RFC 3339 format. |
| `title` | Display title for the page. |
| `userCount` | Unique users that visited this page during the requested window. |

Operations: List.

API path: `/sites/{site_id}/analyze/reports/top_dimensions`

#### Asset

| Field | Description |
| --- | --- |
| `CacheControl` |  |
| `Policy` |  |
| `XAmzAlgorithm` |  |
| `XAmzCredential` |  |
| `XAmzDate` |  |
| `XAmzSignature` |  |
| `acl` |  |
| `altText` | The visual description of the asset |
| `bucket` |  |
| `contentType` | File format type |
| `contenttype` |  |
| `createdOn` | Date the asset metadata was created |
| `displayName` | Display name of the asset |
| `fileHash` | MD5 hash of the file |
| `fileName` | File name including file extension. |
| `folderId` | The ID of the folder the asset belongs to, or `null` if the asset is at the site root. |
| `hostedUrl` | Link to the asset |
| `id` | Unique identifier for this asset |
| `key` |  |
| `lastUpdated` | Date the asset metadata was last updated |
| `originalFileName` | Original file name at the time of upload |
| `parentFolder` | ID of the Asset folder (optional) |
| `siteId` | Unique identifier for the site that hosts this asset |
| `size` | size in bytes |
| `success_action_status` |  |
| `variants` | A list of [asset variants](https://help.webflow.com/hc/en-us/articles/33961378697107-Responsive-images) created by Webflow to serve your site responsively. |

Operations: Create, List, Load, Remove, Update.

API path: `/sites/{site_id}/assets`

#### AssetFolder

| Field | Description |
| --- | --- |
| `assets` | Array of Asset instances in the folder |
| `createdOn` | Date that the Asset Folder was created on |
| `displayName` | User visible name for the Asset Folder |
| `id` | Unique identifier for the Asset Folder |
| `lastUpdated` | Date that the Asset Folder was last updated on |
| `parentFolder` | Pointer to parent Asset Folder (or null if root) |
| `siteId` | The unique ID of the site the Asset Folder belongs to |

Operations: Create, List, Load.

API path: `/sites/{site_id}/asset_folders`

#### Collection

| Field | Description |
| --- | --- |
| `additionalProperties` |  |
| `createdOn` | The date the collection was created |
| `displayName` | Name given to the Collection |
| `fieldGroups` | The list of field groups in the Collection |
| `fields` | The list of fields in the Collection |
| `helpText` | Additional text to help anyone filling out this field |
| `id` | Unique identifier for a Collection |
| `isRequired` | Define whether a field is required in a collection |
| `lastUpdated` | The date the collection was last updated |
| `singularName` | The name of one Item in Collection (e.g. |
| `slug` | Slug of Collection in Site URL structure |

Operations: Create, List, Load, Remove, Update.

API path: `/collections/{collection_id}/fields`

#### Comment

| Field | Description |
| --- | --- |
| `author` |  |
| `breakpoint` | The breakpoint the comment was left on |
| `content` | The content of the comment reply |
| `createdOn` | The date the item was created |
| `id` | Unique identifier for the comment thread |
| `isResolved` | Boolean determining if the comment thread is resolved |
| `itemId` | The item unique identifier |
| `lastUpdated` | The date the item was last updated |
| `localeId` | The locale unique identifier |
| `mentionedUsers` | List of mentioned users. |
| `pageId` | The page unique identifier |
| `resolved` | Set to `true` to resolve the thread, or `false` to unresolve it |
| `siteId` | The site unique identifier |
| `url` | The URL of the page the comment was left on |

Operations: Create, List, Load, Update.

API path: `/sites/{site_id}/comments/{comment_thread_id}/replies`

#### Component

| Field | Description |
| --- | --- |
| `description` | Component Description |
| `group` | The group that the component belongs to |
| `id` | Unique identifier for the Component |
| `name` | Component Name |
| `readonly` | Indicates whether the component is read-only. |

Operations: Create, List.

API path: `/sites/{site_id}/components/{component_id}/dom`

#### CustomCode

| Field | Description |
| --- | --- |
| `attributes` | Developer-specified key/value pairs to be applied as attributes to the script |
| `canCopy` | Define whether the script can be copied on site duplication and transfer |
| `createdOn` | Date when the Site's scripts were created |
| `displayName` | User-facing name for the script. |
| `hostedLocation` | URI for an externally hosted script location |
| `id` | ID of the registered custom code script |
| `integrityHash` | Sub-Resource Integrity Hash |
| `lastUpdated` | Date when the Site's scripts were last updated |
| `location` | Location of the script, either in the header or footer of the published site |
| `scripts` | A list of scripts applied to a Site or a Page |
| `sourceCode` | The code to be added to the site (to be hosted by Webflow). |
| `version` | A Semantic Version (SemVer) string, denoting the version of the script |

Operations: Create, List, Remove, Update.

API path: `/sites/{site_id}/registered_scripts/hosted`

#### CustomFont

| Field | Description |
| --- | --- |
| `axes` | Variable font axes. |
| `fileHash` | Lowercase hex MD5 hash of the font binary (exactly 32 characters) |
| `fileName` | The file name supplied at upload time |
| `fontDisplay` | The CSS font-display value |
| `fontFamily` | The CSS font-family name. |
| `format` | The font file format, derived from the file extension. |
| `hostedUrl` | CDN URL for the font binary |
| `id` | Unique identifier for the custom font |
| `italic` | Whether the font is italic |
| `weight` | The CSS font-weight value (1–1000) |

Operations: Create, List, Load, Remove, Update.

API path: `/sites/{site_id}/custom_fonts`

#### Form

| Field | Description |
| --- | --- |
| `createdOn` | Date that the Form was created on |
| `dateSubmitted` | Date that the Form was submitted on |
| `displayName` | The Form name displayed on the site |
| `fields` | A collection of form field objects |
| `formElementId` | The unique ID of the Form element |
| `formId` |  |
| `formResponse` | The data submitted in the Form |
| `formSubmissionData` | An existing **hidden field** defined on the form schema, and the corresponding value to set |
| `id` | The unique ID for the Form |
| `lastUpdated` | Date that the Form was last updated on |
| `localeId` | The ID of the locale the form was submitted from. |
| `pageId` | The unique ID for the Page on which the Form is placed |
| `pageName` | The user-visible name of the Page where the Form is placed |
| `responseSettings` | Settings for form responses |
| `siteDomainId` | The unique ID corresponding to the site's Domain name |
| `siteId` | The unique ID of the Site the Form belongs to |
| `workspaceId` | The unique ID of the Workspace the Site belongs to |

Operations: List, Load, Remove, Update.

API path: `/sites/{site_id}/form_submissions`

#### Inventory

| Field | Description |
| --- | --- |
| `id` | Unique identifier for a SKU item |
| `inventoryType` | infinite or finite |
| `quantity` | Total quantity of items remaining in inventory (if inventoryType is finite) |
| `updateQuantity` | Adds this quantity to currently store quantity. |

Operations: Load, Update.

API path: `/collections/{sku_collection_id}/items/{sku_id}/inventory`

#### Item

| Field | Description |
| --- | --- |
| `cmsLocaleId` | Identifier for the locale of the CMS item |
| `createdOn` | The date the item was created |
| `fieldData` |  |
| `id` | Unique identifier for the Item |
| `isArchived` | Boolean determining if the Item is set to archived |
| `isDraft` | Sets the item's draft state. |
| `items` |  |
| `lastPublished` | The date the item was last published |
| `lastUpdated` | The date the item was last updated |
| `name` | Name of the Item |
| `slug` | URL structure of the Item in your site. |

Operations: Create, List, Load, Remove, Update.

API path: `/collections/{collection_id}/items`

#### Meta

| Field | Description |
| --- | --- |
| `application` |  |
| `authorization` | The Authorization object |
| `email` | The user's email address |
| `firstName` | The user's first name |
| `id` | The unique ID of the user |
| `lastName` | The user's last name |

Operations: Load.

API path: `/token/authorized_by`

#### Order

| Field | Description |
| --- | --- |
| `acceptedOn` | The ISO8601 timestamp that an Order was placed. |
| `allAddresses` | All addresses provided by the customer during the ordering flow. |
| `applicationFee` | The application fee assessed by the platform |
| `billingAddress` | The billing address |
| `comment` | A comment string for this Order, which is editable by API user (not used by Webflow). |
| `customData` | An array of additional inputs for custom order data gathering. |
| `customerInfo` | An object with the keys `fullName` and `email`. |
| `customerPaid` | The total paid by the customer |
| `disputeLastStatus` | If an order was disputed by the customer, then this key will be set with the [dispute's status](https://stripe.com/docs/api#dispute_object-status). |
| `disputeUpdatedOn` | If an Order has been disputed by the customer, this key will be set to the ISO8601 timestamp of the last update received. |
| `disputedOn` | When an Order is marked as 'disputed', this field represents the timestamp of the fulfillment in ISO8601 format. |
| `downloadFiles` | An array of downloadable file objects. |
| `fulfilledOn` | When an Order is marked as 'fulfilled', this field represents the timestamp of the fulfillment in ISO8601 format. |
| `hasDownloads` | A boolean indicating whether the order contains one or more purchased items that are downloadable. |
| `id` |  |
| `isCustomerDeleted` | A boolean indicating whether the customer has been deleted from the site. |
| `isShippingRequired` | A boolean indicating whether the order contains one or more purchased items that require shipping. |
| `metadata` |  |
| `netAmount` | The net amount after application fees |
| `orderComment` | A comment that the customer left when making their Order |
| `orderId` | The order ID. |
| `paymentProcessor` | A string indicating the payment processor used for this order. |
| `paypalDetails` |  |
| `purchasedItems` | An array of all things that the Customer purchased. |
| `purchasedItemsCount` | The sum of all 'count' fields in 'purchasedItems'. |
| `refundedOn` | When an Order is marked as 'refunded', this field represents the timestamp of the fulfillment in ISO8601 format. |
| `shippingAddress` | The shipping address |
| `shippingProvider` | A string editable by the API user to note the shipping provider used (not used by Webflow). |
| `shippingTracking` | A string editable by the API user to note the shipping tracking number for the order (not used by Webflow). |
| `shippingTrackingURL` | URL to track order shipment |
| `status` | The status of the Order |
| `stripeCard` | Details on the card used to fulfill this order, if this order was finalized with Stripe. |
| `stripeDetails` | An object with various Stripe IDs, useful for linking into the stripe dashboard. |
| `totals` | An object describing various pricing totals |

Operations: Create, List, Load, Update.

API path: `/sites/{site_id}/orders/{order_id}/fulfill`

#### Page

| Field | Description |
| --- | --- |
| `archived` | Whether the Page has been archived |
| `branchId` | If the Page is a Branch of another Page, this is the ID of the Branch |
| `canBranch` | Indicates whether the Page supports [Page Branching](https://university.webflow.com/lesson/page-branching). |
| `collectionId` | Unique identifier for a linked Collection, value will be null if the Page is not part of a Collection. |
| `createdOn` | The date the Page was created |
| `draft` | Whether the Page is a draft |
| `id` | Unique identifier for the Page |
| `isBranch` | Indicates whether the Page is a Branch of another Page [Page Branching](https://university.webflow.com/lesson/page-branching) |
| `lastUpdated` | The date the Page was most recently updated |
| `localeId` | Unique ID of the page locale |
| `openGraph` | Open Graph fields for the Page |
| `parentId` | Identifier of the parent folder |
| `publishedPath` | Relative path of the published page URL |
| `seo` | SEO-related fields for the Page |
| `siteId` | Unique identifier for the Site |
| `slug` | slug of the Page (derived from title) |
| `title` | Title of the Page |

Operations: Create, List, Load, Remove, Update.

API path: `/pages/{page_id}/dom`

#### Product

| Field | Description |
| --- | --- |
| `category` | The category your product belongs to. |
| `defaultsku` | The default SKU associated with this product. |
| `description` | A description of your product |
| `ecproducttype` | <a href="https://university.webflow.com/lesson/add-and-manage-products-and-categories?topics=ecommerce#how-to-understand-product-types">Product types.</a> Enums reflect the following values in order: Physical, Digital, Service, Advanced" |
| `id` |  |
| `name` | Name of the Product |
| `product` | The Product object |
| `publishStatus` | Indicate whether your Product should be set as "staging" or "live" |
| `shippable` | Boolean determining if the Product is shippable |
| `sku` | The SKU object |
| `skuproperties` | Variant types to include in SKUs |
| `skus` | A list of SKU Objects |
| `slug` | URL structure of the Product in your site. |
| `taxcategory` | Product tax class |

Operations: Create, List, Load, Update.

API path: `/sites/{site_id}/products`

#### ProductsSkus

| Field | Description |
| --- | --- |
| `compareatprice` | comparison price of SKU |
| `ecskubillingmethod` | [Billing method](https://help.webflow.com/hc/en-us/articles/33961432087955-Add-and-manage-products-and-categories#billing-methods)for the SKU |
| `ecskusubscriptionplan` | [Subscription plan](https://help.webflow.com/hc/en-us/articles/33961432087955-Add-and-manage-products-and-categories#subscription) for the SKU |
| `id` |  |
| `mainimage` | The URL for the main image of the SKU |
| `name` | Name of the Product |
| `price` | price of SKU |
| `publishStatus` | Indicate whether your Product should be set as "staging" or "live" |
| `sku` | A unique identifier for the SKU |
| `skuproperties` | The properties of the SKU |
| `skus` | An array of the SKU data your are adding |
| `skuvalues` | A mapping between SKU properties and their values, represented as key-value pairs. |
| `slug` | URL structure of the Product in your site. |

Operations: Create, Update.

API path: `/sites/{site_id}/products/{product_id}/skus`

#### Setting

| Field | Description |
| --- | --- |
| `createdOn` | Date that the Site was created on |
| `defaultCurrency` | The three-letter ISO currency code for the Site |
| `siteId` | The identifier of the Site |

Operations: Load.

API path: `/sites/{site_id}/ecommerce/settings`

#### Site

| Field | Description |
| --- | --- |
| `createdOn` | Date the Site was created |
| `customDomains` |  |
| `dataCollectionEnabled` | Indicates if data collection is enabled for the site. |
| `dataCollectionType` | The type of data collection enabled for the site. |
| `displayName` | Name given to Site |
| `fromUrl` | The source URL path that will be redirected. |
| `id` | Unique identifier for the Site |
| `lastPublished` | Date the Site was last published |
| `lastUpdated` | Date the Site was last updated |
| `locales` |  |
| `name` | The name of the site |
| `parentFolderId` | The ID of the parent folder the Site exists in |
| `previewUrl` | URL of a generated image for the given Site |
| `shortName` | Slugified version of name |
| `templateName` | The workspace or marketplace template to use |
| `timeZone` | Site timezone set under Site Settings |
| `toUrl` | The target URL path where the user or client will be redirected. |
| `workspaceId` | Unique identifier for the Workspace |

Operations: Create, List, Load, Remove, Update.

API path: `/sites/{site_id}/publish`

#### SiteActivity

| Field | Description |
| --- | --- |
| `id` |  |

Operations: List.

API path: `/sites/{site_id}/activity_logs`

#### Webhook

| Field | Description |
| --- | --- |
| `createdOn` | Date the Webhook registration was created |
| `filter` | Only supported for the `form_submission` trigger type. |
| `id` | Unique identifier for the Webhook registration |
| `lastTriggered` | Date the Webhook instance was last triggered |
| `name` | The name of the form you'd like to recieve notifications for. |
| `siteId` | Unique identifier for the Site the Webhook is registered in |
| `triggerType` | The type of event that triggered the request. |
| `url` | URL to send the Webhook payload to |
| `workspaceId` | Unique identifier for the Workspace the Webhook is registered in |

Operations: Create, List, Load, Remove.

API path: `/sites/{site_id}/webhooks`

#### WorkspceAuditLog

| Field | Description |
| --- | --- |
| `actor` |  |
| `timestamp` |  |
| `workspace` |  |

Operations: List.

API path: `/workspaces/{workspace_id_or_slug}/audit_logs`



## Entities


### Analyze

Create an instance: `$analyze = $client->Analyze();`

#### Operations

| Method | Description |
| --- | --- |
| `list(match)` | List entities matching the criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `attributeKey` | `string` | Identifier for the dimension value. |
| `averageSeconds` | `float` | Average time on page for this bucket, in seconds, in units of the request's `metricScope`. |
| `cmsContext` | `array` | CMS collection-list rendering context for the event. |
| `collectionId` | `string` | Identifier of the CMS collection this page belongs to. |
| `componentContext` | `array` | Component rendering context for the event. |
| `count` | `int` | Non-negative count for this dimension value, in units of the request's `metricScope`. |
| `eventId` | `string` | Opaque identifier of the event. |
| `itemSlug` | `string` | Slug of the CMS item this row represents. |
| `name` | `string` | Display label for the dimension value. |
| `pageId` | `string` | Identifier of the Webflow page. |
| `pageName` | `string` | Display name of the associated page. |
| `pageviewCount` | `int` | Pageviews recorded for this page during the requested window. |
| `sessionCount` | `int` | Sessions attributed to this page during the requested window. |
| `timeseries` | `array` | Daily pageview timeseries for this page over the requested window. |
| `timestamp` | `string` | Start of the daily bucket, in ISO 8601 / RFC 3339 format. |
| `title` | `string` | Display title for the page. |
| `userCount` | `int` | Unique users that visited this page during the requested window. |

#### Example: List

```php
// list() returns an array of Analyze records (throws on error).
$analyzes = $client->Analyze()->list();
```


### Asset

Create an instance: `$asset = $client->Asset();`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `list(match)` | List entities matching the criteria. |
| `load(match)` | Load a single entity by match criteria. |
| `remove(match)` | Remove the matching entity. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `CacheControl` | `string` |  |
| `Policy` | `string` |  |
| `XAmzAlgorithm` | `string` |  |
| `XAmzCredential` | `string` |  |
| `XAmzDate` | `string` |  |
| `XAmzSignature` | `string` |  |
| `acl` | `string` |  |
| `altText` | `string` | The visual description of the asset |
| `bucket` | `string` |  |
| `contentType` | `string` | File format type |
| `contenttype` | `string` |  |
| `createdOn` | `string` | Date the asset metadata was created |
| `displayName` | `string` | Display name of the asset |
| `fileHash` | `string` | MD5 hash of the file |
| `fileName` | `string` | File name including file extension. |
| `folderId` | `string` | The ID of the folder the asset belongs to, or `null` if the asset is at the site root. |
| `hostedUrl` | `string` | Link to the asset |
| `id` | `string` | Unique identifier for this asset |
| `key` | `string` |  |
| `lastUpdated` | `string` | Date the asset metadata was last updated |
| `originalFileName` | `string` | Original file name at the time of upload |
| `parentFolder` | `string` | ID of the Asset folder (optional) |
| `siteId` | `string` | Unique identifier for the site that hosts this asset |
| `size` | `int` | size in bytes |
| `success_action_status` | `string` |  |
| `variants` | `array` | A list of [asset variants](https://help.webflow.com/hc/en-us/articles/33961378697107-Responsive-images) created by Webflow to serve your site responsively. |

#### Example: Load

```php
// load() returns the ENTITY — call data_get() for the Asset record (throws on error).
$asset = $client->Asset()->load(["id" => "asset_id"]);
```

#### Example: List

```php
// list() returns an array of Asset records (throws on error).
$assets = $client->Asset()->list();
```

#### Example: Create

```php
$asset = $client->Asset()->create([
    "site_id" => null, // string
    "altText" => null, // string
    "contentType" => null, // string
    "createdOn" => null, // string
    "displayName" => null, // string
    "fileHash" => null, // string
    "fileName" => null, // string
    "hostedUrl" => null, // string
    "id" => null, // string
    "lastUpdated" => null, // string
    "originalFileName" => null, // string
    "siteId" => null, // string
    "size" => null, // int
    "variants" => null, // array
]);
```


### AssetFolder

Create an instance: `$asset_folder = $client->AssetFolder();`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `list(match)` | List entities matching the criteria. |
| `load(match)` | Load a single entity by match criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `assets` | `array` | Array of Asset instances in the folder |
| `createdOn` | `string` | Date that the Asset Folder was created on |
| `displayName` | `string` | User visible name for the Asset Folder |
| `id` | `string` | Unique identifier for the Asset Folder |
| `lastUpdated` | `string` | Date that the Asset Folder was last updated on |
| `parentFolder` | `string` | Pointer to parent Asset Folder (or null if root) |
| `siteId` | `string` | The unique ID of the site the Asset Folder belongs to |

#### Example: Load

```php
// load() returns the ENTITY — call data_get() for the AssetFolder record (throws on error).
$asset_folder = $client->AssetFolder()->load(["id" => "asset_folder_id"]);
```

#### Example: List

```php
// list() returns an array of AssetFolder records (throws on error).
$asset_folders = $client->AssetFolder()->list();
```

#### Example: Create

```php
$asset_folder = $client->AssetFolder()->create([
    "site_id" => null, // string
]);
```


### Collection

Create an instance: `$collection = $client->Collection();`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `list(match)` | List entities matching the criteria. |
| `load(match)` | Load a single entity by match criteria. |
| `remove(match)` | Remove the matching entity. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `additionalProperties` | `mixed` |  |
| `createdOn` | `string` | The date the collection was created |
| `displayName` | `string` | Name given to the Collection |
| `fieldGroups` | `array` | The list of field groups in the Collection |
| `fields` | `array` | The list of fields in the Collection |
| `helpText` | `string` | Additional text to help anyone filling out this field |
| `id` | `string` | Unique identifier for a Collection |
| `isRequired` | `bool` | Define whether a field is required in a collection |
| `lastUpdated` | `string` | The date the collection was last updated |
| `singularName` | `string` | The name of one Item in Collection (e.g. |
| `slug` | `string` | Slug of Collection in Site URL structure |

#### Example: Load

```php
// load() returns the ENTITY — call data_get() for the Collection record (throws on error).
$collection = $client->Collection()->load(["id" => "collection_id"]);
```

#### Example: List

```php
// list() returns an array of Collection records (throws on error).
$collections = $client->Collection()->list();
```

#### Example: Create

```php
$collection = $client->Collection()->create([
    "site_id" => null, // string
    "displayName" => null, // string
    "fields" => null, // array
    "id" => null, // string
    "singularName" => null, // string
]);
```


### Comment

Create an instance: `$comment = $client->Comment();`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `list(match)` | List entities matching the criteria. |
| `load(match)` | Load a single entity by match criteria. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `author` | `array` |  |
| `breakpoint` | `string` | The breakpoint the comment was left on |
| `content` | `string` | The content of the comment reply |
| `createdOn` | `string` | The date the item was created |
| `id` | `string` | Unique identifier for the comment thread |
| `isResolved` | `bool` | Boolean determining if the comment thread is resolved |
| `itemId` | `string` | The item unique identifier |
| `lastUpdated` | `string` | The date the item was last updated |
| `localeId` | `string` | The locale unique identifier |
| `mentionedUsers` | `array` | List of mentioned users. |
| `pageId` | `string` | The page unique identifier |
| `resolved` | `bool` | Set to `true` to resolve the thread, or `false` to unresolve it |
| `siteId` | `string` | The site unique identifier |
| `url` | `string` | The URL of the page the comment was left on |

#### Example: Load

```php
// load() returns the ENTITY — call data_get() for the Comment record (throws on error).
$comment = $client->Comment()->load(["id" => "comment_id", "site_id" => "site_id"]);
```

#### Example: List

```php
// list() returns an array of Comment records (throws on error).
$comments = $client->Comment()->list();
```

#### Example: Create

```php
$comment = $client->Comment()->create([
    "id" => null, // string
    "site_id" => null, // string
    "author" => null, // array
    "breakpoint" => null, // string
    "content" => null, // string
    "createdOn" => null, // string
    "isResolved" => null, // bool
    "itemId" => null, // string
    "lastUpdated" => null, // string
    "localeId" => null, // string
    "mentionedUsers" => null, // array
    "pageId" => null, // string
    "resolved" => null, // bool
    "siteId" => null, // string
    "url" => null, // string
]);
```


### Component

Create an instance: `$component = $client->Component();`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `list(match)` | List entities matching the criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `description` | `string` | Component Description |
| `group` | `string` | The group that the component belongs to |
| `id` | `string` | Unique identifier for the Component |
| `name` | `string` | Component Name |
| `readonly` | `bool` | Indicates whether the component is read-only. |

#### Example: List

```php
// list() returns an array of Component records (throws on error).
$components = $client->Component()->list();
```

#### Example: Create

```php
$component = $client->Component()->create([
    "id" => null, // string
    "site_id" => null, // string
]);
```


### CustomCode

Create an instance: `$custom_code = $client->CustomCode();`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `list(match)` | List entities matching the criteria. |
| `remove(match)` | Remove the matching entity. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `attributes` | `array` | Developer-specified key/value pairs to be applied as attributes to the script |
| `canCopy` | `bool` | Define whether the script can be copied on site duplication and transfer |
| `createdOn` | `string` | Date when the Site's scripts were created |
| `displayName` | `string` | User-facing name for the script. |
| `hostedLocation` | `string` | URI for an externally hosted script location |
| `id` | `string` | ID of the registered custom code script |
| `integrityHash` | `string` | Sub-Resource Integrity Hash |
| `lastUpdated` | `string` | Date when the Site's scripts were last updated |
| `location` | `string` | Location of the script, either in the header or footer of the published site |
| `scripts` | `array` | A list of scripts applied to a Site or a Page |
| `sourceCode` | `string` | The code to be added to the site (to be hosted by Webflow). |
| `version` | `string` | A Semantic Version (SemVer) string, denoting the version of the script |

#### Example: List

```php
// list() returns an array of CustomCode records (throws on error).
$custom_codes = $client->CustomCode()->list();
```

#### Example: Create

```php
$custom_code = $client->CustomCode()->create([
    "site_id" => null, // string
    "displayName" => null, // string
    "hostedLocation" => null, // string
    "id" => null, // string
    "integrityHash" => null, // string
    "location" => null, // string
    "sourceCode" => null, // string
    "version" => null, // string
]);
```


### CustomFont

Create an instance: `$custom_font = $client->CustomFont();`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `list(match)` | List entities matching the criteria. |
| `load(match)` | Load a single entity by match criteria. |
| `remove(match)` | Remove the matching entity. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `axes` | `array` | Variable font axes. |
| `fileHash` | `string` | Lowercase hex MD5 hash of the font binary (exactly 32 characters) |
| `fileName` | `string` | The file name supplied at upload time |
| `fontDisplay` | `string` | The CSS font-display value |
| `fontFamily` | `string` | The CSS font-family name. |
| `format` | `string` | The font file format, derived from the file extension. |
| `hostedUrl` | `string` | CDN URL for the font binary |
| `id` | `string` | Unique identifier for the custom font |
| `italic` | `bool` | Whether the font is italic |
| `weight` | `int` | The CSS font-weight value (1–1000) |

#### Example: Load

```php
// load() returns the ENTITY — call data_get() for the CustomFont record (throws on error).
$custom_font = $client->CustomFont()->load(["id" => "custom_font_id", "site_id" => "site_id"]);
```

#### Example: List

```php
// list() returns an array of CustomFont records (throws on error).
$custom_fonts = $client->CustomFont()->list();
```

#### Example: Create

```php
$custom_font = $client->CustomFont()->create([
    "site_id" => null, // string
    "axes" => null, // array
    "fileHash" => null, // string
    "fileName" => null, // string
    "fontDisplay" => null, // string
    "fontFamily" => null, // string
    "format" => null, // string
    "hostedUrl" => null, // string
    "id" => null, // string
    "italic" => null, // bool
    "weight" => null, // int
]);
```


### Form

Create an instance: `$form = $client->Form();`

#### Operations

| Method | Description |
| --- | --- |
| `list(match)` | List entities matching the criteria. |
| `load(match)` | Load a single entity by match criteria. |
| `remove(match)` | Remove the matching entity. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `createdOn` | `string` | Date that the Form was created on |
| `dateSubmitted` | `string` | Date that the Form was submitted on |
| `displayName` | `string` | The Form name displayed on the site |
| `fields` | `array` | A collection of form field objects |
| `formElementId` | `string` | The unique ID of the Form element |
| `formId` | `string` |  |
| `formResponse` | `array` | The data submitted in the Form |
| `formSubmissionData` | `array` | An existing **hidden field** defined on the form schema, and the corresponding value to set |
| `id` | `string` | The unique ID for the Form |
| `lastUpdated` | `string` | Date that the Form was last updated on |
| `localeId` | `string` | The ID of the locale the form was submitted from. |
| `pageId` | `string` | The unique ID for the Page on which the Form is placed |
| `pageName` | `string` | The user-visible name of the Page where the Form is placed |
| `responseSettings` | `array` | Settings for form responses |
| `siteDomainId` | `string` | The unique ID corresponding to the site's Domain name |
| `siteId` | `string` | The unique ID of the Site the Form belongs to |
| `workspaceId` | `string` | The unique ID of the Workspace the Site belongs to |

#### Example: Load

```php
// load() returns the ENTITY — call data_get() for the Form record (throws on error).
$form = $client->Form()->load(["form_submission_id" => "form_submission_id"]);
```

#### Example: List

```php
// list() returns an array of Form records (throws on error).
$forms = $client->Form()->list();
```


### Inventory

Create an instance: `$inventory = $client->Inventory();`

#### Operations

| Method | Description |
| --- | --- |
| `load(match)` | Load a single entity by match criteria. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Unique identifier for a SKU item |
| `inventoryType` | `string` | infinite or finite |
| `quantity` | `float` | Total quantity of items remaining in inventory (if inventoryType is finite) |
| `updateQuantity` | `float` | Adds this quantity to currently store quantity. |

#### Example: Load

```php
// load() returns the ENTITY — call data_get() for the Inventory record (throws on error).
$inventory = $client->Inventory()->load(["collection_id" => "collection_id", "item_id" => "item_id"]);
```


### Item

Create an instance: `$item = $client->Item();`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `list(match)` | List entities matching the criteria. |
| `load(match)` | Load a single entity by match criteria. |
| `remove(match)` | Remove the matching entity. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `cmsLocaleId` | `string` | Identifier for the locale of the CMS item |
| `createdOn` | `string` | The date the item was created |
| `fieldData` | `array` |  |
| `id` | `string` | Unique identifier for the Item |
| `isArchived` | `bool` | Boolean determining if the Item is set to archived |
| `isDraft` | `bool` | Sets the item's draft state. |
| `items` | `array` |  |
| `lastPublished` | `string` | The date the item was last published |
| `lastUpdated` | `string` | The date the item was last updated |
| `name` | `string` | Name of the Item |
| `slug` | `string` | URL structure of the Item in your site. |

#### Example: Load

```php
// load() returns the ENTITY — call data_get() for the Item record (throws on error).
$item = $client->Item()->load(["id" => "item_id", "collection_id" => "collection_id"]);
```

#### Example: List

```php
// list() returns an array of Item records (throws on error).
$items = $client->Item()->list();
```

#### Example: Create

```php
$item = $client->Item()->create([
    "collection_id" => null, // string
    "name" => null, // string
    "slug" => null, // string
]);
```


### Meta

Create an instance: `$meta = $client->Meta();`

#### Operations

| Method | Description |
| --- | --- |
| `load(match)` | Load a single entity by match criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `application` | `array` |  |
| `authorization` | `array` | The Authorization object |
| `email` | `string` | The user's email address |
| `firstName` | `string` | The user's first name |
| `id` | `string` | The unique ID of the user |
| `lastName` | `string` | The user's last name |

#### Example: Load

```php
// load() returns the ENTITY — call data_get() for the Meta record (throws on error).
$meta = $client->Meta()->load(["id" => "meta_id"]);
```


### Order

Create an instance: `$order = $client->Order();`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `list(match)` | List entities matching the criteria. |
| `load(match)` | Load a single entity by match criteria. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `acceptedOn` | `string` | The ISO8601 timestamp that an Order was placed. |
| `allAddresses` | `array` | All addresses provided by the customer during the ordering flow. |
| `applicationFee` | `mixed` | The application fee assessed by the platform |
| `billingAddress` | `mixed` | The billing address |
| `comment` | `string` | A comment string for this Order, which is editable by API user (not used by Webflow). |
| `customData` | `array` | An array of additional inputs for custom order data gathering. |
| `customerInfo` | `mixed` | An object with the keys `fullName` and `email`. |
| `customerPaid` | `mixed` | The total paid by the customer |
| `disputeLastStatus` | `string` | If an order was disputed by the customer, then this key will be set with the [dispute's status](https://stripe.com/docs/api#dispute_object-status). |
| `disputeUpdatedOn` | `string` | If an Order has been disputed by the customer, this key will be set to the ISO8601 timestamp of the last update received. |
| `disputedOn` | `string` | When an Order is marked as 'disputed', this field represents the timestamp of the fulfillment in ISO8601 format. |
| `downloadFiles` | `array` | An array of downloadable file objects. |
| `fulfilledOn` | `string` | When an Order is marked as 'fulfilled', this field represents the timestamp of the fulfillment in ISO8601 format. |
| `hasDownloads` | `bool` | A boolean indicating whether the order contains one or more purchased items that are downloadable. |
| `id` | `string` |  |
| `isCustomerDeleted` | `bool` | A boolean indicating whether the customer has been deleted from the site. |
| `isShippingRequired` | `bool` | A boolean indicating whether the order contains one or more purchased items that require shipping. |
| `metadata` | `array` |  |
| `netAmount` | `mixed` | The net amount after application fees |
| `orderComment` | `string` | A comment that the customer left when making their Order |
| `orderId` | `string` | The order ID. |
| `paymentProcessor` | `string` | A string indicating the payment processor used for this order. |
| `paypalDetails` | `array` |  |
| `purchasedItems` | `array` | An array of all things that the Customer purchased. |
| `purchasedItemsCount` | `float` | The sum of all 'count' fields in 'purchasedItems'. |
| `refundedOn` | `string` | When an Order is marked as 'refunded', this field represents the timestamp of the fulfillment in ISO8601 format. |
| `shippingAddress` | `mixed` | The shipping address |
| `shippingProvider` | `string` | A string editable by the API user to note the shipping provider used (not used by Webflow). |
| `shippingTracking` | `string` | A string editable by the API user to note the shipping tracking number for the order (not used by Webflow). |
| `shippingTrackingURL` | `string` | URL to track order shipment |
| `status` | `string` | The status of the Order |
| `stripeCard` | `mixed` | Details on the card used to fulfill this order, if this order was finalized with Stripe. |
| `stripeDetails` | `mixed` | An object with various Stripe IDs, useful for linking into the stripe dashboard. |
| `totals` | `mixed` | An object describing various pricing totals |

#### Example: Load

```php
// load() returns the ENTITY — call data_get() for the Order record (throws on error).
$order = $client->Order()->load(["id" => "order_id", "site_id" => "site_id"]);
```

#### Example: List

```php
// list() returns an array of Order records (throws on error).
$orders = $client->Order()->list();
```

#### Example: Create

```php
$order = $client->Order()->create([
    "id" => null, // string
    "site_id" => null, // string
]);
```


### Page

Create an instance: `$page = $client->Page();`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `list(match)` | List entities matching the criteria. |
| `load(match)` | Load a single entity by match criteria. |
| `remove(match)` | Remove the matching entity. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `archived` | `bool` | Whether the Page has been archived |
| `branchId` | `string` | If the Page is a Branch of another Page, this is the ID of the Branch |
| `canBranch` | `bool` | Indicates whether the Page supports [Page Branching](https://university.webflow.com/lesson/page-branching). |
| `collectionId` | `string` | Unique identifier for a linked Collection, value will be null if the Page is not part of a Collection. |
| `createdOn` | `string` | The date the Page was created |
| `draft` | `bool` | Whether the Page is a draft |
| `id` | `string` | Unique identifier for the Page |
| `isBranch` | `bool` | Indicates whether the Page is a Branch of another Page [Page Branching](https://university.webflow.com/lesson/page-branching) |
| `lastUpdated` | `string` | The date the Page was most recently updated |
| `localeId` | `string` | Unique ID of the page locale |
| `openGraph` | `array` | Open Graph fields for the Page |
| `parentId` | `string` | Identifier of the parent folder |
| `publishedPath` | `string` | Relative path of the published page URL |
| `seo` | `array` | SEO-related fields for the Page |
| `siteId` | `string` | Unique identifier for the Site |
| `slug` | `string` | slug of the Page (derived from title) |
| `title` | `string` | Title of the Page |

#### Example: Load

```php
// load() returns the ENTITY — call data_get() for the Page record (throws on error).
$page = $client->Page()->load(["id" => "page_id"]);
```

#### Example: List

```php
// list() returns an array of Page records (throws on error).
$pages = $client->Page()->list();
```

#### Example: Create

```php
$page = $client->Page()->create([
    "id" => null, // string
    "locale_id" => null, // string
]);
```


### Product

Create an instance: `$product = $client->Product();`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `list(match)` | List entities matching the criteria. |
| `load(match)` | Load a single entity by match criteria. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `category` | `array` | The category your product belongs to. |
| `defaultsku` | `string` | The default SKU associated with this product. |
| `description` | `string` | A description of your product |
| `ecproducttype` | `string` | <a href="https://university.webflow.com/lesson/add-and-manage-products-and-categories?topics=ecommerce#how-to-understand-product-types">Product types.</a> Enums reflect the following values in order: Physical, Digital, Service, Advanced" |
| `id` | `string` |  |
| `name` | `string` | Name of the Product |
| `product` | `array` | The Product object |
| `publishStatus` | `string` | Indicate whether your Product should be set as "staging" or "live" |
| `shippable` | `bool` | Boolean determining if the Product is shippable |
| `sku` | `array` | The SKU object |
| `skuproperties` | `array` | Variant types to include in SKUs |
| `skus` | `array` | A list of SKU Objects |
| `slug` | `string` | URL structure of the Product in your site. |
| `taxcategory` | `string` | Product tax class |

#### Example: Load

```php
// load() returns the ENTITY — call data_get() for the Product record (throws on error).
$product = $client->Product()->load(["id" => "product_id", "site_id" => "site_id"]);
```

#### Example: List

```php
// list() returns an array of Product records (throws on error).
$products = $client->Product()->list();
```

#### Example: Create

```php
$product = $client->Product()->create([
    "site_id" => null, // string
    "sku" => null, // array
]);
```


### ProductsSkus

Create an instance: `$products__skus = $client->ProductsSkus();`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `compareatprice` | `array` | comparison price of SKU |
| `ecskubillingmethod` | `string` | [Billing method](https://help.webflow.com/hc/en-us/articles/33961432087955-Add-and-manage-products-and-categories#billing-methods)for the SKU |
| `ecskusubscriptionplan` | `array` | [Subscription plan](https://help.webflow.com/hc/en-us/articles/33961432087955-Add-and-manage-products-and-categories#subscription) for the SKU |
| `id` | `string` |  |
| `mainimage` | `string` | The URL for the main image of the SKU |
| `name` | `string` | Name of the Product |
| `price` | `array` | price of SKU |
| `publishStatus` | `string` | Indicate whether your Product should be set as "staging" or "live" |
| `sku` | `string` | A unique identifier for the SKU |
| `skuproperties` | `array` | The properties of the SKU |
| `skus` | `array` | An array of the SKU data your are adding |
| `skuvalues` | `array` | A mapping between SKU properties and their values, represented as key-value pairs. |
| `slug` | `string` | URL structure of the Product in your site. |

#### Example: Create

```php
$products__skus = $client->ProductsSkus()->create([
    "product_id" => null, // string
    "site_id" => null, // string
    "name" => null, // string
    "price" => null, // array
    "skus" => null, // array
    "slug" => null, // string
]);
```


### Setting

Create an instance: `$setting = $client->Setting();`

#### Operations

| Method | Description |
| --- | --- |
| `load(match)` | Load a single entity by match criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `createdOn` | `string` | Date that the Site was created on |
| `defaultCurrency` | `string` | The three-letter ISO currency code for the Site |
| `siteId` | `string` | The identifier of the Site |

#### Example: Load

```php
// load() returns the ENTITY — call data_get() for the Setting record (throws on error).
$setting = $client->Setting()->load(["site_id" => "site_id"]);
```


### Site

Create an instance: `$site = $client->Site();`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `list(match)` | List entities matching the criteria. |
| `load(match)` | Load a single entity by match criteria. |
| `remove(match)` | Remove the matching entity. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `createdOn` | `string` | Date the Site was created |
| `customDomains` | `array` |  |
| `dataCollectionEnabled` | `bool` | Indicates if data collection is enabled for the site. |
| `dataCollectionType` | `string` | The type of data collection enabled for the site. |
| `displayName` | `string` | Name given to Site |
| `fromUrl` | `string` | The source URL path that will be redirected. |
| `id` | `string` | Unique identifier for the Site |
| `lastPublished` | `string` | Date the Site was last published |
| `lastUpdated` | `string` | Date the Site was last updated |
| `locales` | `array` |  |
| `name` | `string` | The name of the site |
| `parentFolderId` | `string` | The ID of the parent folder the Site exists in |
| `previewUrl` | `string` | URL of a generated image for the given Site |
| `shortName` | `string` | Slugified version of name |
| `templateName` | `string` | The workspace or marketplace template to use |
| `timeZone` | `string` | Site timezone set under Site Settings |
| `toUrl` | `string` | The target URL path where the user or client will be redirected. |
| `workspaceId` | `string` | Unique identifier for the Workspace |

#### Example: Load

```php
// load() returns the ENTITY — call data_get() for the Site record (throws on error).
$site = $client->Site()->load(["id" => "site_id"]);
```

#### Example: List

```php
// list() returns an array of Site records (throws on error).
$sites = $client->Site()->list();
```

#### Example: Create

```php
$site = $client->Site()->create([
    "workspace_id" => null, // string
    "id" => null, // string
    "name" => null, // string
]);
```


### SiteActivity

Create an instance: `$site_activity = $client->SiteActivity();`

#### Operations

| Method | Description |
| --- | --- |
| `list(match)` | List entities matching the criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` |  |

#### Example: List

```php
// list() returns an array of SiteActivity records (throws on error).
$site_activitys = $client->SiteActivity()->list();
```


### Webhook

Create an instance: `$webhook = $client->Webhook();`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `list(match)` | List entities matching the criteria. |
| `load(match)` | Load a single entity by match criteria. |
| `remove(match)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `createdOn` | `string` | Date the Webhook registration was created |
| `filter` | `array` | Only supported for the `form_submission` trigger type. |
| `id` | `string` | Unique identifier for the Webhook registration |
| `lastTriggered` | `string` | Date the Webhook instance was last triggered |
| `name` | `string` | The name of the form you'd like to recieve notifications for. |
| `siteId` | `string` | Unique identifier for the Site the Webhook is registered in |
| `triggerType` | `string` | The type of event that triggered the request. |
| `url` | `string` | URL to send the Webhook payload to |
| `workspaceId` | `string` | Unique identifier for the Workspace the Webhook is registered in |

#### Example: Load

```php
// load() returns the ENTITY — call data_get() for the Webhook record (throws on error).
$webhook = $client->Webhook()->load(["id" => "webhook_id"]);
```

#### Example: List

```php
// list() returns an array of Webhook records (throws on error).
$webhooks = $client->Webhook()->list();
```

#### Example: Create

```php
$webhook = $client->Webhook()->create([
    "site_id" => null, // string
]);
```


### WorkspceAuditLog

Create an instance: `$workspce_audit_log = $client->WorkspceAuditLog();`

#### Operations

| Method | Description |
| --- | --- |
| `list(match)` | List entities matching the criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `actor` | `array` |  |
| `timestamp` | `string` |  |
| `workspace` | `array` |  |

#### Example: List

```php
// list() returns an array of WorkspceAuditLog records (throws on error).
$workspce_audit_logs = $client->WorkspceAuditLog()->list();
```

## Features

This SDK ships 8 optional features. Each is **inactive until you
switch it on**, so an SDK you have not configured behaves exactly as if none of
them existed — no retries, no cache, no logging, no measurable overhead.

Activate a feature by name in the client options, alongside the options shown
above:

| Feature | What it does |
|---|---|
| [`debug`](#debug) | Request/response capture ring buffer for debugging |
| [`idempotency`](#idempotency) | Idempotency keys for safe retries of mutating operations |
| [`metrics`](#metrics) | Statistics capture: per-operation counters and latency |
| [`paging`](#paging) | Pagination signals for list operations |
| [`ratelimit`](#ratelimit) | Client-side rate limiting via a token bucket |
| [`retry`](#retry) | Automatic retry of transient failures with exponential backoff |
| [`test`](#test) | In-memory mock transport for testing without a live server |
| [`timeout`](#timeout) | Per-request timeout with transport abort |

> **Order matters for `ratelimit`, `retry`, `timeout`.** These wrap the
> transport, so each one wraps whatever is already installed: the order you
> activate them in IS the nesting order. Activating them as an ordered list
> rather than a map is what fixes that order.

### debug

Request/response capture ring buffer for debugging.

| Option | Default |
|---|---|
| `active` | `false` |
| `max` | `100` |
| `redact` | `['authorization', 'cookie', 'set-cookie', 'api-key', 'apikey', 'x-api-key', 'idempotency-key']` |

Set `feature.debug.active` to enable it, then override any of the options above.

### idempotency

Idempotency keys for safe retries of mutating operations.

| Option | Default |
|---|---|
| `active` | `false` |
| `header` | `'Idempotency-Key'` |
| `methods` | `['POST', 'PUT', 'PATCH', 'DELETE']` |
| `ops` | `['create', 'update', 'remove']` |

Set `feature.idempotency.active` to enable it, then override any of the options above.

### metrics

Statistics capture: per-operation counters and latency.

| Option | Default |
|---|---|
| `active` | `false` |

Set `feature.metrics.active` to enable it, then override any of the options above.

### paging

Pagination signals for list operations.

| Option | Default |
|---|---|
| `active` | `false` |
| `afterVar` | `'after'` |
| `cursorParam` | `'cursor'` |
| `firstVar` | `'first'` |
| `limitParam` | `'limit'` |
| `pageParam` | `'page'` |
| `startPage` | `1` |

Set `feature.paging.active` to enable it, then override any of the options above.

### ratelimit

Client-side rate limiting via a token bucket.

| Option | Default |
|---|---|
| `active` | `false` |
| `burst` | `5` |
| `rate` | `5` |

Set `feature.ratelimit.active` to enable it, then override any of the options above.

`ratelimit` wraps the transport, so its position among the other
transport features decides what it sees. A feature activated later wraps one
activated earlier.

### retry

Automatic retry of transient failures with exponential backoff.

| Option | Default |
|---|---|
| `active` | `false` |
| `factor` | `2` |
| `maxDelay` | `2000` |
| `minDelay` | `50` |
| `retries` | `2` |
| `statuses` | `[408, 425, 429, 500, 502, 503, 504]` |

Set `feature.retry.active` to enable it, then override any of the options above.

`retry` wraps the transport, so its position among the other
transport features decides what it sees. A feature activated later wraps one
activated earlier.

### test

In-memory mock transport for testing without a live server.

| Option | Default |
|---|---|
| `active` | `false` |

Set `feature.test.active` to enable it, then override any of the options above.

### timeout

Per-request timeout with transport abort.

| Option | Default |
|---|---|
| `active` | `false` |
| `ms` | `30000` |

Set `feature.timeout.active` to enable it, then override any of the options above.

`timeout` wraps the transport, so its position among the other
transport features decides what it sees. A feature activated later wraps one
activated earlier.


## Open types

2 fields are carried as open values rather than typed structures.
This follows from the API definition, not from a gap in this SDK: the
definition describes them with untagged unions —
`oneOf`/`anyOf` branches with no `discriminator` — so it never states which
variant a given value is. Nothing can select a branch reliably, so the SDK
passes the value through unchanged rather than assert a shape the API does not
guarantee.

| Entity | Field | Variants | Nesting |
| --- | --- | --- | --- |
| `collection` | `additionalProperties` | 5 | 0 levels |
| `collection` | `fields` | 5 | 5 levels |

These values round-trip unchanged — read them, modify them, send them back. If
the API adds a `discriminator` to the definition, regenerating will type them.
Every other field is typed normally.

## Advanced

> The sections above cover everyday use. The material below explains the
> SDK's internals — useful when extending it with custom features, but not
> needed for normal use.

### The operation pipeline

Every entity operation follows a six-stage pipeline. Each stage fires a
feature hook before executing:

```
PrePoint → PreSpec → PreRequest → PreResponse → PreResult → PreDone
```

- **PrePoint**: Resolves which API endpoint to call based on the
  operation name and entity configuration.
- **PreSpec**: Builds the HTTP spec — URL, method, headers, body —
  from the resolved point and the caller's parameters.
- **PreRequest**: Sends the HTTP request. Features can intercept here
  to replace the transport (as TestFeature does with mocks).
- **PreResponse**: Parses the raw HTTP response.
- **PreResult**: Extracts the business data from the parsed response.
- **PreDone**: Final stage before returning to the caller. Entity
  state (match, data) is updated here.

If any stage errors, the pipeline short-circuits and the error surfaces
to the caller — see [Error handling](#error-handling) for how that looks
in this language.

### Features and hooks

Features are the extension mechanism. A feature is a PHP class
with hook methods named after pipeline stages (e.g. `PrePoint`,
`PreSpec`). Each method receives the context.

The SDK ships with built-in features:

- **DebugFeature**: Request/response capture ring buffer for debugging
- **IdempotencyFeature**: Idempotency keys for safe retries of mutating operations
- **MetricsFeature**: Statistics capture: per-operation counters and latency
- **PagingFeature**: Pagination signals for list operations
- **RatelimitFeature**: Client-side rate limiting via a token bucket
- **RetryFeature**: Automatic retry of transient failures with exponential backoff
- **TestFeature**: In-memory mock transport for testing without a live server
- **TimeoutFeature**: Per-request timeout with transport abort

Features are initialized in order. Hooks fire in the order features
were added, so later features can override earlier ones.

### Data as arrays

The PHP SDK uses plain PHP associative arrays throughout rather than typed
objects. This mirrors the dynamic nature of the API and keeps the
SDK flexible — no code generation is needed when the API schema
changes.

Use `Helpers::to_map()` to safely validate that a value is an array.

### Directory structure

```
php/
├── webflow_sdk.php          -- Main SDK class
├── config.php                     -- Configuration
├── schema.php                     -- Generated option + entity specs
├── features.php                   -- Feature factory
├── core/                          -- Core types and context
├── entity/                        -- Entity implementations
├── feature/                       -- Built-in features (Base, Test, Log)
├── utility/                       -- Utility functions and struct library
└── test/                          -- Test suites
```

The main class (`webflow_sdk.php`) exports the SDK class
and test helper. Import entity or utility modules directly only
when needed.

### Entity state

Entity instances are stateful. After a successful `list`, the entity
stores the returned data and match criteria internally.

```php
$webhook = $client->Webhook();
$webhook->list();

// $webhook->data_get() now returns the webhook data from the last list
// $webhook->match_get() returns the last match criteria
```

Call `make()` to create a fresh instance with the same configuration
but no stored state.

### Direct vs entity access

The entity interface handles URL construction, parameter placement,
and response parsing automatically. Use it for standard CRUD operations.

`direct()` gives full control over the HTTP request. Use it for
non-standard endpoints, bulk operations, or any path not modelled as
an entity. `prepare()` builds the request without sending it — useful
for debugging or custom transport.


## Full Reference

See [REFERENCE.md](REFERENCE.md) for complete API reference
documentation including all method signatures, entity field schemas,
and detailed usage examples.
