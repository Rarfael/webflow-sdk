# Webflow Golang SDK Reference

Complete API reference for the Webflow Golang SDK.


## WebflowSDK

### Constructor

```go
func NewWebflowSDK(options map[string]any) *WebflowSDK
```

Create a new SDK client instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `options` | `map[string]any` | SDK configuration options. |
| `options["apikey"]` | `string` | API key for authentication. |
| `options["base"]` | `string` | Base URL for API requests. |
| `options["prefix"]` | `string` | URL prefix appended after base. |
| `options["suffix"]` | `string` | URL suffix appended after path. |
| `options["headers"]` | `map[string]any` | Custom headers for all requests. |
| `options["feature"]` | `map[string]any` | Feature configuration. |
| `options["system"]` | `map[string]any` | System overrides (e.g. custom fetch). |


### Static Methods

#### `Test() *WebflowSDK`

No-arg convenience constructor for the common no-options test case.

```go
client := sdk.Test()
```

#### `TestSDK(testopts, sdkopts map[string]any) *WebflowSDK`

Test client with options. Both arguments may be `nil`.

```go
client := sdk.TestSDK(testopts, sdkopts)
```


### Instance Methods

#### `Analyze(data map[string]any) WebflowEntity`

Create a new `Analyze` entity instance. Pass `nil` for no initial data.

#### `Asset(data map[string]any) WebflowEntity`

Create a new `Asset` entity instance. Pass `nil` for no initial data.

#### `AssetFolder(data map[string]any) WebflowEntity`

Create a new `AssetFolder` entity instance. Pass `nil` for no initial data.

#### `Collection(data map[string]any) WebflowEntity`

Create a new `Collection` entity instance. Pass `nil` for no initial data.

#### `Comment(data map[string]any) WebflowEntity`

Create a new `Comment` entity instance. Pass `nil` for no initial data.

#### `Component(data map[string]any) WebflowEntity`

Create a new `Component` entity instance. Pass `nil` for no initial data.

#### `CustomCode(data map[string]any) WebflowEntity`

Create a new `CustomCode` entity instance. Pass `nil` for no initial data.

#### `CustomFont(data map[string]any) WebflowEntity`

Create a new `CustomFont` entity instance. Pass `nil` for no initial data.

#### `Form(data map[string]any) WebflowEntity`

Create a new `Form` entity instance. Pass `nil` for no initial data.

#### `Inventory(data map[string]any) WebflowEntity`

Create a new `Inventory` entity instance. Pass `nil` for no initial data.

#### `Item(data map[string]any) WebflowEntity`

Create a new `Item` entity instance. Pass `nil` for no initial data.

#### `Meta(data map[string]any) WebflowEntity`

Create a new `Meta` entity instance. Pass `nil` for no initial data.

#### `Order(data map[string]any) WebflowEntity`

Create a new `Order` entity instance. Pass `nil` for no initial data.

#### `Page(data map[string]any) WebflowEntity`

Create a new `Page` entity instance. Pass `nil` for no initial data.

#### `Product(data map[string]any) WebflowEntity`

Create a new `Product` entity instance. Pass `nil` for no initial data.

#### `ProductsSkus(data map[string]any) WebflowEntity`

Create a new `ProductsSkus` entity instance. Pass `nil` for no initial data.

#### `Setting(data map[string]any) WebflowEntity`

Create a new `Setting` entity instance. Pass `nil` for no initial data.

#### `Site(data map[string]any) WebflowEntity`

Create a new `Site` entity instance. Pass `nil` for no initial data.

#### `SiteActivity(data map[string]any) WebflowEntity`

Create a new `SiteActivity` entity instance. Pass `nil` for no initial data.

#### `Webhook(data map[string]any) WebflowEntity`

Create a new `Webhook` entity instance. Pass `nil` for no initial data.

#### `WorkspceAuditLog(data map[string]any) WebflowEntity`

Create a new `WorkspceAuditLog` entity instance. Pass `nil` for no initial data.

#### `OptionsMap() map[string]any`

Return a deep copy of the current SDK options.

#### `GetUtility() *Utility`

Return a copy of the SDK utility object.

#### `Direct(fetchargs map[string]any) (map[string]any, error)`

Make a direct HTTP request to any API endpoint.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `fetchargs["path"]` | `string` | URL path with optional `{param}` placeholders. |
| `fetchargs["method"]` | `string` | HTTP method (default: `"GET"`). |
| `fetchargs["params"]` | `map[string]any` | Path parameter values for `{param}` substitution. |
| `fetchargs["query"]` | `map[string]any` | Query string parameters. |
| `fetchargs["headers"]` | `map[string]any` | Request headers (merged with defaults). |
| `fetchargs["body"]` | `any` | Request body (maps are JSON-serialized). |
| `fetchargs["ctrl"]` | `map[string]any` | Control options (e.g. `map[string]any{"explain": true}`). |

**Returns:** `(map[string]any, error)`

#### `Prepare(fetchargs map[string]any) (map[string]any, error)`

Prepare a fetch definition without sending the request. Accepts the
same parameters as `Direct()`.

**Returns:** `(map[string]any, error)`


---

## AnalyzeEntity

```go
analyze := client.Analyze(nil)
fmt.Println(analyze.GetName()) // "analyze"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `attributeKey` | `string` | Yes | Identifier for the dimension value. |
| `averageSeconds` | `float64` | Yes | Average time on page for this bucket, in seconds, in units of the request's `metricScope`. |
| `cmsContext` | `[]any` | No | CMS collection-list rendering context for the event. |
| `collectionId` | `string` | No | Identifier of the CMS collection this page belongs to. |
| `componentContext` | `[]any` | No | Component rendering context for the event. |
| `count` | `int` | Yes | Non-negative count for this dimension value, in units of the request's `metricScope`. |
| `eventId` | `string` | Yes | Opaque identifier of the event. |
| `itemSlug` | `string` | No | Slug of the CMS item this row represents. |
| `name` | `string` | Yes | Display label for the dimension value. |
| `pageId` | `string` | Yes | Identifier of the Webflow page. |
| `pageName` | `string` | No | Display name of the associated page. |
| `pageviewCount` | `int` | Yes | Pageviews recorded for this page during the requested window. |
| `sessionCount` | `int` | Yes | Sessions attributed to this page during the requested window. |
| `timeseries` | `[]any` | No | Daily pageview timeseries for this page over the requested window. |
| `timestamp` | `string` | Yes | Start of the daily bucket, in ISO 8601 / RFC 3339 format. |
| `title` | `string` | Yes | Display title for the page. |
| `userCount` | `int` | Yes | Unique users that visited this page during the requested window. |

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

#### `List(reqmatch, ctrl map[string]any) (any, error)`

List entities matching the given criteria. Returns an array.

```go
results, err := client.Analyze(nil).List(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(results)
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `AnalyzeEntity` instance with the same client and
options.

#### `GetName() string`

Return the entity name.


---

## AssetEntity

```go
asset := client.Asset(nil)
fmt.Println(asset.GetName()) // "asset"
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
| `size` | `int` | Yes | size in bytes |
| `success_action_status` | `string` | No |  |
| `variants` | `[]any` | Yes | A list of [asset variants](https://help.webflow.com/hc/en-us/articles/33961378697107-Responsive-images) created by Webflow to serve your site responsively. |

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

#### `List(reqmatch, ctrl map[string]any) (any, error)`

List entities matching the given criteria. Returns an array.

```go
results, err := client.Asset(nil).List(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(results)
```

#### `Load(reqmatch, ctrl map[string]any) (any, error)`

Load a single entity matching the given criteria.

```go
result, err := client.Asset(nil).Load(map[string]any{"id": "asset_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```

#### `Create(reqdata, ctrl map[string]any) (any, error)`

Create a new entity with the given data.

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

#### `Update(reqdata, ctrl map[string]any) (any, error)`

Update an existing entity. The data must include the entity `id`.

```go
result, err := client.Asset(nil).Update(map[string]any{
    "id": "asset_id",
    // Fields to update
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```

#### `Remove(reqmatch, ctrl map[string]any) (any, error)`

Remove the entity matching the given criteria.

```go
result, err := client.Asset(nil).Remove(map[string]any{"id": "asset_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `AssetEntity` instance with the same client and
options.

#### `GetName() string`

Return the entity name.


---

## AssetFolderEntity

```go
assetFolder := client.AssetFolder(nil)
fmt.Println(assetFolder.GetName()) // "asset_folder"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `assets` | `[]any` | No | Array of Asset instances in the folder |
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

#### `List(reqmatch, ctrl map[string]any) (any, error)`

List entities matching the given criteria. Returns an array.

```go
results, err := client.AssetFolder(nil).List(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(results)
```

#### `Load(reqmatch, ctrl map[string]any) (any, error)`

Load a single entity matching the given criteria.

```go
result, err := client.AssetFolder(nil).Load(map[string]any{"id": "asset_folder_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```

#### `Create(reqdata, ctrl map[string]any) (any, error)`

Create a new entity with the given data.

```go
result, err := client.AssetFolder(nil).Create(map[string]any{
    "site_id": "example_site_id",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `AssetFolderEntity` instance with the same client and
options.

#### `GetName() string`

Return the entity name.


---

## CollectionEntity

```go
collection := client.Collection(nil)
fmt.Println(collection.GetName()) // "collection"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `additionalProperties` | `any` | No |  |
| `createdOn` | `string` | No | The date the collection was created |
| `displayName` | `string` | Yes | Name given to the Collection |
| `fieldGroups` | `[]any` | No | The list of field groups in the Collection |
| `fields` | `[]any` | Yes | The list of fields in the Collection |
| `helpText` | `string` | No | Additional text to help anyone filling out this field |
| `id` | `string` | Yes | Unique identifier for a Collection |
| `isRequired` | `bool` | No | Define whether a field is required in a collection |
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

#### `List(reqmatch, ctrl map[string]any) (any, error)`

List entities matching the given criteria. Returns an array.

```go
results, err := client.Collection(nil).List(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(results)
```

#### `Load(reqmatch, ctrl map[string]any) (any, error)`

Load a single entity matching the given criteria.

```go
result, err := client.Collection(nil).Load(map[string]any{"id": "collection_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```

#### `Create(reqdata, ctrl map[string]any) (any, error)`

Create a new entity with the given data.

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

#### `Update(reqdata, ctrl map[string]any) (any, error)`

Update an existing entity. The data must include the entity `id`.

```go
result, err := client.Collection(nil).Update(map[string]any{
    "id": "collection_id",
    // Fields to update
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```

#### `Remove(reqmatch, ctrl map[string]any) (any, error)`

Remove the entity matching the given criteria.

```go
result, err := client.Collection(nil).Remove(map[string]any{"id": "collection_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `CollectionEntity` instance with the same client and
options.

#### `GetName() string`

Return the entity name.


---

## CommentEntity

```go
comment := client.Comment(nil)
fmt.Println(comment.GetName()) // "comment"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `author` | `map[string]any` | Yes |  |
| `breakpoint` | `string` | Yes | The breakpoint the comment was left on |
| `content` | `string` | Yes | The content of the comment reply |
| `createdOn` | `string` | Yes | The date the item was created |
| `id` | `string` | Yes | Unique identifier for the comment thread |
| `isResolved` | `bool` | Yes | Boolean determining if the comment thread is resolved |
| `itemId` | `string` | Yes | The item unique identifier |
| `lastUpdated` | `string` | Yes | The date the item was last updated |
| `localeId` | `string` | Yes | The locale unique identifier |
| `mentionedUsers` | `[]any` | Yes | List of mentioned users. |
| `pageId` | `string` | Yes | The page unique identifier |
| `resolved` | `bool` | Yes | Set to `true` to resolve the thread, or `false` to unresolve it |
| `siteId` | `string` | Yes | The site unique identifier |
| `url` | `string` | Yes | The URL of the page the comment was left on |

### Operations

#### `List(reqmatch, ctrl map[string]any) (any, error)`

List entities matching the given criteria. Returns an array.

```go
results, err := client.Comment(nil).List(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(results)
```

#### `Load(reqmatch, ctrl map[string]any) (any, error)`

Load a single entity matching the given criteria.

```go
result, err := client.Comment(nil).Load(map[string]any{"id": "comment_id", "site_id": "site_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```

#### `Create(reqdata, ctrl map[string]any) (any, error)`

Create a new entity with the given data.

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

#### `Update(reqdata, ctrl map[string]any) (any, error)`

Update an existing entity. The data must include the entity `id`.

```go
result, err := client.Comment(nil).Update(map[string]any{
    "id": "comment_id",
    "site_id": "site_id",
    // Fields to update
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `CommentEntity` instance with the same client and
options.

#### `GetName() string`

Return the entity name.


---

## ComponentEntity

```go
component := client.Component(nil)
fmt.Println(component.GetName()) // "component"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `description` | `string` | No | Component Description |
| `group` | `string` | No | The group that the component belongs to |
| `id` | `string` | Yes | Unique identifier for the Component |
| `name` | `string` | No | Component Name |
| `readonly` | `bool` | No | Indicates whether the component is read-only. |

### Operations

#### `List(reqmatch, ctrl map[string]any) (any, error)`

List entities matching the given criteria. Returns an array.

```go
results, err := client.Component(nil).List(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(results)
```

#### `Create(reqdata, ctrl map[string]any) (any, error)`

Create a new entity with the given data.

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

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `ComponentEntity` instance with the same client and
options.

#### `GetName() string`

Return the entity name.


---

## CustomCodeEntity

```go
customCode := client.CustomCode(nil)
fmt.Println(customCode.GetName()) // "custom_code"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `attributes` | `map[string]any` | No | Developer-specified key/value pairs to be applied as attributes to the script |
| `canCopy` | `bool` | No | Define whether the script can be copied on site duplication and transfer |
| `createdOn` | `string` | No | Date when the Site's scripts were created |
| `displayName` | `string` | Yes | User-facing name for the script. |
| `hostedLocation` | `string` | Yes | URI for an externally hosted script location |
| `id` | `string` | Yes | ID of the registered custom code script |
| `integrityHash` | `string` | Yes | Sub-Resource Integrity Hash |
| `lastUpdated` | `string` | No | Date when the Site's scripts were last updated |
| `location` | `string` | Yes | Location of the script, either in the header or footer of the published site |
| `scripts` | `[]any` | No | A list of scripts applied to a Site or a Page |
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

#### `List(reqmatch, ctrl map[string]any) (any, error)`

List entities matching the given criteria. Returns an array.

```go
results, err := client.CustomCode(nil).List(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(results)
```

#### `Create(reqdata, ctrl map[string]any) (any, error)`

Create a new entity with the given data.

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

#### `Update(reqdata, ctrl map[string]any) (any, error)`

Update an existing entity. The data must include the entity `id`.

```go
result, err := client.CustomCode(nil).Update(map[string]any{
    "site_id": "site_id",
    // Fields to update
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```

#### `Remove(reqmatch, ctrl map[string]any) (any, error)`

Remove the entity matching the given criteria.

```go
result, err := client.CustomCode(nil).Remove(map[string]any{"site_id": "site_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `CustomCodeEntity` instance with the same client and
options.

#### `GetName() string`

Return the entity name.


---

## CustomFontEntity

```go
customFont := client.CustomFont(nil)
fmt.Println(customFont.GetName()) // "custom_font"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `axes` | `[]any` | Yes | Variable font axes. |
| `fileHash` | `string` | Yes | Lowercase hex MD5 hash of the font binary (exactly 32 characters) |
| `fileName` | `string` | Yes | The file name supplied at upload time |
| `fontDisplay` | `string` | Yes | The CSS font-display value |
| `fontFamily` | `string` | Yes | The CSS font-family name. |
| `format` | `string` | Yes | The font file format, derived from the file extension. |
| `hostedUrl` | `string` | Yes | CDN URL for the font binary |
| `id` | `string` | Yes | Unique identifier for the custom font |
| `italic` | `bool` | Yes | Whether the font is italic |
| `weight` | `int` | Yes | The CSS font-weight value (1–1000) |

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

#### `List(reqmatch, ctrl map[string]any) (any, error)`

List entities matching the given criteria. Returns an array.

```go
results, err := client.CustomFont(nil).List(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(results)
```

#### `Load(reqmatch, ctrl map[string]any) (any, error)`

Load a single entity matching the given criteria.

```go
result, err := client.CustomFont(nil).Load(map[string]any{"id": "custom_font_id", "site_id": "site_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```

#### `Create(reqdata, ctrl map[string]any) (any, error)`

Create a new entity with the given data.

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

#### `Update(reqdata, ctrl map[string]any) (any, error)`

Update an existing entity. The data must include the entity `id`.

```go
result, err := client.CustomFont(nil).Update(map[string]any{
    "id": "custom_font_id",
    "site_id": "site_id",
    // Fields to update
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```

#### `Remove(reqmatch, ctrl map[string]any) (any, error)`

Remove the entity matching the given criteria.

```go
result, err := client.CustomFont(nil).Remove(map[string]any{"id": "custom_font_id", "site_id": "site_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `CustomFontEntity` instance with the same client and
options.

#### `GetName() string`

Return the entity name.


---

## FormEntity

```go
form := client.Form(nil)
fmt.Println(form.GetName()) // "form"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `createdOn` | `string` | No | Date that the Form was created on |
| `dateSubmitted` | `string` | No | Date that the Form was submitted on |
| `displayName` | `string` | No | The Form name displayed on the site |
| `fields` | `map[string]any` | No | A collection of form field objects |
| `formElementId` | `string` | No | The unique ID of the Form element |
| `formId` | `string` | No |  |
| `formResponse` | `map[string]any` | No | The data submitted in the Form |
| `formSubmissionData` | `map[string]any` | No | An existing **hidden field** defined on the form schema, and the corresponding value to set |
| `id` | `string` | No | The unique ID for the Form |
| `lastUpdated` | `string` | No | Date that the Form was last updated on |
| `localeId` | `string` | No | The ID of the locale the form was submitted from. |
| `pageId` | `string` | No | The unique ID for the Page on which the Form is placed |
| `pageName` | `string` | No | The user-visible name of the Page where the Form is placed |
| `responseSettings` | `map[string]any` | No | Settings for form responses |
| `siteDomainId` | `string` | No | The unique ID corresponding to the site's Domain name |
| `siteId` | `string` | No | The unique ID of the Site the Form belongs to |
| `workspaceId` | `string` | No | The unique ID of the Workspace the Site belongs to |

### Operations

#### `List(reqmatch, ctrl map[string]any) (any, error)`

List entities matching the given criteria. Returns an array.

```go
results, err := client.Form(nil).List(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(results)
```

#### `Load(reqmatch, ctrl map[string]any) (any, error)`

Load a single entity matching the given criteria.

```go
result, err := client.Form(nil).Load(map[string]any{"form_submission_id": "form_submission_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```

#### `Update(reqdata, ctrl map[string]any) (any, error)`

Update an existing entity. The data must include the entity `id`.

```go
result, err := client.Form(nil).Update(map[string]any{
    "form_submission_id": "form_submission_id",
    // Fields to update
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```

#### `Remove(reqmatch, ctrl map[string]any) (any, error)`

Remove the entity matching the given criteria.

```go
result, err := client.Form(nil).Remove(map[string]any{"form_submission_id": "form_submission_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `FormEntity` instance with the same client and
options.

#### `GetName() string`

Return the entity name.


---

## InventoryEntity

```go
inventory := client.Inventory(nil)
fmt.Println(inventory.GetName()) // "inventory"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | No | Unique identifier for a SKU item |
| `inventoryType` | `string` | No | infinite or finite |
| `quantity` | `float64` | No | Total quantity of items remaining in inventory (if inventoryType is finite) |
| `updateQuantity` | `float64` | No | Adds this quantity to currently store quantity. |

### Field Usage by Operation

| Field | load | update |
| --- | --- | --- |
| `id` | - | - |
| `inventoryType` | - | Yes |
| `quantity` | - | - |
| `updateQuantity` | - | - |

### Operations

#### `Load(reqmatch, ctrl map[string]any) (any, error)`

Load a single entity matching the given criteria.

```go
result, err := client.Inventory(nil).Load(map[string]any{"collection_id": "collection_id", "item_id": "item_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```

#### `Update(reqdata, ctrl map[string]any) (any, error)`

Update an existing entity. The data must include the entity `id`.

```go
result, err := client.Inventory(nil).Update(map[string]any{
    "collection_id": "collection_id",
    "item_id": "item_id",
    // Fields to update
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `InventoryEntity` instance with the same client and
options.

#### `GetName() string`

Return the entity name.


---

## ItemEntity

```go
item := client.Item(nil)
fmt.Println(item.GetName()) // "item"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `cmsLocaleId` | `string` | No | Identifier for the locale of the CMS item |
| `createdOn` | `string` | No | The date the item was created |
| `fieldData` | `map[string]any` | No |  |
| `id` | `string` | No | Unique identifier for the Item |
| `isArchived` | `bool` | No | Boolean determining if the Item is set to archived |
| `isDraft` | `bool` | No | Sets the item's draft state. |
| `items` | `[]any` | No |  |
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

#### `List(reqmatch, ctrl map[string]any) (any, error)`

List entities matching the given criteria. Returns an array.

```go
results, err := client.Item(nil).List(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(results)
```

#### `Load(reqmatch, ctrl map[string]any) (any, error)`

Load a single entity matching the given criteria.

```go
result, err := client.Item(nil).Load(map[string]any{"id": "item_id", "collection_id": "collection_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```

#### `Create(reqdata, ctrl map[string]any) (any, error)`

Create a new entity with the given data.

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

#### `Update(reqdata, ctrl map[string]any) (any, error)`

Update an existing entity. The data must include the entity `id`.

```go
result, err := client.Item(nil).Update(map[string]any{
    "id": "item_id",
    "collection_id": "collection_id",
    // Fields to update
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```

#### `Remove(reqmatch, ctrl map[string]any) (any, error)`

Remove the entity matching the given criteria.

```go
result, err := client.Item(nil).Remove(map[string]any{"id": "item_id", "collection_id": "collection_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `ItemEntity` instance with the same client and
options.

#### `GetName() string`

Return the entity name.


---

## MetaEntity

```go
meta := client.Meta(nil)
fmt.Println(meta.GetName()) // "meta"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `application` | `map[string]any` | No |  |
| `authorization` | `map[string]any` | No | The Authorization object |
| `email` | `string` | No | The user's email address |
| `firstName` | `string` | No | The user's first name |
| `id` | `string` | No | The unique ID of the user |
| `lastName` | `string` | No | The user's last name |

### Operations

#### `Load(reqmatch, ctrl map[string]any) (any, error)`

Load a single entity matching the given criteria.

```go
result, err := client.Meta(nil).Load(map[string]any{"id": "meta_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `MetaEntity` instance with the same client and
options.

#### `GetName() string`

Return the entity name.


---

## OrderEntity

```go
order := client.Order(nil)
fmt.Println(order.GetName()) // "order"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `acceptedOn` | `string` | No | The ISO8601 timestamp that an Order was placed. |
| `allAddresses` | `[]any` | No | All addresses provided by the customer during the ordering flow. |
| `applicationFee` | `any` | No | The application fee assessed by the platform |
| `billingAddress` | `any` | No | The billing address |
| `comment` | `string` | No | A comment string for this Order, which is editable by API user (not used by Webflow). |
| `customData` | `[]any` | No | An array of additional inputs for custom order data gathering. |
| `customerInfo` | `any` | No | An object with the keys `fullName` and `email`. |
| `customerPaid` | `any` | No | The total paid by the customer |
| `disputeLastStatus` | `string` | No | If an order was disputed by the customer, then this key will be set with the [dispute's status](https://stripe.com/docs/api#dispute_object-status). |
| `disputeUpdatedOn` | `string` | No | If an Order has been disputed by the customer, this key will be set to the ISO8601 timestamp of the last update received. |
| `disputedOn` | `string` | No | When an Order is marked as 'disputed', this field represents the timestamp of the fulfillment in ISO8601 format. |
| `downloadFiles` | `[]any` | No | An array of downloadable file objects. |
| `fulfilledOn` | `string` | No | When an Order is marked as 'fulfilled', this field represents the timestamp of the fulfillment in ISO8601 format. |
| `hasDownloads` | `bool` | No | A boolean indicating whether the order contains one or more purchased items that are downloadable. |
| `id` | `string` | No |  |
| `isCustomerDeleted` | `bool` | No | A boolean indicating whether the customer has been deleted from the site. |
| `isShippingRequired` | `bool` | No | A boolean indicating whether the order contains one or more purchased items that require shipping. |
| `metadata` | `map[string]any` | No |  |
| `netAmount` | `any` | No | The net amount after application fees |
| `orderComment` | `string` | No | A comment that the customer left when making their Order |
| `orderId` | `string` | No | The order ID. |
| `paymentProcessor` | `string` | No | A string indicating the payment processor used for this order. |
| `paypalDetails` | `map[string]any` | No |  |
| `purchasedItems` | `[]any` | No | An array of all things that the Customer purchased. |
| `purchasedItemsCount` | `float64` | No | The sum of all 'count' fields in 'purchasedItems'. |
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

#### `List(reqmatch, ctrl map[string]any) (any, error)`

List entities matching the given criteria. Returns an array.

```go
results, err := client.Order(nil).List(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(results)
```

#### `Load(reqmatch, ctrl map[string]any) (any, error)`

Load a single entity matching the given criteria.

```go
result, err := client.Order(nil).Load(map[string]any{"id": "order_id", "site_id": "site_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```

#### `Create(reqdata, ctrl map[string]any) (any, error)`

Create a new entity with the given data.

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

#### `Update(reqdata, ctrl map[string]any) (any, error)`

Update an existing entity. The data must include the entity `id`.

```go
result, err := client.Order(nil).Update(map[string]any{
    "id": "order_id",
    "site_id": "site_id",
    // Fields to update
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `OrderEntity` instance with the same client and
options.

#### `GetName() string`

Return the entity name.


---

## PageEntity

```go
page := client.Page(nil)
fmt.Println(page.GetName()) // "page"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `archived` | `bool` | No | Whether the Page has been archived |
| `branchId` | `string` | No | If the Page is a Branch of another Page, this is the ID of the Branch |
| `canBranch` | `bool` | No | Indicates whether the Page supports [Page Branching](https://university.webflow.com/lesson/page-branching). |
| `collectionId` | `string` | No | Unique identifier for a linked Collection, value will be null if the Page is not part of a Collection. |
| `createdOn` | `string` | No | The date the Page was created |
| `draft` | `bool` | No | Whether the Page is a draft |
| `id` | `string` | Yes | Unique identifier for the Page |
| `isBranch` | `bool` | No | Indicates whether the Page is a Branch of another Page [Page Branching](https://university.webflow.com/lesson/page-branching) |
| `lastUpdated` | `string` | No | The date the Page was most recently updated |
| `localeId` | `string` | No | Unique ID of the page locale |
| `openGraph` | `map[string]any` | No | Open Graph fields for the Page |
| `parentId` | `string` | No | Identifier of the parent folder |
| `publishedPath` | `string` | No | Relative path of the published page URL |
| `seo` | `map[string]any` | No | SEO-related fields for the Page |
| `siteId` | `string` | No | Unique identifier for the Site |
| `slug` | `string` | No | slug of the Page (derived from title) |
| `title` | `string` | No | Title of the Page |

### Operations

#### `List(reqmatch, ctrl map[string]any) (any, error)`

List entities matching the given criteria. Returns an array.

```go
results, err := client.Page(nil).List(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(results)
```

#### `Load(reqmatch, ctrl map[string]any) (any, error)`

Load a single entity matching the given criteria.

```go
result, err := client.Page(nil).Load(map[string]any{"id": "page_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```

#### `Create(reqdata, ctrl map[string]any) (any, error)`

Create a new entity with the given data.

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

#### `Update(reqdata, ctrl map[string]any) (any, error)`

Update an existing entity. The data must include the entity `id`.

```go
result, err := client.Page(nil).Update(map[string]any{
    "id": "page_id",
    // Fields to update
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```

#### `Remove(reqmatch, ctrl map[string]any) (any, error)`

Remove the entity matching the given criteria.

```go
result, err := client.Page(nil).Remove(map[string]any{"id": "page_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `PageEntity` instance with the same client and
options.

#### `GetName() string`

Return the entity name.


---

## ProductEntity

```go
product := client.Product(nil)
fmt.Println(product.GetName()) // "product"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `category` | `[]any` | No | The category your product belongs to. |
| `defaultsku` | `string` | No | The default SKU associated with this product. |
| `description` | `string` | No | A description of your product |
| `ecproducttype` | `string` | No | <a href="https://university.webflow.com/lesson/add-and-manage-products-and-categories?topics=ecommerce#how-to-understand-product-types">Product types.</a> Enums reflect the following values in order: Physical, Digital, Service, Advanced" |
| `id` | `string` | No |  |
| `name` | `string` | No | Name of the Product |
| `product` | `map[string]any` | No | The Product object |
| `publishStatus` | `string` | No | Indicate whether your Product should be set as "staging" or "live" |
| `shippable` | `bool` | No | Boolean determining if the Product is shippable |
| `sku` | `map[string]any` | Yes | The SKU object |
| `skuproperties` | `[]any` | No | Variant types to include in SKUs |
| `skus` | `[]any` | No | A list of SKU Objects |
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

#### `List(reqmatch, ctrl map[string]any) (any, error)`

List entities matching the given criteria. Returns an array.

```go
results, err := client.Product(nil).List(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(results)
```

#### `Load(reqmatch, ctrl map[string]any) (any, error)`

Load a single entity matching the given criteria.

```go
result, err := client.Product(nil).Load(map[string]any{"id": "product_id", "site_id": "site_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```

#### `Create(reqdata, ctrl map[string]any) (any, error)`

Create a new entity with the given data.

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

#### `Update(reqdata, ctrl map[string]any) (any, error)`

Update an existing entity. The data must include the entity `id`.

```go
result, err := client.Product(nil).Update(map[string]any{
    "id": "product_id",
    "site_id": "site_id",
    // Fields to update
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `ProductEntity` instance with the same client and
options.

#### `GetName() string`

Return the entity name.


---

## ProductsSkusEntity

```go
productsSkus := client.ProductsSkus(nil)
fmt.Println(productsSkus.GetName()) // "products__skus"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `compareatprice` | `map[string]any` | No | comparison price of SKU |
| `ecskubillingmethod` | `string` | No | [Billing method](https://help.webflow.com/hc/en-us/articles/33961432087955-Add-and-manage-products-and-categories#billing-methods)for the SKU |
| `ecskusubscriptionplan` | `map[string]any` | No | [Subscription plan](https://help.webflow.com/hc/en-us/articles/33961432087955-Add-and-manage-products-and-categories#subscription) for the SKU |
| `id` | `string` | No |  |
| `mainimage` | `string` | No | The URL for the main image of the SKU |
| `name` | `string` | Yes | Name of the Product |
| `price` | `map[string]any` | Yes | price of SKU |
| `publishStatus` | `string` | No | Indicate whether your Product should be set as "staging" or "live" |
| `sku` | `string` | No | A unique identifier for the SKU |
| `skuproperties` | `[]any` | No | The properties of the SKU |
| `skus` | `[]any` | Yes | An array of the SKU data your are adding |
| `skuvalues` | `map[string]any` | No | A mapping between SKU properties and their values, represented as key-value pairs. |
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

#### `Create(reqdata, ctrl map[string]any) (any, error)`

Create a new entity with the given data.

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

#### `Update(reqdata, ctrl map[string]any) (any, error)`

Update an existing entity. The data must include the entity `id`.

```go
result, err := client.ProductsSkus(nil).Update(map[string]any{
    "id": "id",
    "product_id": "product_id",
    "site_id": "site_id",
    // Fields to update
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `ProductsSkusEntity` instance with the same client and
options.

#### `GetName() string`

Return the entity name.


---

## SettingEntity

```go
setting := client.Setting(nil)
fmt.Println(setting.GetName()) // "setting"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `createdOn` | `string` | No | Date that the Site was created on |
| `defaultCurrency` | `string` | No | The three-letter ISO currency code for the Site |
| `siteId` | `string` | No | The identifier of the Site |

### Operations

#### `Load(reqmatch, ctrl map[string]any) (any, error)`

Load a single entity matching the given criteria.

```go
result, err := client.Setting(nil).Load(map[string]any{"site_id": "site_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `SettingEntity` instance with the same client and
options.

#### `GetName() string`

Return the entity name.


---

## SiteEntity

```go
site := client.Site(nil)
fmt.Println(site.GetName()) // "site"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `createdOn` | `string` | No | Date the Site was created |
| `customDomains` | `[]any` | No |  |
| `dataCollectionEnabled` | `bool` | No | Indicates if data collection is enabled for the site. |
| `dataCollectionType` | `string` | No | The type of data collection enabled for the site. |
| `displayName` | `string` | No | Name given to Site |
| `fromUrl` | `string` | No | The source URL path that will be redirected. |
| `id` | `string` | Yes | Unique identifier for the Site |
| `lastPublished` | `string` | No | Date the Site was last published |
| `lastUpdated` | `string` | No | Date the Site was last updated |
| `locales` | `map[string]any` | No |  |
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

#### `List(reqmatch, ctrl map[string]any) (any, error)`

List entities matching the given criteria. Returns an array.

```go
results, err := client.Site(nil).List(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(results)
```

#### `Load(reqmatch, ctrl map[string]any) (any, error)`

Load a single entity matching the given criteria.

```go
result, err := client.Site(nil).Load(map[string]any{"id": "site_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```

#### `Create(reqdata, ctrl map[string]any) (any, error)`

Create a new entity with the given data.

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

#### `Update(reqdata, ctrl map[string]any) (any, error)`

Update an existing entity. The data must include the entity `id`.

```go
result, err := client.Site(nil).Update(map[string]any{
    "id": "site_id",
    // Fields to update
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```

#### `Remove(reqmatch, ctrl map[string]any) (any, error)`

Remove the entity matching the given criteria.

```go
result, err := client.Site(nil).Remove(map[string]any{"id": "site_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `SiteEntity` instance with the same client and
options.

#### `GetName() string`

Return the entity name.


---

## SiteActivityEntity

```go
siteActivity := client.SiteActivity(nil)
fmt.Println(siteActivity.GetName()) // "site_activity"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | No |  |

### Operations

#### `List(reqmatch, ctrl map[string]any) (any, error)`

List entities matching the given criteria. Returns an array.

```go
results, err := client.SiteActivity(nil).List(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(results)
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `SiteActivityEntity` instance with the same client and
options.

#### `GetName() string`

Return the entity name.


---

## WebhookEntity

```go
webhook := client.Webhook(nil)
fmt.Println(webhook.GetName()) // "webhook"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `createdOn` | `string` | No | Date the Webhook registration was created |
| `filter` | `map[string]any` | No | Only supported for the `form_submission` trigger type. |
| `id` | `string` | No | Unique identifier for the Webhook registration |
| `lastTriggered` | `string` | No | Date the Webhook instance was last triggered |
| `name` | `string` | No | The name of the form you'd like to recieve notifications for. |
| `siteId` | `string` | No | Unique identifier for the Site the Webhook is registered in |
| `triggerType` | `string` | No | The type of event that triggered the request. |
| `url` | `string` | No | URL to send the Webhook payload to |
| `workspaceId` | `string` | No | Unique identifier for the Workspace the Webhook is registered in |

### Operations

#### `List(reqmatch, ctrl map[string]any) (any, error)`

List entities matching the given criteria. Returns an array.

```go
results, err := client.Webhook(nil).List(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(results)
```

#### `Load(reqmatch, ctrl map[string]any) (any, error)`

Load a single entity matching the given criteria.

```go
result, err := client.Webhook(nil).Load(map[string]any{"id": "webhook_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```

#### `Create(reqdata, ctrl map[string]any) (any, error)`

Create a new entity with the given data.

```go
result, err := client.Webhook(nil).Create(map[string]any{
    "site_id": "example_site_id",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```

#### `Remove(reqmatch, ctrl map[string]any) (any, error)`

Remove the entity matching the given criteria.

```go
result, err := client.Webhook(nil).Remove(map[string]any{"id": "webhook_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result)
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `WebhookEntity` instance with the same client and
options.

#### `GetName() string`

Return the entity name.


---

## WorkspceAuditLogEntity

```go
workspceAuditLog := client.WorkspceAuditLog(nil)
fmt.Println(workspceAuditLog.GetName()) // "workspce_audit_log"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `actor` | `map[string]any` | No |  |
| `timestamp` | `string` | No |  |
| `workspace` | `map[string]any` | No |  |

### Operations

#### `List(reqmatch, ctrl map[string]any) (any, error)`

List entities matching the given criteria. Returns an array.

```go
results, err := client.WorkspceAuditLog(nil).List(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(results)
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `WorkspceAuditLogEntity` instance with the same client and
options.

#### `GetName() string`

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

```go
client := sdk.NewWebflowSDK(map[string]any{
    "feature": map[string]any{
        "debug": map[string]any{"active": true},
        "idempotency": map[string]any{"active": true},
        "metrics": map[string]any{"active": true},
        "paging": map[string]any{"active": true},
        "ratelimit": map[string]any{"active": true},
        "retry": map[string]any{"active": true},
        "test": map[string]any{"active": true},
        "timeout": map[string]any{"active": true},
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

