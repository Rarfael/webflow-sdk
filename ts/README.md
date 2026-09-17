# Webflow TypeScript SDK



The TypeScript SDK for the Webflow API — a type-safe, entity-oriented client with full async/await support.

The API is exposed as capitalised, semantic **Entities** — e.g.
`client.Analyze()` — each with a small set of operations (`list`, `load`, `create`, `update`, `remove`)
instead of raw URL paths and query parameters. This keeps the surface
predictable and low-friction for both humans and AI agents.

> Also generated from this model: `go`, `go-cli`, `go-mcp`, `js`, `lua`, `php`, `py` — see
> the [top-level README](../README.md).


## Install
This package is not yet published to npm. Install it from the GitHub
release tag (`ts/vX.Y.Z`):

- Releases: [https://github.com/voxgig-sdk/webflow-sdk/releases](https://github.com/voxgig-sdk/webflow-sdk/releases)


## Tutorial: your first API call

This tutorial walks through creating a client, listing entities, and
loading a specific record.

### 1. Create a client

```ts
import { WebflowSDK } from '@voxgig-sdk/webflow'

const client = new WebflowSDK({
  apikey: process.env.WEBFLOW_APIKEY,
})
```

### 2. List analyze records

`list()` resolves to an array of Analyze ENTITIES — every operation
resolves to entities, not raw records. Iterate them directly, and call
`.data()` on one for the record it holds:

```ts
const analyzes = await client.Analyze().list({ site_id: "example", end_time: "example", start_time: "example" })

for (const analyze of analyzes) {
  console.log(analyze)
}
```

### 3. Load a comment

Comment is nested under site, so provide the `site_id`.
`load()` returns the entity directly and throws on failure:

```ts
try {
  const comment = await client.Comment().load({
    site_id: 'example_site_id',
    id: 'example_id',
  })
  console.log(comment)
} catch (err) {
  console.error('load failed:', err)
}
```


## Error handling

Entity operations reject on failure, so wrap them in `try` / `catch`:

```ts
try {
  const webhooks = await client.Webhook().list()
  console.log(webhooks)
} catch (err) {
  console.error('list failed:', err)
}
```

The low-level `direct()` method does **not** throw — it returns the
value or an `Error`, so check the result before using it:

```ts
const result = await client.direct({
  path: '/api/resource/{id}',
  method: 'GET',
  params: { id: 'example_id' },
})

if (result instanceof Error) {
  throw result
}
```


## How-to guides

### Make a direct HTTP request

For endpoints not covered by entity methods:

```ts
const result = await client.direct({
  path: '/api/resource/{id}',
  method: 'GET',
  params: { id: 'example' },
})

if (result instanceof Error) {
  throw result
}
if (result.ok) {
  console.log(result.status)  // 200
  console.log(result.data)    // response body
}
```

### Prepare a request without sending it

```ts
const fetchdef = await client.prepare({
  path: '/api/resource/{id}',
  method: 'DELETE',
  params: { id: 'example' },
})

// Inspect before sending
console.log(fetchdef.url)
console.log(fetchdef.method)
console.log(fetchdef.headers)
```

### Use test mode

Create a mock client for unit testing — no server required:

```ts
const client = WebflowSDK.test()

const webhook = await client.Webhook().list()
// webhook is the entity, populated with mock response data
// — call webhook.data() for the record itself
console.log(webhook)
```

You can also use the instance method:

```ts
const client = new WebflowSDK({ apikey: '...' })
const testClient = client.tester()
```

### Retain entity state across calls

Entity instances remember their last match and data:

```ts
const entity = client.Webhook()

// First call runs the operation and stores its result
await entity.list()

// Subsequent calls reuse the stored state
const data = entity.data()
console.log(data.id)
```

### Add custom middleware

Pass features via the `extend` option:

```ts
const logger = {
  hooks: {
    PreRequest: (ctx: any) => {
      console.log('Requesting:', ctx.spec.method, ctx.spec.path)
    },
    PreResponse: (ctx: any) => {
      console.log('Status:', ctx.out.request?.status)
    },
  },
}

const client = new WebflowSDK({
  apikey: '...',
  extend: [logger],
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
cd ts && npm test
```

Live entity tests continue independent operations after errors and attempt
supported cleanup. Their final result reports failures and missing prerequisites
after the remaining work completes. The model and test inputs determine which
API operations the generated scenarios cover.


## Reference

### WebflowSDK

#### Constructor

```ts
new WebflowSDK(options?: {
  apikey?: string
  base?: string
  prefix?: string
  suffix?: string
  feature?: Record<string, { active: boolean }>
  extend?: Feature[]
})
```

| Option | Type | Description |
| --- | --- | --- |
| `apikey` | `string` | API key for authentication. |
| `base` | `string` | Base URL of the API server. |
| `prefix` | `string` | URL path prefix prepended to all requests. |
| `suffix` | `string` | URL path suffix appended to all requests. |
| `feature` | `object` | Feature activation flags (e.g. `{ test: { active: true } }`). |
| `extend` | `Feature[]` | Additional feature instances to load. |

#### Methods

| Method | Returns | Description |
| --- | --- | --- |
| `options()` | `object` | Deep copy of current SDK options. |
| `utility()` | `Utility` | Deep copy of the SDK utility object. |
| `prepare(fetchargs?)` | `Promise<FetchDef>` | Build an HTTP request definition without sending it. |
| `direct(fetchargs?)` | `Promise<DirectResult>` | Build and send an HTTP request. |
| `Analyze(data?)` | `AnalyzeEntity` | Create an Analyze entity instance. |
| `Asset(data?)` | `AssetEntity` | Create an Asset entity instance. |
| `AssetFolder(data?)` | `AssetFolderEntity` | Create an AssetFolder entity instance. |
| `Collection(data?)` | `CollectionEntity` | Create a Collection entity instance. |
| `Comment(data?)` | `CommentEntity` | Create a Comment entity instance. |
| `Component(data?)` | `ComponentEntity` | Create a Component entity instance. |
| `CustomCode(data?)` | `CustomCodeEntity` | Create a CustomCode entity instance. |
| `CustomFont(data?)` | `CustomFontEntity` | Create a CustomFont entity instance. |
| `Form(data?)` | `FormEntity` | Create a Form entity instance. |
| `Inventory(data?)` | `InventoryEntity` | Create an Inventory entity instance. |
| `Item(data?)` | `ItemEntity` | Create an Item entity instance. |
| `Meta(data?)` | `MetaEntity` | Create a Meta entity instance. |
| `Order(data?)` | `OrderEntity` | Create an Order entity instance. |
| `Page(data?)` | `PageEntity` | Create a Page entity instance. |
| `Product(data?)` | `ProductEntity` | Create a Product entity instance. |
| `ProductsSkus(data?)` | `ProductsSkusEntity` | Create a ProductsSkus entity instance. |
| `Setting(data?)` | `SettingEntity` | Create a Setting entity instance. |
| `Site(data?)` | `SiteEntity` | Create a Site entity instance. |
| `SiteActivity(data?)` | `SiteActivityEntity` | Create a SiteActivity entity instance. |
| `Webhook(data?)` | `WebhookEntity` | Create a Webhook entity instance. |
| `WorkspceAuditLog(data?)` | `WorkspceAuditLogEntity` | Create a WorkspceAuditLog entity instance. |
| `tester(testopts?, sdkopts?)` | `WebflowSDK` | Create a test-mode client instance. |

#### Static methods

| Method | Returns | Description |
| --- | --- | --- |
| `WebflowSDK.test(testopts?, sdkopts?)` | `WebflowSDK` | Create a test-mode client. |

### Entity interface

All entities share the same interface.

#### Methods

| Method | Signature | Description |
| --- | --- | --- |
| `load` | `load(reqmatch?, ctrl?): Promise<Entity>` | Load a single entity by match criteria. |
| `list` | `list(reqmatch?, ctrl?): Promise<Entity[]>` | List entities matching the criteria. |
| `create` | `create(reqdata?, ctrl?): Promise<Entity>` | Create a new entity. |
| `update` | `update(reqdata?, ctrl?): Promise<Entity>` | Update an existing entity. |
| `remove` | `remove(reqmatch?, ctrl?): Promise<void>` | Remove an entity. |
| `data` | `data(data?: Partial<Entity>): Entity` | Get or set entity data. |
| `match` | `match(match?: Partial<Entity>): Partial<Entity>` | Get or set entity match criteria. |
| `make` | `make(): Entity` | Create a new instance with the same options. |
| `client` | `client(): WebflowSDK` | Return the parent SDK client. |
| `entopts` | `entopts(): object` | Return a copy of the entity options. |

#### Return values

Entity operations resolve to the entity data directly — there is no
result envelope:

- `load`, `create` and `update` resolve to a single entity object.
- `list` resolves to an **array** of entity objects (iterate it directly;
  there is no `.data` and no `.ok`).
- `remove` resolves to `void`.

On a failed request these methods **throw**, so wrap calls in
`try`/`catch` to handle errors. Only `direct()` returns the result
envelope described below.

### DirectResult shape

The `direct()` method returns:

```ts
{
  ok: boolean
  status: number
  headers: object
  data: any
}
```

On error, `ok` is `false` and an `err` property contains the error.

### FetchDef shape

The `prepare()` method returns:

```ts
{
  url: string
  method: string
  headers: Record<string, string>
  body?: any
}
```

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

Operations: list.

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

Operations: create, list, load, remove, update.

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

Operations: create, list, load.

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

Operations: create, list, load, remove, update.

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

Operations: create, list, load, update.

API path: `/sites/{site_id}/comments/{comment_thread_id}/replies`

#### Component

| Field | Description |
| --- | --- |
| `description` | Component Description |
| `group` | The group that the component belongs to |
| `id` | Unique identifier for the Component |
| `name` | Component Name |
| `readonly` | Indicates whether the component is read-only. |

Operations: create, list.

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

Operations: create, list, remove, update.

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

Operations: create, list, load, remove, update.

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

Operations: list, load, remove, update.

API path: `/sites/{site_id}/form_submissions`

#### Inventory

| Field | Description |
| --- | --- |
| `id` | Unique identifier for a SKU item |
| `inventoryType` | infinite or finite |
| `quantity` | Total quantity of items remaining in inventory (if inventoryType is finite) |
| `updateQuantity` | Adds this quantity to currently store quantity. |

Operations: load, update.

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

Operations: create, list, load, remove, update.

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

Operations: load.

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

Operations: create, list, load, update.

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

Operations: create, list, load, remove, update.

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

Operations: create, list, load, update.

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

Operations: create, update.

API path: `/sites/{site_id}/products/{product_id}/skus`

#### Setting

| Field | Description |
| --- | --- |
| `createdOn` | Date that the Site was created on |
| `defaultCurrency` | The three-letter ISO currency code for the Site |
| `siteId` | The identifier of the Site |

Operations: load.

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

Operations: create, list, load, remove, update.

API path: `/sites/{site_id}/publish`

#### SiteActivity

| Field | Description |
| --- | --- |
| `id` |  |

Operations: list.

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

Operations: create, list, load, remove.

API path: `/sites/{site_id}/webhooks`

#### WorkspceAuditLog

| Field | Description |
| --- | --- |
| `actor` |  |
| `timestamp` |  |
| `workspace` |  |

Operations: list.

API path: `/workspaces/{workspace_id_or_slug}/audit_logs`



## Entities


### Analyze

Create an instance: `const analyze = client.Analyze()`

#### Operations

| Method | Description |
| --- | --- |
| `list(match)` | List entities matching the criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `attributeKey` | `string` | Identifier for the dimension value. |
| `averageSeconds` | `number` | Average time on page for this bucket, in seconds, in units of the request's `metricScope`. |
| `cmsContext` | `any[]` | CMS collection-list rendering context for the event. |
| `collectionId` | `string` | Identifier of the CMS collection this page belongs to. |
| `componentContext` | `any[]` | Component rendering context for the event. |
| `count` | `number` | Non-negative count for this dimension value, in units of the request's `metricScope`. |
| `eventId` | `string` | Opaque identifier of the event. |
| `itemSlug` | `string` | Slug of the CMS item this row represents. |
| `name` | `string` | Display label for the dimension value. |
| `pageId` | `string` | Identifier of the Webflow page. |
| `pageName` | `string` | Display name of the associated page. |
| `pageviewCount` | `number` | Pageviews recorded for this page during the requested window. |
| `sessionCount` | `number` | Sessions attributed to this page during the requested window. |
| `timeseries` | `any[]` | Daily pageview timeseries for this page over the requested window. |
| `timestamp` | `string` | Start of the daily bucket, in ISO 8601 / RFC 3339 format. |
| `title` | `string` | Display title for the page. |
| `userCount` | `number` | Unique users that visited this page during the requested window. |

#### Example: List

```ts
const analyzes = await client.Analyze().list({ site_id: "example", end_time: "example", start_time: "example" })
```


### Asset

Create an instance: `const asset = client.Asset()`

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
| `size` | `number` | size in bytes |
| `success_action_status` | `string` |  |
| `variants` | `any[]` | A list of [asset variants](https://help.webflow.com/hc/en-us/articles/33961378697107-Responsive-images) created by Webflow to serve your site responsively. |

#### Example: Load

```ts
const asset = await client.Asset().load({ id: 'asset_id' })
```

#### Example: List

```ts
const assets = await client.Asset().list({ site_id: "example" })
```

#### Example: Create

```ts
const asset = await client.Asset().create({
  site_id: 'example_site_id',
  altText: 'example_altText',
  contentType: 'example_contentType',
  createdOn: 'example_createdOn',
  displayName: 'example_displayName',
  fileHash: 'example_fileHash',
  fileName: 'example_fileName',
  hostedUrl: 'example_hostedUrl',
  id: 'example_id',
  lastUpdated: 'example_lastUpdated',
  originalFileName: 'example_originalFileName',
  siteId: 'example_siteId',
  size: 1,
  variants: [],
})
```


### AssetFolder

Create an instance: `const asset_folder = client.AssetFolder()`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `list(match)` | List entities matching the criteria. |
| `load(match)` | Load a single entity by match criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `assets` | `any[]` | Array of Asset instances in the folder |
| `createdOn` | `string` | Date that the Asset Folder was created on |
| `displayName` | `string` | User visible name for the Asset Folder |
| `id` | `string` | Unique identifier for the Asset Folder |
| `lastUpdated` | `string` | Date that the Asset Folder was last updated on |
| `parentFolder` | `string` | Pointer to parent Asset Folder (or null if root) |
| `siteId` | `string` | The unique ID of the site the Asset Folder belongs to |

#### Example: Load

```ts
const asset_folder = await client.AssetFolder().load({ id: 'asset_folder_id' })
```

#### Example: List

```ts
const asset_folders = await client.AssetFolder().list({ site_id: "example" })
```

#### Example: Create

```ts
const asset_folder = await client.AssetFolder().create({
  site_id: 'example_site_id',
})
```


### Collection

Create an instance: `const collection = client.Collection()`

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
| `additionalProperties` | `any` |  |
| `createdOn` | `string` | The date the collection was created |
| `displayName` | `string` | Name given to the Collection |
| `fieldGroups` | `any[]` | The list of field groups in the Collection |
| `fields` | `any[]` | The list of fields in the Collection |
| `helpText` | `string` | Additional text to help anyone filling out this field |
| `id` | `string` | Unique identifier for a Collection |
| `isRequired` | `boolean` | Define whether a field is required in a collection |
| `lastUpdated` | `string` | The date the collection was last updated |
| `singularName` | `string` | The name of one Item in Collection (e.g. |
| `slug` | `string` | Slug of Collection in Site URL structure |

#### Example: Load

```ts
const collection = await client.Collection().load({ id: 'collection_id' })
```

#### Example: List

```ts
const collections = await client.Collection().list({ site_id: "example" })
```

#### Example: Create

```ts
const collection = await client.Collection().create({
  site_id: 'example_site_id',
  displayName: 'example_displayName',
  fields: [],
  id: 'example_id',
  singularName: 'example_singularName',
})
```


### Comment

Create an instance: `const comment = client.Comment()`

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
| `author` | `Record<string, any>` |  |
| `breakpoint` | `string` | The breakpoint the comment was left on |
| `content` | `string` | The content of the comment reply |
| `createdOn` | `string` | The date the item was created |
| `id` | `string` | Unique identifier for the comment thread |
| `isResolved` | `boolean` | Boolean determining if the comment thread is resolved |
| `itemId` | `string` | The item unique identifier |
| `lastUpdated` | `string` | The date the item was last updated |
| `localeId` | `string` | The locale unique identifier |
| `mentionedUsers` | `any[]` | List of mentioned users. |
| `pageId` | `string` | The page unique identifier |
| `resolved` | `boolean` | Set to `true` to resolve the thread, or `false` to unresolve it |
| `siteId` | `string` | The site unique identifier |
| `url` | `string` | The URL of the page the comment was left on |

#### Example: Load

```ts
const comment = await client.Comment().load({ id: 'comment_id', site_id: 'site_id' })
```

#### Example: List

```ts
const comments = await client.Comment().list({ site_id: "example" })
```

#### Example: Create

```ts
const comment = await client.Comment().create({
  id: 'example_id',
  site_id: 'example_site_id',
  author: {},
  breakpoint: 'example_breakpoint',
  content: 'example_content',
  createdOn: 'example_createdOn',
  isResolved: true,
  itemId: 'example_itemId',
  lastUpdated: 'example_lastUpdated',
  localeId: 'example_localeId',
  mentionedUsers: [],
  pageId: 'example_pageId',
  resolved: true,
  siteId: 'example_siteId',
  url: 'example_url',
})
```


### Component

Create an instance: `const component = client.Component()`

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
| `readonly` | `boolean` | Indicates whether the component is read-only. |

#### Example: List

```ts
const components = await client.Component().list({ site_id: "example" })
```

#### Example: Create

```ts
const component = await client.Component().create({
  id: 'example_id',
  site_id: 'example_site_id',
})
```


### CustomCode

Create an instance: `const custom_code = client.CustomCode()`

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
| `attributes` | `Record<string, any>` | Developer-specified key/value pairs to be applied as attributes to the script |
| `canCopy` | `boolean` | Define whether the script can be copied on site duplication and transfer |
| `createdOn` | `string` | Date when the Site's scripts were created |
| `displayName` | `string` | User-facing name for the script. |
| `hostedLocation` | `string` | URI for an externally hosted script location |
| `id` | `string` | ID of the registered custom code script |
| `integrityHash` | `string` | Sub-Resource Integrity Hash |
| `lastUpdated` | `string` | Date when the Site's scripts were last updated |
| `location` | `string` | Location of the script, either in the header or footer of the published site |
| `scripts` | `any[]` | A list of scripts applied to a Site or a Page |
| `sourceCode` | `string` | The code to be added to the site (to be hosted by Webflow). |
| `version` | `string` | A Semantic Version (SemVer) string, denoting the version of the script |

#### Example: List

```ts
const custom_codes = await client.CustomCode().list({ page_id: "example" })
```

#### Example: Create

```ts
const custom_code = await client.CustomCode().create({
  site_id: 'example_site_id',
  displayName: 'example_displayName',
  hostedLocation: 'example_hostedLocation',
  id: 'example_id',
  integrityHash: 'example_integrityHash',
  location: 'example_location',
  sourceCode: 'example_sourceCode',
  version: 'example_version',
})
```


### CustomFont

Create an instance: `const custom_font = client.CustomFont()`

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
| `axes` | `any[]` | Variable font axes. |
| `fileHash` | `string` | Lowercase hex MD5 hash of the font binary (exactly 32 characters) |
| `fileName` | `string` | The file name supplied at upload time |
| `fontDisplay` | `string` | The CSS font-display value |
| `fontFamily` | `string` | The CSS font-family name. |
| `format` | `string` | The font file format, derived from the file extension. |
| `hostedUrl` | `string` | CDN URL for the font binary |
| `id` | `string` | Unique identifier for the custom font |
| `italic` | `boolean` | Whether the font is italic |
| `weight` | `number` | The CSS font-weight value (1–1000) |

#### Example: Load

```ts
const custom_font = await client.CustomFont().load({ id: 'custom_font_id', site_id: 'site_id' })
```

#### Example: List

```ts
const custom_fonts = await client.CustomFont().list({ site_id: "example" })
```

#### Example: Create

```ts
const custom_font = await client.CustomFont().create({
  site_id: 'example_site_id',
  axes: [],
  fileHash: 'example_fileHash',
  fileName: 'example_fileName',
  fontDisplay: 'example_fontDisplay',
  fontFamily: 'example_fontFamily',
  format: 'example_format',
  hostedUrl: 'example_hostedUrl',
  id: 'example_id',
  italic: true,
  weight: 1,
})
```


### Form

Create an instance: `const form = client.Form()`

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
| `fields` | `Record<string, any>` | A collection of form field objects |
| `formElementId` | `string` | The unique ID of the Form element |
| `formId` | `string` |  |
| `formResponse` | `Record<string, any>` | The data submitted in the Form |
| `formSubmissionData` | `Record<string, any>` | An existing **hidden field** defined on the form schema, and the corresponding value to set |
| `id` | `string` | The unique ID for the Form |
| `lastUpdated` | `string` | Date that the Form was last updated on |
| `localeId` | `string` | The ID of the locale the form was submitted from. |
| `pageId` | `string` | The unique ID for the Page on which the Form is placed |
| `pageName` | `string` | The user-visible name of the Page where the Form is placed |
| `responseSettings` | `Record<string, any>` | Settings for form responses |
| `siteDomainId` | `string` | The unique ID corresponding to the site's Domain name |
| `siteId` | `string` | The unique ID of the Site the Form belongs to |
| `workspaceId` | `string` | The unique ID of the Workspace the Site belongs to |

#### Example: Load

```ts
const form = await client.Form().load({ form_submission_id: 'form_submission_id' })
```

#### Example: List

```ts
const forms = await client.Form().list({ site_id: "example" })
```


### Inventory

Create an instance: `const inventory = client.Inventory()`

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
| `quantity` | `number` | Total quantity of items remaining in inventory (if inventoryType is finite) |
| `updateQuantity` | `number` | Adds this quantity to currently store quantity. |

#### Example: Load

```ts
const inventory = await client.Inventory().load({ collection_id: 'collection_id', item_id: 'item_id' })
```


### Item

Create an instance: `const item = client.Item()`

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
| `fieldData` | `Record<string, any>` |  |
| `id` | `string` | Unique identifier for the Item |
| `isArchived` | `boolean` | Boolean determining if the Item is set to archived |
| `isDraft` | `boolean` | Sets the item's draft state. |
| `items` | `any[]` |  |
| `lastPublished` | `string` | The date the item was last published |
| `lastUpdated` | `string` | The date the item was last updated |
| `name` | `string` | Name of the Item |
| `slug` | `string` | URL structure of the Item in your site. |

#### Example: Load

```ts
const item = await client.Item().load({ id: 'item_id', collection_id: 'collection_id' })
```

#### Example: List

```ts
const items = await client.Item().list({ collection_id: "example" })
```

#### Example: Create

```ts
const item = await client.Item().create({
  collection_id: 'example_collection_id',
  name: 'example_name',
  slug: 'example_slug',
})
```


### Meta

Create an instance: `const meta = client.Meta()`

#### Operations

| Method | Description |
| --- | --- |
| `load(match)` | Load a single entity by match criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `application` | `Record<string, any>` |  |
| `authorization` | `Record<string, any>` | The Authorization object |
| `email` | `string` | The user's email address |
| `firstName` | `string` | The user's first name |
| `id` | `string` | The unique ID of the user |
| `lastName` | `string` | The user's last name |

#### Example: Load

```ts
const meta = await client.Meta().load({ id: 'meta_id' })
```


### Order

Create an instance: `const order = client.Order()`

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
| `allAddresses` | `any[]` | All addresses provided by the customer during the ordering flow. |
| `applicationFee` | `any` | The application fee assessed by the platform |
| `billingAddress` | `any` | The billing address |
| `comment` | `string` | A comment string for this Order, which is editable by API user (not used by Webflow). |
| `customData` | `any[]` | An array of additional inputs for custom order data gathering. |
| `customerInfo` | `any` | An object with the keys `fullName` and `email`. |
| `customerPaid` | `any` | The total paid by the customer |
| `disputeLastStatus` | `string` | If an order was disputed by the customer, then this key will be set with the [dispute's status](https://stripe.com/docs/api#dispute_object-status). |
| `disputeUpdatedOn` | `string` | If an Order has been disputed by the customer, this key will be set to the ISO8601 timestamp of the last update received. |
| `disputedOn` | `string` | When an Order is marked as 'disputed', this field represents the timestamp of the fulfillment in ISO8601 format. |
| `downloadFiles` | `any[]` | An array of downloadable file objects. |
| `fulfilledOn` | `string` | When an Order is marked as 'fulfilled', this field represents the timestamp of the fulfillment in ISO8601 format. |
| `hasDownloads` | `boolean` | A boolean indicating whether the order contains one or more purchased items that are downloadable. |
| `id` | `string` |  |
| `isCustomerDeleted` | `boolean` | A boolean indicating whether the customer has been deleted from the site. |
| `isShippingRequired` | `boolean` | A boolean indicating whether the order contains one or more purchased items that require shipping. |
| `metadata` | `Record<string, any>` |  |
| `netAmount` | `any` | The net amount after application fees |
| `orderComment` | `string` | A comment that the customer left when making their Order |
| `orderId` | `string` | The order ID. |
| `paymentProcessor` | `string` | A string indicating the payment processor used for this order. |
| `paypalDetails` | `Record<string, any>` |  |
| `purchasedItems` | `any[]` | An array of all things that the Customer purchased. |
| `purchasedItemsCount` | `number` | The sum of all 'count' fields in 'purchasedItems'. |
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

```ts
const order = await client.Order().load({ id: 'order_id', site_id: 'site_id' })
```

#### Example: List

```ts
const orders = await client.Order().list({ site_id: "example" })
```

#### Example: Create

```ts
const order = await client.Order().create({
  id: 'example_id',
  site_id: 'example_site_id',
})
```


### Page

Create an instance: `const page = client.Page()`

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
| `archived` | `boolean` | Whether the Page has been archived |
| `branchId` | `string` | If the Page is a Branch of another Page, this is the ID of the Branch |
| `canBranch` | `boolean` | Indicates whether the Page supports [Page Branching](https://university.webflow.com/lesson/page-branching). |
| `collectionId` | `string` | Unique identifier for a linked Collection, value will be null if the Page is not part of a Collection. |
| `createdOn` | `string` | The date the Page was created |
| `draft` | `boolean` | Whether the Page is a draft |
| `id` | `string` | Unique identifier for the Page |
| `isBranch` | `boolean` | Indicates whether the Page is a Branch of another Page [Page Branching](https://university.webflow.com/lesson/page-branching) |
| `lastUpdated` | `string` | The date the Page was most recently updated |
| `localeId` | `string` | Unique ID of the page locale |
| `openGraph` | `Record<string, any>` | Open Graph fields for the Page |
| `parentId` | `string` | Identifier of the parent folder |
| `publishedPath` | `string` | Relative path of the published page URL |
| `seo` | `Record<string, any>` | SEO-related fields for the Page |
| `siteId` | `string` | Unique identifier for the Site |
| `slug` | `string` | slug of the Page (derived from title) |
| `title` | `string` | Title of the Page |

#### Example: Load

```ts
const page = await client.Page().load({ id: 'page_id' })
```

#### Example: List

```ts
const pages = await client.Page().list({ site_id: "example" })
```

#### Example: Create

```ts
const page = await client.Page().create({
  id: 'example_id',
  locale_id: 'example_locale_id',
})
```


### Product

Create an instance: `const product = client.Product()`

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
| `category` | `any[]` | The category your product belongs to. |
| `defaultsku` | `string` | The default SKU associated with this product. |
| `description` | `string` | A description of your product |
| `ecproducttype` | `string` | <a href="https://university.webflow.com/lesson/add-and-manage-products-and-categories?topics=ecommerce#how-to-understand-product-types">Product types.</a> Enums reflect the following values in order: Physical, Digital, Service, Advanced" |
| `id` | `string` |  |
| `name` | `string` | Name of the Product |
| `product` | `Record<string, any>` | The Product object |
| `publishStatus` | `string` | Indicate whether your Product should be set as "staging" or "live" |
| `shippable` | `boolean` | Boolean determining if the Product is shippable |
| `sku` | `Record<string, any>` | The SKU object |
| `skuproperties` | `any[]` | Variant types to include in SKUs |
| `skus` | `any[]` | A list of SKU Objects |
| `slug` | `string` | URL structure of the Product in your site. |
| `taxcategory` | `string` | Product tax class |

#### Example: Load

```ts
const product = await client.Product().load({ id: 'product_id', site_id: 'site_id' })
```

#### Example: List

```ts
const products = await client.Product().list({ site_id: "example" })
```

#### Example: Create

```ts
const product = await client.Product().create({
  site_id: 'example_site_id',
  sku: {},
})
```


### ProductsSkus

Create an instance: `const products__skus = client.ProductsSkus()`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `compareatprice` | `Record<string, any>` | comparison price of SKU |
| `ecskubillingmethod` | `string` | [Billing method](https://help.webflow.com/hc/en-us/articles/33961432087955-Add-and-manage-products-and-categories#billing-methods)for the SKU |
| `ecskusubscriptionplan` | `Record<string, any>` | [Subscription plan](https://help.webflow.com/hc/en-us/articles/33961432087955-Add-and-manage-products-and-categories#subscription) for the SKU |
| `id` | `string` |  |
| `mainimage` | `string` | The URL for the main image of the SKU |
| `name` | `string` | Name of the Product |
| `price` | `Record<string, any>` | price of SKU |
| `publishStatus` | `string` | Indicate whether your Product should be set as "staging" or "live" |
| `sku` | `string` | A unique identifier for the SKU |
| `skuproperties` | `any[]` | The properties of the SKU |
| `skus` | `any[]` | An array of the SKU data your are adding |
| `skuvalues` | `Record<string, any>` | A mapping between SKU properties and their values, represented as key-value pairs. |
| `slug` | `string` | URL structure of the Product in your site. |

#### Example: Create

```ts
const products__skus = await client.ProductsSkus().create({
  product_id: 'example_product_id',
  site_id: 'example_site_id',
  name: 'example_name',
  price: {},
  skus: [],
  slug: 'example_slug',
})
```


### Setting

Create an instance: `const setting = client.Setting()`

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

```ts
const setting = await client.Setting().load({ site_id: 'site_id' })
```


### Site

Create an instance: `const site = client.Site()`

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
| `customDomains` | `any[]` |  |
| `dataCollectionEnabled` | `boolean` | Indicates if data collection is enabled for the site. |
| `dataCollectionType` | `string` | The type of data collection enabled for the site. |
| `displayName` | `string` | Name given to Site |
| `fromUrl` | `string` | The source URL path that will be redirected. |
| `id` | `string` | Unique identifier for the Site |
| `lastPublished` | `string` | Date the Site was last published |
| `lastUpdated` | `string` | Date the Site was last updated |
| `locales` | `Record<string, any>` |  |
| `name` | `string` | The name of the site |
| `parentFolderId` | `string` | The ID of the parent folder the Site exists in |
| `previewUrl` | `string` | URL of a generated image for the given Site |
| `shortName` | `string` | Slugified version of name |
| `templateName` | `string` | The workspace or marketplace template to use |
| `timeZone` | `string` | Site timezone set under Site Settings |
| `toUrl` | `string` | The target URL path where the user or client will be redirected. |
| `workspaceId` | `string` | Unique identifier for the Workspace |

#### Example: Load

```ts
const site = await client.Site().load({ id: 'site_id' })
```

#### Example: List

```ts
const sites = await client.Site().list()
```

#### Example: Create

```ts
const site = await client.Site().create({
  workspace_id: 'example_workspace_id',
  id: 'example_id',
  name: 'example_name',
})
```


### SiteActivity

Create an instance: `const site_activity = client.SiteActivity()`

#### Operations

| Method | Description |
| --- | --- |
| `list(match)` | List entities matching the criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` |  |

#### Example: List

```ts
const site_activitys = await client.SiteActivity().list({ id: "example" })
```


### Webhook

Create an instance: `const webhook = client.Webhook()`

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
| `filter` | `Record<string, any>` | Only supported for the `form_submission` trigger type. |
| `id` | `string` | Unique identifier for the Webhook registration |
| `lastTriggered` | `string` | Date the Webhook instance was last triggered |
| `name` | `string` | The name of the form you'd like to recieve notifications for. |
| `siteId` | `string` | Unique identifier for the Site the Webhook is registered in |
| `triggerType` | `string` | The type of event that triggered the request. |
| `url` | `string` | URL to send the Webhook payload to |
| `workspaceId` | `string` | Unique identifier for the Workspace the Webhook is registered in |

#### Example: Load

```ts
const webhook = await client.Webhook().load({ id: 'webhook_id' })
```

#### Example: List

```ts
const webhooks = await client.Webhook().list({ site_id: "example" })
```

#### Example: Create

```ts
const webhook = await client.Webhook().create({
  site_id: 'example_site_id',
})
```


### WorkspceAuditLog

Create an instance: `const workspce_audit_log = client.WorkspceAuditLog()`

#### Operations

| Method | Description |
| --- | --- |
| `list(match)` | List entities matching the criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `actor` | `Record<string, any>` |  |
| `timestamp` | `string` |  |
| `workspace` | `Record<string, any>` |  |

#### Example: List

```ts
const workspce_audit_logs = await client.WorkspceAuditLog().list({ workspace_id_or_slug: "example" })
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

Features are the extension mechanism. A feature is an object with a
`hooks` map. Each hook key is a pipeline stage name, and the value is
a function that receives the context.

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

### Module structure

```
webflow/
├── src/
│   ├── WebflowSDK.ts        # Main SDK class
│   ├── entity/             # Entity implementations
│   ├── feature/            # Built-in features (Base, Test, Log)
│   └── utility/            # Utility functions
├── test/                   # Test suites
└── dist/                   # Compiled output
```

Import the SDK from the package root:

```ts
import { WebflowSDK } from '@voxgig-sdk/webflow'
```

### Entity state

Entity instances are stateful. After a successful `list`, the entity
stores the returned data and match criteria internally. Subsequent
calls on the same instance can rely on this state.

```ts
const webhook = client.Webhook()
await webhook.list()

// webhook.data() now returns the webhook data from the last `list`
// webhook.match() returns the last match criteria
```

Call `make()` to create a fresh instance with the same configuration
but no stored state.

### Direct vs entity access

The entity interface handles URL construction, parameter placement,
and response parsing automatically. Use it for standard CRUD operations.

The `direct` method gives full control over the HTTP request. Use it
for non-standard endpoints, bulk operations, or any path not modelled
as an entity. The `prepare` method is useful for debugging — it
shows exactly what `direct` would send.


## Full Reference

See [REFERENCE.md](REFERENCE.md) for complete API reference
documentation including all method signatures, entity field schemas,
and detailed usage examples.
