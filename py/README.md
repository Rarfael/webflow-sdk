# Webflow Python SDK



The Python SDK for the Webflow API — an entity-oriented client following Pythonic conventions.

The SDK exposes the API as capitalised, semantic **Entities** — for example `client.Analyze()` — each
carrying a small, uniform set of operations (`list`, `load`, `create`, `update`, `remove`) instead of raw URL
paths and query strings. You work with named resources and verbs, which
keeps the cognitive load low.

> Other languages, the CLI, and MCP server live alongside this one — see
> the [top-level README](../README.md).


## Install
This package is not yet published to PyPI. Install it from the GitHub
release tag (`py/vX.Y.Z`, see [Releases](https://github.com/voxgig-sdk/webflow-sdk/releases)) or
from a source checkout:

```bash
pip install -e .
```


## Tutorial: your first API call

This tutorial walks through creating a client, listing entities, and
loading a specific record.

### 1. Create a client

```python
import os
from webflow_sdk import WebflowSDK

client = WebflowSDK({
    "apikey": os.environ.get("WEBFLOW_APIKEY"),
})
```

### 2. List analyze records

`list()` returns a `list` of records (each a `dict`) and raises on
error — iterate it directly.

```python
try:
    analyzes = client.Analyze().list({"site_id": "example", "end_time": "example", "start_time": "example"})
    for analyze in analyzes:
        print(analyze)
except Exception as err:
    print(f"list failed: {err}")
```

### 3. Load a comment

Comment is nested under site, so provide the `site_id`.
`load()` returns the ENTITY — call data_get() for the record — and raises on error.

```python
try:
    comment = client.Comment().load({"site_id": "example_site_id", "id": "example_id"})
    print(comment)
except Exception as err:
    print(f"load failed: {err}")
```


## Error handling

Entity operations raise on failure, so wrap them in `try` / `except`:

```python
try:
    webhooks = client.Webhook().list()
    print(webhooks)
except Exception as err:
    print(f"list failed: {err}")
```

`direct()` does **not** raise — it returns the result envelope. Branch
on `ok`; on failure `status` holds the HTTP status (for error responses)
and `err` holds a transport error, so read both defensively:

```python
result = client.direct({
    "path": "/api/resource/{id}",
    "method": "GET",
    "params": {"id": "example_id"},
})

if not result["ok"]:
    print("request failed:", result.get("status"), result.get("err"))
```


## How-to guides

### Make a direct HTTP request

For endpoints not covered by entity methods:

```python
result = client.direct({
    "path": "/api/resource/{id}",
    "method": "GET",
    "params": {"id": "example"},
})

if result["ok"]:
    print(result["status"])  # 200
    print(result["data"])    # response body
else:
    # A non-2xx response carries status + data (the error body); a
    # transport-level failure carries err instead. Only one is present, so
    # read both with .get() rather than indexing a key that may be absent.
    print(result.get("status"), result.get("err"))
```

### Prepare a request without sending it

```python
# prepare() returns the fetch definition and raises on error.
fetchdef = client.prepare({
    "path": "/api/resource/{id}",
    "method": "DELETE",
    "params": {"id": "example"},
})

print(fetchdef["url"])
print(fetchdef["method"])
print(fetchdef["headers"])
```

### Use test mode

Create a mock client for unit testing — no server required:

```python
client = WebflowSDK.test()

# Entity ops return the ENTITY and raises on error;
# call data_get() for the record.
webhook = client.Webhook().list()
# webhook contains the mock response record
```

### Use a custom fetch function

Replace the HTTP transport with your own function:

```python
def mock_fetch(url, init):
    return {
        "status": 200,
        "statusText": "OK",
        "headers": {},
        "json": lambda: {"id": "mock01"},
    }, None

client = WebflowSDK({
    "base": "http://localhost:8080",
    "system": {
        "fetch": mock_fetch,
    },
})
```

### Run live tests

Create a `.env.local` file at the project root:

```
WEBFLOW_TEST_LIVE=TRUE
WEBFLOW_APIKEY=<your-key>
```

Then run:

```bash
cd py && pytest test/
```


## Reference

### WebflowSDK

```python
from webflow_sdk import WebflowSDK

client = WebflowSDK(options)
```

Creates a new SDK client.

| Option | Type | Description |
| --- | --- | --- |
| `apikey` | `str` | API key for authentication. |
| `base` | `str` | Base URL of the API server. |
| `prefix` | `str` | URL path prefix prepended to all requests. |
| `suffix` | `str` | URL path suffix appended to all requests. |
| `feature` | `dict` | Feature activation flags. |
| `extend` | `list` | Additional Feature instances to load. |
| `system` | `dict` | System overrides (e.g. custom `fetch` function). |

### test

```python
client = WebflowSDK.test(testopts, sdkopts)
```

Creates a test-mode client with mock transport. Both arguments may be `None`.

### WebflowSDK methods

| Method | Signature | Description |
| --- | --- | --- |
| `options_map` | `() -> dict` | Deep copy of current SDK options. |
| `get_utility` | `() -> Utility` | Copy of the SDK utility object. |
| `prepare` | `(fetchargs) -> dict` | Build an HTTP request definition without sending. Raises on error. |
| `direct` | `(fetchargs) -> dict` | Build and send an HTTP request. Returns a result dict (branch on `ok`). |
| `Analyze` | `(data) -> AnalyzeEntity` | Create an Analyze entity instance. |
| `Asset` | `(data) -> AssetEntity` | Create an Asset entity instance. |
| `AssetFolder` | `(data) -> AssetFolderEntity` | Create an AssetFolder entity instance. |
| `Collection` | `(data) -> CollectionEntity` | Create a Collection entity instance. |
| `Comment` | `(data) -> CommentEntity` | Create a Comment entity instance. |
| `Component` | `(data) -> ComponentEntity` | Create a Component entity instance. |
| `CustomCode` | `(data) -> CustomCodeEntity` | Create a CustomCode entity instance. |
| `CustomFont` | `(data) -> CustomFontEntity` | Create a CustomFont entity instance. |
| `Form` | `(data) -> FormEntity` | Create a Form entity instance. |
| `Inventory` | `(data) -> InventoryEntity` | Create an Inventory entity instance. |
| `Item` | `(data) -> ItemEntity` | Create an Item entity instance. |
| `Meta` | `(data) -> MetaEntity` | Create a Meta entity instance. |
| `Order` | `(data) -> OrderEntity` | Create an Order entity instance. |
| `Page` | `(data) -> PageEntity` | Create a Page entity instance. |
| `Product` | `(data) -> ProductEntity` | Create a Product entity instance. |
| `ProductsSkus` | `(data) -> ProductsSkusEntity` | Create a ProductsSkus entity instance. |
| `Setting` | `(data) -> SettingEntity` | Create a Setting entity instance. |
| `Site` | `(data) -> SiteEntity` | Create a Site entity instance. |
| `SiteActivity` | `(data) -> SiteActivityEntity` | Create a SiteActivity entity instance. |
| `Webhook` | `(data) -> WebhookEntity` | Create a Webhook entity instance. |
| `WorkspceAuditLog` | `(data) -> WorkspceAuditLogEntity` | Create a WorkspceAuditLog entity instance. |

### Entity interface

All entities share the same interface.

| Method | Signature | Description |
| --- | --- | --- |
| `load` | `(reqmatch, ctrl) -> any` | Load a single entity by match criteria. Raises on error. |
| `list` | `(reqmatch, ctrl) -> list` | List entities matching the criteria. Raises on error. |
| `create` | `(reqdata, ctrl) -> any` | Create a new entity. Raises on error. |
| `update` | `(reqdata, ctrl) -> any` | Update an existing entity. Raises on error. |
| `remove` | `(reqmatch, ctrl) -> any` | Remove an entity. Raises on error. |
| `data_get` | `() -> dict` | Get entity data. |
| `data_set` | `(data)` | Set entity data. |
| `match_get` | `() -> dict` | Get entity match criteria. |
| `match_set` | `(match)` | Set entity match criteria. |
| `make` | `() -> Entity` | Create a new instance with the same options. |
| `get_name` | `() -> str` | Return the entity name. |

### Result shape

Entity operations return the ENTITY (call data_get() for the record) (a `dict` for single-entity
ops, a `list` for `list`) and raise on error. Wrap calls in
`try`/`except` to handle failures.

The `direct()` escape hatch never raises — it returns a result `dict`
you branch on via `result["ok"]`:

| Key | Type | Description |
| --- | --- | --- |
| `ok` | `bool` | `True` if the HTTP status is 2xx. |
| `status` | `int` | HTTP status code. |
| `headers` | `dict` | Response headers. |
| `data` | `any` | Parsed JSON response body. |

On error, `ok` is `False` and `err` contains the error value.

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

Create an instance: `analyze = client.Analyze()`

#### Operations

| Method | Description |
| --- | --- |
| `list()` | List entities, optionally matching the given criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `attributeKey` | `str` | Identifier for the dimension value. |
| `averageSeconds` | `float` | Average time on page for this bucket, in seconds, in units of the request's `metricScope`. |
| `cmsContext` | `list` | CMS collection-list rendering context for the event. |
| `collectionId` | `str` | Identifier of the CMS collection this page belongs to. |
| `componentContext` | `list` | Component rendering context for the event. |
| `count` | `int` | Non-negative count for this dimension value, in units of the request's `metricScope`. |
| `eventId` | `str` | Opaque identifier of the event. |
| `itemSlug` | `str` | Slug of the CMS item this row represents. |
| `name` | `str` | Display label for the dimension value. |
| `pageId` | `str` | Identifier of the Webflow page. |
| `pageName` | `str` | Display name of the associated page. |
| `pageviewCount` | `int` | Pageviews recorded for this page during the requested window. |
| `sessionCount` | `int` | Sessions attributed to this page during the requested window. |
| `timeseries` | `list` | Daily pageview timeseries for this page over the requested window. |
| `timestamp` | `str` | Start of the daily bucket, in ISO 8601 / RFC 3339 format. |
| `title` | `str` | Display title for the page. |
| `userCount` | `int` | Unique users that visited this page during the requested window. |

#### Example: List

```python
analyzes = client.Analyze().list({"site_id": "example", "end_time": "example", "start_time": "example"})
```


### Asset

Create an instance: `asset = client.Asset()`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `list()` | List entities, optionally matching the given criteria. |
| `load(match)` | Load a single entity by match criteria. |
| `remove(match)` | Remove the matching entity. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `CacheControl` | `str` |  |
| `Policy` | `str` |  |
| `XAmzAlgorithm` | `str` |  |
| `XAmzCredential` | `str` |  |
| `XAmzDate` | `str` |  |
| `XAmzSignature` | `str` |  |
| `acl` | `str` |  |
| `altText` | `str` | The visual description of the asset |
| `bucket` | `str` |  |
| `contentType` | `str` | File format type |
| `contenttype` | `str` |  |
| `createdOn` | `str` | Date the asset metadata was created |
| `displayName` | `str` | Display name of the asset |
| `fileHash` | `str` | MD5 hash of the file |
| `fileName` | `str` | File name including file extension. |
| `folderId` | `str` | The ID of the folder the asset belongs to, or `null` if the asset is at the site root. |
| `hostedUrl` | `str` | Link to the asset |
| `id` | `str` | Unique identifier for this asset |
| `key` | `str` |  |
| `lastUpdated` | `str` | Date the asset metadata was last updated |
| `originalFileName` | `str` | Original file name at the time of upload |
| `parentFolder` | `str` | ID of the Asset folder (optional) |
| `siteId` | `str` | Unique identifier for the site that hosts this asset |
| `size` | `int` | size in bytes |
| `success_action_status` | `str` |  |
| `variants` | `list` | A list of [asset variants](https://help.webflow.com/hc/en-us/articles/33961378697107-Responsive-images) created by Webflow to serve your site responsively. |

#### Example: Load

```python
asset = client.Asset().load({"id": "asset_id"})
```

#### Example: List

```python
assets = client.Asset().list({"site_id": "example"})
```

#### Example: Create

```python
asset = client.Asset().create({
    "site_id": "example_site_id",  # str
    "altText": "example_altText",  # str
    "contentType": "example_contentType",  # str
    "createdOn": "example_createdOn",  # str
    "displayName": "example_displayName",  # str
    "fileHash": "example_fileHash",  # str
    "fileName": "example_fileName",  # str
    "hostedUrl": "example_hostedUrl",  # str
    "id": "example_id",  # str
    "lastUpdated": "example_lastUpdated",  # str
    "originalFileName": "example_originalFileName",  # str
    "siteId": "example_siteId",  # str
    "size": 1,  # int
    "variants": [],  # list
})
```


### AssetFolder

Create an instance: `asset_folder = client.AssetFolder()`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `list()` | List entities, optionally matching the given criteria. |
| `load(match)` | Load a single entity by match criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `assets` | `list` | Array of Asset instances in the folder |
| `createdOn` | `str` | Date that the Asset Folder was created on |
| `displayName` | `str` | User visible name for the Asset Folder |
| `id` | `str` | Unique identifier for the Asset Folder |
| `lastUpdated` | `str` | Date that the Asset Folder was last updated on |
| `parentFolder` | `str` | Pointer to parent Asset Folder (or null if root) |
| `siteId` | `str` | The unique ID of the site the Asset Folder belongs to |

#### Example: Load

```python
asset_folder = client.AssetFolder().load({"id": "asset_folder_id"})
```

#### Example: List

```python
asset_folders = client.AssetFolder().list({"site_id": "example"})
```

#### Example: Create

```python
asset_folder = client.AssetFolder().create({
    "site_id": "example_site_id",  # str
})
```


### Collection

Create an instance: `collection = client.Collection()`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `list()` | List entities, optionally matching the given criteria. |
| `load(match)` | Load a single entity by match criteria. |
| `remove(match)` | Remove the matching entity. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `additionalProperties` | `Any` |  |
| `createdOn` | `str` | The date the collection was created |
| `displayName` | `str` | Name given to the Collection |
| `fieldGroups` | `list` | The list of field groups in the Collection |
| `fields` | `list` | The list of fields in the Collection |
| `helpText` | `str` | Additional text to help anyone filling out this field |
| `id` | `str` | Unique identifier for a Collection |
| `isRequired` | `bool` | Define whether a field is required in a collection |
| `lastUpdated` | `str` | The date the collection was last updated |
| `singularName` | `str` | The name of one Item in Collection (e.g. |
| `slug` | `str` | Slug of Collection in Site URL structure |

#### Example: Load

```python
collection = client.Collection().load({"id": "collection_id"})
```

#### Example: List

```python
collections = client.Collection().list({"site_id": "example"})
```

#### Example: Create

```python
collection = client.Collection().create({
    "site_id": "example_site_id",  # str
    "displayName": "example_displayName",  # str
    "fields": [],  # list
    "id": "example_id",  # str
    "singularName": "example_singularName",  # str
})
```


### Comment

Create an instance: `comment = client.Comment()`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `list()` | List entities, optionally matching the given criteria. |
| `load(match)` | Load a single entity by match criteria. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `author` | `dict` |  |
| `breakpoint` | `str` | The breakpoint the comment was left on |
| `content` | `str` | The content of the comment reply |
| `createdOn` | `str` | The date the item was created |
| `id` | `str` | Unique identifier for the comment thread |
| `isResolved` | `bool` | Boolean determining if the comment thread is resolved |
| `itemId` | `str` | The item unique identifier |
| `lastUpdated` | `str` | The date the item was last updated |
| `localeId` | `str` | The locale unique identifier |
| `mentionedUsers` | `list` | List of mentioned users. |
| `pageId` | `str` | The page unique identifier |
| `resolved` | `bool` | Set to `true` to resolve the thread, or `false` to unresolve it |
| `siteId` | `str` | The site unique identifier |
| `url` | `str` | The URL of the page the comment was left on |

#### Example: Load

```python
comment = client.Comment().load({"id": "comment_id", "site_id": "site_id"})
```

#### Example: List

```python
comments = client.Comment().list({"site_id": "example"})
```

#### Example: Create

```python
comment = client.Comment().create({
    "id": "example_id",  # str
    "site_id": "example_site_id",  # str
    "author": {},  # dict
    "breakpoint": "example_breakpoint",  # str
    "content": "example_content",  # str
    "createdOn": "example_createdOn",  # str
    "isResolved": True,  # bool
    "itemId": "example_itemId",  # str
    "lastUpdated": "example_lastUpdated",  # str
    "localeId": "example_localeId",  # str
    "mentionedUsers": [],  # list
    "pageId": "example_pageId",  # str
    "resolved": True,  # bool
    "siteId": "example_siteId",  # str
    "url": "example_url",  # str
})
```


### Component

Create an instance: `component = client.Component()`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `list()` | List entities, optionally matching the given criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `description` | `str` | Component Description |
| `group` | `str` | The group that the component belongs to |
| `id` | `str` | Unique identifier for the Component |
| `name` | `str` | Component Name |
| `readonly` | `bool` | Indicates whether the component is read-only. |

#### Example: List

```python
components = client.Component().list({"site_id": "example"})
```

#### Example: Create

```python
component = client.Component().create({
    "id": "example_id",  # str
    "site_id": "example_site_id",  # str
})
```


### CustomCode

Create an instance: `custom_code = client.CustomCode()`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `list()` | List entities, optionally matching the given criteria. |
| `remove(match)` | Remove the matching entity. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `attributes` | `dict` | Developer-specified key/value pairs to be applied as attributes to the script |
| `canCopy` | `bool` | Define whether the script can be copied on site duplication and transfer |
| `createdOn` | `str` | Date when the Site's scripts were created |
| `displayName` | `str` | User-facing name for the script. |
| `hostedLocation` | `str` | URI for an externally hosted script location |
| `id` | `str` | ID of the registered custom code script |
| `integrityHash` | `str` | Sub-Resource Integrity Hash |
| `lastUpdated` | `str` | Date when the Site's scripts were last updated |
| `location` | `str` | Location of the script, either in the header or footer of the published site |
| `scripts` | `list` | A list of scripts applied to a Site or a Page |
| `sourceCode` | `str` | The code to be added to the site (to be hosted by Webflow). |
| `version` | `str` | A Semantic Version (SemVer) string, denoting the version of the script |

#### Example: List

```python
custom_codes = client.CustomCode().list({"page_id": "example"})
```

#### Example: Create

```python
custom_code = client.CustomCode().create({
    "site_id": "example_site_id",  # str
    "displayName": "example_displayName",  # str
    "hostedLocation": "example_hostedLocation",  # str
    "id": "example_id",  # str
    "integrityHash": "example_integrityHash",  # str
    "location": "example_location",  # str
    "sourceCode": "example_sourceCode",  # str
    "version": "example_version",  # str
})
```


### CustomFont

Create an instance: `custom_font = client.CustomFont()`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `list()` | List entities, optionally matching the given criteria. |
| `load(match)` | Load a single entity by match criteria. |
| `remove(match)` | Remove the matching entity. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `axes` | `list` | Variable font axes. |
| `fileHash` | `str` | Lowercase hex MD5 hash of the font binary (exactly 32 characters) |
| `fileName` | `str` | The file name supplied at upload time |
| `fontDisplay` | `str` | The CSS font-display value |
| `fontFamily` | `str` | The CSS font-family name. |
| `format` | `str` | The font file format, derived from the file extension. |
| `hostedUrl` | `str` | CDN URL for the font binary |
| `id` | `str` | Unique identifier for the custom font |
| `italic` | `bool` | Whether the font is italic |
| `weight` | `int` | The CSS font-weight value (1–1000) |

#### Example: Load

```python
custom_font = client.CustomFont().load({"id": "custom_font_id", "site_id": "site_id"})
```

#### Example: List

```python
custom_fonts = client.CustomFont().list({"site_id": "example"})
```

#### Example: Create

```python
custom_font = client.CustomFont().create({
    "site_id": "example_site_id",  # str
    "axes": [],  # list
    "fileHash": "example_fileHash",  # str
    "fileName": "example_fileName",  # str
    "fontDisplay": "example_fontDisplay",  # str
    "fontFamily": "example_fontFamily",  # str
    "format": "example_format",  # str
    "hostedUrl": "example_hostedUrl",  # str
    "id": "example_id",  # str
    "italic": True,  # bool
    "weight": 1,  # int
})
```


### Form

Create an instance: `form = client.Form()`

#### Operations

| Method | Description |
| --- | --- |
| `list()` | List entities, optionally matching the given criteria. |
| `load(match)` | Load a single entity by match criteria. |
| `remove(match)` | Remove the matching entity. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `createdOn` | `str` | Date that the Form was created on |
| `dateSubmitted` | `str` | Date that the Form was submitted on |
| `displayName` | `str` | The Form name displayed on the site |
| `fields` | `dict` | A collection of form field objects |
| `formElementId` | `str` | The unique ID of the Form element |
| `formId` | `str` |  |
| `formResponse` | `dict` | The data submitted in the Form |
| `formSubmissionData` | `dict` | An existing **hidden field** defined on the form schema, and the corresponding value to set |
| `id` | `str` | The unique ID for the Form |
| `lastUpdated` | `str` | Date that the Form was last updated on |
| `localeId` | `str` | The ID of the locale the form was submitted from. |
| `pageId` | `str` | The unique ID for the Page on which the Form is placed |
| `pageName` | `str` | The user-visible name of the Page where the Form is placed |
| `responseSettings` | `dict` | Settings for form responses |
| `siteDomainId` | `str` | The unique ID corresponding to the site's Domain name |
| `siteId` | `str` | The unique ID of the Site the Form belongs to |
| `workspaceId` | `str` | The unique ID of the Workspace the Site belongs to |

#### Example: Load

```python
form = client.Form().load({"form_submission_id": "form_submission_id"})
```

#### Example: List

```python
forms = client.Form().list({"site_id": "example"})
```


### Inventory

Create an instance: `inventory = client.Inventory()`

#### Operations

| Method | Description |
| --- | --- |
| `load(match)` | Load a single entity by match criteria. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `id` | `str` | Unique identifier for a SKU item |
| `inventoryType` | `str` | infinite or finite |
| `quantity` | `float` | Total quantity of items remaining in inventory (if inventoryType is finite) |
| `updateQuantity` | `float` | Adds this quantity to currently store quantity. |

#### Example: Load

```python
inventory = client.Inventory().load({"collection_id": "collection_id", "item_id": "item_id"})
```


### Item

Create an instance: `item = client.Item()`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `list()` | List entities, optionally matching the given criteria. |
| `load(match)` | Load a single entity by match criteria. |
| `remove(match)` | Remove the matching entity. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `cmsLocaleId` | `str` | Identifier for the locale of the CMS item |
| `createdOn` | `str` | The date the item was created |
| `fieldData` | `dict` |  |
| `id` | `str` | Unique identifier for the Item |
| `isArchived` | `bool` | Boolean determining if the Item is set to archived |
| `isDraft` | `bool` | Sets the item's draft state. |
| `items` | `list` |  |
| `lastPublished` | `str` | The date the item was last published |
| `lastUpdated` | `str` | The date the item was last updated |
| `name` | `str` | Name of the Item |
| `slug` | `str` | URL structure of the Item in your site. |

#### Example: Load

```python
item = client.Item().load({"id": "item_id", "collection_id": "collection_id"})
```

#### Example: List

```python
items = client.Item().list({"collection_id": "example"})
```

#### Example: Create

```python
item = client.Item().create({
    "collection_id": "example_collection_id",  # str
    "name": "example_name",  # str
    "slug": "example_slug",  # str
})
```


### Meta

Create an instance: `meta = client.Meta()`

#### Operations

| Method | Description |
| --- | --- |
| `load(match)` | Load a single entity by match criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `application` | `dict` |  |
| `authorization` | `dict` | The Authorization object |
| `email` | `str` | The user's email address |
| `firstName` | `str` | The user's first name |
| `id` | `str` | The unique ID of the user |
| `lastName` | `str` | The user's last name |

#### Example: Load

```python
meta = client.Meta().load({"id": "meta_id"})
```


### Order

Create an instance: `order = client.Order()`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `list()` | List entities, optionally matching the given criteria. |
| `load(match)` | Load a single entity by match criteria. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `acceptedOn` | `str` | The ISO8601 timestamp that an Order was placed. |
| `allAddresses` | `list` | All addresses provided by the customer during the ordering flow. |
| `applicationFee` | `Any` | The application fee assessed by the platform |
| `billingAddress` | `Any` | The billing address |
| `comment` | `str` | A comment string for this Order, which is editable by API user (not used by Webflow). |
| `customData` | `list` | An array of additional inputs for custom order data gathering. |
| `customerInfo` | `Any` | An object with the keys `fullName` and `email`. |
| `customerPaid` | `Any` | The total paid by the customer |
| `disputeLastStatus` | `str` | If an order was disputed by the customer, then this key will be set with the [dispute's status](https://stripe.com/docs/api#dispute_object-status). |
| `disputeUpdatedOn` | `str` | If an Order has been disputed by the customer, this key will be set to the ISO8601 timestamp of the last update received. |
| `disputedOn` | `str` | When an Order is marked as 'disputed', this field represents the timestamp of the fulfillment in ISO8601 format. |
| `downloadFiles` | `list` | An array of downloadable file objects. |
| `fulfilledOn` | `str` | When an Order is marked as 'fulfilled', this field represents the timestamp of the fulfillment in ISO8601 format. |
| `hasDownloads` | `bool` | A boolean indicating whether the order contains one or more purchased items that are downloadable. |
| `id` | `str` |  |
| `isCustomerDeleted` | `bool` | A boolean indicating whether the customer has been deleted from the site. |
| `isShippingRequired` | `bool` | A boolean indicating whether the order contains one or more purchased items that require shipping. |
| `metadata` | `dict` |  |
| `netAmount` | `Any` | The net amount after application fees |
| `orderComment` | `str` | A comment that the customer left when making their Order |
| `orderId` | `str` | The order ID. |
| `paymentProcessor` | `str` | A string indicating the payment processor used for this order. |
| `paypalDetails` | `dict` |  |
| `purchasedItems` | `list` | An array of all things that the Customer purchased. |
| `purchasedItemsCount` | `float` | The sum of all 'count' fields in 'purchasedItems'. |
| `refundedOn` | `str` | When an Order is marked as 'refunded', this field represents the timestamp of the fulfillment in ISO8601 format. |
| `shippingAddress` | `Any` | The shipping address |
| `shippingProvider` | `str` | A string editable by the API user to note the shipping provider used (not used by Webflow). |
| `shippingTracking` | `str` | A string editable by the API user to note the shipping tracking number for the order (not used by Webflow). |
| `shippingTrackingURL` | `str` | URL to track order shipment |
| `status` | `str` | The status of the Order |
| `stripeCard` | `Any` | Details on the card used to fulfill this order, if this order was finalized with Stripe. |
| `stripeDetails` | `Any` | An object with various Stripe IDs, useful for linking into the stripe dashboard. |
| `totals` | `Any` | An object describing various pricing totals |

#### Example: Load

```python
order = client.Order().load({"id": "order_id", "site_id": "site_id"})
```

#### Example: List

```python
orders = client.Order().list({"site_id": "example"})
```

#### Example: Create

```python
order = client.Order().create({
    "id": "example_id",  # str
    "site_id": "example_site_id",  # str
})
```


### Page

Create an instance: `page = client.Page()`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `list()` | List entities, optionally matching the given criteria. |
| `load(match)` | Load a single entity by match criteria. |
| `remove(match)` | Remove the matching entity. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `archived` | `bool` | Whether the Page has been archived |
| `branchId` | `str` | If the Page is a Branch of another Page, this is the ID of the Branch |
| `canBranch` | `bool` | Indicates whether the Page supports [Page Branching](https://university.webflow.com/lesson/page-branching). |
| `collectionId` | `str` | Unique identifier for a linked Collection, value will be null if the Page is not part of a Collection. |
| `createdOn` | `str` | The date the Page was created |
| `draft` | `bool` | Whether the Page is a draft |
| `id` | `str` | Unique identifier for the Page |
| `isBranch` | `bool` | Indicates whether the Page is a Branch of another Page [Page Branching](https://university.webflow.com/lesson/page-branching) |
| `lastUpdated` | `str` | The date the Page was most recently updated |
| `localeId` | `str` | Unique ID of the page locale |
| `openGraph` | `dict` | Open Graph fields for the Page |
| `parentId` | `str` | Identifier of the parent folder |
| `publishedPath` | `str` | Relative path of the published page URL |
| `seo` | `dict` | SEO-related fields for the Page |
| `siteId` | `str` | Unique identifier for the Site |
| `slug` | `str` | slug of the Page (derived from title) |
| `title` | `str` | Title of the Page |

#### Example: Load

```python
page = client.Page().load({"id": "page_id"})
```

#### Example: List

```python
pages = client.Page().list({"site_id": "example"})
```

#### Example: Create

```python
page = client.Page().create({
    "id": "example_id",  # str
    "locale_id": "example_locale_id",  # str
})
```


### Product

Create an instance: `product = client.Product()`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `list()` | List entities, optionally matching the given criteria. |
| `load(match)` | Load a single entity by match criteria. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `category` | `list` | The category your product belongs to. |
| `defaultsku` | `str` | The default SKU associated with this product. |
| `description` | `str` | A description of your product |
| `ecproducttype` | `str` | <a href="https://university.webflow.com/lesson/add-and-manage-products-and-categories?topics=ecommerce#how-to-understand-product-types">Product types.</a> Enums reflect the following values in order: Physical, Digital, Service, Advanced" |
| `id` | `str` |  |
| `name` | `str` | Name of the Product |
| `product` | `dict` | The Product object |
| `publishStatus` | `str` | Indicate whether your Product should be set as "staging" or "live" |
| `shippable` | `bool` | Boolean determining if the Product is shippable |
| `sku` | `dict` | The SKU object |
| `skuproperties` | `list` | Variant types to include in SKUs |
| `skus` | `list` | A list of SKU Objects |
| `slug` | `str` | URL structure of the Product in your site. |
| `taxcategory` | `str` | Product tax class |

#### Example: Load

```python
product = client.Product().load({"id": "product_id", "site_id": "site_id"})
```

#### Example: List

```python
products = client.Product().list({"site_id": "example"})
```

#### Example: Create

```python
product = client.Product().create({
    "site_id": "example_site_id",  # str
    "sku": {},  # dict
})
```


### ProductsSkus

Create an instance: `products__skus = client.ProductsSkus()`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `compareatprice` | `dict` | comparison price of SKU |
| `ecskubillingmethod` | `str` | [Billing method](https://help.webflow.com/hc/en-us/articles/33961432087955-Add-and-manage-products-and-categories#billing-methods)for the SKU |
| `ecskusubscriptionplan` | `dict` | [Subscription plan](https://help.webflow.com/hc/en-us/articles/33961432087955-Add-and-manage-products-and-categories#subscription) for the SKU |
| `id` | `str` |  |
| `mainimage` | `str` | The URL for the main image of the SKU |
| `name` | `str` | Name of the Product |
| `price` | `dict` | price of SKU |
| `publishStatus` | `str` | Indicate whether your Product should be set as "staging" or "live" |
| `sku` | `str` | A unique identifier for the SKU |
| `skuproperties` | `list` | The properties of the SKU |
| `skus` | `list` | An array of the SKU data your are adding |
| `skuvalues` | `dict` | A mapping between SKU properties and their values, represented as key-value pairs. |
| `slug` | `str` | URL structure of the Product in your site. |

#### Example: Create

```python
products__skus = client.ProductsSkus().create({
    "product_id": "example_product_id",  # str
    "site_id": "example_site_id",  # str
    "name": "example_name",  # str
    "price": {},  # dict
    "skus": [],  # list
    "slug": "example_slug",  # str
})
```


### Setting

Create an instance: `setting = client.Setting()`

#### Operations

| Method | Description |
| --- | --- |
| `load(match)` | Load a single entity by match criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `createdOn` | `str` | Date that the Site was created on |
| `defaultCurrency` | `str` | The three-letter ISO currency code for the Site |
| `siteId` | `str` | The identifier of the Site |

#### Example: Load

```python
setting = client.Setting().load({"site_id": "site_id"})
```


### Site

Create an instance: `site = client.Site()`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `list()` | List entities, optionally matching the given criteria. |
| `load(match)` | Load a single entity by match criteria. |
| `remove(match)` | Remove the matching entity. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `createdOn` | `str` | Date the Site was created |
| `customDomains` | `list` |  |
| `dataCollectionEnabled` | `bool` | Indicates if data collection is enabled for the site. |
| `dataCollectionType` | `str` | The type of data collection enabled for the site. |
| `displayName` | `str` | Name given to Site |
| `fromUrl` | `str` | The source URL path that will be redirected. |
| `id` | `str` | Unique identifier for the Site |
| `lastPublished` | `str` | Date the Site was last published |
| `lastUpdated` | `str` | Date the Site was last updated |
| `locales` | `dict` |  |
| `name` | `str` | The name of the site |
| `parentFolderId` | `str` | The ID of the parent folder the Site exists in |
| `previewUrl` | `str` | URL of a generated image for the given Site |
| `shortName` | `str` | Slugified version of name |
| `templateName` | `str` | The workspace or marketplace template to use |
| `timeZone` | `str` | Site timezone set under Site Settings |
| `toUrl` | `str` | The target URL path where the user or client will be redirected. |
| `workspaceId` | `str` | Unique identifier for the Workspace |

#### Example: Load

```python
site = client.Site().load({"id": "site_id"})
```

#### Example: List

```python
sites = client.Site().list()
```

#### Example: Create

```python
site = client.Site().create({
    "workspace_id": "example_workspace_id",  # str
    "id": "example_id",  # str
    "name": "example_name",  # str
})
```


### SiteActivity

Create an instance: `site_activity = client.SiteActivity()`

#### Operations

| Method | Description |
| --- | --- |
| `list()` | List entities, optionally matching the given criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `id` | `str` |  |

#### Example: List

```python
site_activitys = client.SiteActivity().list({"id": "example"})
```


### Webhook

Create an instance: `webhook = client.Webhook()`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `list()` | List entities, optionally matching the given criteria. |
| `load(match)` | Load a single entity by match criteria. |
| `remove(match)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `createdOn` | `str` | Date the Webhook registration was created |
| `filter` | `dict` | Only supported for the `form_submission` trigger type. |
| `id` | `str` | Unique identifier for the Webhook registration |
| `lastTriggered` | `str` | Date the Webhook instance was last triggered |
| `name` | `str` | The name of the form you'd like to recieve notifications for. |
| `siteId` | `str` | Unique identifier for the Site the Webhook is registered in |
| `triggerType` | `str` | The type of event that triggered the request. |
| `url` | `str` | URL to send the Webhook payload to |
| `workspaceId` | `str` | Unique identifier for the Workspace the Webhook is registered in |

#### Example: Load

```python
webhook = client.Webhook().load({"id": "webhook_id"})
```

#### Example: List

```python
webhooks = client.Webhook().list({"site_id": "example"})
```

#### Example: Create

```python
webhook = client.Webhook().create({
    "site_id": "example_site_id",  # str
})
```


### WorkspceAuditLog

Create an instance: `workspce_audit_log = client.WorkspceAuditLog()`

#### Operations

| Method | Description |
| --- | --- |
| `list()` | List entities, optionally matching the given criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `actor` | `dict` |  |
| `timestamp` | `str` |  |
| `workspace` | `dict` |  |

#### Example: List

```python
workspce_audit_logs = client.WorkspceAuditLog().list({"workspace_id_or_slug": "example"})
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

Features are the extension mechanism. A feature is a Python class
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

### Data as dicts

The Python SDK uses plain dicts throughout rather than typed
objects. This mirrors the dynamic nature of the API and keeps the
SDK flexible — no code generation is needed when the API schema
changes.

Use `helpers.to_map()` to safely validate that a value is a dict.

### Module structure

```
py/
├── webflow_sdk.py         -- Main SDK module
├── config.py                    -- Configuration
├── schema.py                    -- Generated option + entity specs
├── features.py                  -- Feature factory
├── core/                        -- Core types and context
├── entity/                      -- Entity implementations
├── feature/                     -- Built-in features (Base, Test, Log)
├── utility/                     -- Utility functions and struct library
└── test/                        -- Test suites
```

The main module (`webflow_sdk`) exports the SDK class.
Import entity or utility modules directly only when needed.

### Entity state

Entity instances are stateful. After a successful `list`, the entity
stores the returned data and match criteria internally.

```python
webhook = client.Webhook()
webhook.list()

# webhook.data_get() now returns the webhook data from the last list
# webhook.match_get() returns the last match criteria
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
