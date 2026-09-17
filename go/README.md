# Webflow Golang SDK



The Golang SDK for the Webflow API — an entity-oriented client using standard Go conventions. No generics required; data flows as `map[string]any`.

It exposes the API as capitalised, semantic **Entities** — e.g. `client.Analyze(nil)` — each with the same small set of operations (`List`, `Load`, `Create`, `Update`, `Remove`) instead of raw URL paths and query strings. You call meaning, not endpoints, which keeps the cognitive load low.

> Also generated from this model: `go-cli`, `go-mcp`, `js`, `lua`, `php`, `py`, `ts` — see
> the [top-level README](../README.md).


## Install
```bash
go get github.com/voxgig-sdk/webflow-sdk/go@latest
```

The Go module proxy resolves the version from the `go/vX.Y.Z` GitHub
release tag — see [Releases](https://github.com/voxgig-sdk/webflow-sdk/releases) for the available versions.

To vendor from a local checkout instead, clone this repo alongside your
project and add a `replace` directive pointing at the checked-out
`go/` directory:

```bash
go mod edit -replace github.com/voxgig-sdk/webflow-sdk/go=../webflow-sdk/go
```


## Tutorial: your first API call

This tutorial walks through creating a client, listing entities, and
loading a specific record.

### Quickstart

A complete program: create a client, then call the entity operations.
Each operation returns `(value, error)` — the value is the data itself
(there is no `{ok, data}` wrapper), so check `err` and use the value
directly.

```go
package main

import (
    "fmt"
    "os"
    sdk "github.com/voxgig-sdk/webflow-sdk/go"
)

func main() {
    client := sdk.NewWebflowSDK(map[string]any{
        "apikey": os.Getenv("WEBFLOW_APIKEY"),
    })

    // List analyze records — the value is the array of records itself.
    analyzes, err := client.Analyze(nil).List(nil, nil)
    if err != nil {
        panic(err)
    }
    for _, item := range analyzes.([]any) {
        fmt.Println(item)
    }
}
```


## Error handling

Every entity operation returns `(value, error)`. Check `err` before
using the value — there is no exception to catch:

```go
webhooks, err := client.Webhook(nil).List(nil, nil)
if err != nil {
    // handle err
    return
}
_ = webhooks
```

`Direct` follows the same `(value, error)` convention:

```go
result, err := client.Direct(map[string]any{
    "path":   "/api/resource/{id}",
    "method": "GET",
    "params": map[string]any{"id": "example_id"},
})
if err != nil {
    // handle err
}
_ = result
```


## How-to guides

### Make a direct HTTP request

For endpoints not covered by entity methods:

```go
result, err := client.Direct(map[string]any{
    "path":   "/api/resource/{id}",
    "method": "GET",
    "params": map[string]any{"id": "example"},
})
if err != nil {
    panic(err)
}

if result["ok"] == true {
    fmt.Println(result["status"]) // 200
    fmt.Println(result["data"])   // response body
}
```

### Prepare a request without sending it

```go
fetchdef, err := client.Prepare(map[string]any{
    "path":   "/api/resource/{id}",
    "method": "DELETE",
    "params": map[string]any{"id": "example"},
})
if err != nil {
    panic(err)
}

fmt.Println(fetchdef["url"])
fmt.Println(fetchdef["method"])
fmt.Println(fetchdef["headers"])
```

### Use test mode

Create a mock client for unit testing — no server required:

```go
client := sdk.Test()

webhook, err := client.Webhook(nil).List(
    nil, nil,
)
if err != nil {
    panic(err)
}
fmt.Println(webhook) // the returned mock data
```

### Use a custom fetch function

Replace the HTTP transport with your own function:

```go
mockFetch := func(url string, init map[string]any) (map[string]any, error) {
    return map[string]any{
        "status":     200,
        "statusText": "OK",
        "headers":    map[string]any{},
        "json": (func() any)(func() any {
            return map[string]any{"id": "mock01"}
        }),
    }, nil
}

client := sdk.NewWebflowSDK(map[string]any{
    "base": "http://localhost:8080",
    "system": map[string]any{
        "fetch": (func(string, map[string]any) (map[string]any, error))(mockFetch),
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
cd go && go test ./test/...
```


## Reference

### NewWebflowSDK

```go
func NewWebflowSDK(options map[string]any) *WebflowSDK
```

Creates a new SDK client.

| Option | Type | Description |
| --- | --- | --- |
| `"apikey"` | `string` | API key for authentication. |
| `"base"` | `string` | Base URL of the API server. |
| `"prefix"` | `string` | URL path prefix prepended to all requests. |
| `"suffix"` | `string` | URL path suffix appended to all requests. |
| `"feature"` | `map[string]any` | Feature activation flags. |
| `"extend"` | `[]any` | Additional Feature instances to load. |
| `"system"` | `map[string]any` | System overrides (e.g. custom `"fetch"` function). |

### TestSDK

```go
func TestSDK(testopts map[string]any, sdkopts map[string]any) *WebflowSDK
```

Creates a test-mode client with mock transport. Both arguments may be `nil`.

### WebflowSDK methods

| Method | Signature | Description |
| --- | --- | --- |
| `OptionsMap` | `() map[string]any` | Deep copy of current SDK options. |
| `GetUtility` | `() *Utility` | Copy of the SDK utility object. |
| `Prepare` | `(fetchargs map[string]any) (map[string]any, error)` | Build an HTTP request definition without sending. |
| `Direct` | `(fetchargs map[string]any) (map[string]any, error)` | Build and send an HTTP request. |
| `Analyze` | `(data map[string]any) WebflowEntity` | Create an Analyze entity instance. |
| `Asset` | `(data map[string]any) WebflowEntity` | Create an Asset entity instance. |
| `AssetFolder` | `(data map[string]any) WebflowEntity` | Create an AssetFolder entity instance. |
| `Collection` | `(data map[string]any) WebflowEntity` | Create a Collection entity instance. |
| `Comment` | `(data map[string]any) WebflowEntity` | Create a Comment entity instance. |
| `Component` | `(data map[string]any) WebflowEntity` | Create a Component entity instance. |
| `CustomCode` | `(data map[string]any) WebflowEntity` | Create a CustomCode entity instance. |
| `CustomFont` | `(data map[string]any) WebflowEntity` | Create a CustomFont entity instance. |
| `Form` | `(data map[string]any) WebflowEntity` | Create a Form entity instance. |
| `Inventory` | `(data map[string]any) WebflowEntity` | Create an Inventory entity instance. |
| `Item` | `(data map[string]any) WebflowEntity` | Create an Item entity instance. |
| `Meta` | `(data map[string]any) WebflowEntity` | Create a Meta entity instance. |
| `Order` | `(data map[string]any) WebflowEntity` | Create an Order entity instance. |
| `Page` | `(data map[string]any) WebflowEntity` | Create a Page entity instance. |
| `Product` | `(data map[string]any) WebflowEntity` | Create a Product entity instance. |
| `ProductsSkus` | `(data map[string]any) WebflowEntity` | Create a ProductsSkus entity instance. |
| `Setting` | `(data map[string]any) WebflowEntity` | Create a Setting entity instance. |
| `Site` | `(data map[string]any) WebflowEntity` | Create a Site entity instance. |
| `SiteActivity` | `(data map[string]any) WebflowEntity` | Create a SiteActivity entity instance. |
| `Webhook` | `(data map[string]any) WebflowEntity` | Create a Webhook entity instance. |
| `WorkspceAuditLog` | `(data map[string]any) WebflowEntity` | Create a WorkspceAuditLog entity instance. |

### Entity interface (WebflowEntity)

All entities implement the `WebflowEntity` interface.

| Method | Signature | Description |
| --- | --- | --- |
| `Load` | `(reqmatch, ctrl map[string]any) (any, error)` | Load a single entity by match criteria. |
| `List` | `(reqmatch, ctrl map[string]any) (any, error)` | List entities matching the criteria. |
| `Create` | `(reqdata, ctrl map[string]any) (any, error)` | Create a new entity. |
| `Update` | `(reqdata, ctrl map[string]any) (any, error)` | Update an existing entity. |
| `Remove` | `(reqmatch, ctrl map[string]any) (any, error)` | Remove an entity. |
| `Data` | `(args ...any) any` | Get or set entity data. |
| `Match` | `(args ...any) any` | Get or set entity match criteria. |
| `Make` | `() Entity` | Create a new instance with the same options. |
| `GetName` | `() string` | Return the entity name. |

### Result shape

Entity operations return `(value, error)`. The `value` is the
operation's data **directly** — there is no wrapper:

| Operation | `value` |
| --- | --- |
| `Load` / `Create` / `Update` / `Remove` | the entity record (`map[string]any`) |
| `List` | a `[]any` of entity records |

Check `err` first, then use the value directly (or the typed
`...Typed` variants, which return the entity's model struct and a typed
slice):

    analyze, err := client.Analyze(nil).List(map[string]any{/* fields */}, nil)
    if err != nil { /* handle */ }
    // analyze is the returned record

Only `Direct()` returns a response envelope — a `map[string]any` with
`"ok"`, `"status"`, `"headers"`, and `"data"` keys.

### Entities

#### Analyze

| Field | Description |
| --- | --- |
| `"attributeKey"` | Identifier for the dimension value. |
| `"averageSeconds"` | Average time on page for this bucket, in seconds, in units of the request's `metricScope`. |
| `"cmsContext"` | CMS collection-list rendering context for the event. |
| `"collectionId"` | Identifier of the CMS collection this page belongs to. |
| `"componentContext"` | Component rendering context for the event. |
| `"count"` | Non-negative count for this dimension value, in units of the request's `metricScope`. |
| `"eventId"` | Opaque identifier of the event. |
| `"itemSlug"` | Slug of the CMS item this row represents. |
| `"name"` | Display label for the dimension value. |
| `"pageId"` | Identifier of the Webflow page. |
| `"pageName"` | Display name of the associated page. |
| `"pageviewCount"` | Pageviews recorded for this page during the requested window. |
| `"sessionCount"` | Sessions attributed to this page during the requested window. |
| `"timeseries"` | Daily pageview timeseries for this page over the requested window. |
| `"timestamp"` | Start of the daily bucket, in ISO 8601 / RFC 3339 format. |
| `"title"` | Display title for the page. |
| `"userCount"` | Unique users that visited this page during the requested window. |

Operations: List.

API path: `/sites/{site_id}/analyze/reports/top_dimensions`

#### Asset

| Field | Description |
| --- | --- |
| `"CacheControl"` |  |
| `"Policy"` |  |
| `"XAmzAlgorithm"` |  |
| `"XAmzCredential"` |  |
| `"XAmzDate"` |  |
| `"XAmzSignature"` |  |
| `"acl"` |  |
| `"altText"` | The visual description of the asset |
| `"bucket"` |  |
| `"contentType"` | File format type |
| `"contenttype"` |  |
| `"createdOn"` | Date the asset metadata was created |
| `"displayName"` | Display name of the asset |
| `"fileHash"` | MD5 hash of the file |
| `"fileName"` | File name including file extension. |
| `"folderId"` | The ID of the folder the asset belongs to, or `null` if the asset is at the site root. |
| `"hostedUrl"` | Link to the asset |
| `"id"` | Unique identifier for this asset |
| `"key"` |  |
| `"lastUpdated"` | Date the asset metadata was last updated |
| `"originalFileName"` | Original file name at the time of upload |
| `"parentFolder"` | ID of the Asset folder (optional) |
| `"siteId"` | Unique identifier for the site that hosts this asset |
| `"size"` | size in bytes |
| `"success_action_status"` |  |
| `"variants"` | A list of [asset variants](https://help.webflow.com/hc/en-us/articles/33961378697107-Responsive-images) created by Webflow to serve your site responsively. |

Operations: Create, List, Load, Remove, Update.

API path: `/sites/{site_id}/assets`

#### AssetFolder

| Field | Description |
| --- | --- |
| `"assets"` | Array of Asset instances in the folder |
| `"createdOn"` | Date that the Asset Folder was created on |
| `"displayName"` | User visible name for the Asset Folder |
| `"id"` | Unique identifier for the Asset Folder |
| `"lastUpdated"` | Date that the Asset Folder was last updated on |
| `"parentFolder"` | Pointer to parent Asset Folder (or null if root) |
| `"siteId"` | The unique ID of the site the Asset Folder belongs to |

Operations: Create, List, Load.

API path: `/sites/{site_id}/asset_folders`

#### Collection

| Field | Description |
| --- | --- |
| `"additionalProperties"` |  |
| `"createdOn"` | The date the collection was created |
| `"displayName"` | Name given to the Collection |
| `"fieldGroups"` | The list of field groups in the Collection |
| `"fields"` | The list of fields in the Collection |
| `"helpText"` | Additional text to help anyone filling out this field |
| `"id"` | Unique identifier for a Collection |
| `"isRequired"` | Define whether a field is required in a collection |
| `"lastUpdated"` | The date the collection was last updated |
| `"singularName"` | The name of one Item in Collection (e.g. |
| `"slug"` | Slug of Collection in Site URL structure |

Operations: Create, List, Load, Remove, Update.

API path: `/collections/{collection_id}/fields`

#### Comment

| Field | Description |
| --- | --- |
| `"author"` |  |
| `"breakpoint"` | The breakpoint the comment was left on |
| `"content"` | The content of the comment reply |
| `"createdOn"` | The date the item was created |
| `"id"` | Unique identifier for the comment thread |
| `"isResolved"` | Boolean determining if the comment thread is resolved |
| `"itemId"` | The item unique identifier |
| `"lastUpdated"` | The date the item was last updated |
| `"localeId"` | The locale unique identifier |
| `"mentionedUsers"` | List of mentioned users. |
| `"pageId"` | The page unique identifier |
| `"resolved"` | Set to `true` to resolve the thread, or `false` to unresolve it |
| `"siteId"` | The site unique identifier |
| `"url"` | The URL of the page the comment was left on |

Operations: Create, List, Load, Update.

API path: `/sites/{site_id}/comments/{comment_thread_id}/replies`

#### Component

| Field | Description |
| --- | --- |
| `"description"` | Component Description |
| `"group"` | The group that the component belongs to |
| `"id"` | Unique identifier for the Component |
| `"name"` | Component Name |
| `"readonly"` | Indicates whether the component is read-only. |

Operations: Create, List.

API path: `/sites/{site_id}/components/{component_id}/dom`

#### CustomCode

| Field | Description |
| --- | --- |
| `"attributes"` | Developer-specified key/value pairs to be applied as attributes to the script |
| `"canCopy"` | Define whether the script can be copied on site duplication and transfer |
| `"createdOn"` | Date when the Site's scripts were created |
| `"displayName"` | User-facing name for the script. |
| `"hostedLocation"` | URI for an externally hosted script location |
| `"id"` | ID of the registered custom code script |
| `"integrityHash"` | Sub-Resource Integrity Hash |
| `"lastUpdated"` | Date when the Site's scripts were last updated |
| `"location"` | Location of the script, either in the header or footer of the published site |
| `"scripts"` | A list of scripts applied to a Site or a Page |
| `"sourceCode"` | The code to be added to the site (to be hosted by Webflow). |
| `"version"` | A Semantic Version (SemVer) string, denoting the version of the script |

Operations: Create, List, Remove, Update.

API path: `/sites/{site_id}/registered_scripts/hosted`

#### CustomFont

| Field | Description |
| --- | --- |
| `"axes"` | Variable font axes. |
| `"fileHash"` | Lowercase hex MD5 hash of the font binary (exactly 32 characters) |
| `"fileName"` | The file name supplied at upload time |
| `"fontDisplay"` | The CSS font-display value |
| `"fontFamily"` | The CSS font-family name. |
| `"format"` | The font file format, derived from the file extension. |
| `"hostedUrl"` | CDN URL for the font binary |
| `"id"` | Unique identifier for the custom font |
| `"italic"` | Whether the font is italic |
| `"weight"` | The CSS font-weight value (1–1000) |

Operations: Create, List, Load, Remove, Update.

API path: `/sites/{site_id}/custom_fonts`

#### Form

| Field | Description |
| --- | --- |
| `"createdOn"` | Date that the Form was created on |
| `"dateSubmitted"` | Date that the Form was submitted on |
| `"displayName"` | The Form name displayed on the site |
| `"fields"` | A collection of form field objects |
| `"formElementId"` | The unique ID of the Form element |
| `"formId"` |  |
| `"formResponse"` | The data submitted in the Form |
| `"formSubmissionData"` | An existing **hidden field** defined on the form schema, and the corresponding value to set |
| `"id"` | The unique ID for the Form |
| `"lastUpdated"` | Date that the Form was last updated on |
| `"localeId"` | The ID of the locale the form was submitted from. |
| `"pageId"` | The unique ID for the Page on which the Form is placed |
| `"pageName"` | The user-visible name of the Page where the Form is placed |
| `"responseSettings"` | Settings for form responses |
| `"siteDomainId"` | The unique ID corresponding to the site's Domain name |
| `"siteId"` | The unique ID of the Site the Form belongs to |
| `"workspaceId"` | The unique ID of the Workspace the Site belongs to |

Operations: List, Load, Remove, Update.

API path: `/sites/{site_id}/form_submissions`

#### Inventory

| Field | Description |
| --- | --- |
| `"id"` | Unique identifier for a SKU item |
| `"inventoryType"` | infinite or finite |
| `"quantity"` | Total quantity of items remaining in inventory (if inventoryType is finite) |
| `"updateQuantity"` | Adds this quantity to currently store quantity. |

Operations: Load, Update.

API path: `/collections/{sku_collection_id}/items/{sku_id}/inventory`

#### Item

| Field | Description |
| --- | --- |
| `"cmsLocaleId"` | Identifier for the locale of the CMS item |
| `"createdOn"` | The date the item was created |
| `"fieldData"` |  |
| `"id"` | Unique identifier for the Item |
| `"isArchived"` | Boolean determining if the Item is set to archived |
| `"isDraft"` | Sets the item's draft state. |
| `"items"` |  |
| `"lastPublished"` | The date the item was last published |
| `"lastUpdated"` | The date the item was last updated |
| `"name"` | Name of the Item |
| `"slug"` | URL structure of the Item in your site. |

Operations: Create, List, Load, Remove, Update.

API path: `/collections/{collection_id}/items`

#### Meta

| Field | Description |
| --- | --- |
| `"application"` |  |
| `"authorization"` | The Authorization object |
| `"email"` | The user's email address |
| `"firstName"` | The user's first name |
| `"id"` | The unique ID of the user |
| `"lastName"` | The user's last name |

Operations: Load.

API path: `/token/authorized_by`

#### Order

| Field | Description |
| --- | --- |
| `"acceptedOn"` | The ISO8601 timestamp that an Order was placed. |
| `"allAddresses"` | All addresses provided by the customer during the ordering flow. |
| `"applicationFee"` | The application fee assessed by the platform |
| `"billingAddress"` | The billing address |
| `"comment"` | A comment string for this Order, which is editable by API user (not used by Webflow). |
| `"customData"` | An array of additional inputs for custom order data gathering. |
| `"customerInfo"` | An object with the keys `fullName` and `email`. |
| `"customerPaid"` | The total paid by the customer |
| `"disputeLastStatus"` | If an order was disputed by the customer, then this key will be set with the [dispute's status](https://stripe.com/docs/api#dispute_object-status). |
| `"disputeUpdatedOn"` | If an Order has been disputed by the customer, this key will be set to the ISO8601 timestamp of the last update received. |
| `"disputedOn"` | When an Order is marked as 'disputed', this field represents the timestamp of the fulfillment in ISO8601 format. |
| `"downloadFiles"` | An array of downloadable file objects. |
| `"fulfilledOn"` | When an Order is marked as 'fulfilled', this field represents the timestamp of the fulfillment in ISO8601 format. |
| `"hasDownloads"` | A boolean indicating whether the order contains one or more purchased items that are downloadable. |
| `"id"` |  |
| `"isCustomerDeleted"` | A boolean indicating whether the customer has been deleted from the site. |
| `"isShippingRequired"` | A boolean indicating whether the order contains one or more purchased items that require shipping. |
| `"metadata"` |  |
| `"netAmount"` | The net amount after application fees |
| `"orderComment"` | A comment that the customer left when making their Order |
| `"orderId"` | The order ID. |
| `"paymentProcessor"` | A string indicating the payment processor used for this order. |
| `"paypalDetails"` |  |
| `"purchasedItems"` | An array of all things that the Customer purchased. |
| `"purchasedItemsCount"` | The sum of all 'count' fields in 'purchasedItems'. |
| `"refundedOn"` | When an Order is marked as 'refunded', this field represents the timestamp of the fulfillment in ISO8601 format. |
| `"shippingAddress"` | The shipping address |
| `"shippingProvider"` | A string editable by the API user to note the shipping provider used (not used by Webflow). |
| `"shippingTracking"` | A string editable by the API user to note the shipping tracking number for the order (not used by Webflow). |
| `"shippingTrackingURL"` | URL to track order shipment |
| `"status"` | The status of the Order |
| `"stripeCard"` | Details on the card used to fulfill this order, if this order was finalized with Stripe. |
| `"stripeDetails"` | An object with various Stripe IDs, useful for linking into the stripe dashboard. |
| `"totals"` | An object describing various pricing totals |

Operations: Create, List, Load, Update.

API path: `/sites/{site_id}/orders/{order_id}/fulfill`

#### Page

| Field | Description |
| --- | --- |
| `"archived"` | Whether the Page has been archived |
| `"branchId"` | If the Page is a Branch of another Page, this is the ID of the Branch |
| `"canBranch"` | Indicates whether the Page supports [Page Branching](https://university.webflow.com/lesson/page-branching). |
| `"collectionId"` | Unique identifier for a linked Collection, value will be null if the Page is not part of a Collection. |
| `"createdOn"` | The date the Page was created |
| `"draft"` | Whether the Page is a draft |
| `"id"` | Unique identifier for the Page |
| `"isBranch"` | Indicates whether the Page is a Branch of another Page [Page Branching](https://university.webflow.com/lesson/page-branching) |
| `"lastUpdated"` | The date the Page was most recently updated |
| `"localeId"` | Unique ID of the page locale |
| `"openGraph"` | Open Graph fields for the Page |
| `"parentId"` | Identifier of the parent folder |
| `"publishedPath"` | Relative path of the published page URL |
| `"seo"` | SEO-related fields for the Page |
| `"siteId"` | Unique identifier for the Site |
| `"slug"` | slug of the Page (derived from title) |
| `"title"` | Title of the Page |

Operations: Create, List, Load, Remove, Update.

API path: `/pages/{page_id}/dom`

#### Product

| Field | Description |
| --- | --- |
| `"category"` | The category your product belongs to. |
| `"defaultsku"` | The default SKU associated with this product. |
| `"description"` | A description of your product |
| `"ecproducttype"` | <a href="https://university.webflow.com/lesson/add-and-manage-products-and-categories?topics=ecommerce#how-to-understand-product-types">Product types.</a> Enums reflect the following values in order: Physical, Digital, Service, Advanced" |
| `"id"` |  |
| `"name"` | Name of the Product |
| `"product"` | The Product object |
| `"publishStatus"` | Indicate whether your Product should be set as "staging" or "live" |
| `"shippable"` | Boolean determining if the Product is shippable |
| `"sku"` | The SKU object |
| `"skuproperties"` | Variant types to include in SKUs |
| `"skus"` | A list of SKU Objects |
| `"slug"` | URL structure of the Product in your site. |
| `"taxcategory"` | Product tax class |

Operations: Create, List, Load, Update.

API path: `/sites/{site_id}/products`

#### ProductsSkus

| Field | Description |
| --- | --- |
| `"compareatprice"` | comparison price of SKU |
| `"ecskubillingmethod"` | [Billing method](https://help.webflow.com/hc/en-us/articles/33961432087955-Add-and-manage-products-and-categories#billing-methods)for the SKU |
| `"ecskusubscriptionplan"` | [Subscription plan](https://help.webflow.com/hc/en-us/articles/33961432087955-Add-and-manage-products-and-categories#subscription) for the SKU |
| `"id"` |  |
| `"mainimage"` | The URL for the main image of the SKU |
| `"name"` | Name of the Product |
| `"price"` | price of SKU |
| `"publishStatus"` | Indicate whether your Product should be set as "staging" or "live" |
| `"sku"` | A unique identifier for the SKU |
| `"skuproperties"` | The properties of the SKU |
| `"skus"` | An array of the SKU data your are adding |
| `"skuvalues"` | A mapping between SKU properties and their values, represented as key-value pairs. |
| `"slug"` | URL structure of the Product in your site. |

Operations: Create, Update.

API path: `/sites/{site_id}/products/{product_id}/skus`

#### Setting

| Field | Description |
| --- | --- |
| `"createdOn"` | Date that the Site was created on |
| `"defaultCurrency"` | The three-letter ISO currency code for the Site |
| `"siteId"` | The identifier of the Site |

Operations: Load.

API path: `/sites/{site_id}/ecommerce/settings`

#### Site

| Field | Description |
| --- | --- |
| `"createdOn"` | Date the Site was created |
| `"customDomains"` |  |
| `"dataCollectionEnabled"` | Indicates if data collection is enabled for the site. |
| `"dataCollectionType"` | The type of data collection enabled for the site. |
| `"displayName"` | Name given to Site |
| `"fromUrl"` | The source URL path that will be redirected. |
| `"id"` | Unique identifier for the Site |
| `"lastPublished"` | Date the Site was last published |
| `"lastUpdated"` | Date the Site was last updated |
| `"locales"` |  |
| `"name"` | The name of the site |
| `"parentFolderId"` | The ID of the parent folder the Site exists in |
| `"previewUrl"` | URL of a generated image for the given Site |
| `"shortName"` | Slugified version of name |
| `"templateName"` | The workspace or marketplace template to use |
| `"timeZone"` | Site timezone set under Site Settings |
| `"toUrl"` | The target URL path where the user or client will be redirected. |
| `"workspaceId"` | Unique identifier for the Workspace |

Operations: Create, List, Load, Remove, Update.

API path: `/sites/{site_id}/publish`

#### SiteActivity

| Field | Description |
| --- | --- |
| `"id"` |  |

Operations: List.

API path: `/sites/{site_id}/activity_logs`

#### Webhook

| Field | Description |
| --- | --- |
| `"createdOn"` | Date the Webhook registration was created |
| `"filter"` | Only supported for the `form_submission` trigger type. |
| `"id"` | Unique identifier for the Webhook registration |
| `"lastTriggered"` | Date the Webhook instance was last triggered |
| `"name"` | The name of the form you'd like to recieve notifications for. |
| `"siteId"` | Unique identifier for the Site the Webhook is registered in |
| `"triggerType"` | The type of event that triggered the request. |
| `"url"` | URL to send the Webhook payload to |
| `"workspaceId"` | Unique identifier for the Workspace the Webhook is registered in |

Operations: Create, List, Load, Remove.

API path: `/sites/{site_id}/webhooks`

#### WorkspceAuditLog

| Field | Description |
| --- | --- |
| `"actor"` |  |
| `"timestamp"` |  |
| `"workspace"` |  |

Operations: List.

API path: `/workspaces/{workspace_id_or_slug}/audit_logs`



## Entities


### Analyze

Create an instance: `analyze := client.Analyze(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `List(match, ctrl)` | List entities matching the criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `attributeKey` | `string` | Identifier for the dimension value. |
| `averageSeconds` | `float64` | Average time on page for this bucket, in seconds, in units of the request's `metricScope`. |
| `cmsContext` | `[]any` | CMS collection-list rendering context for the event. |
| `collectionId` | `string` | Identifier of the CMS collection this page belongs to. |
| `componentContext` | `[]any` | Component rendering context for the event. |
| `count` | `int` | Non-negative count for this dimension value, in units of the request's `metricScope`. |
| `eventId` | `string` | Opaque identifier of the event. |
| `itemSlug` | `string` | Slug of the CMS item this row represents. |
| `name` | `string` | Display label for the dimension value. |
| `pageId` | `string` | Identifier of the Webflow page. |
| `pageName` | `string` | Display name of the associated page. |
| `pageviewCount` | `int` | Pageviews recorded for this page during the requested window. |
| `sessionCount` | `int` | Sessions attributed to this page during the requested window. |
| `timeseries` | `[]any` | Daily pageview timeseries for this page over the requested window. |
| `timestamp` | `string` | Start of the daily bucket, in ISO 8601 / RFC 3339 format. |
| `title` | `string` | Display title for the page. |
| `userCount` | `int` | Unique users that visited this page during the requested window. |

#### Example: List

```go
analyzes, err := client.Analyze(nil).List(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(analyzes) // the array of records
```


### Asset

Create an instance: `asset := client.Asset(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `List(match, ctrl)` | List entities matching the criteria. |
| `Load(match, ctrl)` | Load a single entity by match criteria. |
| `Create(data, ctrl)` | Create a new entity with the given data. |
| `Update(data, ctrl)` | Update an existing entity. |
| `Remove(match, ctrl)` | Remove the matching entity. |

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
| `variants` | `[]any` | A list of [asset variants](https://help.webflow.com/hc/en-us/articles/33961378697107-Responsive-images) created by Webflow to serve your site responsively. |

#### Example: Load

```go
asset, err := client.Asset(nil).Load(map[string]any{"id": "asset_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(asset) // the loaded record
```

#### Example: List

```go
assets, err := client.Asset(nil).List(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(assets) // the array of records
```

#### Example: Create

```go
result, err := client.Asset(nil).Create(map[string]any{
    "site_id": "example_site_id",
    "altText": "example_altText",
    "contentType": "example_contentType",
    "createdOn": "example_createdOn",
    "displayName": "example_displayName",
    "fileHash": "example_fileHash",
    "fileName": "example_fileName",
    "hostedUrl": "example_hostedUrl",
    "id": "example_id",
    "lastUpdated": "example_lastUpdated",
    "originalFileName": "example_originalFileName",
    "siteId": "example_siteId",
    "size": 1,
    "variants": []any{},
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```


### AssetFolder

Create an instance: `assetFolder := client.AssetFolder(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `List(match, ctrl)` | List entities matching the criteria. |
| `Load(match, ctrl)` | Load a single entity by match criteria. |
| `Create(data, ctrl)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `assets` | `[]any` | Array of Asset instances in the folder |
| `createdOn` | `string` | Date that the Asset Folder was created on |
| `displayName` | `string` | User visible name for the Asset Folder |
| `id` | `string` | Unique identifier for the Asset Folder |
| `lastUpdated` | `string` | Date that the Asset Folder was last updated on |
| `parentFolder` | `string` | Pointer to parent Asset Folder (or null if root) |
| `siteId` | `string` | The unique ID of the site the Asset Folder belongs to |

#### Example: Load

```go
assetFolder, err := client.AssetFolder(nil).Load(map[string]any{"id": "asset_folder_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(assetFolder) // the loaded record
```

#### Example: List

```go
assetFolders, err := client.AssetFolder(nil).List(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(assetFolders) // the array of records
```

#### Example: Create

```go
result, err := client.AssetFolder(nil).Create(map[string]any{
    "site_id": "example_site_id",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```


### Collection

Create an instance: `collection := client.Collection(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `List(match, ctrl)` | List entities matching the criteria. |
| `Load(match, ctrl)` | Load a single entity by match criteria. |
| `Create(data, ctrl)` | Create a new entity with the given data. |
| `Update(data, ctrl)` | Update an existing entity. |
| `Remove(match, ctrl)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `additionalProperties` | `any` |  |
| `createdOn` | `string` | The date the collection was created |
| `displayName` | `string` | Name given to the Collection |
| `fieldGroups` | `[]any` | The list of field groups in the Collection |
| `fields` | `[]any` | The list of fields in the Collection |
| `helpText` | `string` | Additional text to help anyone filling out this field |
| `id` | `string` | Unique identifier for a Collection |
| `isRequired` | `bool` | Define whether a field is required in a collection |
| `lastUpdated` | `string` | The date the collection was last updated |
| `singularName` | `string` | The name of one Item in Collection (e.g. |
| `slug` | `string` | Slug of Collection in Site URL structure |

#### Example: Load

```go
collection, err := client.Collection(nil).Load(map[string]any{"id": "collection_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(collection) // the loaded record
```

#### Example: List

```go
collections, err := client.Collection(nil).List(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(collections) // the array of records
```

#### Example: Create

```go
result, err := client.Collection(nil).Create(map[string]any{
    "site_id": "example_site_id",
    "displayName": "example_displayName",
    "fields": []any{},
    "id": "example_id",
    "singularName": "example_singularName",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```


### Comment

Create an instance: `comment := client.Comment(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `List(match, ctrl)` | List entities matching the criteria. |
| `Load(match, ctrl)` | Load a single entity by match criteria. |
| `Create(data, ctrl)` | Create a new entity with the given data. |
| `Update(data, ctrl)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `author` | `map[string]any` |  |
| `breakpoint` | `string` | The breakpoint the comment was left on |
| `content` | `string` | The content of the comment reply |
| `createdOn` | `string` | The date the item was created |
| `id` | `string` | Unique identifier for the comment thread |
| `isResolved` | `bool` | Boolean determining if the comment thread is resolved |
| `itemId` | `string` | The item unique identifier |
| `lastUpdated` | `string` | The date the item was last updated |
| `localeId` | `string` | The locale unique identifier |
| `mentionedUsers` | `[]any` | List of mentioned users. |
| `pageId` | `string` | The page unique identifier |
| `resolved` | `bool` | Set to `true` to resolve the thread, or `false` to unresolve it |
| `siteId` | `string` | The site unique identifier |
| `url` | `string` | The URL of the page the comment was left on |

#### Example: Load

```go
comment, err := client.Comment(nil).Load(map[string]any{"id": "comment_id", "site_id": "site_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(comment) // the loaded record
```

#### Example: List

```go
comments, err := client.Comment(nil).List(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(comments) // the array of records
```

#### Example: Create

```go
result, err := client.Comment(nil).Create(map[string]any{
    "id": "example_id",
    "site_id": "example_site_id",
    "author": map[string]any{},
    "breakpoint": "example_breakpoint",
    "content": "example_content",
    "createdOn": "example_createdOn",
    "isResolved": true,
    "itemId": "example_itemId",
    "lastUpdated": "example_lastUpdated",
    "localeId": "example_localeId",
    "mentionedUsers": []any{},
    "pageId": "example_pageId",
    "resolved": true,
    "siteId": "example_siteId",
    "url": "example_url",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```


### Component

Create an instance: `component := client.Component(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `List(match, ctrl)` | List entities matching the criteria. |
| `Create(data, ctrl)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `description` | `string` | Component Description |
| `group` | `string` | The group that the component belongs to |
| `id` | `string` | Unique identifier for the Component |
| `name` | `string` | Component Name |
| `readonly` | `bool` | Indicates whether the component is read-only. |

#### Example: List

```go
components, err := client.Component(nil).List(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(components) // the array of records
```

#### Example: Create

```go
result, err := client.Component(nil).Create(map[string]any{
    "id": "example_id",
    "site_id": "example_site_id",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```


### CustomCode

Create an instance: `customCode := client.CustomCode(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `List(match, ctrl)` | List entities matching the criteria. |
| `Create(data, ctrl)` | Create a new entity with the given data. |
| `Update(data, ctrl)` | Update an existing entity. |
| `Remove(match, ctrl)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `attributes` | `map[string]any` | Developer-specified key/value pairs to be applied as attributes to the script |
| `canCopy` | `bool` | Define whether the script can be copied on site duplication and transfer |
| `createdOn` | `string` | Date when the Site's scripts were created |
| `displayName` | `string` | User-facing name for the script. |
| `hostedLocation` | `string` | URI for an externally hosted script location |
| `id` | `string` | ID of the registered custom code script |
| `integrityHash` | `string` | Sub-Resource Integrity Hash |
| `lastUpdated` | `string` | Date when the Site's scripts were last updated |
| `location` | `string` | Location of the script, either in the header or footer of the published site |
| `scripts` | `[]any` | A list of scripts applied to a Site or a Page |
| `sourceCode` | `string` | The code to be added to the site (to be hosted by Webflow). |
| `version` | `string` | A Semantic Version (SemVer) string, denoting the version of the script |

#### Example: List

```go
customCodes, err := client.CustomCode(nil).List(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(customCodes) // the array of records
```

#### Example: Create

```go
result, err := client.CustomCode(nil).Create(map[string]any{
    "site_id": "example_site_id",
    "displayName": "example_displayName",
    "hostedLocation": "example_hostedLocation",
    "id": "example_id",
    "integrityHash": "example_integrityHash",
    "location": "example_location",
    "sourceCode": "example_sourceCode",
    "version": "example_version",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```


### CustomFont

Create an instance: `customFont := client.CustomFont(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `List(match, ctrl)` | List entities matching the criteria. |
| `Load(match, ctrl)` | Load a single entity by match criteria. |
| `Create(data, ctrl)` | Create a new entity with the given data. |
| `Update(data, ctrl)` | Update an existing entity. |
| `Remove(match, ctrl)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `axes` | `[]any` | Variable font axes. |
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

```go
customFont, err := client.CustomFont(nil).Load(map[string]any{"id": "custom_font_id", "site_id": "site_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(customFont) // the loaded record
```

#### Example: List

```go
customFonts, err := client.CustomFont(nil).List(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(customFonts) // the array of records
```

#### Example: Create

```go
result, err := client.CustomFont(nil).Create(map[string]any{
    "site_id": "example_site_id",
    "axes": []any{},
    "fileHash": "example_fileHash",
    "fileName": "example_fileName",
    "fontDisplay": "example_fontDisplay",
    "fontFamily": "example_fontFamily",
    "format": "example_format",
    "hostedUrl": "example_hostedUrl",
    "id": "example_id",
    "italic": true,
    "weight": 1,
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```


### Form

Create an instance: `form := client.Form(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `List(match, ctrl)` | List entities matching the criteria. |
| `Load(match, ctrl)` | Load a single entity by match criteria. |
| `Update(data, ctrl)` | Update an existing entity. |
| `Remove(match, ctrl)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `createdOn` | `string` | Date that the Form was created on |
| `dateSubmitted` | `string` | Date that the Form was submitted on |
| `displayName` | `string` | The Form name displayed on the site |
| `fields` | `map[string]any` | A collection of form field objects |
| `formElementId` | `string` | The unique ID of the Form element |
| `formId` | `string` |  |
| `formResponse` | `map[string]any` | The data submitted in the Form |
| `formSubmissionData` | `map[string]any` | An existing **hidden field** defined on the form schema, and the corresponding value to set |
| `id` | `string` | The unique ID for the Form |
| `lastUpdated` | `string` | Date that the Form was last updated on |
| `localeId` | `string` | The ID of the locale the form was submitted from. |
| `pageId` | `string` | The unique ID for the Page on which the Form is placed |
| `pageName` | `string` | The user-visible name of the Page where the Form is placed |
| `responseSettings` | `map[string]any` | Settings for form responses |
| `siteDomainId` | `string` | The unique ID corresponding to the site's Domain name |
| `siteId` | `string` | The unique ID of the Site the Form belongs to |
| `workspaceId` | `string` | The unique ID of the Workspace the Site belongs to |

#### Example: Load

```go
form, err := client.Form(nil).Load(map[string]any{"form_submission_id": "form_submission_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(form) // the loaded record
```

#### Example: List

```go
forms, err := client.Form(nil).List(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(forms) // the array of records
```


### Inventory

Create an instance: `inventory := client.Inventory(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `Load(match, ctrl)` | Load a single entity by match criteria. |
| `Update(data, ctrl)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Unique identifier for a SKU item |
| `inventoryType` | `string` | infinite or finite |
| `quantity` | `float64` | Total quantity of items remaining in inventory (if inventoryType is finite) |
| `updateQuantity` | `float64` | Adds this quantity to currently store quantity. |

#### Example: Load

```go
inventory, err := client.Inventory(nil).Load(map[string]any{"collection_id": "collection_id", "item_id": "item_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(inventory) // the loaded record
```


### Item

Create an instance: `item := client.Item(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `List(match, ctrl)` | List entities matching the criteria. |
| `Load(match, ctrl)` | Load a single entity by match criteria. |
| `Create(data, ctrl)` | Create a new entity with the given data. |
| `Update(data, ctrl)` | Update an existing entity. |
| `Remove(match, ctrl)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `cmsLocaleId` | `string` | Identifier for the locale of the CMS item |
| `createdOn` | `string` | The date the item was created |
| `fieldData` | `map[string]any` |  |
| `id` | `string` | Unique identifier for the Item |
| `isArchived` | `bool` | Boolean determining if the Item is set to archived |
| `isDraft` | `bool` | Sets the item's draft state. |
| `items` | `[]any` |  |
| `lastPublished` | `string` | The date the item was last published |
| `lastUpdated` | `string` | The date the item was last updated |
| `name` | `string` | Name of the Item |
| `slug` | `string` | URL structure of the Item in your site. |

#### Example: Load

```go
item, err := client.Item(nil).Load(map[string]any{"id": "item_id", "collection_id": "collection_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(item) // the loaded record
```

#### Example: List

```go
items, err := client.Item(nil).List(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(items) // the array of records
```

#### Example: Create

```go
result, err := client.Item(nil).Create(map[string]any{
    "collection_id": "example_collection_id",
    "name": "example_name",
    "slug": "example_slug",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```


### Meta

Create an instance: `meta := client.Meta(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `Load(match, ctrl)` | Load a single entity by match criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `application` | `map[string]any` |  |
| `authorization` | `map[string]any` | The Authorization object |
| `email` | `string` | The user's email address |
| `firstName` | `string` | The user's first name |
| `id` | `string` | The unique ID of the user |
| `lastName` | `string` | The user's last name |

#### Example: Load

```go
meta, err := client.Meta(nil).Load(map[string]any{"id": "meta_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(meta) // the loaded record
```


### Order

Create an instance: `order := client.Order(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `List(match, ctrl)` | List entities matching the criteria. |
| `Load(match, ctrl)` | Load a single entity by match criteria. |
| `Create(data, ctrl)` | Create a new entity with the given data. |
| `Update(data, ctrl)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `acceptedOn` | `string` | The ISO8601 timestamp that an Order was placed. |
| `allAddresses` | `[]any` | All addresses provided by the customer during the ordering flow. |
| `applicationFee` | `any` | The application fee assessed by the platform |
| `billingAddress` | `any` | The billing address |
| `comment` | `string` | A comment string for this Order, which is editable by API user (not used by Webflow). |
| `customData` | `[]any` | An array of additional inputs for custom order data gathering. |
| `customerInfo` | `any` | An object with the keys `fullName` and `email`. |
| `customerPaid` | `any` | The total paid by the customer |
| `disputeLastStatus` | `string` | If an order was disputed by the customer, then this key will be set with the [dispute's status](https://stripe.com/docs/api#dispute_object-status). |
| `disputeUpdatedOn` | `string` | If an Order has been disputed by the customer, this key will be set to the ISO8601 timestamp of the last update received. |
| `disputedOn` | `string` | When an Order is marked as 'disputed', this field represents the timestamp of the fulfillment in ISO8601 format. |
| `downloadFiles` | `[]any` | An array of downloadable file objects. |
| `fulfilledOn` | `string` | When an Order is marked as 'fulfilled', this field represents the timestamp of the fulfillment in ISO8601 format. |
| `hasDownloads` | `bool` | A boolean indicating whether the order contains one or more purchased items that are downloadable. |
| `id` | `string` |  |
| `isCustomerDeleted` | `bool` | A boolean indicating whether the customer has been deleted from the site. |
| `isShippingRequired` | `bool` | A boolean indicating whether the order contains one or more purchased items that require shipping. |
| `metadata` | `map[string]any` |  |
| `netAmount` | `any` | The net amount after application fees |
| `orderComment` | `string` | A comment that the customer left when making their Order |
| `orderId` | `string` | The order ID. |
| `paymentProcessor` | `string` | A string indicating the payment processor used for this order. |
| `paypalDetails` | `map[string]any` |  |
| `purchasedItems` | `[]any` | An array of all things that the Customer purchased. |
| `purchasedItemsCount` | `float64` | The sum of all 'count' fields in 'purchasedItems'. |
| `refundedOn` | `string` | When an Order is marked as 'refunded', this field represents the timestamp of the fulfillment in ISO8601 format. |
| `shippingAddress` | `any` | The shipping address |
| `shippingProvider` | `string` | A string editable by the API user to note the shipping provider used (not used by Webflow). |
| `shippingTracking` | `string` | A string editable by the API user to note the shipping tracking number for the order (not used by Webflow). |
| `shippingTrackingURL` | `string` | URL to track order shipment |
| `status` | `string` | The status of the Order |
| `stripeCard` | `any` | Details on the card used to fulfill this order, if this order was finalized with Stripe. |
| `stripeDetails` | `any` | An object with various Stripe IDs, useful for linking into the stripe dashboard. |
| `totals` | `any` | An object describing various pricing totals |

#### Example: Load

```go
order, err := client.Order(nil).Load(map[string]any{"id": "order_id", "site_id": "site_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(order) // the loaded record
```

#### Example: List

```go
orders, err := client.Order(nil).List(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(orders) // the array of records
```

#### Example: Create

```go
result, err := client.Order(nil).Create(map[string]any{
    "id": "example_id",
    "site_id": "example_site_id",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```


### Page

Create an instance: `page := client.Page(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `List(match, ctrl)` | List entities matching the criteria. |
| `Load(match, ctrl)` | Load a single entity by match criteria. |
| `Create(data, ctrl)` | Create a new entity with the given data. |
| `Update(data, ctrl)` | Update an existing entity. |
| `Remove(match, ctrl)` | Remove the matching entity. |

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
| `openGraph` | `map[string]any` | Open Graph fields for the Page |
| `parentId` | `string` | Identifier of the parent folder |
| `publishedPath` | `string` | Relative path of the published page URL |
| `seo` | `map[string]any` | SEO-related fields for the Page |
| `siteId` | `string` | Unique identifier for the Site |
| `slug` | `string` | slug of the Page (derived from title) |
| `title` | `string` | Title of the Page |

#### Example: Load

```go
page, err := client.Page(nil).Load(map[string]any{"id": "page_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(page) // the loaded record
```

#### Example: List

```go
pages, err := client.Page(nil).List(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(pages) // the array of records
```

#### Example: Create

```go
result, err := client.Page(nil).Create(map[string]any{
    "id": "example_id",
    "locale_id": "example_locale_id",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```


### Product

Create an instance: `product := client.Product(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `List(match, ctrl)` | List entities matching the criteria. |
| `Load(match, ctrl)` | Load a single entity by match criteria. |
| `Create(data, ctrl)` | Create a new entity with the given data. |
| `Update(data, ctrl)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `category` | `[]any` | The category your product belongs to. |
| `defaultsku` | `string` | The default SKU associated with this product. |
| `description` | `string` | A description of your product |
| `ecproducttype` | `string` | <a href="https://university.webflow.com/lesson/add-and-manage-products-and-categories?topics=ecommerce#how-to-understand-product-types">Product types.</a> Enums reflect the following values in order: Physical, Digital, Service, Advanced" |
| `id` | `string` |  |
| `name` | `string` | Name of the Product |
| `product` | `map[string]any` | The Product object |
| `publishStatus` | `string` | Indicate whether your Product should be set as "staging" or "live" |
| `shippable` | `bool` | Boolean determining if the Product is shippable |
| `sku` | `map[string]any` | The SKU object |
| `skuproperties` | `[]any` | Variant types to include in SKUs |
| `skus` | `[]any` | A list of SKU Objects |
| `slug` | `string` | URL structure of the Product in your site. |
| `taxcategory` | `string` | Product tax class |

#### Example: Load

```go
product, err := client.Product(nil).Load(map[string]any{"id": "product_id", "site_id": "site_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(product) // the loaded record
```

#### Example: List

```go
products, err := client.Product(nil).List(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(products) // the array of records
```

#### Example: Create

```go
result, err := client.Product(nil).Create(map[string]any{
    "site_id": "example_site_id",
    "sku": map[string]any{},
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```


### ProductsSkus

Create an instance: `productsSkus := client.ProductsSkus(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `Create(data, ctrl)` | Create a new entity with the given data. |
| `Update(data, ctrl)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `compareatprice` | `map[string]any` | comparison price of SKU |
| `ecskubillingmethod` | `string` | [Billing method](https://help.webflow.com/hc/en-us/articles/33961432087955-Add-and-manage-products-and-categories#billing-methods)for the SKU |
| `ecskusubscriptionplan` | `map[string]any` | [Subscription plan](https://help.webflow.com/hc/en-us/articles/33961432087955-Add-and-manage-products-and-categories#subscription) for the SKU |
| `id` | `string` |  |
| `mainimage` | `string` | The URL for the main image of the SKU |
| `name` | `string` | Name of the Product |
| `price` | `map[string]any` | price of SKU |
| `publishStatus` | `string` | Indicate whether your Product should be set as "staging" or "live" |
| `sku` | `string` | A unique identifier for the SKU |
| `skuproperties` | `[]any` | The properties of the SKU |
| `skus` | `[]any` | An array of the SKU data your are adding |
| `skuvalues` | `map[string]any` | A mapping between SKU properties and their values, represented as key-value pairs. |
| `slug` | `string` | URL structure of the Product in your site. |

#### Example: Create

```go
result, err := client.ProductsSkus(nil).Create(map[string]any{
    "product_id": "example_product_id",
    "site_id": "example_site_id",
    "name": "example_name",
    "price": map[string]any{},
    "skus": []any{},
    "slug": "example_slug",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```


### Setting

Create an instance: `setting := client.Setting(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `Load(match, ctrl)` | Load a single entity by match criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `createdOn` | `string` | Date that the Site was created on |
| `defaultCurrency` | `string` | The three-letter ISO currency code for the Site |
| `siteId` | `string` | The identifier of the Site |

#### Example: Load

```go
setting, err := client.Setting(nil).Load(map[string]any{"site_id": "site_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(setting) // the loaded record
```


### Site

Create an instance: `site := client.Site(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `List(match, ctrl)` | List entities matching the criteria. |
| `Load(match, ctrl)` | Load a single entity by match criteria. |
| `Create(data, ctrl)` | Create a new entity with the given data. |
| `Update(data, ctrl)` | Update an existing entity. |
| `Remove(match, ctrl)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `createdOn` | `string` | Date the Site was created |
| `customDomains` | `[]any` |  |
| `dataCollectionEnabled` | `bool` | Indicates if data collection is enabled for the site. |
| `dataCollectionType` | `string` | The type of data collection enabled for the site. |
| `displayName` | `string` | Name given to Site |
| `fromUrl` | `string` | The source URL path that will be redirected. |
| `id` | `string` | Unique identifier for the Site |
| `lastPublished` | `string` | Date the Site was last published |
| `lastUpdated` | `string` | Date the Site was last updated |
| `locales` | `map[string]any` |  |
| `name` | `string` | The name of the site |
| `parentFolderId` | `string` | The ID of the parent folder the Site exists in |
| `previewUrl` | `string` | URL of a generated image for the given Site |
| `shortName` | `string` | Slugified version of name |
| `templateName` | `string` | The workspace or marketplace template to use |
| `timeZone` | `string` | Site timezone set under Site Settings |
| `toUrl` | `string` | The target URL path where the user or client will be redirected. |
| `workspaceId` | `string` | Unique identifier for the Workspace |

#### Example: Load

```go
site, err := client.Site(nil).Load(map[string]any{"id": "site_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(site) // the loaded record
```

#### Example: List

```go
sites, err := client.Site(nil).List(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(sites) // the array of records
```

#### Example: Create

```go
result, err := client.Site(nil).Create(map[string]any{
    "workspace_id": "example_workspace_id",
    "id": "example_id",
    "name": "example_name",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```


### SiteActivity

Create an instance: `siteActivity := client.SiteActivity(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `List(match, ctrl)` | List entities matching the criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` |  |

#### Example: List

```go
siteActivitys, err := client.SiteActivity(nil).List(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(siteActivitys) // the array of records
```


### Webhook

Create an instance: `webhook := client.Webhook(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `List(match, ctrl)` | List entities matching the criteria. |
| `Load(match, ctrl)` | Load a single entity by match criteria. |
| `Create(data, ctrl)` | Create a new entity with the given data. |
| `Remove(match, ctrl)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `createdOn` | `string` | Date the Webhook registration was created |
| `filter` | `map[string]any` | Only supported for the `form_submission` trigger type. |
| `id` | `string` | Unique identifier for the Webhook registration |
| `lastTriggered` | `string` | Date the Webhook instance was last triggered |
| `name` | `string` | The name of the form you'd like to recieve notifications for. |
| `siteId` | `string` | Unique identifier for the Site the Webhook is registered in |
| `triggerType` | `string` | The type of event that triggered the request. |
| `url` | `string` | URL to send the Webhook payload to |
| `workspaceId` | `string` | Unique identifier for the Workspace the Webhook is registered in |

#### Example: Load

```go
webhook, err := client.Webhook(nil).Load(map[string]any{"id": "webhook_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(webhook) // the loaded record
```

#### Example: List

```go
webhooks, err := client.Webhook(nil).List(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(webhooks) // the array of records
```

#### Example: Create

```go
result, err := client.Webhook(nil).Create(map[string]any{
    "site_id": "example_site_id",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```


### WorkspceAuditLog

Create an instance: `workspceAuditLog := client.WorkspceAuditLog(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `List(match, ctrl)` | List entities matching the criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `actor` | `map[string]any` |  |
| `timestamp` | `string` |  |
| `workspace` | `map[string]any` |  |

#### Example: List

```go
workspceAuditLogs, err := client.WorkspceAuditLog(nil).List(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(workspceAuditLogs) // the array of records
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

Features are the extension mechanism. A feature implements the
`Feature` interface and provides hooks — functions keyed by pipeline
stage names.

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

### Data as maps

The Go SDK uses `map[string]any` throughout rather than typed structs.
This mirrors the dynamic nature of the API and keeps the SDK
flexible — no code generation is needed when the API schema changes.

Use `core.ToMapAny()` to safely cast results and nested data.

### Package structure

```
github.com/voxgig-sdk/webflow-sdk/go/
├── webflow.go        # Root package — type aliases and constructors
├── core/               # SDK core — client, types, pipeline
├── entity/             # Entity implementations
├── feature/            # Built-in features (Base, Test, Log)
├── utility/            # Utility functions and struct library
└── test/               # Test suites
```

The root package (`github.com/voxgig-sdk/webflow-sdk/go`) re-exports everything needed
for normal use. Import sub-packages only when you need specific types
like `core.ToMapAny`.

### Entity state

Entity instances are stateful. After a successful `List`, the entity
stores the returned data and match criteria internally.

```go
webhook := client.Webhook(nil)
webhook.List(nil, nil)

// webhook.Data() now returns the webhook data from the last list
// webhook.Match() returns the last match criteria
```

Call `Make()` to create a fresh instance with the same configuration
but no stored state.

### Direct vs entity access

The entity interface handles URL construction, parameter placement,
and response parsing automatically. Use it for standard CRUD operations.

`Direct()` gives full control over the HTTP request. Use it for
non-standard endpoints, bulk operations, or any path not modelled as
an entity. `Prepare()` builds the request without sending it — useful
for debugging or custom transport.


## Full Reference

See [REFERENCE.md](REFERENCE.md) for complete API reference
documentation including all method signatures, entity field schemas,
and detailed usage examples.
