// Typed models for the Webflow SDK.
//
// GENERATED from the API model: main.kit.entity.<e>.fields[] and per-op
// params (op.<name>.points[].args.params[]). Field/param types come from the
// canonical type sentinels via @voxgig/sdkgen canonToType (source of truth:
// @voxgig/apidef VALID_CANON). Do not edit by hand.

export interface Analyze {
  attributeKey: string
  averageSeconds: number
  cmsContext?: any[]
  collectionId?: string
  componentContext?: any[]
  count: number
  eventId: string
  itemSlug?: string
  name: string
  pageId: string
  pageName?: string
  pageviewCount: number
  sessionCount: number
  timeseries?: any[]
  timestamp: string
  title: string
  userCount: number
}

export interface AnalyzeListMatch {
  site_id: string
  browser?: string
  country?: string
  device_type?: string
  dimension?: string
  end_time: string
  filter?: Record<string, any>
  limit?: number
  metric_scope?: string
  page_path?: string
  referrer?: string
  start_time: string
  traffic_source?: string
  utm_campaign?: string
  utm_medium?: string
  utm_source?: string
  sort_by?: any
  timeseries?: Record<string, any>
  bucket_time_zone?: string
}

export interface Asset {
  CacheControl?: string
  Policy?: string
  XAmzAlgorithm?: string
  XAmzCredential?: string
  XAmzDate?: string
  XAmzSignature?: string
  acl?: string
  altText: string
  bucket?: string
  contentType: string
  contenttype?: string
  createdOn: string
  displayName: string
  fileHash: string
  fileName: string
  folderId?: string
  hostedUrl: string
  id: string
  key?: string
  lastUpdated: string
  originalFileName: string
  parentFolder?: string
  siteId: string
  size: number
  success_action_status?: string
  variants: any[]
}

export interface AssetLoadMatch {
  id: string
  locale_id?: string
}

export interface AssetListMatch {
  site_id: string
  folder_id?: string
  limit?: number
  locale_id?: string
  offset?: number
}

export interface AssetCreateData {
  site_id: string
  CacheControl?: string
  Policy?: string
  XAmzAlgorithm?: string
  XAmzCredential?: string
  XAmzDate?: string
  XAmzSignature?: string
  acl?: string
  altText: string
  bucket?: string
  contentType: string
  contenttype?: string
  createdOn: string
  displayName: string
  fileHash: string
  fileName: string
  folderId?: string
  hostedUrl: string
  id: string
  key?: string
  lastUpdated: string
  originalFileName: string
  parentFolder?: string
  siteId: string
  size: number
  success_action_status?: string
  variants: any[]
}

export interface AssetUpdateData {
  id: string
  locale_id?: string
  CacheControl?: string
  Policy?: string
  XAmzAlgorithm?: string
  XAmzCredential?: string
  XAmzDate?: string
  XAmzSignature?: string
  acl?: string
  altText?: string
  bucket?: string
  contentType?: string
  contenttype?: string
  createdOn?: string
  displayName?: string
  fileHash?: string
  fileName?: string
  folderId?: string
  hostedUrl?: string
  key?: string
  lastUpdated?: string
  originalFileName?: string
  parentFolder?: string
  siteId?: string
  size?: number
  success_action_status?: string
  variants?: any[]
}

export interface AssetRemoveMatch {
  id: string
}

export interface AssetFolder {
  assets?: any[]
  createdOn?: string
  displayName?: string
  id?: string
  lastUpdated?: string
  parentFolder?: string
  siteId?: string
}

export interface AssetFolderLoadMatch {
  id: string
}

export interface AssetFolderListMatch {
  site_id: string
}

export interface AssetFolderCreateData {
  site_id: string
  assets?: any[]
  createdOn?: string
  displayName?: string
  id?: string
  lastUpdated?: string
  parentFolder?: string
  siteId?: string
}

export interface Collection {
  additionalProperties?: any
  createdOn?: string
  displayName: string
  fieldGroups?: any[]
  fields: any[]
  helpText?: string
  id: string
  isRequired?: boolean
  lastUpdated?: string
  singularName: string
  slug?: string
}

export interface CollectionLoadMatch {
  id: string
}

export interface CollectionListMatch {
  site_id: string
}

export interface CollectionCreateData {
  site_id: string
  additionalProperties?: any
  createdOn?: string
  displayName: string
  fieldGroups?: any[]
  fields: any[]
  helpText?: string
  id: string
  isRequired?: boolean
  lastUpdated?: string
  singularName: string
  slug?: string

  // Selects a custom action instead of the plain create:
  //   'field'
  // The remaining keys are that action's own payload.
  $action?: string
  [action: string]: any
}

export interface CollectionUpdateData {
  field_id?: string
  id: string
  additionalProperties?: any
  createdOn?: string
  displayName?: string
  fieldGroups?: any[]
  fields?: any[]
  helpText?: string
  isRequired?: boolean
  lastUpdated?: string
  singularName?: string
  slug?: string
}

export interface CollectionRemoveMatch {
  field_id?: string
  id: string
}

export interface Comment {
  author: Record<string, any>
  breakpoint: string
  content: string
  createdOn: string
  id: string
  isResolved: boolean
  itemId: string
  lastUpdated: string
  localeId: string
  mentionedUsers: any[]
  pageId: string
  resolved: boolean
  siteId: string
  url: string
}

export interface CommentLoadMatch {
  id: string
  site_id: string
  limit?: number
  locale_id?: string
  offset?: number
  sort_by?: string
  sort_order?: string
}

export interface CommentListMatch {
  site_id: string
  limit?: number
  locale_id?: string
  offset?: number
  sort_by?: string
  sort_order?: string

  // Selects a custom action instead of the plain list:
  //   'reply'
  // The remaining keys are that action's own payload.
  $action?: string
  [action: string]: any
}

export interface CommentCreateData {
  id: string
  site_id: string
  author: Record<string, any>
  breakpoint: string
  content: string
  createdOn: string
  isResolved: boolean
  itemId: string
  lastUpdated: string
  localeId: string
  mentionedUsers: any[]
  pageId: string
  resolved: boolean
  siteId: string
  url: string

  // Selects a custom action instead of the plain create:
  //   'reply'
  // The remaining keys are that action's own payload.
  $action?: string
  [action: string]: any
}

export interface CommentUpdateData {
  id: string
  site_id: string
  author?: Record<string, any>
  breakpoint?: string
  content?: string
  createdOn?: string
  isResolved?: boolean
  itemId?: string
  lastUpdated?: string
  localeId?: string
  mentionedUsers?: any[]
  pageId?: string
  resolved?: boolean
  siteId?: string
  url?: string
}

export interface Component {
  description?: string
  group?: string
  id: string
  name?: string
  readonly?: boolean
}

export interface ComponentListMatch {
  site_id: string
  branch_id?: string
  limit?: number
  offset?: number

  // Selects a custom action instead of the plain list:
  //   'dom' | 'property'
  // The remaining keys are that action's own payload.
  $action?: string
  [action: string]: any
}

export interface ComponentCreateData {
  id: string
  site_id: string
  branch_id?: string
  locale_id?: string
  description?: string
  group?: string
  name?: string
  readonly?: boolean

  // Selects a custom action instead of the plain create:
  //   'dom' | 'property'
  // The remaining keys are that action's own payload.
  $action?: string
  [action: string]: any
}

export interface CustomCode {
  attributes?: Record<string, any>
  canCopy?: boolean
  createdOn?: string
  displayName: string
  hostedLocation: string
  id: string
  integrityHash: string
  lastUpdated?: string
  location: string
  scripts?: any[]
  sourceCode: string
  version: string
}

export interface CustomCodeListMatch {
  page_id: string

  // Selects a custom action instead of the plain list:
  //   'block'
  // The remaining keys are that action's own payload.
  $action?: string
  [action: string]: any
}

export interface CustomCodeCreateData {
  site_id: string
  attributes?: Record<string, any>
  canCopy?: boolean
  createdOn?: string
  displayName: string
  hostedLocation: string
  id: string
  integrityHash: string
  lastUpdated?: string
  location: string
  scripts?: any[]
  sourceCode: string
  version: string
}

export interface CustomCodeUpdateData {
  site_id: string
  attributes?: Record<string, any>
  canCopy?: boolean
  createdOn?: string
  displayName?: string
  hostedLocation?: string
  id?: string
  integrityHash?: string
  lastUpdated?: string
  location?: string
  scripts?: any[]
  sourceCode?: string
  version?: string
}

export interface CustomCodeRemoveMatch {
  site_id: string
}

export interface CustomFont {
  axes: any[]
  fileHash: string
  fileName: string
  fontDisplay: string
  fontFamily: string
  format: string
  hostedUrl: string
  id: string
  italic: boolean
  weight: number
}

export interface CustomFontLoadMatch {
  id: string
  site_id: string
}

export interface CustomFontListMatch {
  site_id: string
  limit?: number
  offset?: number
}

export interface CustomFontCreateData {
  site_id: string
  axes: any[]
  fileHash: string
  fileName: string
  fontDisplay: string
  fontFamily: string
  format: string
  hostedUrl: string
  id: string
  italic: boolean
  weight: number

  // Selects a custom action instead of the plain create:
  //   'batch_create' | 'batch_delete'
  // The remaining keys are that action's own payload.
  $action?: string
  [action: string]: any
}

export interface CustomFontUpdateData {
  id: string
  site_id: string
  axes?: any[]
  fileHash?: string
  fileName?: string
  fontDisplay?: string
  fontFamily?: string
  format?: string
  hostedUrl?: string
  italic?: boolean
  weight?: number

  // Selects a custom action instead of the plain update:
  //   'file'
  // The remaining keys are that action's own payload.
  $action?: string
  [action: string]: any
}

export interface CustomFontRemoveMatch {
  id: string
  site_id: string
}

export interface Form {
  createdOn?: string
  dateSubmitted?: string
  displayName?: string
  fields?: Record<string, any>
  formElementId?: string
  formId?: string
  formResponse?: Record<string, any>
  formSubmissionData?: Record<string, any>
  id?: string
  lastUpdated?: string
  localeId?: string
  pageId?: string
  pageName?: string
  responseSettings?: Record<string, any>
  siteDomainId?: string
  siteId?: string
  workspaceId?: string
}

export interface FormLoadMatch {
  form_submission_id: string
}

export interface FormListMatch {
  site_id: string
  element_id?: string
  limit?: number
  offset?: number

  // Selects a custom action instead of the plain list:
  //   'submission' | 'submission'
  // The remaining keys are that action's own payload.
  $action?: string
  [action: string]: any
}

export interface FormUpdateData {
  form_submission_id: string
  site_id?: string
  createdOn?: string
  dateSubmitted?: string
  displayName?: string
  fields?: Record<string, any>
  formElementId?: string
  formId?: string
  formResponse?: Record<string, any>
  formSubmissionData?: Record<string, any>
  id?: string
  lastUpdated?: string
  localeId?: string
  pageId?: string
  pageName?: string
  responseSettings?: Record<string, any>
  siteDomainId?: string
  siteId?: string
  workspaceId?: string
}

export interface FormRemoveMatch {
  form_submission_id: string
  site_id?: string
}

export interface Inventory {
  id?: string
  inventoryType?: string
  quantity?: number
  updateQuantity?: number
}

export interface InventoryLoadMatch {
  collection_id: string
  item_id: string
}

export interface InventoryUpdateData {
  collection_id: string
  item_id: string
  id?: string
  inventoryType?: string
  quantity?: number
  updateQuantity?: number
}

export interface Item {
  cmsLocaleId?: string
  createdOn?: string
  fieldData?: Record<string, any>
  id?: string
  isArchived?: boolean
  isDraft?: boolean
  items?: any[]
  lastPublished?: string
  lastUpdated?: string
  name: string
  slug: string
}

export interface ItemLoadMatch {
  collection_id: string
  id: string
  cms_locale_id?: string
  translatable?: string

  // Selects a custom action instead of the plain load:
  //   'live'
  // The remaining keys are that action's own payload.
  $action?: string
  [action: string]: any
}

export interface ItemListMatch {
  collection_id: string
  cms_locale_id?: string
  created_on?: Record<string, any>
  filter?: Record<string, any>
  last_published?: Record<string, any>
  last_updated?: Record<string, any>
  limit?: number
  name?: string
  offset?: number
  slug?: string
  sort?: Record<string, any>
  sort_by?: string
  sort_order?: string
  translatable?: string

  // Selects a custom action instead of the plain list:
  //   'live'
  // The remaining keys are that action's own payload.
  $action?: string
  [action: string]: any
}

export interface ItemCreateData {
  collection_id: string
  skip_invalid_file?: boolean
  cmsLocaleId?: string
  createdOn?: string
  fieldData?: Record<string, any>
  id?: string
  isArchived?: boolean
  isDraft?: boolean
  items?: any[]
  lastPublished?: string
  lastUpdated?: string
  name: string
  slug: string

  // Selects a custom action instead of the plain create:
  //   'bulk' | 'live' | 'publish'
  // The remaining keys are that action's own payload.
  $action?: string
  [action: string]: any
}

export interface ItemUpdateData {
  collection_id: string
  id?: string
  skip_invalid_file?: boolean
  cmsLocaleId?: string
  createdOn?: string
  fieldData?: Record<string, any>
  isArchived?: boolean
  isDraft?: boolean
  items?: any[]
  lastPublished?: string
  lastUpdated?: string
  name?: string
  slug?: string

  // Selects a custom action instead of the plain update:
  //   'live' | 'live'
  // The remaining keys are that action's own payload.
  $action?: string
  [action: string]: any
}

export interface ItemRemoveMatch {
  collection_id: string
  id?: string
  cms_locale_id?: string

  // Selects a custom action instead of the plain remove:
  //   'live' | 'live'
  // The remaining keys are that action's own payload.
  $action?: string
  [action: string]: any
}

export interface Meta {
  application?: Record<string, any>
  authorization?: Record<string, any>
  email?: string
  firstName?: string
  id?: string
  lastName?: string
}

export interface MetaLoadMatch {
  application?: Record<string, any>
  authorization?: Record<string, any>
  email?: string
  firstName?: string
  id: string
  lastName?: string
}

export interface Order {
  acceptedOn?: string
  allAddresses?: any[]
  applicationFee?: any
  billingAddress?: any
  comment?: string
  customData?: any[]
  customerInfo?: any
  customerPaid?: any
  disputeLastStatus?: string
  disputeUpdatedOn?: string
  disputedOn?: string
  downloadFiles?: any[]
  fulfilledOn?: string
  hasDownloads?: boolean
  id?: string
  isCustomerDeleted?: boolean
  isShippingRequired?: boolean
  metadata?: Record<string, any>
  netAmount?: any
  orderComment?: string
  orderId?: string
  paymentProcessor?: string
  paypalDetails?: Record<string, any>
  purchasedItems?: any[]
  purchasedItemsCount?: number
  refundedOn?: string
  shippingAddress?: any
  shippingProvider?: string
  shippingTracking?: string
  shippingTrackingURL?: string
  status?: string
  stripeCard?: any
  stripeDetails?: any
  totals?: any
}

export interface OrderLoadMatch {
  id: string
  site_id: string
}

export interface OrderListMatch {
  site_id: string
  limit?: number
  offset?: number
  status?: string
}

export interface OrderCreateData {
  id: string
  site_id: string
  acceptedOn?: string
  allAddresses?: any[]
  applicationFee?: any
  billingAddress?: any
  comment?: string
  customData?: any[]
  customerInfo?: any
  customerPaid?: any
  disputeLastStatus?: string
  disputeUpdatedOn?: string
  disputedOn?: string
  downloadFiles?: any[]
  fulfilledOn?: string
  hasDownloads?: boolean
  isCustomerDeleted?: boolean
  isShippingRequired?: boolean
  metadata?: Record<string, any>
  netAmount?: any
  orderComment?: string
  orderId?: string
  paymentProcessor?: string
  paypalDetails?: Record<string, any>
  purchasedItems?: any[]
  purchasedItemsCount?: number
  refundedOn?: string
  shippingAddress?: any
  shippingProvider?: string
  shippingTracking?: string
  shippingTrackingURL?: string
  status?: string
  stripeCard?: any
  stripeDetails?: any
  totals?: any

  // Selects a custom action instead of the plain create:
  //   'fulfill' | 'refund' | 'unfulfill'
  // The remaining keys are that action's own payload.
  $action?: string
  [action: string]: any
}

export interface OrderUpdateData {
  id: string
  site_id: string
  acceptedOn?: string
  allAddresses?: any[]
  applicationFee?: any
  billingAddress?: any
  comment?: string
  customData?: any[]
  customerInfo?: any
  customerPaid?: any
  disputeLastStatus?: string
  disputeUpdatedOn?: string
  disputedOn?: string
  downloadFiles?: any[]
  fulfilledOn?: string
  hasDownloads?: boolean
  isCustomerDeleted?: boolean
  isShippingRequired?: boolean
  metadata?: Record<string, any>
  netAmount?: any
  orderComment?: string
  orderId?: string
  paymentProcessor?: string
  paypalDetails?: Record<string, any>
  purchasedItems?: any[]
  purchasedItemsCount?: number
  refundedOn?: string
  shippingAddress?: any
  shippingProvider?: string
  shippingTracking?: string
  shippingTrackingURL?: string
  status?: string
  stripeCard?: any
  stripeDetails?: any
  totals?: any
}

export interface Page {
  archived?: boolean
  branchId?: string
  canBranch?: boolean
  collectionId?: string
  createdOn?: string
  draft?: boolean
  id: string
  isBranch?: boolean
  lastUpdated?: string
  localeId?: string
  openGraph?: Record<string, any>
  parentId?: string
  publishedPath?: string
  seo?: Record<string, any>
  siteId?: string
  slug?: string
  title?: string
}

export interface PageLoadMatch {
  id: string
  locale_id?: string
  translatable?: string
}

export interface PageListMatch {
  site_id: string
  limit?: number
  locale_id?: string
  offset?: number

  // Selects a custom action instead of the plain list:
  //   'dom'
  // The remaining keys are that action's own payload.
  $action?: string
  [action: string]: any
}

export interface PageCreateData {
  id: string
  locale_id: string
  archived?: boolean
  branchId?: string
  canBranch?: boolean
  collectionId?: string
  createdOn?: string
  draft?: boolean
  isBranch?: boolean
  lastUpdated?: string
  localeId?: string
  openGraph?: Record<string, any>
  parentId?: string
  publishedPath?: string
  seo?: Record<string, any>
  siteId?: string
  slug?: string
  title?: string

  // Selects a custom action instead of the plain create:
  //   'dom'
  // The remaining keys are that action's own payload.
  $action?: string
  [action: string]: any
}

export interface PageUpdateData {
  id: string
  locale_id?: string
  archived?: boolean
  branchId?: string
  canBranch?: boolean
  collectionId?: string
  createdOn?: string
  draft?: boolean
  isBranch?: boolean
  lastUpdated?: string
  localeId?: string
  openGraph?: Record<string, any>
  parentId?: string
  publishedPath?: string
  seo?: Record<string, any>
  siteId?: string
  slug?: string
  title?: string

  // Selects a custom action instead of the plain update:
  //   'custom_code'
  // The remaining keys are that action's own payload.
  $action?: string
  [action: string]: any
}

export interface PageRemoveMatch {
  id: string

  // Selects a custom action instead of the plain remove:
  //   'custom_code'
  // The remaining keys are that action's own payload.
  $action?: string
  [action: string]: any
}

export interface Product {
  category?: any[]
  defaultsku?: string
  description?: string
  ecproducttype?: string
  id?: string
  name?: string
  product?: Record<string, any>
  publishStatus?: string
  shippable?: boolean
  sku: Record<string, any>
  skuproperties?: any[]
  skus?: any[]
  slug?: string
  taxcategory?: string
}

export interface ProductLoadMatch {
  id: string
  site_id: string
}

export interface ProductListMatch {
  site_id: string
  limit?: number
  offset?: number
}

export interface ProductCreateData {
  site_id: string
  category?: any[]
  defaultsku?: string
  description?: string
  ecproducttype?: string
  id?: string
  name?: string
  product?: Record<string, any>
  publishStatus?: string
  shippable?: boolean
  sku: Record<string, any>
  skuproperties?: any[]
  skus?: any[]
  slug?: string
  taxcategory?: string
}

export interface ProductUpdateData {
  id: string
  site_id: string
  category?: any[]
  defaultsku?: string
  description?: string
  ecproducttype?: string
  name?: string
  product?: Record<string, any>
  publishStatus?: string
  shippable?: boolean
  sku?: Record<string, any>
  skuproperties?: any[]
  skus?: any[]
  slug?: string
  taxcategory?: string
}

export interface ProductsSkus {
  compareatprice?: Record<string, any>
  ecskubillingmethod?: string
  ecskusubscriptionplan?: Record<string, any>
  id?: string
  mainimage?: string
  name: string
  price: Record<string, any>
  publishStatus?: string
  sku?: string
  skuproperties?: any[]
  skus: any[]
  skuvalues?: Record<string, any>
  slug: string
}

export interface ProductsSkusCreateData {
  product_id: string
  site_id: string
  compareatprice?: Record<string, any>
  ecskubillingmethod?: string
  ecskusubscriptionplan?: Record<string, any>
  id?: string
  mainimage?: string
  name: string
  price: Record<string, any>
  publishStatus?: string
  sku?: string
  skuproperties?: any[]
  skus: any[]
  skuvalues?: Record<string, any>
  slug: string
}

export interface ProductsSkusUpdateData {
  id: string
  product_id: string
  site_id: string
  compareatprice?: Record<string, any>
  ecskubillingmethod?: string
  ecskusubscriptionplan?: Record<string, any>
  mainimage?: string
  name?: string
  price?: Record<string, any>
  publishStatus?: string
  sku?: string
  skuproperties?: any[]
  skus?: any[]
  skuvalues?: Record<string, any>
  slug?: string
}

export interface Setting {
  createdOn?: string
  defaultCurrency?: string
  siteId?: string
}

export interface SettingLoadMatch {
  site_id: string
}

export interface Site {
  createdOn?: string
  customDomains?: any[]
  dataCollectionEnabled?: boolean
  dataCollectionType?: string
  displayName?: string
  fromUrl?: string
  id: string
  lastPublished?: string
  lastUpdated?: string
  locales?: Record<string, any>
  name: string
  parentFolderId?: string
  previewUrl?: string
  shortName?: string
  templateName?: string
  timeZone?: string
  toUrl?: string
  workspaceId?: string
}

export interface SiteLoadMatch {
  id: string

  // Selects a custom action instead of the plain load:
  //   'plan'
  // The remaining keys are that action's own payload.
  $action?: string
  [action: string]: any
}

export interface SiteListMatch {
  createdOn?: string
  customDomains?: any[]
  dataCollectionEnabled?: boolean
  dataCollectionType?: string
  displayName?: string
  fromUrl?: string
  id?: string
  lastPublished?: string
  lastUpdated?: string
  locales?: Record<string, any>
  name?: string
  parentFolderId?: string
  previewUrl?: string
  shortName?: string
  templateName?: string
  timeZone?: string
  toUrl?: string
  workspaceId?: string

  // Selects a custom action instead of the plain list:
  //   'custom_domain' | 'integration_google_tag' | 'redirect' | 'robots_txt'
  // The remaining keys are that action's own payload.
  $action?: string
  [action: string]: any
}

export interface SiteCreateData {
  workspace_id: string
  createdOn?: string
  customDomains?: any[]
  dataCollectionEnabled?: boolean
  dataCollectionType?: string
  displayName?: string
  fromUrl?: string
  id: string
  lastPublished?: string
  lastUpdated?: string
  locales?: Record<string, any>
  name: string
  parentFolderId?: string
  previewUrl?: string
  shortName?: string
  templateName?: string
  timeZone?: string
  toUrl?: string
  workspaceId?: string

  // Selects a custom action instead of the plain create:
  //   'publish' | 'redirect'
  // The remaining keys are that action's own payload.
  $action?: string
  [action: string]: any
}

export interface SiteUpdateData {
  id: string
  redirect_id?: string
  createdOn?: string
  customDomains?: any[]
  dataCollectionEnabled?: boolean
  dataCollectionType?: string
  displayName?: string
  fromUrl?: string
  lastPublished?: string
  lastUpdated?: string
  locales?: Record<string, any>
  name?: string
  parentFolderId?: string
  previewUrl?: string
  shortName?: string
  templateName?: string
  timeZone?: string
  toUrl?: string
  workspaceId?: string

  // Selects a custom action instead of the plain update:
  //   'integration_google_tag' | 'robots_txt' | 'robots_txt' | 'well_known'
  // The remaining keys are that action's own payload.
  $action?: string
  [action: string]: any
}

export interface SiteRemoveMatch {
  id: string
  redirect_id?: string
  tag_id?: string

  // Selects a custom action instead of the plain remove:
  //   'integration_google_tag' | 'robots_txt' | 'well_known'
  // The remaining keys are that action's own payload.
  $action?: string
  [action: string]: any
}

export interface SiteActivity {
  id?: string
}

export interface SiteActivityListMatch {
  id: string
  limit?: number
  offset?: number

  // Selects a custom action instead of the plain list:
  //   'activity_logs'
  // The remaining keys are that action's own payload.
  $action?: string
  [action: string]: any
}

export interface Webhook {
  createdOn?: string
  filter?: Record<string, any>
  id?: string
  lastTriggered?: string
  name?: string
  siteId?: string
  triggerType?: string
  url?: string
  workspaceId?: string
}

export interface WebhookLoadMatch {
  id: string
}

export interface WebhookListMatch {
  site_id: string
}

export interface WebhookCreateData {
  site_id: string
  createdOn?: string
  filter?: Record<string, any>
  id?: string
  lastTriggered?: string
  name?: string
  siteId?: string
  triggerType?: string
  url?: string
  workspaceId?: string
}

export interface WebhookRemoveMatch {
  id: string
}

export interface WorkspceAuditLog {
  actor?: Record<string, any>
  timestamp?: string
  workspace?: Record<string, any>
}

export interface WorkspceAuditLogListMatch {
  workspace_id_or_slug: string
  event_type?: string
  from?: string
  limit?: number
  offset?: number
  sort_order?: string
  to?: string
}

