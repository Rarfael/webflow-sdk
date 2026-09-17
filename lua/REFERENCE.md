# Webflow Lua SDK Reference

Complete API reference for the Webflow Lua SDK.


## WebflowSDK

### Constructor

```lua
local sdk = require("webflow_sdk")
local client = sdk.new(options)
```

Create a new SDK client instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `options` | `table` | SDK configuration options. |
| `options.apikey` | `string` | API key for authentication. |
| `options.base` | `string` | Base URL for API requests. |
| `options.prefix` | `string` | URL prefix appended after base. |
| `options.suffix` | `string` | URL suffix appended after path. |
| `options.headers` | `table` | Custom headers for all requests. |
| `options.feature` | `table` | Feature configuration. |
| `options.system` | `table` | System overrides (e.g. custom fetch). |


### Static Methods

#### `sdk.test(testopts?, sdkopts?)`

Create a test client with mock features active. Both arguments are optional.

```lua
local client = sdk.test()
```


### Instance Methods

#### `Analyze(data)`

Create a new `Analyze` entity instance. Pass `nil` for no initial data.

#### `Asset(data)`

Create a new `Asset` entity instance. Pass `nil` for no initial data.

#### `AssetFolder(data)`

Create a new `AssetFolder` entity instance. Pass `nil` for no initial data.

#### `Collection(data)`

Create a new `Collection` entity instance. Pass `nil` for no initial data.

#### `Comment(data)`

Create a new `Comment` entity instance. Pass `nil` for no initial data.

#### `Component(data)`

Create a new `Component` entity instance. Pass `nil` for no initial data.

#### `CustomCode(data)`

Create a new `CustomCode` entity instance. Pass `nil` for no initial data.

#### `CustomFont(data)`

Create a new `CustomFont` entity instance. Pass `nil` for no initial data.

#### `Form(data)`

Create a new `Form` entity instance. Pass `nil` for no initial data.

#### `Inventory(data)`

Create a new `Inventory` entity instance. Pass `nil` for no initial data.

#### `Item(data)`

Create a new `Item` entity instance. Pass `nil` for no initial data.

#### `Meta(data)`

Create a new `Meta` entity instance. Pass `nil` for no initial data.

#### `Order(data)`

Create a new `Order` entity instance. Pass `nil` for no initial data.

#### `Page(data)`

Create a new `Page` entity instance. Pass `nil` for no initial data.

#### `Product(data)`

Create a new `Product` entity instance. Pass `nil` for no initial data.

#### `ProductsSkus(data)`

Create a new `ProductsSkus` entity instance. Pass `nil` for no initial data.

#### `Setting(data)`

Create a new `Setting` entity instance. Pass `nil` for no initial data.

#### `Site(data)`

Create a new `Site` entity instance. Pass `nil` for no initial data.

#### `SiteActivity(data)`

Create a new `SiteActivity` entity instance. Pass `nil` for no initial data.

#### `Webhook(data)`

Create a new `Webhook` entity instance. Pass `nil` for no initial data.

#### `WorkspceAuditLog(data)`

Create a new `WorkspceAuditLog` entity instance. Pass `nil` for no initial data.

#### `options_map() -> table`

Return a deep copy of the current SDK options.

#### `get_utility() -> Utility`

Return a copy of the SDK utility object.

#### `direct(fetchargs) -> table, err`

Make a direct HTTP request to any API endpoint.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `fetchargs.path` | `string` | URL path with optional `{param}` placeholders. |
| `fetchargs.method` | `string` | HTTP method (default: `"GET"`). |
| `fetchargs.params` | `table` | Path parameter values for `{param}` substitution. |
| `fetchargs.query` | `table` | Query string parameters. |
| `fetchargs.headers` | `table` | Request headers (merged with defaults). |
| `fetchargs.body` | `any` | Request body (tables are JSON-serialized). |
| `fetchargs.ctrl` | `table` | Control options (e.g. `{ explain = true }`). |

**Returns:** `table, err`

#### `prepare(fetchargs) -> table, err`

Prepare a fetch definition without sending the request. Accepts the
same parameters as `direct()`.

**Returns:** `table, err`


---

## AnalyzeEntity

```lua
local analyze = client:Analyze(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `attributeKey` | `string` | Yes | Identifier for the dimension value. |
| `averageSeconds` | `number` | Yes | Average time on page for this bucket, in seconds, in units of the request's `metricScope`. |
| `cmsContext` | `table` | No | CMS collection-list rendering context for the event. |
| `collectionId` | `string` | No | Identifier of the CMS collection this page belongs to. |
| `componentContext` | `table` | No | Component rendering context for the event. |
| `count` | `number` | Yes | Non-negative count for this dimension value, in units of the request's `metricScope`. |
| `eventId` | `string` | Yes | Opaque identifier of the event. |
| `itemSlug` | `string` | No | Slug of the CMS item this row represents. |
| `name` | `string` | Yes | Display label for the dimension value. |
| `pageId` | `string` | Yes | Identifier of the Webflow page. |
| `pageName` | `string` | No | Display name of the associated page. |
| `pageviewCount` | `number` | Yes | Pageviews recorded for this page during the requested window. |
| `sessionCount` | `number` | Yes | Sessions attributed to this page during the requested window. |
| `timeseries` | `table` | No | Daily pageview timeseries for this page over the requested window. |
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

#### `list(reqmatch, ctrl) -> any, err`

List entities matching the given criteria. Returns an array.

```lua
local results, err = client:Analyze():list()
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `AnalyzeEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## AssetEntity

```lua
local asset = client:Asset(nil)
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
| `variants` | `table` | Yes | A list of [asset variants](https://help.webflow.com/hc/en-us/articles/33961378697107-Responsive-images) created by Webflow to serve your site responsively. |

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

#### `create(reqdata, ctrl) -> any, err`

Create a new entity with the given data.

```lua
local result, err = client:Asset():create({
  site_id = --[[ string ]],
  altText = --[[ string ]],
  contentType = --[[ string ]],
  createdOn = --[[ string ]],
  displayName = --[[ string ]],
  fileHash = --[[ string ]],
  fileName = --[[ string ]],
  hostedUrl = --[[ string ]],
  id = --[[ string ]],
  lastUpdated = --[[ string ]],
  originalFileName = --[[ string ]],
  siteId = --[[ string ]],
  size = --[[ number ]],
  variants = --[[ table ]],
})
```

#### `list(reqmatch, ctrl) -> any, err`

List entities matching the given criteria. Returns an array.

```lua
local results, err = client:Asset():list()
```

#### `load(reqmatch, ctrl) -> any, err`

Load a single entity matching the given criteria.

```lua
local result, err = client:Asset():load({ id = "asset_id" })
```

#### `remove(reqmatch, ctrl) -> any, err`

Remove the entity matching the given criteria.

```lua
local result, err = client:Asset():remove({ id = "asset_id" })
```

#### `update(reqdata, ctrl) -> any, err`

Update an existing entity. The data must include the entity `id`.

```lua
local result, err = client:Asset():update({
  id = "asset_id",
  -- Fields to update
})
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `AssetEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## AssetFolderEntity

```lua
local asset_folder = client:AssetFolder(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `assets` | `table` | No | Array of Asset instances in the folder |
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

#### `create(reqdata, ctrl) -> any, err`

Create a new entity with the given data.

```lua
local result, err = client:AssetFolder():create({
  site_id = --[[ string ]],
})
```

#### `list(reqmatch, ctrl) -> any, err`

List entities matching the given criteria. Returns an array.

```lua
local results, err = client:AssetFolder():list()
```

#### `load(reqmatch, ctrl) -> any, err`

Load a single entity matching the given criteria.

```lua
local result, err = client:AssetFolder():load({ id = "asset_folder_id" })
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `AssetFolderEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## CollectionEntity

```lua
local collection = client:Collection(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `additionalProperties` | `any` | No |  |
| `createdOn` | `string` | No | The date the collection was created |
| `displayName` | `string` | Yes | Name given to the Collection |
| `fieldGroups` | `table` | No | The list of field groups in the Collection |
| `fields` | `table` | Yes | The list of fields in the Collection |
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

### Operations

#### `create(reqdata, ctrl) -> any, err`

Create a new entity with the given data.

```lua
local result, err = client:Collection():create({
  site_id = --[[ string ]],
  displayName = --[[ string ]],
  fields = --[[ table ]],
  id = --[[ string ]],
  singularName = --[[ string ]],
})
```

#### `list(reqmatch, ctrl) -> any, err`

List entities matching the given criteria. Returns an array.

```lua
local results, err = client:Collection():list()
```

#### `load(reqmatch, ctrl) -> any, err`

Load a single entity matching the given criteria.

```lua
local result, err = client:Collection():load({ id = "collection_id" })
```

#### `remove(reqmatch, ctrl) -> any, err`

Remove the entity matching the given criteria.

```lua
local result, err = client:Collection():remove({ id = "collection_id" })
```

#### `update(reqdata, ctrl) -> any, err`

Update an existing entity. The data must include the entity `id`.

```lua
local result, err = client:Collection():update({
  id = "collection_id",
  -- Fields to update
})
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `CollectionEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## CommentEntity

```lua
local comment = client:Comment(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `author` | `table` | Yes |  |
| `breakpoint` | `string` | Yes | The breakpoint the comment was left on |
| `content` | `string` | Yes | The content of the comment reply |
| `createdOn` | `string` | Yes | The date the item was created |
| `id` | `string` | Yes | Unique identifier for the comment thread |
| `isResolved` | `boolean` | Yes | Boolean determining if the comment thread is resolved |
| `itemId` | `string` | Yes | The item unique identifier |
| `lastUpdated` | `string` | Yes | The date the item was last updated |
| `localeId` | `string` | Yes | The locale unique identifier |
| `mentionedUsers` | `table` | Yes | List of mentioned users. |
| `pageId` | `string` | Yes | The page unique identifier |
| `resolved` | `boolean` | Yes | Set to `true` to resolve the thread, or `false` to unresolve it |
| `siteId` | `string` | Yes | The site unique identifier |
| `url` | `string` | Yes | The URL of the page the comment was left on |

### Operations

#### `create(reqdata, ctrl) -> any, err`

Create a new entity with the given data.

```lua
local result, err = client:Comment():create({
  id = --[[ string ]],
  site_id = --[[ string ]],
  author = --[[ table ]],
  breakpoint = --[[ string ]],
  content = --[[ string ]],
  createdOn = --[[ string ]],
  isResolved = --[[ boolean ]],
  itemId = --[[ string ]],
  lastUpdated = --[[ string ]],
  localeId = --[[ string ]],
  mentionedUsers = --[[ table ]],
  pageId = --[[ string ]],
  resolved = --[[ boolean ]],
  siteId = --[[ string ]],
  url = --[[ string ]],
})
```

#### `list(reqmatch, ctrl) -> any, err`

List entities matching the given criteria. Returns an array.

```lua
local results, err = client:Comment():list()
```

#### `load(reqmatch, ctrl) -> any, err`

Load a single entity matching the given criteria.

```lua
local result, err = client:Comment():load({ id = "comment_id", site_id = "site_id" })
```

#### `update(reqdata, ctrl) -> any, err`

Update an existing entity. The data must include the entity `id`.

```lua
local result, err = client:Comment():update({
  id = "comment_id",
  site_id = "site_id",
  -- Fields to update
})
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `CommentEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## ComponentEntity

```lua
local component = client:Component(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `description` | `string` | No | Component Description |
| `group` | `string` | No | The group that the component belongs to |
| `id` | `string` | Yes | Unique identifier for the Component |
| `name` | `string` | No | Component Name |
| `readonly` | `boolean` | No | Indicates whether the component is read-only. |

### Operations

#### `create(reqdata, ctrl) -> any, err`

Create a new entity with the given data.

```lua
local result, err = client:Component():create({
  id = --[[ string ]],
  site_id = --[[ string ]],
})
```

#### `list(reqmatch, ctrl) -> any, err`

List entities matching the given criteria. Returns an array.

```lua
local results, err = client:Component():list()
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `ComponentEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## CustomCodeEntity

```lua
local custom_code = client:CustomCode(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `attributes` | `table` | No | Developer-specified key/value pairs to be applied as attributes to the script |
| `canCopy` | `boolean` | No | Define whether the script can be copied on site duplication and transfer |
| `createdOn` | `string` | No | Date when the Site's scripts were created |
| `displayName` | `string` | Yes | User-facing name for the script. |
| `hostedLocation` | `string` | Yes | URI for an externally hosted script location |
| `id` | `string` | Yes | ID of the registered custom code script |
| `integrityHash` | `string` | Yes | Sub-Resource Integrity Hash |
| `lastUpdated` | `string` | No | Date when the Site's scripts were last updated |
| `location` | `string` | Yes | Location of the script, either in the header or footer of the published site |
| `scripts` | `table` | No | A list of scripts applied to a Site or a Page |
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

### Operations

#### `create(reqdata, ctrl) -> any, err`

Create a new entity with the given data.

```lua
local result, err = client:CustomCode():create({
  site_id = --[[ string ]],
  displayName = --[[ string ]],
  hostedLocation = --[[ string ]],
  id = --[[ string ]],
  integrityHash = --[[ string ]],
  location = --[[ string ]],
  sourceCode = --[[ string ]],
  version = --[[ string ]],
})
```

#### `list(reqmatch, ctrl) -> any, err`

List entities matching the given criteria. Returns an array.

```lua
local results, err = client:CustomCode():list()
```

#### `remove(reqmatch, ctrl) -> any, err`

Remove the entity matching the given criteria.

```lua
local result, err = client:CustomCode():remove({ site_id = "site_id" })
```

#### `update(reqdata, ctrl) -> any, err`

Update an existing entity. The data must include the entity `id`.

```lua
local result, err = client:CustomCode():update({
  site_id = "site_id",
  -- Fields to update
})
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `CustomCodeEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## CustomFontEntity

```lua
local custom_font = client:CustomFont(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `axes` | `table` | Yes | Variable font axes. |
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

### Operations

#### `create(reqdata, ctrl) -> any, err`

Create a new entity with the given data.

```lua
local result, err = client:CustomFont():create({
  site_id = --[[ string ]],
  axes = --[[ table ]],
  fileHash = --[[ string ]],
  fileName = --[[ string ]],
  fontDisplay = --[[ string ]],
  fontFamily = --[[ string ]],
  format = --[[ string ]],
  hostedUrl = --[[ string ]],
  id = --[[ string ]],
  italic = --[[ boolean ]],
  weight = --[[ number ]],
})
```

#### `list(reqmatch, ctrl) -> any, err`

List entities matching the given criteria. Returns an array.

```lua
local results, err = client:CustomFont():list()
```

#### `load(reqmatch, ctrl) -> any, err`

Load a single entity matching the given criteria.

```lua
local result, err = client:CustomFont():load({ id = "custom_font_id", site_id = "site_id" })
```

#### `remove(reqmatch, ctrl) -> any, err`

Remove the entity matching the given criteria.

```lua
local result, err = client:CustomFont():remove({ id = "custom_font_id", site_id = "site_id" })
```

#### `update(reqdata, ctrl) -> any, err`

Update an existing entity. The data must include the entity `id`.

```lua
local result, err = client:CustomFont():update({
  id = "custom_font_id",
  site_id = "site_id",
  -- Fields to update
})
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `CustomFontEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## FormEntity

```lua
local form = client:Form(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `createdOn` | `string` | No | Date that the Form was created on |
| `dateSubmitted` | `string` | No | Date that the Form was submitted on |
| `displayName` | `string` | No | The Form name displayed on the site |
| `fields` | `table` | No | A collection of form field objects |
| `formElementId` | `string` | No | The unique ID of the Form element |
| `formId` | `string` | No |  |
| `formResponse` | `table` | No | The data submitted in the Form |
| `formSubmissionData` | `table` | No | An existing **hidden field** defined on the form schema, and the corresponding value to set |
| `id` | `string` | No | The unique ID for the Form |
| `lastUpdated` | `string` | No | Date that the Form was last updated on |
| `localeId` | `string` | No | The ID of the locale the form was submitted from. |
| `pageId` | `string` | No | The unique ID for the Page on which the Form is placed |
| `pageName` | `string` | No | The user-visible name of the Page where the Form is placed |
| `responseSettings` | `table` | No | Settings for form responses |
| `siteDomainId` | `string` | No | The unique ID corresponding to the site's Domain name |
| `siteId` | `string` | No | The unique ID of the Site the Form belongs to |
| `workspaceId` | `string` | No | The unique ID of the Workspace the Site belongs to |

### Operations

#### `list(reqmatch, ctrl) -> any, err`

List entities matching the given criteria. Returns an array.

```lua
local results, err = client:Form():list()
```

#### `load(reqmatch, ctrl) -> any, err`

Load a single entity matching the given criteria.

```lua
local result, err = client:Form():load({ form_submission_id = "form_submission_id" })
```

#### `remove(reqmatch, ctrl) -> any, err`

Remove the entity matching the given criteria.

```lua
local result, err = client:Form():remove({ form_submission_id = "form_submission_id" })
```

#### `update(reqdata, ctrl) -> any, err`

Update an existing entity. The data must include the entity `id`.

```lua
local result, err = client:Form():update({
  form_submission_id = "form_submission_id",
  -- Fields to update
})
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `FormEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## InventoryEntity

```lua
local inventory = client:Inventory(nil)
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

#### `load(reqmatch, ctrl) -> any, err`

Load a single entity matching the given criteria.

```lua
local result, err = client:Inventory():load({ collection_id = "collection_id", item_id = "item_id" })
```

#### `update(reqdata, ctrl) -> any, err`

Update an existing entity. The data must include the entity `id`.

```lua
local result, err = client:Inventory():update({
  collection_id = "collection_id",
  item_id = "item_id",
  -- Fields to update
})
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `InventoryEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## ItemEntity

```lua
local item = client:Item(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `cmsLocaleId` | `string` | No | Identifier for the locale of the CMS item |
| `createdOn` | `string` | No | The date the item was created |
| `fieldData` | `table` | No |  |
| `id` | `string` | No | Unique identifier for the Item |
| `isArchived` | `boolean` | No | Boolean determining if the Item is set to archived |
| `isDraft` | `boolean` | No | Sets the item's draft state. |
| `items` | `table` | No |  |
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

### Operations

#### `create(reqdata, ctrl) -> any, err`

Create a new entity with the given data.

```lua
local result, err = client:Item():create({
  collection_id = --[[ string ]],
  name = --[[ string ]],
  slug = --[[ string ]],
})
```

#### `list(reqmatch, ctrl) -> any, err`

List entities matching the given criteria. Returns an array.

```lua
local results, err = client:Item():list()
```

#### `load(reqmatch, ctrl) -> any, err`

Load a single entity matching the given criteria.

```lua
local result, err = client:Item():load({ id = "item_id", collection_id = "collection_id" })
```

#### `remove(reqmatch, ctrl) -> any, err`

Remove the entity matching the given criteria.

```lua
local result, err = client:Item():remove({ id = "item_id", collection_id = "collection_id" })
```

#### `update(reqdata, ctrl) -> any, err`

Update an existing entity. The data must include the entity `id`.

```lua
local result, err = client:Item():update({
  id = "item_id",
  collection_id = "collection_id",
  -- Fields to update
})
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `ItemEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## MetaEntity

```lua
local meta = client:Meta(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `application` | `table` | No |  |
| `authorization` | `table` | No | The Authorization object |
| `email` | `string` | No | The user's email address |
| `firstName` | `string` | No | The user's first name |
| `id` | `string` | No | The unique ID of the user |
| `lastName` | `string` | No | The user's last name |

### Operations

#### `load(reqmatch, ctrl) -> any, err`

Load a single entity matching the given criteria.

```lua
local result, err = client:Meta():load({ id = "meta_id" })
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `MetaEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## OrderEntity

```lua
local order = client:Order(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `acceptedOn` | `string` | No | The ISO8601 timestamp that an Order was placed. |
| `allAddresses` | `table` | No | All addresses provided by the customer during the ordering flow. |
| `applicationFee` | `any` | No | The application fee assessed by the platform |
| `billingAddress` | `any` | No | The billing address |
| `comment` | `string` | No | A comment string for this Order, which is editable by API user (not used by Webflow). |
| `customData` | `table` | No | An array of additional inputs for custom order data gathering. |
| `customerInfo` | `any` | No | An object with the keys `fullName` and `email`. |
| `customerPaid` | `any` | No | The total paid by the customer |
| `disputeLastStatus` | `string` | No | If an order was disputed by the customer, then this key will be set with the [dispute's status](https://stripe.com/docs/api#dispute_object-status). |
| `disputeUpdatedOn` | `string` | No | If an Order has been disputed by the customer, this key will be set to the ISO8601 timestamp of the last update received. |
| `disputedOn` | `string` | No | When an Order is marked as 'disputed', this field represents the timestamp of the fulfillment in ISO8601 format. |
| `downloadFiles` | `table` | No | An array of downloadable file objects. |
| `fulfilledOn` | `string` | No | When an Order is marked as 'fulfilled', this field represents the timestamp of the fulfillment in ISO8601 format. |
| `hasDownloads` | `boolean` | No | A boolean indicating whether the order contains one or more purchased items that are downloadable. |
| `id` | `string` | No |  |
| `isCustomerDeleted` | `boolean` | No | A boolean indicating whether the customer has been deleted from the site. |
| `isShippingRequired` | `boolean` | No | A boolean indicating whether the order contains one or more purchased items that require shipping. |
| `metadata` | `table` | No |  |
| `netAmount` | `any` | No | The net amount after application fees |
| `orderComment` | `string` | No | A comment that the customer left when making their Order |
| `orderId` | `string` | No | The order ID. |
| `paymentProcessor` | `string` | No | A string indicating the payment processor used for this order. |
| `paypalDetails` | `table` | No |  |
| `purchasedItems` | `table` | No | An array of all things that the Customer purchased. |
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

### Operations

#### `create(reqdata, ctrl) -> any, err`

Create a new entity with the given data.

```lua
local result, err = client:Order():create({
  id = --[[ string ]],
  site_id = --[[ string ]],
})
```

#### `list(reqmatch, ctrl) -> any, err`

List entities matching the given criteria. Returns an array.

```lua
local results, err = client:Order():list()
```

#### `load(reqmatch, ctrl) -> any, err`

Load a single entity matching the given criteria.

```lua
local result, err = client:Order():load({ id = "order_id", site_id = "site_id" })
```

#### `update(reqdata, ctrl) -> any, err`

Update an existing entity. The data must include the entity `id`.

```lua
local result, err = client:Order():update({
  id = "order_id",
  site_id = "site_id",
  -- Fields to update
})
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `OrderEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## PageEntity

```lua
local page = client:Page(nil)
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
| `openGraph` | `table` | No | Open Graph fields for the Page |
| `parentId` | `string` | No | Identifier of the parent folder |
| `publishedPath` | `string` | No | Relative path of the published page URL |
| `seo` | `table` | No | SEO-related fields for the Page |
| `siteId` | `string` | No | Unique identifier for the Site |
| `slug` | `string` | No | slug of the Page (derived from title) |
| `title` | `string` | No | Title of the Page |

### Operations

#### `create(reqdata, ctrl) -> any, err`

Create a new entity with the given data.

```lua
local result, err = client:Page():create({
  id = --[[ string ]],
  locale_id = --[[ string ]],
})
```

#### `list(reqmatch, ctrl) -> any, err`

List entities matching the given criteria. Returns an array.

```lua
local results, err = client:Page():list()
```

#### `load(reqmatch, ctrl) -> any, err`

Load a single entity matching the given criteria.

```lua
local result, err = client:Page():load({ id = "page_id" })
```

#### `remove(reqmatch, ctrl) -> any, err`

Remove the entity matching the given criteria.

```lua
local result, err = client:Page():remove({ id = "page_id" })
```

#### `update(reqdata, ctrl) -> any, err`

Update an existing entity. The data must include the entity `id`.

```lua
local result, err = client:Page():update({
  id = "page_id",
  -- Fields to update
})
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `PageEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## ProductEntity

```lua
local product = client:Product(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `category` | `table` | No | The category your product belongs to. |
| `defaultsku` | `string` | No | The default SKU associated with this product. |
| `description` | `string` | No | A description of your product |
| `ecproducttype` | `string` | No | <a href="https://university.webflow.com/lesson/add-and-manage-products-and-categories?topics=ecommerce#how-to-understand-product-types">Product types.</a> Enums reflect the following values in order: Physical, Digital, Service, Advanced" |
| `id` | `string` | No |  |
| `name` | `string` | No | Name of the Product |
| `product` | `table` | No | The Product object |
| `publishStatus` | `string` | No | Indicate whether your Product should be set as "staging" or "live" |
| `shippable` | `boolean` | No | Boolean determining if the Product is shippable |
| `sku` | `table` | Yes | The SKU object |
| `skuproperties` | `table` | No | Variant types to include in SKUs |
| `skus` | `table` | No | A list of SKU Objects |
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

#### `create(reqdata, ctrl) -> any, err`

Create a new entity with the given data.

```lua
local result, err = client:Product():create({
  site_id = --[[ string ]],
  sku = --[[ table ]],
})
```

#### `list(reqmatch, ctrl) -> any, err`

List entities matching the given criteria. Returns an array.

```lua
local results, err = client:Product():list()
```

#### `load(reqmatch, ctrl) -> any, err`

Load a single entity matching the given criteria.

```lua
local result, err = client:Product():load({ id = "product_id", site_id = "site_id" })
```

#### `update(reqdata, ctrl) -> any, err`

Update an existing entity. The data must include the entity `id`.

```lua
local result, err = client:Product():update({
  id = "product_id",
  site_id = "site_id",
  -- Fields to update
})
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `ProductEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## ProductsSkusEntity

```lua
local products__skus = client:ProductsSkus(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `compareatprice` | `table` | No | comparison price of SKU |
| `ecskubillingmethod` | `string` | No | [Billing method](https://help.webflow.com/hc/en-us/articles/33961432087955-Add-and-manage-products-and-categories#billing-methods)for the SKU |
| `ecskusubscriptionplan` | `table` | No | [Subscription plan](https://help.webflow.com/hc/en-us/articles/33961432087955-Add-and-manage-products-and-categories#subscription) for the SKU |
| `id` | `string` | No |  |
| `mainimage` | `string` | No | The URL for the main image of the SKU |
| `name` | `string` | Yes | Name of the Product |
| `price` | `table` | Yes | price of SKU |
| `publishStatus` | `string` | No | Indicate whether your Product should be set as "staging" or "live" |
| `sku` | `string` | No | A unique identifier for the SKU |
| `skuproperties` | `table` | No | The properties of the SKU |
| `skus` | `table` | Yes | An array of the SKU data your are adding |
| `skuvalues` | `table` | No | A mapping between SKU properties and their values, represented as key-value pairs. |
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

#### `create(reqdata, ctrl) -> any, err`

Create a new entity with the given data.

```lua
local result, err = client:ProductsSkus():create({
  product_id = --[[ string ]],
  site_id = --[[ string ]],
  name = --[[ string ]],
  price = --[[ table ]],
  skus = --[[ table ]],
  slug = --[[ string ]],
})
```

#### `update(reqdata, ctrl) -> any, err`

Update an existing entity. The data must include the entity `id`.

```lua
local result, err = client:ProductsSkus():update({
  id = "id",
  product_id = "product_id",
  site_id = "site_id",
  -- Fields to update
})
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `ProductsSkusEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## SettingEntity

```lua
local setting = client:Setting(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `createdOn` | `string` | No | Date that the Site was created on |
| `defaultCurrency` | `string` | No | The three-letter ISO currency code for the Site |
| `siteId` | `string` | No | The identifier of the Site |

### Operations

#### `load(reqmatch, ctrl) -> any, err`

Load a single entity matching the given criteria.

```lua
local result, err = client:Setting():load({ site_id = "site_id" })
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `SettingEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## SiteEntity

```lua
local site = client:Site(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `createdOn` | `string` | No | Date the Site was created |
| `customDomains` | `table` | No |  |
| `dataCollectionEnabled` | `boolean` | No | Indicates if data collection is enabled for the site. |
| `dataCollectionType` | `string` | No | The type of data collection enabled for the site. |
| `displayName` | `string` | No | Name given to Site |
| `fromUrl` | `string` | No | The source URL path that will be redirected. |
| `id` | `string` | Yes | Unique identifier for the Site |
| `lastPublished` | `string` | No | Date the Site was last published |
| `lastUpdated` | `string` | No | Date the Site was last updated |
| `locales` | `table` | No |  |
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

### Operations

#### `create(reqdata, ctrl) -> any, err`

Create a new entity with the given data.

```lua
local result, err = client:Site():create({
  workspace_id = --[[ string ]],
  id = --[[ string ]],
  name = --[[ string ]],
})
```

#### `list(reqmatch, ctrl) -> any, err`

List entities matching the given criteria. Returns an array.

```lua
local results, err = client:Site():list()
```

#### `load(reqmatch, ctrl) -> any, err`

Load a single entity matching the given criteria.

```lua
local result, err = client:Site():load({ id = "site_id" })
```

#### `remove(reqmatch, ctrl) -> any, err`

Remove the entity matching the given criteria.

```lua
local result, err = client:Site():remove({ id = "site_id" })
```

#### `update(reqdata, ctrl) -> any, err`

Update an existing entity. The data must include the entity `id`.

```lua
local result, err = client:Site():update({
  id = "site_id",
  -- Fields to update
})
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `SiteEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## SiteActivityEntity

```lua
local site_activity = client:SiteActivity(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | No |  |

### Operations

#### `list(reqmatch, ctrl) -> any, err`

List entities matching the given criteria. Returns an array.

```lua
local results, err = client:SiteActivity():list()
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `SiteActivityEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## WebhookEntity

```lua
local webhook = client:Webhook(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `createdOn` | `string` | No | Date the Webhook registration was created |
| `filter` | `table` | No | Only supported for the `form_submission` trigger type. |
| `id` | `string` | No | Unique identifier for the Webhook registration |
| `lastTriggered` | `string` | No | Date the Webhook instance was last triggered |
| `name` | `string` | No | The name of the form you'd like to recieve notifications for. |
| `siteId` | `string` | No | Unique identifier for the Site the Webhook is registered in |
| `triggerType` | `string` | No | The type of event that triggered the request. |
| `url` | `string` | No | URL to send the Webhook payload to |
| `workspaceId` | `string` | No | Unique identifier for the Workspace the Webhook is registered in |

### Operations

#### `create(reqdata, ctrl) -> any, err`

Create a new entity with the given data.

```lua
local result, err = client:Webhook():create({
  site_id = --[[ string ]],
})
```

#### `list(reqmatch, ctrl) -> any, err`

List entities matching the given criteria. Returns an array.

```lua
local results, err = client:Webhook():list()
```

#### `load(reqmatch, ctrl) -> any, err`

Load a single entity matching the given criteria.

```lua
local result, err = client:Webhook():load({ id = "webhook_id" })
```

#### `remove(reqmatch, ctrl) -> any, err`

Remove the entity matching the given criteria.

```lua
local result, err = client:Webhook():remove({ id = "webhook_id" })
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `WebhookEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## WorkspceAuditLogEntity

```lua
local workspce_audit_log = client:WorkspceAuditLog(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `actor` | `table` | No |  |
| `timestamp` | `string` | No |  |
| `workspace` | `table` | No |  |

### Operations

#### `list(reqmatch, ctrl) -> any, err`

List entities matching the given criteria. Returns an array.

```lua
local results, err = client:WorkspceAuditLog():list()
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `WorkspceAuditLogEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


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

```lua
local client = sdk.new({
  feature = {
    debug = { active = true },
    idempotency = { active = true },
    metrics = { active = true },
    paging = { active = true },
    ratelimit = { active = true },
    retry = { active = true },
    test = { active = true },
    timeout = { active = true },
  },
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

