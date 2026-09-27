# Data API

Webflow&#39;s Data API v2

## Start here

This guide introduces the API, the client libraries, and the companion tools in this repository. Start with the API capabilities, choose a client for your application, and use the linked reference when you need exact request and response details.

The selected API surface contains 21 entities and 126 HTTP routes. There are 6 SDK targets and 2 companion tools.

An entity groups related API operations. An operation can have several routes with different inputs or authentication requirements. The SDK exposes the entity and its operations using the conventions of the selected language.

## What the API provides

### [Analyze](docs/api/analyze.html)

Results: Dimension values ranked by `count` for the requested window and filters.; Pages ranked by `sortBy` for the requested window and filters.; Time-series traffic report for the requested window and filters.; Average time on page for the requested window and filters.; Events ranked by how frequently they occurred, for the requested window and filters.

SDK operations: `list`.

Key fields to recognise:

- `attributeKey`: Identifier for the dimension value. Pass this back into a `filter` on any Analyze report to scope that report to this value.
- `averageSeconds`: Average time on page for this bucket, in seconds, in units of the request&#39;s `metricScope`.
- `cmsContext`: CMS collection-list rendering context for the event. Omitted when the event is not rendered inside a CMS collection list.
- `collectionId`: Operators for filtering a single dimension. Specify at least one of `eq`, `in`, `ne`, or `nin`.
- `componentContext`: Component rendering context for the event. Omitted when the event is not rendered inside a component.

### [Asset](docs/api/asset.html)

Results: Request was successful; Request was successful. No Content is returned.

SDK operations: `create`, `list`, `load`, `remove`, `update`.

Key fields to recognise:

- `altText`: The visual description of the asset
- `contentType`: File format type
- `createdOn`: Date the asset metadata was created
- `displayName`: Display name of the asset
- `fileHash`: MD5 hash of the file

### [AssetFolder](docs/api/asset_folder.html)

Results: Request was successful.

SDK operations: `create`, `list`, `load`.

Key fields to recognise:

- `assets`: Array of Asset instances in the folder
- `createdOn`: Date that the Asset Folder was created on
- `displayName`: User visible name for the Asset Folder
- `id`: Unique identifier for the Asset Folder
- `lastUpdated`: Date that the Asset Folder was last updated on

### [Collection](docs/api/collection.html)

Results: Request was successful; Request was successful. No Content is returned.

SDK operations: `create`, `list`, `load`, `remove`, `update`.

Key fields to recognise:

- `createdOn`: The date the collection was created
- `displayName`: The name of a field
- `fieldGroups`: The list of field groups in the Collection
- `fields`: The list of fields in the Collection
- `helpText`: Additional text to help anyone filling out this field

### [Comment](docs/api/comment.html)

Results: Reply created successfully; Request was successful.

SDK operations: `create`, `list`, `load`, `update`.

Key fields to recognise:

- `breakpoint`: The breakpoint the comment was left on
- `content`: The content of the comment reply
- `createdOn`: The date the item was created
- `id`: Unique identifier for the comment thread
- `isResolved`: Boolean determining if the comment thread is resolved

### [Component](docs/api/component.html)

Results: Request was successful.

SDK operations: `create`, `list`.

Key fields to recognise:

- `description`: Component Description
- `group`: The group that the component belongs to
- `id`: Node UUID
- `name`: Component Name
- `readonly`: Indicates whether the component is read-only. Components that cannot be updated within this Site are set to readonly. Workspace Libraries are a good example.

### [CustomCode](docs/api/custom_code.html)

Results: Request was successful; Created; Request was successful. No Content is returned.

SDK operations: `create`, `list`, `remove`, `update`.

Key fields to recognise:

- `attributes`: Developer-specified key/value pairs to be applied as attributes to the script
- `canCopy`: Define whether the script can be copied on site duplication and transfer
- `createdOn`: Timestamp when the script version was created
- `displayName`: User-facing name for the script. Must be between 1 and 50 alphanumeric characters
- `hostedLocation`: URI for an externally hosted script location

### [CustomFont](docs/api/custom_font.html)

Results: Font registered. Upload the binary to the presigned S3 URL in `upload` to complete the process.; Request was successful. Check the `created` and `failed` arrays for per-item results.; Request was successful. Check `deleted` and `failed` arrays for per-item results.; Request was successful; Request was successful, no content returned; File replacement initiated. Upload the binary to the presigned S3 URL in `upload` to complete the process.

SDK operations: `create`, `list`, `load`, `remove`, `update`.

Key fields to recognise:

- `axes`: Variable font axes. An empty array indicates a static font.
- `fileHash`: Lowercase hex MD5 hash of the font binary (exactly 32 characters)
- `fileName`: The file name supplied at upload time
- `fontDisplay`: The CSS font-display value
- `fontFamily`: The CSS font-family name. Commas are stripped server-side.

### [Form](docs/api/form.html)

Results: Request was successful; Form Submission successfully deleted.

SDK operations: `list`, `load`, `remove`, `update`.

Key fields to recognise:

- `createdOn`: Date that the Form was created on
- `dateSubmitted`: Date that the Form was submitted on
- `displayName`: The Form name displayed on the site
- `fields`: A collection of form field objects
- `formElementId`: The unique ID of the Form element

### [Inventory](docs/api/inventory.html)

Results: Request was successful.

SDK operations: `load`, `update`.

Key fields to recognise:

- `id`: Unique identifier for a SKU item
- `inventoryType`: infinite or finite
- `quantity`: Total quantity of items remaining in inventory (if inventoryType is finite)
- `updateQuantity`: Adds this quantity to currently store quantity.

### [Item](docs/api/item.html)

Results: Request was successful.

SDK operations: `create`, `list`, `load`, `remove`, `update`.

Key fields to recognise:

- `cmsLocaleId`: Identifier for the locale of the CMS item
- `createdOn`: The date the item was created
- `id`: Unique identifier for the Item
- `isArchived`: Boolean determining if the Item is set to archived
- `isDraft`: Whether the item is in a draft state. Together with `lastPublished`, this determines the status shown in the Webflow UI. See [Publishing with the CMS API](/data/docs/working-with-the-cms/publishing) for the full mapping.

### [Meta](docs/api/meta.html)

Results: Request was successful.

SDK operations: `load`.

Key fields to recognise:

- `authorization`: The Authorization object
- `email`: The user&#39;s email address
- `firstName`: The user&#39;s first name
- `id`: The unique ID of the user
- `lastName`: The user&#39;s last name

### [Order](docs/api/order.html)

Results: Request was successful.

SDK operations: `create`, `list`, `load`, `update`.

Key fields to recognise:

- `acceptedOn`: The ISO8601 timestamp that an Order was placed.
- `allAddresses`: All addresses provided by the customer during the ordering flow.
- `applicationFee`: The application fee assessed by the platform
- `billingAddress`: The billing address
- `comment`: A comment string for this Order, which is editable by API user (not used by Webflow).

### [Page](docs/api/page.html)

Results: Request was successful; Request was successful. No Content is returned.

SDK operations: `create`, `list`, `load`, `remove`, `update`.

Key fields to recognise:

- `archived`: Whether the Page has been archived
- `branchId`: The unique identifier of a [specific page branch.](https://help.webflow.com/hc/en-us/articles/33961355506195-Page-branching)
- `canBranch`: Indicates whether the Page supports [Page Branching](https://university.webflow.com/lesson/page-branching). Pages that are already branches cannot be branched again.
- `collectionId`: Unique identifier for a linked Collection, value will be null if the Page is not part of a Collection.
- `createdOn`: The date the Page was created

### [Product](docs/api/product.html)

Results: Request was successful.

SDK operations: `create`, `list`, `load`, `update`.

Key fields to recognise:

- `category`: The category your product belongs to.
- `defaultsku`: The default SKU associated with this product.
- `description`: A description of your product
- `ecproducttype`: &lt;a href=&quot;https://university.webflow.com/lesson/add-and-manage-products-and-categories?topics=ecommerce#how-to-understand-product-types&quot;&gt;Product types.&lt;/a&gt; Enums reflect the following values in order: Physical, Digital, Service, Advanced&quot;
- `id`: Unique identifier for the Product

### [ProductsSkus](docs/api/products__skus.html)

Results: Request was successful.

SDK operations: `create`, `update`.

Key fields to recognise:

- `compareatprice`: comparison price of SKU
- `ecskubillingmethod`: [Billing method](https://help.webflow.com/hc/en-us/articles/33961432087955-Add-and-manage-products-and-categories#billing-methods)for the SKU
- `ecskusubscriptionplan`: [Subscription plan](https://help.webflow.com/hc/en-us/articles/33961432087955-Add-and-manage-products-and-categories#subscription) for the SKU
- `id`: Unique identifier for the Product
- `mainimage`: The URL for the main image of the SKU

### [Setting](docs/api/setting.html)

Results: Request was successful.

SDK operations: `load`.

Key fields to recognise:

- `createdOn`: Date that the Site was created on
- `defaultCurrency`: The three-letter ISO currency code for the Site
- `siteId`: The identifier of the Site

### [Site](docs/api/site.html)

Results: Request accepted; Request was successful; Request was successful. No Content is returned.; Request was successful. No content is returned.; File deleted successfully; File uploaded successfully.

SDK operations: `create`, `list`, `load`, `remove`, `update`.

Key fields to recognise:

- `createdOn`: Date the Site was created
- `customDomains`: Array of domains objects
- `dataCollectionEnabled`: Indicates if data collection is enabled for the site.
- `dataCollectionType`: The type of data collection enabled for the site.
- `displayName`: Name given to Site

### [SiteActivity](docs/api/site_activity.html)

Results: A list of site activity logs.

SDK operations: `list`.

### [Webhook](docs/api/webhook.html)

Results: Request was successful; Request was successful. No Content is returned.

SDK operations: `create`, `list`, `load`, `remove`.

Key fields to recognise:

- `createdOn`: Date the Webhook registration was created
- `filter`: Only supported for the `form_submission` trigger type. Filter for the form you want Webhooks to be sent for.
- `id`: Unique identifier for the Webhook registration
- `lastTriggered`: Date the Webhook instance was last triggered
- `name`: The name of the form you&#39;d like to recieve notifications for.

### [WorkspceAuditLog](docs/api/workspce_audit_log.html)

Results: A list of workspace audit logs.

SDK operations: `list`.

### Route map

Use this map to locate a capability. Consult the entity reference before supplying request data; routes for the same operation can require different fields.

| Entity | SDK operation | HTTP route | Authentication |
| --- | --- | --- | --- |
| [Analyze](docs/api/analyze.html) | `list` | `GET /sites/{site_id}/analyze/reports/top_dimensions` | Required |
| [Analyze](docs/api/analyze.html) | `list` | `GET /sites/{site_id}/analyze/reports/top_pages` | Required |
| [Analyze](docs/api/analyze.html) | `list` | `GET /sites/{site_id}/analyze/reports/traffic` | Required |
| [Analyze](docs/api/analyze.html) | `list` | `GET /sites/{site_id}/analyze/reports/time_on_page` | Required |
| [Analyze](docs/api/analyze.html) | `list` | `GET /sites/{site_id}/analyze/reports/top_events` | Required |
| [Asset](docs/api/asset.html) | `create` | `POST /sites/{site_id}/assets` | Required |
| [Asset](docs/api/asset.html) | `list` | `GET /sites/{site_id}/assets` | Required |
| [Asset](docs/api/asset.html) | `load` | `GET /assets/{asset_id}` | Required |
| [Asset](docs/api/asset.html) | `remove` | `DELETE /assets/{asset_id}` | Required |
| [Asset](docs/api/asset.html) | `update` | `PATCH /assets/{asset_id}` | Required |
| [AssetFolder](docs/api/asset_folder.html) | `create` | `POST /sites/{site_id}/asset_folders` | Required |
| [AssetFolder](docs/api/asset_folder.html) | `list` | `GET /sites/{site_id}/asset_folders` | Required |
| [AssetFolder](docs/api/asset_folder.html) | `load` | `GET /asset_folders/{asset_folder_id}` | Required |
| [Collection](docs/api/collection.html) | `create` | `POST /collections/{collection_id}/fields` | Required |
| [Collection](docs/api/collection.html) | `create` | `POST /sites/{site_id}/collections` | Required |
| [Collection](docs/api/collection.html) | `list` | `GET /sites/{site_id}/collections` | Required |
| [Collection](docs/api/collection.html) | `load` | `GET /collections/{collection_id}` | Required |
| [Collection](docs/api/collection.html) | `remove` | `DELETE /collections/{collection_id}/fields/{field_id}` | Required |
| [Collection](docs/api/collection.html) | `remove` | `DELETE /collections/{collection_id}` | Required |
| [Collection](docs/api/collection.html) | `update` | `PATCH /collections/{collection_id}/fields/{field_id}` | Required |
| [Collection](docs/api/collection.html) | `update` | `PATCH /collections/{collection_id}` | Required |
| [Comment](docs/api/comment.html) | `create` | `POST /sites/{site_id}/comments/{comment_thread_id}/replies` | Required |
| [Comment](docs/api/comment.html) | `list` | `GET /sites/{site_id}/comments/{comment_thread_id}/replies` | Required |
| [Comment](docs/api/comment.html) | `list` | `GET /sites/{site_id}/comments` | Required |
| [Comment](docs/api/comment.html) | `load` | `GET /sites/{site_id}/comments/{comment_thread_id}` | Required |
| [Comment](docs/api/comment.html) | `update` | `PATCH /sites/{site_id}/comments/{comment_thread_id}` | Required |
| [Component](docs/api/component.html) | `create` | `POST /sites/{site_id}/components/{component_id}/dom` | Required |
| [Component](docs/api/component.html) | `create` | `POST /sites/{site_id}/components/{component_id}/properties` | Required |
| [Component](docs/api/component.html) | `list` | `GET /sites/{site_id}/components/{component_id}/dom` | Required |
| [Component](docs/api/component.html) | `list` | `GET /sites/{site_id}/components/{component_id}/properties` | Required |
| [Component](docs/api/component.html) | `list` | `GET /sites/{site_id}/components` | Required |
| [CustomCode](docs/api/custom_code.html) | `create` | `POST /sites/{site_id}/registered_scripts/hosted` | Required |
| [CustomCode](docs/api/custom_code.html) | `create` | `POST /sites/{site_id}/registered_scripts/inline` | Required |
| [CustomCode](docs/api/custom_code.html) | `list` | `GET /sites/{site_id}/custom_code/blocks` | Required |
| [CustomCode](docs/api/custom_code.html) | `list` | `GET /pages/{page_id}/custom_code` | Required |
| [CustomCode](docs/api/custom_code.html) | `list` | `GET /sites/{site_id}/custom_code` | Required |
| [CustomCode](docs/api/custom_code.html) | `list` | `GET /sites/{site_id}/registered_scripts` | Required |
| [CustomCode](docs/api/custom_code.html) | `remove` | `DELETE /sites/{site_id}/custom_code` | Required |
| [CustomCode](docs/api/custom_code.html) | `update` | `PUT /sites/{site_id}/custom_code` | Required |
| [CustomFont](docs/api/custom_font.html) | `create` | `POST /sites/{site_id}/custom_fonts` | Required |
| [CustomFont](docs/api/custom_font.html) | `create` | `POST /sites/{site_id}/custom_fonts/batchCreate` | Required |
| [CustomFont](docs/api/custom_font.html) | `create` | `POST /sites/{site_id}/custom_fonts/batchDelete` | Required |
| [CustomFont](docs/api/custom_font.html) | `list` | `GET /sites/{site_id}/custom_fonts` | Required |
| [CustomFont](docs/api/custom_font.html) | `load` | `GET /sites/{site_id}/custom_fonts/{font_id}` | Required |
| [CustomFont](docs/api/custom_font.html) | `remove` | `DELETE /sites/{site_id}/custom_fonts/{font_id}` | Required |
| [CustomFont](docs/api/custom_font.html) | `update` | `PATCH /sites/{site_id}/custom_fonts/{font_id}` | Required |
| [CustomFont](docs/api/custom_font.html) | `update` | `PUT /sites/{site_id}/custom_fonts/{font_id}/file` | Required |
| [Form](docs/api/form.html) | `list` | `GET /sites/{site_id}/form_submissions` | Required |
| [Form](docs/api/form.html) | `list` | `GET /sites/{site_id}/forms/{form_id}/submissions` | Required |
| [Form](docs/api/form.html) | `list` | `GET /forms/{form_id}/submissions` | Required |
| [Form](docs/api/form.html) | `list` | `GET /sites/{site_id}/forms` | Required |
| [Form](docs/api/form.html) | `load` | `GET /sites/{site_id}/form_submissions/{form_submission_id}` | Required |
| [Form](docs/api/form.html) | `load` | `GET /form_submissions/{form_submission_id}` | Required |
| [Form](docs/api/form.html) | `load` | `GET /forms/{form_id}` | Required |
| [Form](docs/api/form.html) | `remove` | `DELETE /sites/{site_id}/form_submissions/{form_submission_id}` | Required |
| [Form](docs/api/form.html) | `remove` | `DELETE /form_submissions/{form_submission_id}` | Required |
| [Form](docs/api/form.html) | `update` | `PATCH /sites/{site_id}/form_submissions/{form_submission_id}` | Required |
| [Form](docs/api/form.html) | `update` | `PATCH /form_submissions/{form_submission_id}` | Required |
| [Inventory](docs/api/inventory.html) | `load` | `GET /collections/{sku_collection_id}/items/{sku_id}/inventory` | Required |
| [Inventory](docs/api/inventory.html) | `update` | `PATCH /collections/{sku_collection_id}/items/{sku_id}/inventory` | Required |
| [Item](docs/api/item.html) | `create` | `POST /collections/{collection_id}/items` | Required |
| [Item](docs/api/item.html) | `create` | `POST /collections/{collection_id}/items/bulk` | Required |
| [Item](docs/api/item.html) | `create` | `POST /collections/{collection_id}/items/live` | Required |
| [Item](docs/api/item.html) | `create` | `POST /collections/{collection_id}/items/publish` | Required |
| [Item](docs/api/item.html) | `list` | `GET /collections/{collection_id}/items` | Required |
| [Item](docs/api/item.html) | `list` | `GET /collections/{collection_id}/items/live` | Required |
| [Item](docs/api/item.html) | `load` | `GET /collections/{collection_id}/items/{item_id}` | Required |
| [Item](docs/api/item.html) | `load` | `GET /collections/{collection_id}/items/{item_id}/live` | Required |
| [Item](docs/api/item.html) | `remove` | `DELETE /collections/{collection_id}/items/{item_id}` | Required |
| [Item](docs/api/item.html) | `remove` | `DELETE /collections/{collection_id}/items/{item_id}/live` | Required |
| [Item](docs/api/item.html) | `remove` | `DELETE /collections/{collection_id}/items` | Required |
| [Item](docs/api/item.html) | `remove` | `DELETE /collections/{collection_id}/items/live` | Required |
| [Item](docs/api/item.html) | `update` | `PATCH /collections/{collection_id}/items/{item_id}` | Required |
| [Item](docs/api/item.html) | `update` | `PATCH /collections/{collection_id}/items/{item_id}/live` | Required |
| [Item](docs/api/item.html) | `update` | `PATCH /collections/{collection_id}/items` | Required |
| [Item](docs/api/item.html) | `update` | `PATCH /collections/{collection_id}/items/live` | Required |
| [Meta](docs/api/meta.html) | `load` | `GET /token/authorized_by` | Required |
| [Meta](docs/api/meta.html) | `load` | `GET /token/introspect` | Required |
| [Order](docs/api/order.html) | `create` | `POST /sites/{site_id}/orders/{order_id}/fulfill` | Required |
| [Order](docs/api/order.html) | `create` | `POST /sites/{site_id}/orders/{order_id}/refund` | Required |
| [Order](docs/api/order.html) | `create` | `POST /sites/{site_id}/orders/{order_id}/unfulfill` | Required |
| [Order](docs/api/order.html) | `list` | `GET /sites/{site_id}/orders` | Required |
| [Order](docs/api/order.html) | `load` | `GET /sites/{site_id}/orders/{order_id}` | Required |
| [Order](docs/api/order.html) | `update` | `PATCH /sites/{site_id}/orders/{order_id}` | Required |
| [Page](docs/api/page.html) | `create` | `POST /pages/{page_id}/dom` | Required |
| [Page](docs/api/page.html) | `list` | `GET /pages/{page_id}/dom` | Required |
| [Page](docs/api/page.html) | `list` | `GET /sites/{site_id}/pages` | Required |
| [Page](docs/api/page.html) | `load` | `GET /pages/{page_id}` | Required |
| [Page](docs/api/page.html) | `remove` | `DELETE /pages/{page_id}/custom_code` | Required |
| [Page](docs/api/page.html) | `update` | `PUT /pages/{page_id}` | Required |
| [Page](docs/api/page.html) | `update` | `PUT /pages/{page_id}/custom_code` | Required |
| [Product](docs/api/product.html) | `create` | `POST /sites/{site_id}/products` | Required |
| [Product](docs/api/product.html) | `list` | `GET /sites/{site_id}/products` | Required |
| [Product](docs/api/product.html) | `load` | `GET /sites/{site_id}/products/{product_id}` | Required |
| [Product](docs/api/product.html) | `update` | `PATCH /sites/{site_id}/products/{product_id}` | Required |
| [ProductsSkus](docs/api/products__skus.html) | `create` | `POST /sites/{site_id}/products/{product_id}/skus` | Required |
| [ProductsSkus](docs/api/products__skus.html) | `update` | `PATCH /sites/{site_id}/products/{product_id}/skus/{sku_id}` | Required |
| [Setting](docs/api/setting.html) | `load` | `GET /sites/{site_id}/ecommerce/settings` | Required |
| [Site](docs/api/site.html) | `create` | `POST /sites/{site_id}/publish` | Required |
| [Site](docs/api/site.html) | `create` | `POST /sites/{site_id}/redirects` | Required |
| [Site](docs/api/site.html) | `create` | `POST /workspaces/{workspace_id}/sites` | Required |
| [Site](docs/api/site.html) | `list` | `GET /sites/{site_id}/custom_domains` | Required |
| [Site](docs/api/site.html) | `list` | `GET /sites/{site_id}/integrations/google_tags` | Required |
| [Site](docs/api/site.html) | `list` | `GET /sites/{site_id}/redirects` | Required |
| [Site](docs/api/site.html) | `list` | `GET /sites/{site_id}/robots_txt` | Required |
| [Site](docs/api/site.html) | `list` | `GET /sites` | Required |
| [Site](docs/api/site.html) | `load` | `GET /sites/{site_id}` | Required |
| [Site](docs/api/site.html) | `load` | `GET /sites/{site_id}/plan` | Required |
| [Site](docs/api/site.html) | `remove` | `DELETE /sites/{site_id}/redirects/{redirect_id}` | Required |
| [Site](docs/api/site.html) | `remove` | `DELETE /sites/{site_id}/integrations/google_tags/{tag_id}` | Required |
| [Site](docs/api/site.html) | `remove` | `DELETE /sites/{site_id}` | Required |
| [Site](docs/api/site.html) | `remove` | `DELETE /sites/{site_id}/integrations/google_tags` | Required |
| [Site](docs/api/site.html) | `remove` | `DELETE /sites/{site_id}/robots_txt` | Required |
| [Site](docs/api/site.html) | `remove` | `DELETE /sites/{site_id}/well_known` | Required |
| [Site](docs/api/site.html) | `update` | `PATCH /sites/{site_id}/redirects/{redirect_id}` | Required |
| [Site](docs/api/site.html) | `update` | `PATCH /sites/{site_id}` | Required |
| [Site](docs/api/site.html) | `update` | `PATCH /sites/{site_id}/integrations/google_tags` | Required |
| [Site](docs/api/site.html) | `update` | `PATCH /sites/{site_id}/robots_txt` | Required |
| [Site](docs/api/site.html) | `update` | `PUT /sites/{site_id}/robots_txt` | Required |
| [Site](docs/api/site.html) | `update` | `PUT /sites/{site_id}/well_known` | Required |
| [SiteActivity](docs/api/site_activity.html) | `list` | `GET /sites/{site_id}/activity_logs` | Required |
| [Webhook](docs/api/webhook.html) | `create` | `POST /sites/{site_id}/webhooks` | Required |
| [Webhook](docs/api/webhook.html) | `list` | `GET /sites/{site_id}/webhooks` | Required |
| [Webhook](docs/api/webhook.html) | `load` | `GET /webhooks/{webhook_id}` | Required |
| [Webhook](docs/api/webhook.html) | `remove` | `DELETE /webhooks/{webhook_id}` | Required |
| [WorkspceAuditLog](docs/api/workspce_audit_log.html) | `list` | `GET /workspaces/{workspace_id_or_slug}/audit_logs` | Required |

## Connect to the API

- Webflow API v2: `https://api.webflow.com/v2`

The default credential is sent in the `Authorization` header with the `Bearer` prefix.

Check authentication for the route you plan to call. A route that declares no authentication can be used without credentials; this does not change the requirements of other routes. Keep credentials in environment variables or a configured secret provider, and keep them out of source control and logs.

## Make a first request

1. Choose the API server and an operation that matches your task.
2. Check the operation’s required input and authentication. Use values valid for your account and environment.
3. Send one request and inspect the returned data before adding retries, concurrency, or a larger batch.

For an SDK call, install or build the chosen client, create a client instance with its documented configuration, and call the required entity operation. Language references describe the argument shape, asynchronous behaviour, and returned values.

## Choose an SDK

Choose the language already used by your application or service. The clients represent the same API model, while package setup, naming, and return types follow each language. Check the selected client’s reference and tests before integrating it into an existing application.

| Client | Repository directory | Distribution |
| --- | --- | --- |
| [Golang](docs/sdks/go.html) | `go/` | Build from source |
| [JavaScript](docs/sdks/js.html) | `js/` | Build from source |
| [Lua](docs/sdks/lua.html) | `lua/` | Build from source |
| [PHP](docs/sdks/php.html) | `php/` | Build from source |
| [Python](docs/sdks/py.html) | `py/` | Build from source |
| [TypeScript](docs/sdks/ts.html) | `ts/` | Build from source |

Build-from-source entries are not marked as published in the project model. Follow the build instructions in that target’s README, then consume the resulting package using your language’s local dependency mechanism. Published entries give the installation command recorded for that client.

## Companion tools

These targets provide another way to use the API. Their available commands or tools can cover a smaller set of operations than the client libraries.

### [Go CLI](docs/tools/go-cli.html)

Use the command-line interface for shell-based tasks and scripts.

Repository directory: `go-cli/`. Not published. Build from the go-cli directory.


### [Go MCP server](docs/tools/go-mcp.html)

Use the MCP server to expose supported API operations to an MCP client.

Repository directory: `go-mcp/`. Not published. Build from the go-mcp directory.

- `webflow_list`: List records for an entity. Supported entities: `analyze`, `asset`, `asset_folder`, `collection`, `comment`, `component`, `custom_code`, `custom_font`, `form`, `item`, `order`, `page`, `product`, `site`, `site_activity`, `webhook`, `workspce_audit_log`.
- `webflow_load`: Load one record for an entity. Supported entities: `asset`, `asset_folder`, `collection`, `comment`, `custom_font`, `form`, `inventory`, `item`, `meta`, `order`, `page`, `product`, `setting`, `site`, `webhook`.

## Operational features

Features supply behaviour around API calls, such as request handling, diagnostics, or local testing. Inclusion in this project does not mean a feature is enabled at runtime. Check the selected SDK’s supported features and configuration defaults, then enable the behaviour your application needs.

- [`debug`](docs/features/debug.html): Request/response capture ring buffer for debugging
- [`idempotency`](docs/features/idempotency.html): Idempotency keys for safe retries of mutating operations
- [`metrics`](docs/features/metrics.html): Statistics capture: per-operation counters and latency
- [`paging`](docs/features/paging.html): Pagination signals for list operations
- [`ratelimit`](docs/features/ratelimit.html): Client-side rate limiting via a token bucket
- [`retry`](docs/features/retry.html): Automatic retry of transient failures with exponential backoff
- [`test`](docs/features/test.html): In-memory mock transport for testing without a live server
- [`timeout`](docs/features/timeout.html): Per-request timeout with transport abort

Start with the default client configuration. Add request limits and diagnostics as needed, test error paths, and review retry behaviour before using operations that change data. A retry can repeat an operation unless the API provides a suitable guarantee.

## Continue with the documentation

- Follow the [first-call guide](docs/guides/first-call.html) for the setup sequence.
- Read the [authentication guide](docs/guides/authentication.html) before using protected routes.
- Use the [API reference](docs/api/index.html) for request schemas, response formats, and status codes.
- Check the chosen SDK or companion tool reference for its configuration and supported operations.

