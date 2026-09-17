# Typed models for the Webflow SDK.
#
# GENERATED from the API model: main.kit.entity.<e>.fields[] and per-op
# params (op.<name>.points[].args.params[]). Field/param types come from the
# canonical type sentinels via @voxgig/sdkgen canonToType (source of truth:
# @voxgig/apidef VALID_CANON). Do not edit by hand.
#
# These are TypedDicts, not dataclasses: the SDK ops return/accept plain dicts
# at runtime, and a TypedDict IS a dict shape, so the types match the runtime.
# Optional (req:false) keys are modelled as TypedDict key-optionality
# (total=False), split into a required base + total=False subclass when a type
# has both required and optional keys.

from __future__ import annotations

from typing import TypedDict, Any


class AnalyzeRequired(TypedDict):
    attributeKey: str
    averageSeconds: float
    count: int
    eventId: str
    name: str
    pageId: str
    pageviewCount: int
    sessionCount: int
    timestamp: str
    title: str
    userCount: int


class Analyze(AnalyzeRequired, total=False):
    cmsContext: list
    collectionId: str
    componentContext: list
    itemSlug: str
    pageName: str
    timeseries: list


class AnalyzeListMatchRequired(TypedDict):
    site_id: str
    end_time: str
    start_time: str


class AnalyzeListMatch(AnalyzeListMatchRequired, total=False):
    browser: str
    country: str
    device_type: str
    dimension: str
    filter: dict
    limit: int
    metric_scope: str
    page_path: str
    referrer: str
    traffic_source: str
    utm_campaign: str
    utm_medium: str
    utm_source: str
    sort_by: Any
    timeseries: dict
    bucket_time_zone: str


class AssetRequired(TypedDict):
    altText: str
    contentType: str
    createdOn: str
    displayName: str
    fileHash: str
    fileName: str
    hostedUrl: str
    id: str
    lastUpdated: str
    originalFileName: str
    siteId: str
    size: int
    variants: list


class Asset(AssetRequired, total=False):
    CacheControl: str
    Policy: str
    XAmzAlgorithm: str
    XAmzCredential: str
    XAmzDate: str
    XAmzSignature: str
    acl: str
    bucket: str
    contenttype: str
    folderId: str
    key: str
    parentFolder: str
    success_action_status: str


class AssetLoadMatchRequired(TypedDict):
    id: str


class AssetLoadMatch(AssetLoadMatchRequired, total=False):
    locale_id: str


class AssetListMatchRequired(TypedDict):
    site_id: str


class AssetListMatch(AssetListMatchRequired, total=False):
    folder_id: str
    limit: int
    locale_id: str
    offset: int


class AssetCreateDataRequired(TypedDict):
    site_id: str
    altText: str
    contentType: str
    createdOn: str
    displayName: str
    fileHash: str
    fileName: str
    hostedUrl: str
    id: str
    lastUpdated: str
    originalFileName: str
    siteId: str
    size: int
    variants: list


class AssetCreateData(AssetCreateDataRequired, total=False):
    CacheControl: str
    Policy: str
    XAmzAlgorithm: str
    XAmzCredential: str
    XAmzDate: str
    XAmzSignature: str
    acl: str
    bucket: str
    contenttype: str
    folderId: str
    key: str
    parentFolder: str
    success_action_status: str


class AssetUpdateDataRequired(TypedDict):
    id: str


class AssetUpdateData(AssetUpdateDataRequired, total=False):
    locale_id: str
    CacheControl: str
    Policy: str
    XAmzAlgorithm: str
    XAmzCredential: str
    XAmzDate: str
    XAmzSignature: str
    acl: str
    altText: str
    bucket: str
    contentType: str
    contenttype: str
    createdOn: str
    displayName: str
    fileHash: str
    fileName: str
    folderId: str
    hostedUrl: str
    key: str
    lastUpdated: str
    originalFileName: str
    parentFolder: str
    siteId: str
    size: int
    success_action_status: str
    variants: list


class AssetRemoveMatch(TypedDict):
    id: str


class AssetFolder(TypedDict, total=False):
    assets: list
    createdOn: str
    displayName: str
    id: str
    lastUpdated: str
    parentFolder: str
    siteId: str


class AssetFolderLoadMatch(TypedDict):
    id: str


class AssetFolderListMatch(TypedDict):
    site_id: str


class AssetFolderCreateDataRequired(TypedDict):
    site_id: str


class AssetFolderCreateData(AssetFolderCreateDataRequired, total=False):
    assets: list
    createdOn: str
    displayName: str
    id: str
    lastUpdated: str
    parentFolder: str
    siteId: str


class CollectionRequired(TypedDict):
    displayName: str
    fields: list
    id: str
    singularName: str


class Collection(CollectionRequired, total=False):
    additionalProperties: Any
    createdOn: str
    fieldGroups: list
    helpText: str
    isRequired: bool
    lastUpdated: str
    slug: str


class CollectionLoadMatch(TypedDict):
    id: str


class CollectionListMatch(TypedDict):
    site_id: str


class CollectionCreateDataRequired(TypedDict):
    site_id: str
    displayName: str
    fields: list
    id: str
    singularName: str


class CollectionCreateData(CollectionCreateDataRequired, total=False):
    additionalProperties: Any
    createdOn: str
    fieldGroups: list
    helpText: str
    isRequired: bool
    lastUpdated: str
    slug: str


class CollectionUpdateDataRequired(TypedDict):
    id: str


class CollectionUpdateData(CollectionUpdateDataRequired, total=False):
    field_id: str
    additionalProperties: Any
    createdOn: str
    displayName: str
    fieldGroups: list
    fields: list
    helpText: str
    isRequired: bool
    lastUpdated: str
    singularName: str
    slug: str


class CollectionRemoveMatchRequired(TypedDict):
    id: str


class CollectionRemoveMatch(CollectionRemoveMatchRequired, total=False):
    field_id: str


class Comment(TypedDict):
    author: dict
    breakpoint: str
    content: str
    createdOn: str
    id: str
    isResolved: bool
    itemId: str
    lastUpdated: str
    localeId: str
    mentionedUsers: list
    pageId: str
    resolved: bool
    siteId: str
    url: str


class CommentLoadMatchRequired(TypedDict):
    id: str
    site_id: str


class CommentLoadMatch(CommentLoadMatchRequired, total=False):
    limit: int
    locale_id: str
    offset: int
    sort_by: str
    sort_order: str


class CommentListMatchRequired(TypedDict):
    site_id: str


class CommentListMatch(CommentListMatchRequired, total=False):
    limit: int
    locale_id: str
    offset: int
    sort_by: str
    sort_order: str


class CommentCreateData(TypedDict):
    id: str
    site_id: str
    author: dict
    breakpoint: str
    content: str
    createdOn: str
    isResolved: bool
    itemId: str
    lastUpdated: str
    localeId: str
    mentionedUsers: list
    pageId: str
    resolved: bool
    siteId: str
    url: str


class CommentUpdateDataRequired(TypedDict):
    id: str
    site_id: str


class CommentUpdateData(CommentUpdateDataRequired, total=False):
    author: dict
    breakpoint: str
    content: str
    createdOn: str
    isResolved: bool
    itemId: str
    lastUpdated: str
    localeId: str
    mentionedUsers: list
    pageId: str
    resolved: bool
    siteId: str
    url: str


class ComponentRequired(TypedDict):
    id: str


class Component(ComponentRequired, total=False):
    description: str
    group: str
    name: str
    readonly: bool


class ComponentListMatchRequired(TypedDict):
    site_id: str


class ComponentListMatch(ComponentListMatchRequired, total=False):
    branch_id: str
    limit: int
    offset: int


class ComponentCreateDataRequired(TypedDict):
    id: str
    site_id: str


class ComponentCreateData(ComponentCreateDataRequired, total=False):
    branch_id: str
    locale_id: str
    description: str
    group: str
    name: str
    readonly: bool


class CustomCodeRequired(TypedDict):
    displayName: str
    hostedLocation: str
    id: str
    integrityHash: str
    location: str
    sourceCode: str
    version: str


class CustomCode(CustomCodeRequired, total=False):
    attributes: dict
    canCopy: bool
    createdOn: str
    lastUpdated: str
    scripts: list


class CustomCodeListMatch(TypedDict):
    page_id: str


class CustomCodeCreateDataRequired(TypedDict):
    site_id: str
    displayName: str
    hostedLocation: str
    id: str
    integrityHash: str
    location: str
    sourceCode: str
    version: str


class CustomCodeCreateData(CustomCodeCreateDataRequired, total=False):
    attributes: dict
    canCopy: bool
    createdOn: str
    lastUpdated: str
    scripts: list


class CustomCodeUpdateDataRequired(TypedDict):
    site_id: str


class CustomCodeUpdateData(CustomCodeUpdateDataRequired, total=False):
    attributes: dict
    canCopy: bool
    createdOn: str
    displayName: str
    hostedLocation: str
    id: str
    integrityHash: str
    lastUpdated: str
    location: str
    scripts: list
    sourceCode: str
    version: str


class CustomCodeRemoveMatch(TypedDict):
    site_id: str


class CustomFont(TypedDict):
    axes: list
    fileHash: str
    fileName: str
    fontDisplay: str
    fontFamily: str
    format: str
    hostedUrl: str
    id: str
    italic: bool
    weight: int


class CustomFontLoadMatch(TypedDict):
    id: str
    site_id: str


class CustomFontListMatchRequired(TypedDict):
    site_id: str


class CustomFontListMatch(CustomFontListMatchRequired, total=False):
    limit: int
    offset: int


class CustomFontCreateData(TypedDict):
    site_id: str
    axes: list
    fileHash: str
    fileName: str
    fontDisplay: str
    fontFamily: str
    format: str
    hostedUrl: str
    id: str
    italic: bool
    weight: int


class CustomFontUpdateDataRequired(TypedDict):
    id: str
    site_id: str


class CustomFontUpdateData(CustomFontUpdateDataRequired, total=False):
    axes: list
    fileHash: str
    fileName: str
    fontDisplay: str
    fontFamily: str
    format: str
    hostedUrl: str
    italic: bool
    weight: int


class CustomFontRemoveMatch(TypedDict):
    id: str
    site_id: str


class Form(TypedDict, total=False):
    createdOn: str
    dateSubmitted: str
    displayName: str
    fields: dict
    formElementId: str
    formId: str
    formResponse: dict
    formSubmissionData: dict
    id: str
    lastUpdated: str
    localeId: str
    pageId: str
    pageName: str
    responseSettings: dict
    siteDomainId: str
    siteId: str
    workspaceId: str


class FormLoadMatch(TypedDict):
    form_submission_id: str


class FormListMatchRequired(TypedDict):
    site_id: str


class FormListMatch(FormListMatchRequired, total=False):
    element_id: str
    limit: int
    offset: int


class FormUpdateDataRequired(TypedDict):
    form_submission_id: str


class FormUpdateData(FormUpdateDataRequired, total=False):
    site_id: str
    createdOn: str
    dateSubmitted: str
    displayName: str
    fields: dict
    formElementId: str
    formId: str
    formResponse: dict
    formSubmissionData: dict
    id: str
    lastUpdated: str
    localeId: str
    pageId: str
    pageName: str
    responseSettings: dict
    siteDomainId: str
    siteId: str
    workspaceId: str


class FormRemoveMatchRequired(TypedDict):
    form_submission_id: str


class FormRemoveMatch(FormRemoveMatchRequired, total=False):
    site_id: str


class Inventory(TypedDict, total=False):
    id: str
    inventoryType: str
    quantity: float
    updateQuantity: float


class InventoryLoadMatch(TypedDict):
    collection_id: str
    item_id: str


class InventoryUpdateDataRequired(TypedDict):
    collection_id: str
    item_id: str


class InventoryUpdateData(InventoryUpdateDataRequired, total=False):
    id: str
    inventoryType: str
    quantity: float
    updateQuantity: float


class ItemRequired(TypedDict):
    name: str
    slug: str


class Item(ItemRequired, total=False):
    cmsLocaleId: str
    createdOn: str
    fieldData: dict
    id: str
    isArchived: bool
    isDraft: bool
    items: list
    lastPublished: str
    lastUpdated: str


class ItemLoadMatchRequired(TypedDict):
    collection_id: str
    id: str


class ItemLoadMatch(ItemLoadMatchRequired, total=False):
    cms_locale_id: str
    translatable: str


class ItemListMatchRequired(TypedDict):
    collection_id: str


class ItemListMatch(ItemListMatchRequired, total=False):
    cms_locale_id: str
    created_on: dict
    filter: dict
    last_published: dict
    last_updated: dict
    limit: int
    name: str
    offset: int
    slug: str
    sort: dict
    sort_by: str
    sort_order: str
    translatable: str


class ItemCreateDataRequired(TypedDict):
    collection_id: str
    name: str
    slug: str


class ItemCreateData(ItemCreateDataRequired, total=False):
    skip_invalid_file: bool
    cmsLocaleId: str
    createdOn: str
    fieldData: dict
    id: str
    isArchived: bool
    isDraft: bool
    items: list
    lastPublished: str
    lastUpdated: str


class ItemUpdateDataRequired(TypedDict):
    collection_id: str


class ItemUpdateData(ItemUpdateDataRequired, total=False):
    id: str
    skip_invalid_file: bool
    cmsLocaleId: str
    createdOn: str
    fieldData: dict
    isArchived: bool
    isDraft: bool
    items: list
    lastPublished: str
    lastUpdated: str
    name: str
    slug: str


class ItemRemoveMatchRequired(TypedDict):
    collection_id: str


class ItemRemoveMatch(ItemRemoveMatchRequired, total=False):
    id: str
    cms_locale_id: str


class Meta(TypedDict, total=False):
    application: dict
    authorization: dict
    email: str
    firstName: str
    id: str
    lastName: str


class MetaLoadMatchRequired(TypedDict):
    id: str


class MetaLoadMatch(MetaLoadMatchRequired, total=False):
    application: dict
    authorization: dict
    email: str
    firstName: str
    lastName: str


class Order(TypedDict, total=False):
    acceptedOn: str
    allAddresses: list
    applicationFee: Any
    billingAddress: Any
    comment: str
    customData: list
    customerInfo: Any
    customerPaid: Any
    disputeLastStatus: str
    disputeUpdatedOn: str
    disputedOn: str
    downloadFiles: list
    fulfilledOn: str
    hasDownloads: bool
    id: str
    isCustomerDeleted: bool
    isShippingRequired: bool
    metadata: dict
    netAmount: Any
    orderComment: str
    orderId: str
    paymentProcessor: str
    paypalDetails: dict
    purchasedItems: list
    purchasedItemsCount: float
    refundedOn: str
    shippingAddress: Any
    shippingProvider: str
    shippingTracking: str
    shippingTrackingURL: str
    status: str
    stripeCard: Any
    stripeDetails: Any
    totals: Any


class OrderLoadMatch(TypedDict):
    id: str
    site_id: str


class OrderListMatchRequired(TypedDict):
    site_id: str


class OrderListMatch(OrderListMatchRequired, total=False):
    limit: int
    offset: int
    status: str


class OrderCreateDataRequired(TypedDict):
    id: str
    site_id: str


class OrderCreateData(OrderCreateDataRequired, total=False):
    acceptedOn: str
    allAddresses: list
    applicationFee: Any
    billingAddress: Any
    comment: str
    customData: list
    customerInfo: Any
    customerPaid: Any
    disputeLastStatus: str
    disputeUpdatedOn: str
    disputedOn: str
    downloadFiles: list
    fulfilledOn: str
    hasDownloads: bool
    isCustomerDeleted: bool
    isShippingRequired: bool
    metadata: dict
    netAmount: Any
    orderComment: str
    orderId: str
    paymentProcessor: str
    paypalDetails: dict
    purchasedItems: list
    purchasedItemsCount: float
    refundedOn: str
    shippingAddress: Any
    shippingProvider: str
    shippingTracking: str
    shippingTrackingURL: str
    status: str
    stripeCard: Any
    stripeDetails: Any
    totals: Any


class OrderUpdateDataRequired(TypedDict):
    id: str
    site_id: str


class OrderUpdateData(OrderUpdateDataRequired, total=False):
    acceptedOn: str
    allAddresses: list
    applicationFee: Any
    billingAddress: Any
    comment: str
    customData: list
    customerInfo: Any
    customerPaid: Any
    disputeLastStatus: str
    disputeUpdatedOn: str
    disputedOn: str
    downloadFiles: list
    fulfilledOn: str
    hasDownloads: bool
    isCustomerDeleted: bool
    isShippingRequired: bool
    metadata: dict
    netAmount: Any
    orderComment: str
    orderId: str
    paymentProcessor: str
    paypalDetails: dict
    purchasedItems: list
    purchasedItemsCount: float
    refundedOn: str
    shippingAddress: Any
    shippingProvider: str
    shippingTracking: str
    shippingTrackingURL: str
    status: str
    stripeCard: Any
    stripeDetails: Any
    totals: Any


class PageRequired(TypedDict):
    id: str


class Page(PageRequired, total=False):
    archived: bool
    branchId: str
    canBranch: bool
    collectionId: str
    createdOn: str
    draft: bool
    isBranch: bool
    lastUpdated: str
    localeId: str
    openGraph: dict
    parentId: str
    publishedPath: str
    seo: dict
    siteId: str
    slug: str
    title: str


class PageLoadMatchRequired(TypedDict):
    id: str


class PageLoadMatch(PageLoadMatchRequired, total=False):
    locale_id: str
    translatable: str


class PageListMatchRequired(TypedDict):
    site_id: str


class PageListMatch(PageListMatchRequired, total=False):
    limit: int
    locale_id: str
    offset: int


class PageCreateDataRequired(TypedDict):
    id: str
    locale_id: str


class PageCreateData(PageCreateDataRequired, total=False):
    archived: bool
    branchId: str
    canBranch: bool
    collectionId: str
    createdOn: str
    draft: bool
    isBranch: bool
    lastUpdated: str
    localeId: str
    openGraph: dict
    parentId: str
    publishedPath: str
    seo: dict
    siteId: str
    slug: str
    title: str


class PageUpdateDataRequired(TypedDict):
    id: str


class PageUpdateData(PageUpdateDataRequired, total=False):
    locale_id: str
    archived: bool
    branchId: str
    canBranch: bool
    collectionId: str
    createdOn: str
    draft: bool
    isBranch: bool
    lastUpdated: str
    localeId: str
    openGraph: dict
    parentId: str
    publishedPath: str
    seo: dict
    siteId: str
    slug: str
    title: str


class PageRemoveMatch(TypedDict):
    id: str


class ProductRequired(TypedDict):
    sku: dict


class Product(ProductRequired, total=False):
    category: list
    defaultsku: str
    description: str
    ecproducttype: str
    id: str
    name: str
    product: dict
    publishStatus: str
    shippable: bool
    skuproperties: list
    skus: list
    slug: str
    taxcategory: str


class ProductLoadMatch(TypedDict):
    id: str
    site_id: str


class ProductListMatchRequired(TypedDict):
    site_id: str


class ProductListMatch(ProductListMatchRequired, total=False):
    limit: int
    offset: int


class ProductCreateDataRequired(TypedDict):
    site_id: str
    sku: dict


class ProductCreateData(ProductCreateDataRequired, total=False):
    category: list
    defaultsku: str
    description: str
    ecproducttype: str
    id: str
    name: str
    product: dict
    publishStatus: str
    shippable: bool
    skuproperties: list
    skus: list
    slug: str
    taxcategory: str


class ProductUpdateDataRequired(TypedDict):
    id: str
    site_id: str


class ProductUpdateData(ProductUpdateDataRequired, total=False):
    category: list
    defaultsku: str
    description: str
    ecproducttype: str
    name: str
    product: dict
    publishStatus: str
    shippable: bool
    sku: dict
    skuproperties: list
    skus: list
    slug: str
    taxcategory: str


class ProductsSkusRequired(TypedDict):
    name: str
    price: dict
    skus: list
    slug: str


class ProductsSkus(ProductsSkusRequired, total=False):
    compareatprice: dict
    ecskubillingmethod: str
    ecskusubscriptionplan: dict
    id: str
    mainimage: str
    publishStatus: str
    sku: str
    skuproperties: list
    skuvalues: dict


class ProductsSkusCreateDataRequired(TypedDict):
    product_id: str
    site_id: str
    name: str
    price: dict
    skus: list
    slug: str


class ProductsSkusCreateData(ProductsSkusCreateDataRequired, total=False):
    compareatprice: dict
    ecskubillingmethod: str
    ecskusubscriptionplan: dict
    id: str
    mainimage: str
    publishStatus: str
    sku: str
    skuproperties: list
    skuvalues: dict


class ProductsSkusUpdateDataRequired(TypedDict):
    id: str
    product_id: str
    site_id: str


class ProductsSkusUpdateData(ProductsSkusUpdateDataRequired, total=False):
    compareatprice: dict
    ecskubillingmethod: str
    ecskusubscriptionplan: dict
    mainimage: str
    name: str
    price: dict
    publishStatus: str
    sku: str
    skuproperties: list
    skus: list
    skuvalues: dict
    slug: str


class Setting(TypedDict, total=False):
    createdOn: str
    defaultCurrency: str
    siteId: str


class SettingLoadMatch(TypedDict):
    site_id: str


class SiteRequired(TypedDict):
    id: str
    name: str


class Site(SiteRequired, total=False):
    createdOn: str
    customDomains: list
    dataCollectionEnabled: bool
    dataCollectionType: str
    displayName: str
    fromUrl: str
    lastPublished: str
    lastUpdated: str
    locales: dict
    parentFolderId: str
    previewUrl: str
    shortName: str
    templateName: str
    timeZone: str
    toUrl: str
    workspaceId: str


class SiteLoadMatch(TypedDict):
    id: str


class SiteListMatch(TypedDict, total=False):
    createdOn: str
    customDomains: list
    dataCollectionEnabled: bool
    dataCollectionType: str
    displayName: str
    fromUrl: str
    id: str
    lastPublished: str
    lastUpdated: str
    locales: dict
    name: str
    parentFolderId: str
    previewUrl: str
    shortName: str
    templateName: str
    timeZone: str
    toUrl: str
    workspaceId: str


class SiteCreateDataRequired(TypedDict):
    workspace_id: str
    id: str
    name: str


class SiteCreateData(SiteCreateDataRequired, total=False):
    createdOn: str
    customDomains: list
    dataCollectionEnabled: bool
    dataCollectionType: str
    displayName: str
    fromUrl: str
    lastPublished: str
    lastUpdated: str
    locales: dict
    parentFolderId: str
    previewUrl: str
    shortName: str
    templateName: str
    timeZone: str
    toUrl: str
    workspaceId: str


class SiteUpdateDataRequired(TypedDict):
    id: str


class SiteUpdateData(SiteUpdateDataRequired, total=False):
    redirect_id: str
    createdOn: str
    customDomains: list
    dataCollectionEnabled: bool
    dataCollectionType: str
    displayName: str
    fromUrl: str
    lastPublished: str
    lastUpdated: str
    locales: dict
    name: str
    parentFolderId: str
    previewUrl: str
    shortName: str
    templateName: str
    timeZone: str
    toUrl: str
    workspaceId: str


class SiteRemoveMatchRequired(TypedDict):
    id: str


class SiteRemoveMatch(SiteRemoveMatchRequired, total=False):
    redirect_id: str
    tag_id: str


class SiteActivity(TypedDict, total=False):
    id: str


class SiteActivityListMatchRequired(TypedDict):
    id: str


class SiteActivityListMatch(SiteActivityListMatchRequired, total=False):
    limit: int
    offset: int


class Webhook(TypedDict, total=False):
    createdOn: str
    filter: dict
    id: str
    lastTriggered: str
    name: str
    siteId: str
    triggerType: str
    url: str
    workspaceId: str


class WebhookLoadMatch(TypedDict):
    id: str


class WebhookListMatch(TypedDict):
    site_id: str


class WebhookCreateDataRequired(TypedDict):
    site_id: str


class WebhookCreateData(WebhookCreateDataRequired, total=False):
    createdOn: str
    filter: dict
    id: str
    lastTriggered: str
    name: str
    siteId: str
    triggerType: str
    url: str
    workspaceId: str


class WebhookRemoveMatch(TypedDict):
    id: str


class WorkspceAuditLog(TypedDict, total=False):
    actor: dict
    timestamp: str
    workspace: dict


class WorkspceAuditLogListMatchRequired(TypedDict):
    workspace_id_or_slug: str


class WorkspceAuditLogListMatch(WorkspceAuditLogListMatchRequired, total=False):
    event_type: str
    limit: int
    offset: int
    sort_order: str
    to: str
