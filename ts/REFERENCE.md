# Webflow TypeScript SDK Reference

Complete API reference for the Webflow TypeScript SDK.


## WebflowSDK

### Constructor

```ts
new WebflowSDK(options?: object)
```

Create a new SDK client instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `options` | `object` | SDK configuration options. |
| `options.apikey` | `string` | API key for authentication. |
| `options.base` | `string` | Base URL for API requests. |
| `options.prefix` | `string` | URL prefix appended after base. |
| `options.suffix` | `string` | URL suffix appended after path. |
| `options.headers` | `object` | Custom headers for all requests. |
| `options.feature` | `object` | Feature configuration. |
| `options.system` | `object` | System overrides (e.g. custom fetch). |


### Static Methods

#### `WebflowSDK.test(testopts?, sdkopts?)`

Create a test client with mock features active.

```ts
const client = WebflowSDK.test()
```

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `testopts` | `object` | Test feature options. |
| `sdkopts` | `object` | Additional SDK options merged with test defaults. |

**Returns:** `WebflowSDK` instance in test mode.


### Instance Methods

#### `Analyze(data?: object)`

Create a new `Analyze` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `AnalyzeEntity` instance.

#### `Asset(data?: object)`

Create a new `Asset` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `AssetEntity` instance.

#### `AssetFolder(data?: object)`

Create a new `AssetFolder` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `AssetFolderEntity` instance.

#### `Collection(data?: object)`

Create a new `Collection` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `CollectionEntity` instance.

#### `Comment(data?: object)`

Create a new `Comment` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `CommentEntity` instance.

#### `Component(data?: object)`

Create a new `Component` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `ComponentEntity` instance.

#### `CustomCode(data?: object)`

Create a new `CustomCode` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `CustomCodeEntity` instance.

#### `CustomFont(data?: object)`

Create a new `CustomFont` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `CustomFontEntity` instance.

#### `Form(data?: object)`

Create a new `Form` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `FormEntity` instance.

#### `Inventory(data?: object)`

Create a new `Inventory` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `InventoryEntity` instance.

#### `Item(data?: object)`

Create a new `Item` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `ItemEntity` instance.

#### `Meta(data?: object)`

Create a new `Meta` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `MetaEntity` instance.

#### `Order(data?: object)`

Create a new `Order` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `OrderEntity` instance.

#### `Page(data?: object)`

Create a new `Page` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `PageEntity` instance.

#### `Product(data?: object)`

Create a new `Product` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `ProductEntity` instance.

#### `ProductsSkus(data?: object)`

Create a new `ProductsSkus` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `ProductsSkusEntity` instance.

#### `Setting(data?: object)`

Create a new `Setting` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `SettingEntity` instance.

#### `Site(data?: object)`

Create a new `Site` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `SiteEntity` instance.

#### `SiteActivity(data?: object)`

Create a new `SiteActivity` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `SiteActivityEntity` instance.

#### `Webhook(data?: object)`

Create a new `Webhook` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `WebhookEntity` instance.

#### `WorkspceAuditLog(data?: object)`

Create a new `WorkspceAuditLog` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `WorkspceAuditLogEntity` instance.

#### `options()`

Return a deep copy of the current SDK options.

**Returns:** `object`

#### `utility()`

Return a copy of the SDK utility object.

**Returns:** `object`

#### `direct(fetchargs?: object)`

Make a direct HTTP request to any API endpoint.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `fetchargs.path` | `string` | URL path with optional `{param}` placeholders. |
| `fetchargs.method` | `string` | HTTP method (default: `GET`). |
| `fetchargs.params` | `object` | Path parameter values for `{param}` substitution. |
| `fetchargs.query` | `object` | Query string parameters. |
| `fetchargs.headers` | `object` | Request headers (merged with defaults). |
| `fetchargs.body` | `any` | Request body (objects are JSON-serialized). |
| `fetchargs.ctrl` | `object` | Control options (e.g. `{ explain: true }`). |

**Returns:** `Promise<{ ok, status, headers, data } | Error>`

#### `prepare(fetchargs?: object)`

Prepare a fetch definition without sending the request. Accepts the
same parameters as `direct()`.

**Returns:** `Promise<{ url, method, headers, body } | Error>`

#### `tester(testopts?, sdkopts?)`

Alias for `WebflowSDK.test()`.

**Returns:** `WebflowSDK` instance in test mode.


---

## AnalyzeEntity

```ts
const analyze = client.Analyze()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `attributeKey` | `string` | Yes | Identifier for the dimension value. |
| `averageSeconds` | `number` | Yes | Average time on page for this bucket, in seconds, in units of the request's `metricScope`. |
| `cmsContext` | `any[]` | No | CMS collection-list rendering context for the event. |
| `collectionId` | `string` | No | Identifier of the CMS collection this page belongs to. |
| `componentContext` | `any[]` | No | Component rendering context for the event. |
| `count` | `number` | Yes | Non-negative count for this dimension value, in units of the request's `metricScope`. |
| `eventId` | `string` | Yes | Opaque identifier of the event. |
| `itemSlug` | `string` | No | Slug of the CMS item this row represents. |
| `name` | `string` | Yes | Display label for the dimension value. |
| `pageId` | `string` | Yes | Identifier of the Webflow page. |
| `pageName` | `string` | No | Display name of the associated page. |
| `pageviewCount` | `number` | Yes | Pageviews recorded for this page during the requested window. |
| `sessionCount` | `number` | Yes | Sessions attributed to this page during the requested window. |
| `timeseries` | `any[]` | No | Daily pageview timeseries for this page over the requested window. |
| `timestamp` | `string` | Yes | Start of the daily bucket, in ISO 8601 / RFC 3339 format. |
| `title` | `string` | Yes | Display title for the page. |
| `userCount` | `number` | Yes | Unique users that visited this page during the requested window. |

### Field Usage by Operation

| Field | list |
| --- | --- |
| `attributeKey` | - |
| `averageSeconds` | - |
| `cmsContext` | - |
| `collectionId` | - |
| `componentContext` | - |
| `count` | - |
| `eventId` | - |
| `itemSlug` | - |
| `name` | Yes |
| `pageId` | Yes |
| `pageName` | - |
| `pageviewCount` | - |
| `sessionCount` | - |
| `timeseries` | - |
| `timestamp` | - |
| `title` | - |
| `userCount` | - |

### Operations

#### `list(match: object, ctrl?: object)`

List entities matching the given criteria. Returns an array.

```ts
const results = await client.Analyze().list({ site_id: "example", end_time: "example", start_time: "example" })
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `AnalyzeEntity` instance with the same client and
options.

#### `client()`

Return the parent `WebflowSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## AssetEntity

```ts
const asset = client.Asset()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `CacheControl` | `string` | No |  |
| `Policy` | `string` | No |  |
| `XAmzAlgorithm` | `string` | No |  |
| `XAmzCredential` | `string` | No |  |
| `XAmzDate` | `string` | No |  |
| `XAmzSignature` | `string` | No |  |
| `acl` | `string` | No |  |
| `altText` | `string` | Yes | The visual description of the asset |
| `bucket` | `string` | No |  |
| `contentType` | `string` | Yes | File format type |
| `contenttype` | `string` | No |  |
| `createdOn` | `string` | Yes | Date the asset metadata was created |
| `displayName` | `string` | Yes | Display name of the asset |
| `fileHash` | `string` | Yes | MD5 hash of the file |
| `fileName` | `string` | Yes | File name including file extension. |
| `folderId` | `string` | No | The ID of the folder the asset belongs to, or `null` if the asset is at the site root. |
| `hostedUrl` | `string` | Yes | Link to the asset |
| `id` | `string` | Yes | Unique identifier for this asset |
| `key` | `string` | No |  |
| `lastUpdated` | `string` | Yes | Date the asset metadata was last updated |
| `originalFileName` | `string` | Yes | Original file name at the time of upload |
| `parentFolder` | `string` | No | ID of the Asset folder (optional) |
| `siteId` | `string` | Yes | Unique identifier for the site that hosts this asset |
| `size` | `number` | Yes | size in bytes |
| `success_action_status` | `string` | No |  |
| `variants` | `any[]` | Yes | A list of [asset variants](https://help.webflow.com/hc/en-us/articles/33961378697107-Responsive-images) created by Webflow to serve your site responsively. |

### Field Usage by Operation

| Field | load | list | create | update | remove |
| --- | --- | --- | --- | --- | --- |
| `CacheControl` | - | - | - | - | - |
| `Policy` | - | - | - | - | - |
| `XAmzAlgorithm` | - | - | - | - | - |
| `XAmzCredential` | - | - | - | - | - |
| `XAmzDate` | - | - | - | - | - |
| `XAmzSignature` | - | - | - | - | - |
| `acl` | - | - | - | - | - |
| `altText` | - | - | - | Yes | - |
| `bucket` | - | - | - | - | - |
| `contentType` | - | - | - | - | - |
| `contenttype` | - | - | - | - | - |
| `createdOn` | - | - | - | - | - |
| `displayName` | - | - | - | Yes | - |
| `fileHash` | - | - | - | - | - |
| `fileName` | - | - | - | - | - |
| `folderId` | - | - | - | - | - |
| `hostedUrl` | - | - | - | - | - |
| `id` | - | - | - | - | - |
| `key` | - | - | - | - | - |
| `lastUpdated` | - | - | - | - | - |
| `originalFileName` | - | - | - | - | - |
| `parentFolder` | - | - | - | - | - |
| `siteId` | - | - | - | - | - |
| `size` | - | - | - | - | - |
| `success_action_status` | - | - | - | - | - |
| `variants` | - | - | - | - | - |

### Operations

#### `create(data: object, ctrl?: object)`

Create a new entity with the given data.

```ts
const result = await client.Asset().create({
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

#### `list(match: object, ctrl?: object)`

List entities matching the given criteria. Returns an array.

```ts
const results = await client.Asset().list({ site_id: "example" })
```

#### `load(match: object, ctrl?: object)`

Load a single entity matching the given criteria.

```ts
const result = await client.Asset().load({ id: 'asset_id' })
```

#### `remove(match: object, ctrl?: object)`

Remove the entity matching the given criteria.

```ts
const result = await client.Asset().remove({ id: 'asset_id' })
```

#### `update(data: object, ctrl?: object)`

Update an existing entity. The data must include the entity `id`.

```ts
const result = await client.Asset().update({
  id: 'asset_id',
  // Fields to update
})
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `AssetEntity` instance with the same client and
options.

#### `client()`

Return the parent `WebflowSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## AssetFolderEntity

```ts
const asset_folder = client.AssetFolder()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `assets` | `any[]` | No | Array of Asset instances in the folder |
| `createdOn` | `string` | No | Date that the Asset Folder was created on |
| `displayName` | `string` | No | User visible name for the Asset Folder |
| `id` | `string` | No | Unique identifier for the Asset Folder |
| `lastUpdated` | `string` | No | Date that the Asset Folder was last updated on |
| `parentFolder` | `string` | No | Pointer to parent Asset Folder (or null if root) |
| `siteId` | `string` | No | The unique ID of the site the Asset Folder belongs to |

### Field Usage by Operation

| Field | load | list | create |
| --- | --- | --- | --- |
| `assets` | - | - | - |
| `createdOn` | - | - | - |
| `displayName` | - | - | Yes |
| `id` | - | - | - |
| `lastUpdated` | - | - | - |
| `parentFolder` | - | - | - |
| `siteId` | - | - | - |

### Operations

#### `create(data: object, ctrl?: object)`

Create a new entity with the given data.

```ts
const result = await client.AssetFolder().create({
  site_id: 'example_site_id',
})
```

#### `list(match: object, ctrl?: object)`

List entities matching the given criteria. Returns an array.

```ts
const results = await client.AssetFolder().list({ site_id: "example" })
```

#### `load(match: object, ctrl?: object)`

Load a single entity matching the given criteria.

```ts
const result = await client.AssetFolder().load({ id: 'asset_folder_id' })
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `AssetFolderEntity` instance with the same client and
options.

#### `client()`

Return the parent `WebflowSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## CollectionEntity

```ts
const collection = client.Collection()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `additionalProperties` | `any` | No |  |
| `createdOn` | `string` | No | The date the collection was created |
| `displayName` | `string` | Yes | Name given to the Collection |
| `fieldGroups` | `any[]` | No | The list of field groups in the Collection |
| `fields` | `any[]` | Yes | The list of fields in the Collection |
| `helpText` | `string` | No | Additional text to help anyone filling out this field |
| `id` | `string` | Yes | Unique identifier for a Collection |
| `isRequired` | `boolean` | No | Define whether a field is required in a collection |
| `lastUpdated` | `string` | No | The date the collection was last updated |
| `singularName` | `string` | Yes | The name of one Item in Collection (e.g. |
| `slug` | `string` | No | Slug of Collection in Site URL structure |

### Field Usage by Operation

| Field | load | list | create | update | remove |
| --- | --- | --- | --- | --- | --- |
| `additionalProperties` | - | - | - | - | - |
| `createdOn` | - | - | - | - | - |
| `displayName` | - | Yes | - | Yes | - |
| `fieldGroups` | - | - | - | - | - |
| `fields` | - | - | Yes | - | - |
| `helpText` | - | - | - | - | - |
| `id` | - | - | - | - | - |
| `isRequired` | - | - | - | - | - |
| `lastUpdated` | - | - | - | - | - |
| `singularName` | - | Yes | - | Yes | - |
| `slug` | - | - | - | - | - |

### Actions

This entity exposes custom API actions in addition to the standard
operations. Select one with `$action` in the call's argument; the
remaining keys are sent as that action's payload.

| Action | Route | Call |
| --- | --- | --- |
| `field` | `/collections/{collection_id}/fields` | `client.Collection().create({ $action: 'field', ... })` |

An action returns that action's OWN response, which is not necessarily a
Collection record — check the API definition for its shape.

```ts
const result = await client.Collection().create({
  $action: 'field',
  /* ...the action's own arguments */
})
```

### Operations

#### `create(data: object, ctrl?: object)`

Create a new entity with the given data.

```ts
const result = await client.Collection().create({
  site_id: 'example_site_id',
  displayName: 'example_displayName',
  fields: [],
  id: 'example_id',
  singularName: 'example_singularName',
})
```

#### `list(match: object, ctrl?: object)`

List entities matching the given criteria. Returns an array.

```ts
const results = await client.Collection().list({ site_id: "example" })
```

#### `load(match: object, ctrl?: object)`

Load a single entity matching the given criteria.

```ts
const result = await client.Collection().load({ id: 'collection_id' })
```

#### `remove(match: object, ctrl?: object)`

Remove the entity matching the given criteria.

```ts
const result = await client.Collection().remove({ id: 'collection_id' })
```

#### `update(data: object, ctrl?: object)`

Update an existing entity. The data must include the entity `id`.

```ts
const result = await client.Collection().update({
  id: 'collection_id',
  // Fields to update
})
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `CollectionEntity` instance with the same client and
options.

#### `client()`

Return the parent `WebflowSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## CommentEntity

```ts
const comment = client.Comment()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `author` | `Record<string, any>` | Yes |  |
| `breakpoint` | `string` | Yes | The breakpoint the comment was left on |
| `content` | `string` | Yes | The content of the comment reply |
| `createdOn` | `string` | Yes | The date the item was created |
| `id` | `string` | Yes | Unique identifier for the comment thread |
| `isResolved` | `boolean` | Yes | Boolean determining if the comment thread is resolved |
| `itemId` | `string` | Yes | The item unique identifier |
| `lastUpdated` | `string` | Yes | The date the item was last updated |
| `localeId` | `string` | Yes | The locale unique identifier |
| `mentionedUsers` | `any[]` | Yes | List of mentioned users. |
| `pageId` | `string` | Yes | The page unique identifier |
| `resolved` | `boolean` | Yes | Set to `true` to resolve the thread, or `false` to unresolve it |
| `siteId` | `string` | Yes | The site unique identifier |
| `url` | `string` | Yes | The URL of the page the comment was left on |

### Actions

This entity exposes custom API actions in addition to the standard
operations. Select one with `$action` in the call's argument; the
remaining keys are sent as that action's payload.

| Action | Route | Call |
| --- | --- | --- |
| `reply` | `/sites/{site_id}/comments/{comment_thread_id}/replies` | `client.Comment().create({ $action: 'reply', ... })` |
| `reply` | `/sites/{site_id}/comments/{comment_thread_id}/replies` | `client.Comment().list({ $action: 'reply', ... })` |

An action returns that action's OWN response, which is not necessarily a
Comment record — check the API definition for its shape.

```ts
const result = await client.Comment().create({
  $action: 'reply',
  /* ...the action's own arguments */
})
```

### Operations

#### `create(data: object, ctrl?: object)`

Create a new entity with the given data.

```ts
const result = await client.Comment().create({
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

#### `list(match: object, ctrl?: object)`

List entities matching the given criteria. Returns an array.

```ts
const results = await client.Comment().list({ site_id: "example" })
```

#### `load(match: object, ctrl?: object)`

Load a single entity matching the given criteria.

```ts
const result = await client.Comment().load({ id: 'comment_id', site_id: 'site_id' })
```

#### `update(data: object, ctrl?: object)`

Update an existing entity. The data must include the entity `id`.

```ts
const result = await client.Comment().update({
  id: 'comment_id',
  site_id: 'site_id',
  // Fields to update
})
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `CommentEntity` instance with the same client and
options.

#### `client()`

Return the parent `WebflowSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## ComponentEntity

```ts
const component = client.Component()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `description` | `string` | No | Component Description |
| `group` | `string` | No | The group that the component belongs to |
| `id` | `string` | Yes | Unique identifier for the Component |
| `name` | `string` | No | Component Name |
| `readonly` | `boolean` | No | Indicates whether the component is read-only. |

### Actions

This entity exposes custom API actions in addition to the standard
operations. Select one with `$action` in the call's argument; the
remaining keys are sent as that action's payload.

| Action | Route | Call |
| --- | --- | --- |
| `dom` | `/sites/{site_id}/components/{component_id}/dom` | `client.Component().create({ $action: 'dom', ... })` |
| `property` | `/sites/{site_id}/components/{component_id}/properties` | `client.Component().create({ $action: 'property', ... })` |
| `dom` | `/sites/{site_id}/components/{component_id}/dom` | `client.Component().list({ $action: 'dom', ... })` |
| `property` | `/sites/{site_id}/components/{component_id}/properties` | `client.Component().list({ $action: 'property', ... })` |

An action returns that action's OWN response, which is not necessarily a
Component record — check the API definition for its shape.

```ts
const result = await client.Component().create({
  $action: 'dom',
  /* ...the action's own arguments */
})
```

### Operations

#### `create(data: object, ctrl?: object)`

Create a new entity with the given data.

```ts
const result = await client.Component().create({
  id: 'example_id',
  site_id: 'example_site_id',
})
```

#### `list(match: object, ctrl?: object)`

List entities matching the given criteria. Returns an array.

```ts
const results = await client.Component().list({ site_id: "example" })
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `ComponentEntity` instance with the same client and
options.

#### `client()`

Return the parent `WebflowSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## CustomCodeEntity

```ts
const custom_code = client.CustomCode()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `attributes` | `Record<string, any>` | No | Developer-specified key/value pairs to be applied as attributes to the script |
| `canCopy` | `boolean` | No | Define whether the script can be copied on site duplication and transfer |
| `createdOn` | `string` | No | Date when the Site's scripts were created |
| `displayName` | `string` | Yes | User-facing name for the script. |
| `hostedLocation` | `string` | Yes | URI for an externally hosted script location |
| `id` | `string` | Yes | ID of the registered custom code script |
| `integrityHash` | `string` | Yes | Sub-Resource Integrity Hash |
| `lastUpdated` | `string` | No | Date when the Site's scripts were last updated |
| `location` | `string` | Yes | Location of the script, either in the header or footer of the published site |
| `scripts` | `any[]` | No | A list of scripts applied to a Site or a Page |
| `sourceCode` | `string` | Yes | The code to be added to the site (to be hosted by Webflow). |
| `version` | `string` | Yes | A Semantic Version (SemVer) string, denoting the version of the script |

### Field Usage by Operation

| Field | list | create | update | remove |
| --- | --- | --- | --- | --- |
| `attributes` | - | - | - | - |
| `canCopy` | - | - | - | - |
| `createdOn` | - | - | - | - |
| `displayName` | Yes | - | - | - |
| `hostedLocation` | Yes | - | - | - |
| `id` | Yes | - | - | - |
| `integrityHash` | Yes | Yes | - | - |
| `lastUpdated` | - | - | - | - |
| `location` | - | - | - | - |
| `scripts` | - | - | - | - |
| `sourceCode` | - | - | - | - |
| `version` | Yes | - | - | - |

### Actions

This entity exposes custom API actions in addition to the standard
operations. Select one with `$action` in the call's argument; the
remaining keys are sent as that action's payload.

| Action | Route | Call |
| --- | --- | --- |
| `block` | `/sites/{site_id}/custom_code/blocks` | `client.CustomCode().list({ $action: 'block', ... })` |

An action returns that action's OWN response, which is not necessarily a
CustomCode record — check the API definition for its shape.

```ts
const result = await client.CustomCode().list({
  $action: 'block',
  /* ...the action's own arguments */
})
```

### Operations

#### `create(data: object, ctrl?: object)`

Create a new entity with the given data.

```ts
const result = await client.CustomCode().create({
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

#### `list(match: object, ctrl?: object)`

List entities matching the given criteria. Returns an array.

```ts
const results = await client.CustomCode().list({ page_id: "example" })
```

#### `remove(match: object, ctrl?: object)`

Remove the entity matching the given criteria.

```ts
const result = await client.CustomCode().remove({ site_id: 'site_id' })
```

#### `update(data: object, ctrl?: object)`

Update an existing entity. The data must include the entity `id`.

```ts
const result = await client.CustomCode().update({
  site_id: 'site_id',
  // Fields to update
})
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `CustomCodeEntity` instance with the same client and
options.

#### `client()`

Return the parent `WebflowSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## CustomFontEntity

```ts
const custom_font = client.CustomFont()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `axes` | `any[]` | Yes | Variable font axes. |
| `fileHash` | `string` | Yes | Lowercase hex MD5 hash of the font binary (exactly 32 characters) |
| `fileName` | `string` | Yes | The file name supplied at upload time |
| `fontDisplay` | `string` | Yes | The CSS font-display value |
| `fontFamily` | `string` | Yes | The CSS font-family name. |
| `format` | `string` | Yes | The font file format, derived from the file extension. |
| `hostedUrl` | `string` | Yes | CDN URL for the font binary |
| `id` | `string` | Yes | Unique identifier for the custom font |
| `italic` | `boolean` | Yes | Whether the font is italic |
| `weight` | `number` | Yes | The CSS font-weight value (1–1000) |

### Field Usage by Operation

| Field | load | list | create | update | remove |
| --- | --- | --- | --- | --- | --- |
| `axes` | - | - | Yes | - | - |
| `fileHash` | - | - | - | - | - |
| `fileName` | - | - | - | - | - |
| `fontDisplay` | - | - | - | Yes | - |
| `fontFamily` | - | - | - | Yes | - |
| `format` | - | - | - | - | - |
| `hostedUrl` | - | - | - | - | - |
| `id` | - | - | - | - | - |
| `italic` | - | - | - | Yes | - |
| `weight` | - | - | - | Yes | - |

### Actions

This entity exposes custom API actions in addition to the standard
operations. Select one with `$action` in the call's argument; the
remaining keys are sent as that action's payload.

| Action | Route | Call |
| --- | --- | --- |
| `batch_create` | `/sites/{site_id}/custom_fonts/batchCreate` | `client.CustomFont().create({ $action: 'batch_create', ... })` |
| `batch_delete` | `/sites/{site_id}/custom_fonts/batchDelete` | `client.CustomFont().create({ $action: 'batch_delete', ... })` |
| `file` | `/sites/{site_id}/custom_fonts/{font_id}/file` | `client.CustomFont().update({ $action: 'file', ... })` |

An action returns that action's OWN response, which is not necessarily a
CustomFont record — check the API definition for its shape.

```ts
const result = await client.CustomFont().create({
  $action: 'batch_create',
  /* ...the action's own arguments */
})
```

### Operations

#### `create(data: object, ctrl?: object)`

Create a new entity with the given data.

```ts
const result = await client.CustomFont().create({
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

#### `list(match: object, ctrl?: object)`

List entities matching the given criteria. Returns an array.

```ts
const results = await client.CustomFont().list({ site_id: "example" })
```

#### `load(match: object, ctrl?: object)`

Load a single entity matching the given criteria.

```ts
const result = await client.CustomFont().load({ id: 'custom_font_id', site_id: 'site_id' })
```

#### `remove(match: object, ctrl?: object)`

Remove the entity matching the given criteria.

```ts
const result = await client.CustomFont().remove({ id: 'custom_font_id', site_id: 'site_id' })
```

#### `update(data: object, ctrl?: object)`

Update an existing entity. The data must include the entity `id`.

```ts
const result = await client.CustomFont().update({
  id: 'custom_font_id',
  site_id: 'site_id',
  // Fields to update
})
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `CustomFontEntity` instance with the same client and
options.

#### `client()`

Return the parent `WebflowSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## FormEntity

```ts
const form = client.Form()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `createdOn` | `string` | No | Date that the Form was created on |
| `dateSubmitted` | `string` | No | Date that the Form was submitted on |
| `displayName` | `string` | No | The Form name displayed on the site |
| `fields` | `Record<string, any>` | No | A collection of form field objects |
| `formElementId` | `string` | No | The unique ID of the Form element |
| `formId` | `string` | No |  |
| `formResponse` | `Record<string, any>` | No | The data submitted in the Form |
| `formSubmissionData` | `Record<string, any>` | No | An existing **hidden field** defined on the form schema, and the corresponding value to set |
| `id` | `string` | No | The unique ID for the Form |
| `lastUpdated` | `string` | No | Date that the Form was last updated on |
| `localeId` | `string` | No | The ID of the locale the form was submitted from. |
| `pageId` | `string` | No | The unique ID for the Page on which the Form is placed |
| `pageName` | `string` | No | The user-visible name of the Page where the Form is placed |
| `responseSettings` | `Record<string, any>` | No | Settings for form responses |
| `siteDomainId` | `string` | No | The unique ID corresponding to the site's Domain name |
| `siteId` | `string` | No | The unique ID of the Site the Form belongs to |
| `workspaceId` | `string` | No | The unique ID of the Workspace the Site belongs to |

### Actions

This entity exposes custom API actions in addition to the standard
operations. Select one with `$action` in the call's argument; the
remaining keys are sent as that action's payload.

| Action | Route | Call |
| --- | --- | --- |
| `submission` | `/sites/{site_id}/forms/{form_id}/submissions` | `client.Form().list({ $action: 'submission', ... })` |
| `submission` | `/forms/{form_id}/submissions` | `client.Form().list({ $action: 'submission', ... })` |

An action returns that action's OWN response, which is not necessarily a
Form record — check the API definition for its shape.

```ts
const result = await client.Form().list({
  $action: 'submission',
  /* ...the action's own arguments */
})
```

### Operations

#### `list(match: object, ctrl?: object)`

List entities matching the given criteria. Returns an array.

```ts
const results = await client.Form().list({ site_id: "example" })
```

#### `load(match: object, ctrl?: object)`

Load a single entity matching the given criteria.

```ts
const result = await client.Form().load({ form_submission_id: 'form_submission_id' })
```

#### `remove(match: object, ctrl?: object)`

Remove the entity matching the given criteria.

```ts
const result = await client.Form().remove({ form_submission_id: 'form_submission_id' })
```

#### `update(data: object, ctrl?: object)`

Update an existing entity. The data must include the entity `id`.

```ts
const result = await client.Form().update({
  form_submission_id: 'form_submission_id',
  // Fields to update
})
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `FormEntity` instance with the same client and
options.

#### `client()`

Return the parent `WebflowSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## InventoryEntity

```ts
const inventory = client.Inventory()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | No | Unique identifier for a SKU item |
| `inventoryType` | `string` | No | infinite or finite |
| `quantity` | `number` | No | Total quantity of items remaining in inventory (if inventoryType is finite) |
| `updateQuantity` | `number` | No | Adds this quantity to currently store quantity. |

### Field Usage by Operation

| Field | load | update |
| --- | --- | --- |
| `id` | - | - |
| `inventoryType` | - | Yes |
| `quantity` | - | - |
| `updateQuantity` | - | - |

### Operations

#### `load(match: object, ctrl?: object)`

Load a single entity matching the given criteria.

```ts
const result = await client.Inventory().load({ collection_id: 'collection_id', item_id: 'item_id' })
```

#### `update(data: object, ctrl?: object)`

Update an existing entity. The data must include the entity `id`.

```ts
const result = await client.Inventory().update({
  collection_id: 'collection_id',
  item_id: 'item_id',
  // Fields to update
})
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `InventoryEntity` instance with the same client and
options.

#### `client()`

Return the parent `WebflowSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## ItemEntity

```ts
const item = client.Item()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `cmsLocaleId` | `string` | No | Identifier for the locale of the CMS item |
| `createdOn` | `string` | No | The date the item was created |
| `fieldData` | `Record<string, any>` | No |  |
| `id` | `string` | No | Unique identifier for the Item |
| `isArchived` | `boolean` | No | Boolean determining if the Item is set to archived |
| `isDraft` | `boolean` | No | Sets the item's draft state. |
| `items` | `any[]` | No |  |
| `lastPublished` | `string` | No | The date the item was last published |
| `lastUpdated` | `string` | No | The date the item was last updated |
| `name` | `string` | Yes | Name of the Item |
| `slug` | `string` | Yes | URL structure of the Item in your site. |

### Field Usage by Operation

| Field | load | list | create | update | remove |
| --- | --- | --- | --- | --- | --- |
| `cmsLocaleId` | - | - | - | - | - |
| `createdOn` | - | Yes | - | - | - |
| `fieldData` | - | Yes | - | - | - |
| `id` | - | Yes | - | - | - |
| `isArchived` | - | - | - | - | - |
| `isDraft` | - | - | - | - | - |
| `items` | - | - | - | - | - |
| `lastPublished` | - | Yes | - | - | - |
| `lastUpdated` | - | Yes | - | - | - |
| `name` | - | - | - | - | - |
| `slug` | - | - | - | - | - |

### Actions

This entity exposes custom API actions in addition to the standard
operations. Select one with `$action` in the call's argument; the
remaining keys are sent as that action's payload.

| Action | Route | Call |
| --- | --- | --- |
| `bulk` | `/collections/{collection_id}/items/bulk` | `client.Item().create({ $action: 'bulk', ... })` |
| `live` | `/collections/{collection_id}/items/live` | `client.Item().create({ $action: 'live', ... })` |
| `publish` | `/collections/{collection_id}/items/publish` | `client.Item().create({ $action: 'publish', ... })` |
| `live` | `/collections/{collection_id}/items/live` | `client.Item().list({ $action: 'live', ... })` |
| `live` | `/collections/{collection_id}/items/{item_id}/live` | `client.Item().load({ $action: 'live', ... })` |
| `live` | `/collections/{collection_id}/items/{item_id}/live` | `client.Item().remove({ $action: 'live', ... })` |
| `live` | `/collections/{collection_id}/items/live` | `client.Item().remove({ $action: 'live', ... })` |
| `live` | `/collections/{collection_id}/items/{item_id}/live` | `client.Item().update({ $action: 'live', ... })` |
| `live` | `/collections/{collection_id}/items/live` | `client.Item().update({ $action: 'live', ... })` |

An action returns that action's OWN response, which is not necessarily a
Item record — check the API definition for its shape.

```ts
const result = await client.Item().create({
  $action: 'bulk',
  /* ...the action's own arguments */
})
```

### Operations

#### `create(data: object, ctrl?: object)`

Create a new entity with the given data.

```ts
const result = await client.Item().create({
  collection_id: 'example_collection_id',
  name: 'example_name',
  slug: 'example_slug',
})
```

#### `list(match: object, ctrl?: object)`

List entities matching the given criteria. Returns an array.

```ts
const results = await client.Item().list({ collection_id: "example" })
```

#### `load(match: object, ctrl?: object)`

Load a single entity matching the given criteria.

```ts
const result = await client.Item().load({ id: 'item_id', collection_id: 'collection_id' })
```

#### `remove(match: object, ctrl?: object)`

Remove the entity matching the given criteria.

```ts
const result = await client.Item().remove({ id: 'item_id', collection_id: 'collection_id' })
```

#### `update(data: object, ctrl?: object)`

Update an existing entity. The data must include the entity `id`.

```ts
const result = await client.Item().update({
  id: 'item_id',
  collection_id: 'collection_id',
  // Fields to update
})
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `ItemEntity` instance with the same client and
options.

#### `client()`

Return the parent `WebflowSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## MetaEntity

```ts
const meta = client.Meta()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `application` | `Record<string, any>` | No |  |
| `authorization` | `Record<string, any>` | No | The Authorization object |
| `email` | `string` | No | The user's email address |
| `firstName` | `string` | No | The user's first name |
| `id` | `string` | No | The unique ID of the user |
| `lastName` | `string` | No | The user's last name |

### Operations

#### `load(match: object, ctrl?: object)`

Load a single entity matching the given criteria.

```ts
const result = await client.Meta().load({ id: 'meta_id' })
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `MetaEntity` instance with the same client and
options.

#### `client()`

Return the parent `WebflowSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## OrderEntity

```ts
const order = client.Order()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `acceptedOn` | `string` | No | The ISO8601 timestamp that an Order was placed. |
| `allAddresses` | `any[]` | No | All addresses provided by the customer during the ordering flow. |
| `applicationFee` | `any` | No | The application fee assessed by the platform |
| `billingAddress` | `any` | No | The billing address |
| `comment` | `string` | No | A comment string for this Order, which is editable by API user (not used by Webflow). |
| `customData` | `any[]` | No | An array of additional inputs for custom order data gathering. |
| `customerInfo` | `any` | No | An object with the keys `fullName` and `email`. |
| `customerPaid` | `any` | No | The total paid by the customer |
| `disputeLastStatus` | `string` | No | If an order was disputed by the customer, then this key will be set with the [dispute's status](https://stripe.com/docs/api#dispute_object-status). |
| `disputeUpdatedOn` | `string` | No | If an Order has been disputed by the customer, this key will be set to the ISO8601 timestamp of the last update received. |
| `disputedOn` | `string` | No | When an Order is marked as 'disputed', this field represents the timestamp of the fulfillment in ISO8601 format. |
| `downloadFiles` | `any[]` | No | An array of downloadable file objects. |
| `fulfilledOn` | `string` | No | When an Order is marked as 'fulfilled', this field represents the timestamp of the fulfillment in ISO8601 format. |
| `hasDownloads` | `boolean` | No | A boolean indicating whether the order contains one or more purchased items that are downloadable. |
| `id` | `string` | No |  |
| `isCustomerDeleted` | `boolean` | No | A boolean indicating whether the customer has been deleted from the site. |
| `isShippingRequired` | `boolean` | No | A boolean indicating whether the order contains one or more purchased items that require shipping. |
| `metadata` | `Record<string, any>` | No |  |
| `netAmount` | `any` | No | The net amount after application fees |
| `orderComment` | `string` | No | A comment that the customer left when making their Order |
| `orderId` | `string` | No | The order ID. |
| `paymentProcessor` | `string` | No | A string indicating the payment processor used for this order. |
| `paypalDetails` | `Record<string, any>` | No |  |
| `purchasedItems` | `any[]` | No | An array of all things that the Customer purchased. |
| `purchasedItemsCount` | `number` | No | The sum of all 'count' fields in 'purchasedItems'. |
| `refundedOn` | `string` | No | When an Order is marked as 'refunded', this field represents the timestamp of the fulfillment in ISO8601 format. |
| `shippingAddress` | `any` | No | The shipping address |
| `shippingProvider` | `string` | No | A string editable by the API user to note the shipping provider used (not used by Webflow). |
| `shippingTracking` | `string` | No | A string editable by the API user to note the shipping tracking number for the order (not used by Webflow). |
| `shippingTrackingURL` | `string` | No | URL to track order shipment |
| `status` | `string` | No | The status of the Order |
| `stripeCard` | `any` | No | Details on the card used to fulfill this order, if this order was finalized with Stripe. |
| `stripeDetails` | `any` | No | An object with various Stripe IDs, useful for linking into the stripe dashboard. |
| `totals` | `any` | No | An object describing various pricing totals |

### Actions

This entity exposes custom API actions in addition to the standard
operations. Select one with `$action` in the call's argument; the
remaining keys are sent as that action's payload.

| Action | Route | Call |
| --- | --- | --- |
| `fulfill` | `/sites/{site_id}/orders/{order_id}/fulfill` | `client.Order().create({ $action: 'fulfill', ... })` |
| `refund` | `/sites/{site_id}/orders/{order_id}/refund` | `client.Order().create({ $action: 'refund', ... })` |
| `unfulfill` | `/sites/{site_id}/orders/{order_id}/unfulfill` | `client.Order().create({ $action: 'unfulfill', ... })` |

An action returns that action's OWN response, which is not necessarily a
Order record — check the API definition for its shape.

```ts
const result = await client.Order().create({
  $action: 'fulfill',
  /* ...the action's own arguments */
})
```

### Operations

#### `create(data: object, ctrl?: object)`

Create a new entity with the given data.

```ts
const result = await client.Order().create({
  id: 'example_id',
  site_id: 'example_site_id',
})
```

#### `list(match: object, ctrl?: object)`

List entities matching the given criteria. Returns an array.

```ts
const results = await client.Order().list({ site_id: "example" })
```

#### `load(match: object, ctrl?: object)`

Load a single entity matching the given criteria.

```ts
const result = await client.Order().load({ id: 'order_id', site_id: 'site_id' })
```

#### `update(data: object, ctrl?: object)`

Update an existing entity. The data must include the entity `id`.

```ts
const result = await client.Order().update({
  id: 'order_id',
  site_id: 'site_id',
  // Fields to update
})
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `OrderEntity` instance with the same client and
options.

#### `client()`

Return the parent `WebflowSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## PageEntity

```ts
const page = client.Page()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `archived` | `boolean` | No | Whether the Page has been archived |
| `branchId` | `string` | No | If the Page is a Branch of another Page, this is the ID of the Branch |
| `canBranch` | `boolean` | No | Indicates whether the Page supports [Page Branching](https://university.webflow.com/lesson/page-branching). |
| `collectionId` | `string` | No | Unique identifier for a linked Collection, value will be null if the Page is not part of a Collection. |
| `createdOn` | `string` | No | The date the Page was created |
| `draft` | `boolean` | No | Whether the Page is a draft |
| `id` | `string` | Yes | Unique identifier for the Page |
| `isBranch` | `boolean` | No | Indicates whether the Page is a Branch of another Page [Page Branching](https://university.webflow.com/lesson/page-branching) |
| `lastUpdated` | `string` | No | The date the Page was most recently updated |
| `localeId` | `string` | No | Unique ID of the page locale |
| `openGraph` | `Record<string, any>` | No | Open Graph fields for the Page |
| `parentId` | `string` | No | Identifier of the parent folder |
| `publishedPath` | `string` | No | Relative path of the published page URL |
| `seo` | `Record<string, any>` | No | SEO-related fields for the Page |
| `siteId` | `string` | No | Unique identifier for the Site |
| `slug` | `string` | No | slug of the Page (derived from title) |
| `title` | `string` | No | Title of the Page |

### Actions

This entity exposes custom API actions in addition to the standard
operations. Select one with `$action` in the call's argument; the
remaining keys are sent as that action's payload.

| Action | Route | Call |
| --- | --- | --- |
| `dom` | `/pages/{page_id}/dom` | `client.Page().create({ $action: 'dom', ... })` |
| `dom` | `/pages/{page_id}/dom` | `client.Page().list({ $action: 'dom', ... })` |
| `custom_code` | `/pages/{page_id}/custom_code` | `client.Page().remove({ $action: 'custom_code', ... })` |
| `custom_code` | `/pages/{page_id}/custom_code` | `client.Page().update({ $action: 'custom_code', ... })` |

An action returns that action's OWN response, which is not necessarily a
Page record — check the API definition for its shape.

```ts
const result = await client.Page().create({
  $action: 'dom',
  /* ...the action's own arguments */
})
```

### Operations

#### `create(data: object, ctrl?: object)`

Create a new entity with the given data.

```ts
const result = await client.Page().create({
  id: 'example_id',
  locale_id: 'example_locale_id',
})
```

#### `list(match: object, ctrl?: object)`

List entities matching the given criteria. Returns an array.

```ts
const results = await client.Page().list({ site_id: "example" })
```

#### `load(match: object, ctrl?: object)`

Load a single entity matching the given criteria.

```ts
const result = await client.Page().load({ id: 'page_id' })
```

#### `remove(match: object, ctrl?: object)`

Remove the entity matching the given criteria.

```ts
const result = await client.Page().remove({ id: 'page_id' })
```

#### `update(data: object, ctrl?: object)`

Update an existing entity. The data must include the entity `id`.

```ts
const result = await client.Page().update({
  id: 'page_id',
  // Fields to update
})
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `PageEntity` instance with the same client and
options.

#### `client()`

Return the parent `WebflowSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## ProductEntity

```ts
const product = client.Product()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `category` | `any[]` | No | The category your product belongs to. |
| `defaultsku` | `string` | No | The default SKU associated with this product. |
| `description` | `string` | No | A description of your product |
| `ecproducttype` | `string` | No | <a href="https://university.webflow.com/lesson/add-and-manage-products-and-categories?topics=ecommerce#how-to-understand-product-types">Product types.</a> Enums reflect the following values in order: Physical, Digital, Service, Advanced" |
| `id` | `string` | No |  |
| `name` | `string` | No | Name of the Product |
| `product` | `Record<string, any>` | No | The Product object |
| `publishStatus` | `string` | No | Indicate whether your Product should be set as "staging" or "live" |
| `shippable` | `boolean` | No | Boolean determining if the Product is shippable |
| `sku` | `Record<string, any>` | Yes | The SKU object |
| `skuproperties` | `any[]` | No | Variant types to include in SKUs |
| `skus` | `any[]` | No | A list of SKU Objects |
| `slug` | `string` | No | URL structure of the Product in your site. |
| `taxcategory` | `string` | No | Product tax class |

### Field Usage by Operation

| Field | load | list | create | update |
| --- | --- | --- | --- | --- |
| `category` | - | - | - | - |
| `defaultsku` | - | - | - | - |
| `description` | - | - | - | - |
| `ecproducttype` | - | - | - | - |
| `id` | - | - | - | - |
| `name` | - | - | - | - |
| `product` | - | - | Yes | - |
| `publishStatus` | - | - | - | - |
| `shippable` | - | - | - | - |
| `sku` | - | - | - | Yes |
| `skuproperties` | - | - | - | - |
| `skus` | - | - | - | - |
| `slug` | - | - | - | - |
| `taxcategory` | - | - | - | - |

### Operations

#### `create(data: object, ctrl?: object)`

Create a new entity with the given data.

```ts
const result = await client.Product().create({
  site_id: 'example_site_id',
  sku: {},
})
```

#### `list(match: object, ctrl?: object)`

List entities matching the given criteria. Returns an array.

```ts
const results = await client.Product().list({ site_id: "example" })
```

#### `load(match: object, ctrl?: object)`

Load a single entity matching the given criteria.

```ts
const result = await client.Product().load({ id: 'product_id', site_id: 'site_id' })
```

#### `update(data: object, ctrl?: object)`

Update an existing entity. The data must include the entity `id`.

```ts
const result = await client.Product().update({
  id: 'product_id',
  site_id: 'site_id',
  // Fields to update
})
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `ProductEntity` instance with the same client and
options.

#### `client()`

Return the parent `WebflowSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## ProductsSkusEntity

```ts
const products__skus = client.ProductsSkus()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `compareatprice` | `Record<string, any>` | No | comparison price of SKU |
| `ecskubillingmethod` | `string` | No | [Billing method](https://help.webflow.com/hc/en-us/articles/33961432087955-Add-and-manage-products-and-categories#billing-methods)for the SKU |
| `ecskusubscriptionplan` | `Record<string, any>` | No | [Subscription plan](https://help.webflow.com/hc/en-us/articles/33961432087955-Add-and-manage-products-and-categories#subscription) for the SKU |
| `id` | `string` | No |  |
| `mainimage` | `string` | No | The URL for the main image of the SKU |
| `name` | `string` | Yes | Name of the Product |
| `price` | `Record<string, any>` | Yes | price of SKU |
| `publishStatus` | `string` | No | Indicate whether your Product should be set as "staging" or "live" |
| `sku` | `string` | No | A unique identifier for the SKU |
| `skuproperties` | `any[]` | No | The properties of the SKU |
| `skus` | `any[]` | Yes | An array of the SKU data your are adding |
| `skuvalues` | `Record<string, any>` | No | A mapping between SKU properties and their values, represented as key-value pairs. |
| `slug` | `string` | Yes | URL structure of the Product in your site. |

### Field Usage by Operation

| Field | create | update |
| --- | --- | --- |
| `compareatprice` | - | - |
| `ecskubillingmethod` | - | - |
| `ecskusubscriptionplan` | - | - |
| `id` | - | - |
| `mainimage` | - | - |
| `name` | - | - |
| `price` | - | - |
| `publishStatus` | - | - |
| `sku` | - | Yes |
| `skuproperties` | - | - |
| `skus` | - | - |
| `skuvalues` | - | - |
| `slug` | - | - |

### Operations

#### `create(data: object, ctrl?: object)`

Create a new entity with the given data.

```ts
const result = await client.ProductsSkus().create({
  product_id: 'example_product_id',
  site_id: 'example_site_id',
  name: 'example_name',
  price: {},
  skus: [],
  slug: 'example_slug',
})
```

#### `update(data: object, ctrl?: object)`

Update an existing entity. The data must include the entity `id`.

```ts
const result = await client.ProductsSkus().update({
  id: 'id',
  product_id: 'product_id',
  site_id: 'site_id',
  // Fields to update
})
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `ProductsSkusEntity` instance with the same client and
options.

#### `client()`

Return the parent `WebflowSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## SettingEntity

```ts
const setting = client.Setting()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `createdOn` | `string` | No | Date that the Site was created on |
| `defaultCurrency` | `string` | No | The three-letter ISO currency code for the Site |
| `siteId` | `string` | No | The identifier of the Site |

### Operations

#### `load(match: object, ctrl?: object)`

Load a single entity matching the given criteria.

```ts
const result = await client.Setting().load({ site_id: 'site_id' })
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `SettingEntity` instance with the same client and
options.

#### `client()`

Return the parent `WebflowSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## SiteEntity

```ts
const site = client.Site()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `createdOn` | `string` | No | Date the Site was created |
| `customDomains` | `any[]` | No |  |
| `dataCollectionEnabled` | `boolean` | No | Indicates if data collection is enabled for the site. |
| `dataCollectionType` | `string` | No | The type of data collection enabled for the site. |
| `displayName` | `string` | No | Name given to Site |
| `fromUrl` | `string` | No | The source URL path that will be redirected. |
| `id` | `string` | Yes | Unique identifier for the Site |
| `lastPublished` | `string` | No | Date the Site was last published |
| `lastUpdated` | `string` | No | Date the Site was last updated |
| `locales` | `Record<string, any>` | No |  |
| `name` | `string` | Yes | The name of the site |
| `parentFolderId` | `string` | No | The ID of the parent folder the Site exists in |
| `previewUrl` | `string` | No | URL of a generated image for the given Site |
| `shortName` | `string` | No | Slugified version of name |
| `templateName` | `string` | No | The workspace or marketplace template to use |
| `timeZone` | `string` | No | Site timezone set under Site Settings |
| `toUrl` | `string` | No | The target URL path where the user or client will be redirected. |
| `workspaceId` | `string` | No | Unique identifier for the Workspace |

### Field Usage by Operation

| Field | load | list | create | update | remove |
| --- | --- | --- | --- | --- | --- |
| `createdOn` | - | - | - | - | - |
| `customDomains` | - | - | - | - | - |
| `dataCollectionEnabled` | - | - | - | - | - |
| `dataCollectionType` | - | - | - | - | - |
| `displayName` | - | - | - | - | - |
| `fromUrl` | - | - | - | - | - |
| `id` | - | - | - | Yes | - |
| `lastPublished` | - | - | - | - | - |
| `lastUpdated` | - | - | - | - | - |
| `locales` | - | - | - | - | - |
| `name` | - | - | - | Yes | - |
| `parentFolderId` | - | - | - | - | - |
| `previewUrl` | - | - | - | - | - |
| `shortName` | - | - | - | - | - |
| `templateName` | - | - | - | - | - |
| `timeZone` | - | - | - | - | - |
| `toUrl` | - | - | - | - | - |
| `workspaceId` | - | - | - | - | - |

### Actions

This entity exposes custom API actions in addition to the standard
operations. Select one with `$action` in the call's argument; the
remaining keys are sent as that action's payload.

| Action | Route | Call |
| --- | --- | --- |
| `publish` | `/sites/{site_id}/publish` | `client.Site().create({ $action: 'publish', ... })` |
| `redirect` | `/sites/{site_id}/redirects` | `client.Site().create({ $action: 'redirect', ... })` |
| `custom_domain` | `/sites/{site_id}/custom_domains` | `client.Site().list({ $action: 'custom_domain', ... })` |
| `integration_google_tag` | `/sites/{site_id}/integrations/google_tags` | `client.Site().list({ $action: 'integration_google_tag', ... })` |
| `redirect` | `/sites/{site_id}/redirects` | `client.Site().list({ $action: 'redirect', ... })` |
| `robots_txt` | `/sites/{site_id}/robots_txt` | `client.Site().list({ $action: 'robots_txt', ... })` |
| `plan` | `/sites/{site_id}/plan` | `client.Site().load({ $action: 'plan', ... })` |
| `integration_google_tag` | `/sites/{site_id}/integrations/google_tags` | `client.Site().remove({ $action: 'integration_google_tag', ... })` |
| `robots_txt` | `/sites/{site_id}/robots_txt` | `client.Site().remove({ $action: 'robots_txt', ... })` |
| `well_known` | `/sites/{site_id}/well_known` | `client.Site().remove({ $action: 'well_known', ... })` |
| `integration_google_tag` | `/sites/{site_id}/integrations/google_tags` | `client.Site().update({ $action: 'integration_google_tag', ... })` |
| `robots_txt` | `/sites/{site_id}/robots_txt` | `client.Site().update({ $action: 'robots_txt', ... })` |
| `robots_txt` | `/sites/{site_id}/robots_txt` | `client.Site().update({ $action: 'robots_txt', ... })` |
| `well_known` | `/sites/{site_id}/well_known` | `client.Site().update({ $action: 'well_known', ... })` |

An action returns that action's OWN response, which is not necessarily a
Site record — check the API definition for its shape.

```ts
const result = await client.Site().create({
  $action: 'publish',
  /* ...the action's own arguments */
})
```

### Operations

#### `create(data: object, ctrl?: object)`

Create a new entity with the given data.

```ts
const result = await client.Site().create({
  workspace_id: 'example_workspace_id',
  id: 'example_id',
  name: 'example_name',
})
```

#### `list(match: object, ctrl?: object)`

List entities matching the given criteria. Returns an array.

```ts
const results = await client.Site().list()
```

#### `load(match: object, ctrl?: object)`

Load a single entity matching the given criteria.

```ts
const result = await client.Site().load({ id: 'site_id' })
```

#### `remove(match: object, ctrl?: object)`

Remove the entity matching the given criteria.

```ts
const result = await client.Site().remove({ id: 'site_id' })
```

#### `update(data: object, ctrl?: object)`

Update an existing entity. The data must include the entity `id`.

```ts
const result = await client.Site().update({
  id: 'site_id',
  // Fields to update
})
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `SiteEntity` instance with the same client and
options.

#### `client()`

Return the parent `WebflowSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## SiteActivityEntity

```ts
const site_activity = client.SiteActivity()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | No |  |

### Actions

This entity exposes custom API actions in addition to the standard
operations. Select one with `$action` in the call's argument; the
remaining keys are sent as that action's payload.

| Action | Route | Call |
| --- | --- | --- |
| `activity_logs` | `/sites/{site_id}/activity_logs` | `client.SiteActivity().list({ $action: 'activity_logs', ... })` |

An action returns that action's OWN response, which is not necessarily a
SiteActivity record — check the API definition for its shape.

```ts
const result = await client.SiteActivity().list({
  $action: 'activity_logs',
  /* ...the action's own arguments */
})
```

### Operations

#### `list(match: object, ctrl?: object)`

List entities matching the given criteria. Returns an array.

```ts
const results = await client.SiteActivity().list({ id: "example" })
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `SiteActivityEntity` instance with the same client and
options.

#### `client()`

Return the parent `WebflowSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## WebhookEntity

```ts
const webhook = client.Webhook()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `createdOn` | `string` | No | Date the Webhook registration was created |
| `filter` | `Record<string, any>` | No | Only supported for the `form_submission` trigger type. |
| `id` | `string` | No | Unique identifier for the Webhook registration |
| `lastTriggered` | `string` | No | Date the Webhook instance was last triggered |
| `name` | `string` | No | The name of the form you'd like to recieve notifications for. |
| `siteId` | `string` | No | Unique identifier for the Site the Webhook is registered in |
| `triggerType` | `string` | No | The type of event that triggered the request. |
| `url` | `string` | No | URL to send the Webhook payload to |
| `workspaceId` | `string` | No | Unique identifier for the Workspace the Webhook is registered in |

### Operations

#### `create(data: object, ctrl?: object)`

Create a new entity with the given data.

```ts
const result = await client.Webhook().create({
  site_id: 'example_site_id',
})
```

#### `list(match: object, ctrl?: object)`

List entities matching the given criteria. Returns an array.

```ts
const results = await client.Webhook().list({ site_id: "example" })
```

#### `load(match: object, ctrl?: object)`

Load a single entity matching the given criteria.

```ts
const result = await client.Webhook().load({ id: 'webhook_id' })
```

#### `remove(match: object, ctrl?: object)`

Remove the entity matching the given criteria.

```ts
const result = await client.Webhook().remove({ id: 'webhook_id' })
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `WebhookEntity` instance with the same client and
options.

#### `client()`

Return the parent `WebflowSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## WorkspceAuditLogEntity

```ts
const workspce_audit_log = client.WorkspceAuditLog()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `actor` | `Record<string, any>` | No |  |
| `timestamp` | `string` | No |  |
| `workspace` | `Record<string, any>` | No |  |

### Operations

#### `list(match: object, ctrl?: object)`

List entities matching the given criteria. Returns an array.

```ts
const results = await client.WorkspceAuditLog().list({ workspace_id_or_slug: "example" })
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `WorkspceAuditLogEntity` instance with the same client and
options.

#### `client()`

Return the parent `WebflowSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## Features

| Feature | Version | Description |
| --- | --- | --- |
| `debug` | 0.0.1 | Request/response capture ring buffer for debugging |
| `idempotency` | 0.0.1 | Idempotency keys for safe retries of mutating operations |
| `metrics` | 0.0.1 | Statistics capture: per-operation counters and latency |
| `paging` | 0.0.1 | Pagination signals for list operations |
| `ratelimit` | 0.0.1 | Client-side rate limiting via a token bucket |
| `retry` | 0.0.1 | Automatic retry of transient failures with exponential backoff |
| `test` | 0.0.1 | In-memory mock transport for testing without a live server |
| `timeout` | 0.0.1 | Per-request timeout with transport abort |


Features are activated via the `feature` option:

```ts
const client = new WebflowSDK({
  feature: {
    debug: { active: true },
    idempotency: { active: true },
    metrics: { active: true },
    paging: { active: true },
    ratelimit: { active: true },
    retry: { active: true },
    test: { active: true },
    timeout: { active: true },
  }
})
```


### Configuring features

Each feature is inactive until switched on, and an SDK with no feature
configured does no feature work at all. Every option below keeps its default
unless you name it.

The array form of \`feature\` is significant: several features wrap the
transport, and the order you list them in is the order they nest.

#### Ordering

`ratelimit`, `retry`, `timeout` wrap the transport. Each
wraps whatever is already installed, so **activation order is nesting order**:
a feature activated later sits OUTSIDE one activated earlier, and sees the call
first.

That decides behaviour, not just sequence: a feature that short-circuits the
call, such as a cache serving a hit, stops every feature nested inside it from
ever seeing that call.

`debug`, `idempotency`, `metrics`, `paging`, `test` attach to pipeline hooks
rather than the transport, so their order does not affect what they observe.

#### `debug`

Request/response capture ring buffer for debugging.

**Configuration**

| Option | Default |
|---|---|
| `active` | `false` |
| `max` | `100` |
| `redact` | `['authorization', 'cookie', 'set-cookie', 'api-key', 'apikey', 'x-api-key', 'idempotency-key']` |

| Option | Type |
|---|---|
| `now` | function |
| `onEntry` | function |

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.debug.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Attaches to pipeline hooks, not the transport, so activation order does
  not change what it observes.
- Inactive by default: leaving it out costs nothing at runtime.

#### `idempotency`

Idempotency keys for safe retries of mutating operations.

**Configuration**

| Option | Default |
|---|---|
| `active` | `false` |
| `header` | `'Idempotency-Key'` |
| `methods` | `['POST', 'PUT', 'PATCH', 'DELETE']` |
| `ops` | `['create', 'update', 'remove']` |

| Option | Type |
|---|---|
| `keygen` | function |

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.idempotency.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Attaches to pipeline hooks, not the transport, so activation order does
  not change what it observes.
- Inactive by default: leaving it out costs nothing at runtime.

#### `metrics`

Statistics capture: per-operation counters and latency.

**Configuration**

| Option | Default |
|---|---|
| `active` | `false` |

| Option | Type |
|---|---|
| `now` | function |

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.metrics.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Attaches to pipeline hooks, not the transport, so activation order does
  not change what it observes.
- Inactive by default: leaving it out costs nothing at runtime.

#### `paging`

Pagination signals for list operations.

**Configuration**

| Option | Default |
|---|---|
| `active` | `false` |
| `afterVar` | `'after'` |
| `cursorParam` | `'cursor'` |
| `firstVar` | `'first'` |
| `limitParam` | `'limit'` |
| `pageParam` | `'page'` |
| `startPage` | `1` |

| Option | Type |
|---|---|
| `limit` | number |
| `ops` | list |

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.paging.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Attaches to pipeline hooks, not the transport, so activation order does
  not change what it observes.
- Inactive by default: leaving it out costs nothing at runtime.

#### `ratelimit`

Client-side rate limiting via a token bucket.

**Configuration**

| Option | Default |
|---|---|
| `active` | `false` |
| `burst` | `5` |
| `rate` | `5` |

| Option | Type |
|---|---|
| `now` | function |
| `sleep` | function |

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.ratelimit.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Wraps the transport: its place in the activation order decides what it
  sees. See [Ordering](#ordering) above.
- Inactive by default: leaving it out costs nothing at runtime.

#### `retry`

Automatic retry of transient failures with exponential backoff.

**Configuration**

| Option | Default |
|---|---|
| `active` | `false` |
| `factor` | `2` |
| `maxDelay` | `2000` |
| `minDelay` | `50` |
| `retries` | `2` |
| `statuses` | `[408, 425, 429, 500, 502, 503, 504]` |

| Option | Type |
|---|---|
| `jitter` | boolean |
| `sleep` | function |

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.retry.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Wraps the transport: its place in the activation order decides what it
  sees. See [Ordering](#ordering) above.
- Inactive by default: leaving it out costs nothing at runtime.

#### `test`

In-memory mock transport for testing without a live server.

**Configuration**

| Option | Default |
|---|---|
| `active` | `false` |

| Option | Type |
|---|---|
| `entity` | map |
| `net` | map |

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.test.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Attaches to pipeline hooks, not the transport, so activation order does
  not change what it observes.
- Installs the BASE transport that the wrapping features wrap, so it must be
  activated before them.
- Inactive by default: leaving it out costs nothing at runtime.

#### `timeout`

Per-request timeout with transport abort.

**Configuration**

| Option | Default |
|---|---|
| `active` | `false` |
| `ms` | `30000` |

| Option | Type |
|---|---|
| `clearTimer` | function |
| `setTimer` | function |

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.timeout.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Wraps the transport: its place in the activation order decides what it
  sees. See [Ordering](#ordering) above.
- Inactive by default: leaving it out costs nothing at runtime.

