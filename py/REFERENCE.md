# Webflow Python SDK Reference

Complete API reference for the Webflow Python SDK.


## WebflowSDK

### Constructor

```python
from webflow_sdk import WebflowSDK

client = WebflowSDK(options)
```

Create a new SDK client instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `options` | `dict` | SDK configuration options. |
| `options["apikey"]` | `str` | API key for authentication. |
| `options["base"]` | `str` | Base URL for API requests. |
| `options["prefix"]` | `str` | URL prefix appended after base. |
| `options["suffix"]` | `str` | URL suffix appended after path. |
| `options["headers"]` | `dict` | Custom headers for all requests. |
| `options["feature"]` | `dict` | Feature configuration. |
| `options["system"]` | `dict` | System overrides (e.g. custom fetch). |


### Static Methods

#### `WebflowSDK.test(testopts=None, sdkopts=None)`

Create a test client with mock features active. Both arguments may be `None`.

```python
client = WebflowSDK.test()
```


### Instance Methods

#### `Analyze(data=None)`

Create a new `AnalyzeEntity` instance. Pass `None` for no initial data.

#### `Asset(data=None)`

Create a new `AssetEntity` instance. Pass `None` for no initial data.

#### `AssetFolder(data=None)`

Create a new `AssetFolderEntity` instance. Pass `None` for no initial data.

#### `Collection(data=None)`

Create a new `CollectionEntity` instance. Pass `None` for no initial data.

#### `Comment(data=None)`

Create a new `CommentEntity` instance. Pass `None` for no initial data.

#### `Component(data=None)`

Create a new `ComponentEntity` instance. Pass `None` for no initial data.

#### `CustomCode(data=None)`

Create a new `CustomCodeEntity` instance. Pass `None` for no initial data.

#### `CustomFont(data=None)`

Create a new `CustomFontEntity` instance. Pass `None` for no initial data.

#### `Form(data=None)`

Create a new `FormEntity` instance. Pass `None` for no initial data.

#### `Inventory(data=None)`

Create a new `InventoryEntity` instance. Pass `None` for no initial data.

#### `Item(data=None)`

Create a new `ItemEntity` instance. Pass `None` for no initial data.

#### `Meta(data=None)`

Create a new `MetaEntity` instance. Pass `None` for no initial data.

#### `Order(data=None)`

Create a new `OrderEntity` instance. Pass `None` for no initial data.

#### `Page(data=None)`

Create a new `PageEntity` instance. Pass `None` for no initial data.

#### `Product(data=None)`

Create a new `ProductEntity` instance. Pass `None` for no initial data.

#### `ProductsSkus(data=None)`

Create a new `ProductsSkusEntity` instance. Pass `None` for no initial data.

#### `Setting(data=None)`

Create a new `SettingEntity` instance. Pass `None` for no initial data.

#### `Site(data=None)`

Create a new `SiteEntity` instance. Pass `None` for no initial data.

#### `SiteActivity(data=None)`

Create a new `SiteActivityEntity` instance. Pass `None` for no initial data.

#### `Webhook(data=None)`

Create a new `WebhookEntity` instance. Pass `None` for no initial data.

#### `WorkspceAuditLog(data=None)`

Create a new `WorkspceAuditLogEntity` instance. Pass `None` for no initial data.

#### `options_map() -> dict`

Return a deep copy of the current SDK options.

#### `get_utility() -> Utility`

Return a copy of the SDK utility object.

#### `direct(fetchargs=None) -> dict`

Make a direct HTTP request to any API endpoint. Returns a result `dict` with `ok`, `status`, `headers`, and `data` (or `err` on failure). This escape hatch never raises — branch on `result["ok"]`.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `fetchargs["path"]` | `str` | URL path with optional `{param}` placeholders. |
| `fetchargs["method"]` | `str` | HTTP method (default: `"GET"`). |
| `fetchargs["params"]` | `dict` | Path parameter values. |
| `fetchargs["query"]` | `dict` | Query string parameters. |
| `fetchargs["headers"]` | `dict` | Request headers (merged with defaults). |
| `fetchargs["body"]` | `any` | Request body (dicts are JSON-serialized). |

**Returns:** `result_dict`

#### `prepare(fetchargs=None) -> dict`

Prepare a fetch definition without sending. Returns the `fetchdef` and raises on error.


---

## AnalyzeEntity

```python
analyze = client.Analyze()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `attributeKey` | `str` | Yes | Identifier for the dimension value. |
| `averageSeconds` | `float` | Yes | Average time on page for this bucket, in seconds, in units of the request's `metricScope`. |
| `cmsContext` | `list` | No | CMS collection-list rendering context for the event. |
| `collectionId` | `str` | No | Identifier of the CMS collection this page belongs to. |
| `componentContext` | `list` | No | Component rendering context for the event. |
| `count` | `int` | Yes | Non-negative count for this dimension value, in units of the request's `metricScope`. |
| `eventId` | `str` | Yes | Opaque identifier of the event. |
| `itemSlug` | `str` | No | Slug of the CMS item this row represents. |
| `name` | `str` | Yes | Display label for the dimension value. |
| `pageId` | `str` | Yes | Identifier of the Webflow page. |
| `pageName` | `str` | No | Display name of the associated page. |
| `pageviewCount` | `int` | Yes | Pageviews recorded for this page during the requested window. |
| `sessionCount` | `int` | Yes | Sessions attributed to this page during the requested window. |
| `timeseries` | `list` | No | Daily pageview timeseries for this page over the requested window. |
| `timestamp` | `str` | Yes | Start of the daily bucket, in ISO 8601 / RFC 3339 format. |
| `title` | `str` | Yes | Display title for the page. |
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

#### `list(reqmatch=None, ctrl=None) -> list`

List entities matching the given criteria. The match is optional — call `list()` with no argument to list all records. Returns a list and raises on error.

```python
results = client.Analyze().list({"site_id": "example", "end_time": "example", "start_time": "example"})
for analyze in results:
    print(analyze)
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `AnalyzeEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## AssetEntity

```python
asset = client.Asset()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `CacheControl` | `str` | No |  |
| `Policy` | `str` | No |  |
| `XAmzAlgorithm` | `str` | No |  |
| `XAmzCredential` | `str` | No |  |
| `XAmzDate` | `str` | No |  |
| `XAmzSignature` | `str` | No |  |
| `acl` | `str` | No |  |
| `altText` | `str` | Yes | The visual description of the asset |
| `bucket` | `str` | No |  |
| `contentType` | `str` | Yes | File format type |
| `contenttype` | `str` | No |  |
| `createdOn` | `str` | Yes | Date the asset metadata was created |
| `displayName` | `str` | Yes | Display name of the asset |
| `fileHash` | `str` | Yes | MD5 hash of the file |
| `fileName` | `str` | Yes | File name including file extension. |
| `folderId` | `str` | No | The ID of the folder the asset belongs to, or `null` if the asset is at the site root. |
| `hostedUrl` | `str` | Yes | Link to the asset |
| `id` | `str` | Yes | Unique identifier for this asset |
| `key` | `str` | No |  |
| `lastUpdated` | `str` | Yes | Date the asset metadata was last updated |
| `originalFileName` | `str` | Yes | Original file name at the time of upload |
| `parentFolder` | `str` | No | ID of the Asset folder (optional) |
| `siteId` | `str` | Yes | Unique identifier for the site that hosts this asset |
| `size` | `int` | Yes | size in bytes |
| `success_action_status` | `str` | No |  |
| `variants` | `list` | Yes | A list of [asset variants](https://help.webflow.com/hc/en-us/articles/33961378697107-Responsive-images) created by Webflow to serve your site responsively. |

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

#### `create(reqdata, ctrl=None) -> dict`

Create a new entity with the given data. Returns the created entity data and raises on error.

```python
result = client.Asset().create({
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

#### `list(reqmatch=None, ctrl=None) -> list`

List entities matching the given criteria. The match is optional — call `list()` with no argument to list all records. Returns a list and raises on error.

```python
results = client.Asset().list({"site_id": "example"})
for asset in results:
    print(asset)
```

#### `load(reqmatch, ctrl=None) -> dict`

Load a single entity matching the given criteria. Returns the entity data and raises on error.

```python
result = client.Asset().load({"id": "asset_id"})
```

#### `remove(reqmatch, ctrl=None) -> dict`

Remove the entity matching the given criteria. Raises on error.

```python
result = client.Asset().remove({"id": "asset_id"})
```

#### `update(reqdata, ctrl=None) -> dict`

Update an existing entity. The data must include the entity `id`. Returns the updated entity data and raises on error.

```python
result = client.Asset().update({
    "id": "asset_id",
    # Fields to update
})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `AssetEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## AssetFolderEntity

```python
asset_folder = client.AssetFolder()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `assets` | `list` | No | Array of Asset instances in the folder |
| `createdOn` | `str` | No | Date that the Asset Folder was created on |
| `displayName` | `str` | No | User visible name for the Asset Folder |
| `id` | `str` | No | Unique identifier for the Asset Folder |
| `lastUpdated` | `str` | No | Date that the Asset Folder was last updated on |
| `parentFolder` | `str` | No | Pointer to parent Asset Folder (or null if root) |
| `siteId` | `str` | No | The unique ID of the site the Asset Folder belongs to |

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

#### `create(reqdata, ctrl=None) -> dict`

Create a new entity with the given data. Returns the created entity data and raises on error.

```python
result = client.AssetFolder().create({
    "site_id": "example_site_id",  # str
})
```

#### `list(reqmatch=None, ctrl=None) -> list`

List entities matching the given criteria. The match is optional — call `list()` with no argument to list all records. Returns a list and raises on error.

```python
results = client.AssetFolder().list({"site_id": "example"})
for asset_folder in results:
    print(asset_folder)
```

#### `load(reqmatch, ctrl=None) -> dict`

Load a single entity matching the given criteria. Returns the entity data and raises on error.

```python
result = client.AssetFolder().load({"id": "asset_folder_id"})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `AssetFolderEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## CollectionEntity

```python
collection = client.Collection()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `additionalProperties` | `Any` | No |  |
| `createdOn` | `str` | No | The date the collection was created |
| `displayName` | `str` | Yes | Name given to the Collection |
| `fieldGroups` | `list` | No | The list of field groups in the Collection |
| `fields` | `list` | Yes | The list of fields in the Collection |
| `helpText` | `str` | No | Additional text to help anyone filling out this field |
| `id` | `str` | Yes | Unique identifier for a Collection |
| `isRequired` | `bool` | No | Define whether a field is required in a collection |
| `lastUpdated` | `str` | No | The date the collection was last updated |
| `singularName` | `str` | Yes | The name of one Item in Collection (e.g. |
| `slug` | `str` | No | Slug of Collection in Site URL structure |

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

#### `create(reqdata, ctrl=None) -> dict`

Create a new entity with the given data. Returns the created entity data and raises on error.

```python
result = client.Collection().create({
    "site_id": "example_site_id",  # str
    "displayName": "example_displayName",  # str
    "fields": [],  # list
    "id": "example_id",  # str
    "singularName": "example_singularName",  # str
})
```

#### `list(reqmatch=None, ctrl=None) -> list`

List entities matching the given criteria. The match is optional — call `list()` with no argument to list all records. Returns a list and raises on error.

```python
results = client.Collection().list({"site_id": "example"})
for collection in results:
    print(collection)
```

#### `load(reqmatch, ctrl=None) -> dict`

Load a single entity matching the given criteria. Returns the entity data and raises on error.

```python
result = client.Collection().load({"id": "collection_id"})
```

#### `remove(reqmatch, ctrl=None) -> dict`

Remove the entity matching the given criteria. Raises on error.

```python
result = client.Collection().remove({"id": "collection_id"})
```

#### `update(reqdata, ctrl=None) -> dict`

Update an existing entity. The data must include the entity `id`. Returns the updated entity data and raises on error.

```python
result = client.Collection().update({
    "id": "collection_id",
    # Fields to update
})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `CollectionEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## CommentEntity

```python
comment = client.Comment()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `author` | `dict` | Yes |  |
| `breakpoint` | `str` | Yes | The breakpoint the comment was left on |
| `content` | `str` | Yes | The content of the comment reply |
| `createdOn` | `str` | Yes | The date the item was created |
| `id` | `str` | Yes | Unique identifier for the comment thread |
| `isResolved` | `bool` | Yes | Boolean determining if the comment thread is resolved |
| `itemId` | `str` | Yes | The item unique identifier |
| `lastUpdated` | `str` | Yes | The date the item was last updated |
| `localeId` | `str` | Yes | The locale unique identifier |
| `mentionedUsers` | `list` | Yes | List of mentioned users. |
| `pageId` | `str` | Yes | The page unique identifier |
| `resolved` | `bool` | Yes | Set to `true` to resolve the thread, or `false` to unresolve it |
| `siteId` | `str` | Yes | The site unique identifier |
| `url` | `str` | Yes | The URL of the page the comment was left on |

### Operations

#### `create(reqdata, ctrl=None) -> dict`

Create a new entity with the given data. Returns the created entity data and raises on error.

```python
result = client.Comment().create({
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

#### `list(reqmatch=None, ctrl=None) -> list`

List entities matching the given criteria. The match is optional — call `list()` with no argument to list all records. Returns a list and raises on error.

```python
results = client.Comment().list({"site_id": "example"})
for comment in results:
    print(comment)
```

#### `load(reqmatch, ctrl=None) -> dict`

Load a single entity matching the given criteria. Returns the entity data and raises on error.

```python
result = client.Comment().load({"id": "comment_id", "site_id": "site_id"})
```

#### `update(reqdata, ctrl=None) -> dict`

Update an existing entity. The data must include the entity `id`. Returns the updated entity data and raises on error.

```python
result = client.Comment().update({
    "id": "comment_id",
    "site_id": "site_id",
    # Fields to update
})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `CommentEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## ComponentEntity

```python
component = client.Component()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `description` | `str` | No | Component Description |
| `group` | `str` | No | The group that the component belongs to |
| `id` | `str` | Yes | Unique identifier for the Component |
| `name` | `str` | No | Component Name |
| `readonly` | `bool` | No | Indicates whether the component is read-only. |

### Operations

#### `create(reqdata, ctrl=None) -> dict`

Create a new entity with the given data. Returns the created entity data and raises on error.

```python
result = client.Component().create({
    "id": "example_id",  # str
    "site_id": "example_site_id",  # str
})
```

#### `list(reqmatch=None, ctrl=None) -> list`

List entities matching the given criteria. The match is optional — call `list()` with no argument to list all records. Returns a list and raises on error.

```python
results = client.Component().list({"site_id": "example"})
for component in results:
    print(component)
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `ComponentEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## CustomCodeEntity

```python
custom_code = client.CustomCode()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `attributes` | `dict` | No | Developer-specified key/value pairs to be applied as attributes to the script |
| `canCopy` | `bool` | No | Define whether the script can be copied on site duplication and transfer |
| `createdOn` | `str` | No | Date when the Site's scripts were created |
| `displayName` | `str` | Yes | User-facing name for the script. |
| `hostedLocation` | `str` | Yes | URI for an externally hosted script location |
| `id` | `str` | Yes | ID of the registered custom code script |
| `integrityHash` | `str` | Yes | Sub-Resource Integrity Hash |
| `lastUpdated` | `str` | No | Date when the Site's scripts were last updated |
| `location` | `str` | Yes | Location of the script, either in the header or footer of the published site |
| `scripts` | `list` | No | A list of scripts applied to a Site or a Page |
| `sourceCode` | `str` | Yes | The code to be added to the site (to be hosted by Webflow). |
| `version` | `str` | Yes | A Semantic Version (SemVer) string, denoting the version of the script |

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

#### `create(reqdata, ctrl=None) -> dict`

Create a new entity with the given data. Returns the created entity data and raises on error.

```python
result = client.CustomCode().create({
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

#### `list(reqmatch=None, ctrl=None) -> list`

List entities matching the given criteria. The match is optional — call `list()` with no argument to list all records. Returns a list and raises on error.

```python
results = client.CustomCode().list({"page_id": "example"})
for custom_code in results:
    print(custom_code)
```

#### `remove(reqmatch, ctrl=None) -> dict`

Remove the entity matching the given criteria. Raises on error.

```python
result = client.CustomCode().remove({"site_id": "site_id"})
```

#### `update(reqdata, ctrl=None) -> dict`

Update an existing entity. The data must include the entity `id`. Returns the updated entity data and raises on error.

```python
result = client.CustomCode().update({
    "site_id": "site_id",
    # Fields to update
})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `CustomCodeEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## CustomFontEntity

```python
custom_font = client.CustomFont()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `axes` | `list` | Yes | Variable font axes. |
| `fileHash` | `str` | Yes | Lowercase hex MD5 hash of the font binary (exactly 32 characters) |
| `fileName` | `str` | Yes | The file name supplied at upload time |
| `fontDisplay` | `str` | Yes | The CSS font-display value |
| `fontFamily` | `str` | Yes | The CSS font-family name. |
| `format` | `str` | Yes | The font file format, derived from the file extension. |
| `hostedUrl` | `str` | Yes | CDN URL for the font binary |
| `id` | `str` | Yes | Unique identifier for the custom font |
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

#### `create(reqdata, ctrl=None) -> dict`

Create a new entity with the given data. Returns the created entity data and raises on error.

```python
result = client.CustomFont().create({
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

#### `list(reqmatch=None, ctrl=None) -> list`

List entities matching the given criteria. The match is optional — call `list()` with no argument to list all records. Returns a list and raises on error.

```python
results = client.CustomFont().list({"site_id": "example"})
for custom_font in results:
    print(custom_font)
```

#### `load(reqmatch, ctrl=None) -> dict`

Load a single entity matching the given criteria. Returns the entity data and raises on error.

```python
result = client.CustomFont().load({"id": "custom_font_id", "site_id": "site_id"})
```

#### `remove(reqmatch, ctrl=None) -> dict`

Remove the entity matching the given criteria. Raises on error.

```python
result = client.CustomFont().remove({"id": "custom_font_id", "site_id": "site_id"})
```

#### `update(reqdata, ctrl=None) -> dict`

Update an existing entity. The data must include the entity `id`. Returns the updated entity data and raises on error.

```python
result = client.CustomFont().update({
    "id": "custom_font_id",
    "site_id": "site_id",
    # Fields to update
})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `CustomFontEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## FormEntity

```python
form = client.Form()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `createdOn` | `str` | No | Date that the Form was created on |
| `dateSubmitted` | `str` | No | Date that the Form was submitted on |
| `displayName` | `str` | No | The Form name displayed on the site |
| `fields` | `dict` | No | A collection of form field objects |
| `formElementId` | `str` | No | The unique ID of the Form element |
| `formId` | `str` | No |  |
| `formResponse` | `dict` | No | The data submitted in the Form |
| `formSubmissionData` | `dict` | No | An existing **hidden field** defined on the form schema, and the corresponding value to set |
| `id` | `str` | No | The unique ID for the Form |
| `lastUpdated` | `str` | No | Date that the Form was last updated on |
| `localeId` | `str` | No | The ID of the locale the form was submitted from. |
| `pageId` | `str` | No | The unique ID for the Page on which the Form is placed |
| `pageName` | `str` | No | The user-visible name of the Page where the Form is placed |
| `responseSettings` | `dict` | No | Settings for form responses |
| `siteDomainId` | `str` | No | The unique ID corresponding to the site's Domain name |
| `siteId` | `str` | No | The unique ID of the Site the Form belongs to |
| `workspaceId` | `str` | No | The unique ID of the Workspace the Site belongs to |

### Operations

#### `list(reqmatch=None, ctrl=None) -> list`

List entities matching the given criteria. The match is optional — call `list()` with no argument to list all records. Returns a list and raises on error.

```python
results = client.Form().list({"site_id": "example"})
for form in results:
    print(form)
```

#### `load(reqmatch, ctrl=None) -> dict`

Load a single entity matching the given criteria. Returns the entity data and raises on error.

```python
result = client.Form().load({"form_submission_id": "form_submission_id"})
```

#### `remove(reqmatch, ctrl=None) -> dict`

Remove the entity matching the given criteria. Raises on error.

```python
result = client.Form().remove({"form_submission_id": "form_submission_id"})
```

#### `update(reqdata, ctrl=None) -> dict`

Update an existing entity. The data must include the entity `id`. Returns the updated entity data and raises on error.

```python
result = client.Form().update({
    "form_submission_id": "form_submission_id",
    # Fields to update
})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `FormEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## InventoryEntity

```python
inventory = client.Inventory()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `str` | No | Unique identifier for a SKU item |
| `inventoryType` | `str` | No | infinite or finite |
| `quantity` | `float` | No | Total quantity of items remaining in inventory (if inventoryType is finite) |
| `updateQuantity` | `float` | No | Adds this quantity to currently store quantity. |

### Field Usage by Operation

| Field | load | update |
| --- | --- | --- |
| `id` | - | - |
| `inventoryType` | - | Yes |
| `quantity` | - | - |
| `updateQuantity` | - | - |

### Operations

#### `load(reqmatch, ctrl=None) -> dict`

Load a single entity matching the given criteria. Returns the entity data and raises on error.

```python
result = client.Inventory().load({"collection_id": "collection_id", "item_id": "item_id"})
```

#### `update(reqdata, ctrl=None) -> dict`

Update an existing entity. The data must include the entity `id`. Returns the updated entity data and raises on error.

```python
result = client.Inventory().update({
    "collection_id": "collection_id",
    "item_id": "item_id",
    # Fields to update
})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `InventoryEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## ItemEntity

```python
item = client.Item()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `cmsLocaleId` | `str` | No | Identifier for the locale of the CMS item |
| `createdOn` | `str` | No | The date the item was created |
| `fieldData` | `dict` | No |  |
| `id` | `str` | No | Unique identifier for the Item |
| `isArchived` | `bool` | No | Boolean determining if the Item is set to archived |
| `isDraft` | `bool` | No | Sets the item's draft state. |
| `items` | `list` | No |  |
| `lastPublished` | `str` | No | The date the item was last published |
| `lastUpdated` | `str` | No | The date the item was last updated |
| `name` | `str` | Yes | Name of the Item |
| `slug` | `str` | Yes | URL structure of the Item in your site. |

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

#### `create(reqdata, ctrl=None) -> dict`

Create a new entity with the given data. Returns the created entity data and raises on error.

```python
result = client.Item().create({
    "collection_id": "example_collection_id",  # str
    "name": "example_name",  # str
    "slug": "example_slug",  # str
})
```

#### `list(reqmatch=None, ctrl=None) -> list`

List entities matching the given criteria. The match is optional — call `list()` with no argument to list all records. Returns a list and raises on error.

```python
results = client.Item().list({"collection_id": "example"})
for item in results:
    print(item)
```

#### `load(reqmatch, ctrl=None) -> dict`

Load a single entity matching the given criteria. Returns the entity data and raises on error.

```python
result = client.Item().load({"id": "item_id", "collection_id": "collection_id"})
```

#### `remove(reqmatch, ctrl=None) -> dict`

Remove the entity matching the given criteria. Raises on error.

```python
result = client.Item().remove({"id": "item_id", "collection_id": "collection_id"})
```

#### `update(reqdata, ctrl=None) -> dict`

Update an existing entity. The data must include the entity `id`. Returns the updated entity data and raises on error.

```python
result = client.Item().update({
    "id": "item_id",
    "collection_id": "collection_id",
    # Fields to update
})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `ItemEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## MetaEntity

```python
meta = client.Meta()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `application` | `dict` | No |  |
| `authorization` | `dict` | No | The Authorization object |
| `email` | `str` | No | The user's email address |
| `firstName` | `str` | No | The user's first name |
| `id` | `str` | No | The unique ID of the user |
| `lastName` | `str` | No | The user's last name |

### Operations

#### `load(reqmatch, ctrl=None) -> dict`

Load a single entity matching the given criteria. Returns the entity data and raises on error.

```python
result = client.Meta().load({"id": "meta_id"})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `MetaEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## OrderEntity

```python
order = client.Order()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `acceptedOn` | `str` | No | The ISO8601 timestamp that an Order was placed. |
| `allAddresses` | `list` | No | All addresses provided by the customer during the ordering flow. |
| `applicationFee` | `Any` | No | The application fee assessed by the platform |
| `billingAddress` | `Any` | No | The billing address |
| `comment` | `str` | No | A comment string for this Order, which is editable by API user (not used by Webflow). |
| `customData` | `list` | No | An array of additional inputs for custom order data gathering. |
| `customerInfo` | `Any` | No | An object with the keys `fullName` and `email`. |
| `customerPaid` | `Any` | No | The total paid by the customer |
| `disputeLastStatus` | `str` | No | If an order was disputed by the customer, then this key will be set with the [dispute's status](https://stripe.com/docs/api#dispute_object-status). |
| `disputeUpdatedOn` | `str` | No | If an Order has been disputed by the customer, this key will be set to the ISO8601 timestamp of the last update received. |
| `disputedOn` | `str` | No | When an Order is marked as 'disputed', this field represents the timestamp of the fulfillment in ISO8601 format. |
| `downloadFiles` | `list` | No | An array of downloadable file objects. |
| `fulfilledOn` | `str` | No | When an Order is marked as 'fulfilled', this field represents the timestamp of the fulfillment in ISO8601 format. |
| `hasDownloads` | `bool` | No | A boolean indicating whether the order contains one or more purchased items that are downloadable. |
| `id` | `str` | No |  |
| `isCustomerDeleted` | `bool` | No | A boolean indicating whether the customer has been deleted from the site. |
| `isShippingRequired` | `bool` | No | A boolean indicating whether the order contains one or more purchased items that require shipping. |
| `metadata` | `dict` | No |  |
| `netAmount` | `Any` | No | The net amount after application fees |
| `orderComment` | `str` | No | A comment that the customer left when making their Order |
| `orderId` | `str` | No | The order ID. |
| `paymentProcessor` | `str` | No | A string indicating the payment processor used for this order. |
| `paypalDetails` | `dict` | No |  |
| `purchasedItems` | `list` | No | An array of all things that the Customer purchased. |
| `purchasedItemsCount` | `float` | No | The sum of all 'count' fields in 'purchasedItems'. |
| `refundedOn` | `str` | No | When an Order is marked as 'refunded', this field represents the timestamp of the fulfillment in ISO8601 format. |
| `shippingAddress` | `Any` | No | The shipping address |
| `shippingProvider` | `str` | No | A string editable by the API user to note the shipping provider used (not used by Webflow). |
| `shippingTracking` | `str` | No | A string editable by the API user to note the shipping tracking number for the order (not used by Webflow). |
| `shippingTrackingURL` | `str` | No | URL to track order shipment |
| `status` | `str` | No | The status of the Order |
| `stripeCard` | `Any` | No | Details on the card used to fulfill this order, if this order was finalized with Stripe. |
| `stripeDetails` | `Any` | No | An object with various Stripe IDs, useful for linking into the stripe dashboard. |
| `totals` | `Any` | No | An object describing various pricing totals |

### Operations

#### `create(reqdata, ctrl=None) -> dict`

Create a new entity with the given data. Returns the created entity data and raises on error.

```python
result = client.Order().create({
    "id": "example_id",  # str
    "site_id": "example_site_id",  # str
})
```

#### `list(reqmatch=None, ctrl=None) -> list`

List entities matching the given criteria. The match is optional — call `list()` with no argument to list all records. Returns a list and raises on error.

```python
results = client.Order().list({"site_id": "example"})
for order in results:
    print(order)
```

#### `load(reqmatch, ctrl=None) -> dict`

Load a single entity matching the given criteria. Returns the entity data and raises on error.

```python
result = client.Order().load({"id": "order_id", "site_id": "site_id"})
```

#### `update(reqdata, ctrl=None) -> dict`

Update an existing entity. The data must include the entity `id`. Returns the updated entity data and raises on error.

```python
result = client.Order().update({
    "id": "order_id",
    "site_id": "site_id",
    # Fields to update
})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `OrderEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## PageEntity

```python
page = client.Page()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `archived` | `bool` | No | Whether the Page has been archived |
| `branchId` | `str` | No | If the Page is a Branch of another Page, this is the ID of the Branch |
| `canBranch` | `bool` | No | Indicates whether the Page supports [Page Branching](https://university.webflow.com/lesson/page-branching). |
| `collectionId` | `str` | No | Unique identifier for a linked Collection, value will be null if the Page is not part of a Collection. |
| `createdOn` | `str` | No | The date the Page was created |
| `draft` | `bool` | No | Whether the Page is a draft |
| `id` | `str` | Yes | Unique identifier for the Page |
| `isBranch` | `bool` | No | Indicates whether the Page is a Branch of another Page [Page Branching](https://university.webflow.com/lesson/page-branching) |
| `lastUpdated` | `str` | No | The date the Page was most recently updated |
| `localeId` | `str` | No | Unique ID of the page locale |
| `openGraph` | `dict` | No | Open Graph fields for the Page |
| `parentId` | `str` | No | Identifier of the parent folder |
| `publishedPath` | `str` | No | Relative path of the published page URL |
| `seo` | `dict` | No | SEO-related fields for the Page |
| `siteId` | `str` | No | Unique identifier for the Site |
| `slug` | `str` | No | slug of the Page (derived from title) |
| `title` | `str` | No | Title of the Page |

### Operations

#### `create(reqdata, ctrl=None) -> dict`

Create a new entity with the given data. Returns the created entity data and raises on error.

```python
result = client.Page().create({
    "id": "example_id",  # str
    "locale_id": "example_locale_id",  # str
})
```

#### `list(reqmatch=None, ctrl=None) -> list`

List entities matching the given criteria. The match is optional — call `list()` with no argument to list all records. Returns a list and raises on error.

```python
results = client.Page().list({"site_id": "example"})
for page in results:
    print(page)
```

#### `load(reqmatch, ctrl=None) -> dict`

Load a single entity matching the given criteria. Returns the entity data and raises on error.

```python
result = client.Page().load({"id": "page_id"})
```

#### `remove(reqmatch, ctrl=None) -> dict`

Remove the entity matching the given criteria. Raises on error.

```python
result = client.Page().remove({"id": "page_id"})
```

#### `update(reqdata, ctrl=None) -> dict`

Update an existing entity. The data must include the entity `id`. Returns the updated entity data and raises on error.

```python
result = client.Page().update({
    "id": "page_id",
    # Fields to update
})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `PageEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## ProductEntity

```python
product = client.Product()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `category` | `list` | No | The category your product belongs to. |
| `defaultsku` | `str` | No | The default SKU associated with this product. |
| `description` | `str` | No | A description of your product |
| `ecproducttype` | `str` | No | <a href="https://university.webflow.com/lesson/add-and-manage-products-and-categories?topics=ecommerce#how-to-understand-product-types">Product types.</a> Enums reflect the following values in order: Physical, Digital, Service, Advanced" |
| `id` | `str` | No |  |
| `name` | `str` | No | Name of the Product |
| `product` | `dict` | No | The Product object |
| `publishStatus` | `str` | No | Indicate whether your Product should be set as "staging" or "live" |
| `shippable` | `bool` | No | Boolean determining if the Product is shippable |
| `sku` | `dict` | Yes | The SKU object |
| `skuproperties` | `list` | No | Variant types to include in SKUs |
| `skus` | `list` | No | A list of SKU Objects |
| `slug` | `str` | No | URL structure of the Product in your site. |
| `taxcategory` | `str` | No | Product tax class |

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

#### `create(reqdata, ctrl=None) -> dict`

Create a new entity with the given data. Returns the created entity data and raises on error.

```python
result = client.Product().create({
    "site_id": "example_site_id",  # str
    "sku": {},  # dict
})
```

#### `list(reqmatch=None, ctrl=None) -> list`

List entities matching the given criteria. The match is optional — call `list()` with no argument to list all records. Returns a list and raises on error.

```python
results = client.Product().list({"site_id": "example"})
for product in results:
    print(product)
```

#### `load(reqmatch, ctrl=None) -> dict`

Load a single entity matching the given criteria. Returns the entity data and raises on error.

```python
result = client.Product().load({"id": "product_id", "site_id": "site_id"})
```

#### `update(reqdata, ctrl=None) -> dict`

Update an existing entity. The data must include the entity `id`. Returns the updated entity data and raises on error.

```python
result = client.Product().update({
    "id": "product_id",
    "site_id": "site_id",
    # Fields to update
})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `ProductEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## ProductsSkusEntity

```python
products__skus = client.ProductsSkus()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `compareatprice` | `dict` | No | comparison price of SKU |
| `ecskubillingmethod` | `str` | No | [Billing method](https://help.webflow.com/hc/en-us/articles/33961432087955-Add-and-manage-products-and-categories#billing-methods)for the SKU |
| `ecskusubscriptionplan` | `dict` | No | [Subscription plan](https://help.webflow.com/hc/en-us/articles/33961432087955-Add-and-manage-products-and-categories#subscription) for the SKU |
| `id` | `str` | No |  |
| `mainimage` | `str` | No | The URL for the main image of the SKU |
| `name` | `str` | Yes | Name of the Product |
| `price` | `dict` | Yes | price of SKU |
| `publishStatus` | `str` | No | Indicate whether your Product should be set as "staging" or "live" |
| `sku` | `str` | No | A unique identifier for the SKU |
| `skuproperties` | `list` | No | The properties of the SKU |
| `skus` | `list` | Yes | An array of the SKU data your are adding |
| `skuvalues` | `dict` | No | A mapping between SKU properties and their values, represented as key-value pairs. |
| `slug` | `str` | Yes | URL structure of the Product in your site. |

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

#### `create(reqdata, ctrl=None) -> dict`

Create a new entity with the given data. Returns the created entity data and raises on error.

```python
result = client.ProductsSkus().create({
    "product_id": "example_product_id",  # str
    "site_id": "example_site_id",  # str
    "name": "example_name",  # str
    "price": {},  # dict
    "skus": [],  # list
    "slug": "example_slug",  # str
})
```

#### `update(reqdata, ctrl=None) -> dict`

Update an existing entity. The data must include the entity `id`. Returns the updated entity data and raises on error.

```python
result = client.ProductsSkus().update({
    "id": "id",
    "product_id": "product_id",
    "site_id": "site_id",
    # Fields to update
})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `ProductsSkusEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## SettingEntity

```python
setting = client.Setting()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `createdOn` | `str` | No | Date that the Site was created on |
| `defaultCurrency` | `str` | No | The three-letter ISO currency code for the Site |
| `siteId` | `str` | No | The identifier of the Site |

### Operations

#### `load(reqmatch, ctrl=None) -> dict`

Load a single entity matching the given criteria. Returns the entity data and raises on error.

```python
result = client.Setting().load({"site_id": "site_id"})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `SettingEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## SiteEntity

```python
site = client.Site()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `createdOn` | `str` | No | Date the Site was created |
| `customDomains` | `list` | No |  |
| `dataCollectionEnabled` | `bool` | No | Indicates if data collection is enabled for the site. |
| `dataCollectionType` | `str` | No | The type of data collection enabled for the site. |
| `displayName` | `str` | No | Name given to Site |
| `fromUrl` | `str` | No | The source URL path that will be redirected. |
| `id` | `str` | Yes | Unique identifier for the Site |
| `lastPublished` | `str` | No | Date the Site was last published |
| `lastUpdated` | `str` | No | Date the Site was last updated |
| `locales` | `dict` | No |  |
| `name` | `str` | Yes | The name of the site |
| `parentFolderId` | `str` | No | The ID of the parent folder the Site exists in |
| `previewUrl` | `str` | No | URL of a generated image for the given Site |
| `shortName` | `str` | No | Slugified version of name |
| `templateName` | `str` | No | The workspace or marketplace template to use |
| `timeZone` | `str` | No | Site timezone set under Site Settings |
| `toUrl` | `str` | No | The target URL path where the user or client will be redirected. |
| `workspaceId` | `str` | No | Unique identifier for the Workspace |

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

#### `create(reqdata, ctrl=None) -> dict`

Create a new entity with the given data. Returns the created entity data and raises on error.

```python
result = client.Site().create({
    "workspace_id": "example_workspace_id",  # str
    "id": "example_id",  # str
    "name": "example_name",  # str
})
```

#### `list(reqmatch=None, ctrl=None) -> list`

List entities matching the given criteria. The match is optional — call `list()` with no argument to list all records. Returns a list and raises on error.

```python
results = client.Site().list()
for site in results:
    print(site)
```

#### `load(reqmatch, ctrl=None) -> dict`

Load a single entity matching the given criteria. Returns the entity data and raises on error.

```python
result = client.Site().load({"id": "site_id"})
```

#### `remove(reqmatch, ctrl=None) -> dict`

Remove the entity matching the given criteria. Raises on error.

```python
result = client.Site().remove({"id": "site_id"})
```

#### `update(reqdata, ctrl=None) -> dict`

Update an existing entity. The data must include the entity `id`. Returns the updated entity data and raises on error.

```python
result = client.Site().update({
    "id": "site_id",
    # Fields to update
})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `SiteEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## SiteActivityEntity

```python
site_activity = client.SiteActivity()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `str` | No |  |

### Operations

#### `list(reqmatch=None, ctrl=None) -> list`

List entities matching the given criteria. The match is optional — call `list()` with no argument to list all records. Returns a list and raises on error.

```python
results = client.SiteActivity().list({"id": "example"})
for site_activity in results:
    print(site_activity)
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `SiteActivityEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## WebhookEntity

```python
webhook = client.Webhook()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `createdOn` | `str` | No | Date the Webhook registration was created |
| `filter` | `dict` | No | Only supported for the `form_submission` trigger type. |
| `id` | `str` | No | Unique identifier for the Webhook registration |
| `lastTriggered` | `str` | No | Date the Webhook instance was last triggered |
| `name` | `str` | No | The name of the form you'd like to recieve notifications for. |
| `siteId` | `str` | No | Unique identifier for the Site the Webhook is registered in |
| `triggerType` | `str` | No | The type of event that triggered the request. |
| `url` | `str` | No | URL to send the Webhook payload to |
| `workspaceId` | `str` | No | Unique identifier for the Workspace the Webhook is registered in |

### Operations

#### `create(reqdata, ctrl=None) -> dict`

Create a new entity with the given data. Returns the created entity data and raises on error.

```python
result = client.Webhook().create({
    "site_id": "example_site_id",  # str
})
```

#### `list(reqmatch=None, ctrl=None) -> list`

List entities matching the given criteria. The match is optional — call `list()` with no argument to list all records. Returns a list and raises on error.

```python
results = client.Webhook().list({"site_id": "example"})
for webhook in results:
    print(webhook)
```

#### `load(reqmatch, ctrl=None) -> dict`

Load a single entity matching the given criteria. Returns the entity data and raises on error.

```python
result = client.Webhook().load({"id": "webhook_id"})
```

#### `remove(reqmatch, ctrl=None) -> dict`

Remove the entity matching the given criteria. Raises on error.

```python
result = client.Webhook().remove({"id": "webhook_id"})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `WebhookEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## WorkspceAuditLogEntity

```python
workspce_audit_log = client.WorkspceAuditLog()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `actor` | `dict` | No |  |
| `timestamp` | `str` | No |  |
| `workspace` | `dict` | No |  |

### Operations

#### `list(reqmatch=None, ctrl=None) -> list`

List entities matching the given criteria. The match is optional — call `list()` with no argument to list all records. Returns a list and raises on error.

```python
results = client.WorkspceAuditLog().list({"workspace_id_or_slug": "example"})
for workspce_audit_log in results:
    print(workspce_audit_log)
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `WorkspceAuditLogEntity` instance with the same options.

#### `get_name() -> str`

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

```python
client = WebflowSDK({
    "feature": {
        "debug": {"active": True},
        "idempotency": {"active": True},
        "metrics": {"active": True},
        "paging": {"active": True},
        "ratelimit": {"active": True},
        "retry": {"active": True},
        "test": {"active": True},
        "timeout": {"active": True},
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

