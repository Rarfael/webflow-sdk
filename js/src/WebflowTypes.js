// Typed models for the Webflow SDK (JSDoc typedefs).
//
// GENERATED from the API model: main.kit.entity.<e>.fields[] and per-op
// params (op.<name>.points[].args.params[]). Field/param types come from the
// canonical type sentinels via @voxgig/sdkgen canonToType (source of truth:
// @voxgig/apidef VALID_CANON). Annotations only — no runtime effect. Do not
// edit by hand.

/**
 * @typedef {Object} Analyze
 * @property {string} attributeKey
 * @property {number} averageSeconds
 * @property {Array} [cmsContext]
 * @property {string} [collectionId]
 * @property {Array} [componentContext]
 * @property {number} count
 * @property {string} eventId
 * @property {string} [itemSlug]
 * @property {string} name
 * @property {string} pageId
 * @property {string} [pageName]
 * @property {number} pageviewCount
 * @property {number} sessionCount
 * @property {Array} [timeseries]
 * @property {string} timestamp
 * @property {string} title
 * @property {number} userCount
 */

/**
 * @typedef {Object} AnalyzeListMatch
 * @property {string} site_id
 * @property {string} [browser]
 * @property {string} [country]
 * @property {string} [device_type]
 * @property {string} [dimension]
 * @property {string} end_time
 * @property {Object} [filter]
 * @property {number} [limit]
 * @property {string} [metric_scope]
 * @property {string} [page_path]
 * @property {string} [referrer]
 * @property {string} start_time
 * @property {string} [traffic_source]
 * @property {string} [utm_campaign]
 * @property {string} [utm_medium]
 * @property {string} [utm_source]
 * @property {*} [sort_by]
 * @property {Object} [timeseries]
 * @property {string} [bucket_time_zone]
 */

/**
 * @typedef {Object} Asset
 * @property {string} [CacheControl]
 * @property {string} [Policy]
 * @property {string} [XAmzAlgorithm]
 * @property {string} [XAmzCredential]
 * @property {string} [XAmzDate]
 * @property {string} [XAmzSignature]
 * @property {string} [acl]
 * @property {string} altText
 * @property {string} [bucket]
 * @property {string} contentType
 * @property {string} [contenttype]
 * @property {string} createdOn
 * @property {string} displayName
 * @property {string} fileHash
 * @property {string} fileName
 * @property {string} [folderId]
 * @property {string} hostedUrl
 * @property {string} id
 * @property {string} [key]
 * @property {string} lastUpdated
 * @property {string} originalFileName
 * @property {string} [parentFolder]
 * @property {string} siteId
 * @property {number} size
 * @property {string} [success_action_status]
 * @property {Array} variants
 */

/**
 * @typedef {Object} AssetLoadMatch
 * @property {string} id
 * @property {string} [locale_id]
 */

/**
 * @typedef {Object} AssetListMatch
 * @property {string} site_id
 * @property {string} [folder_id]
 * @property {number} [limit]
 * @property {string} [locale_id]
 * @property {number} [offset]
 */

/**
 * @typedef {Object} AssetCreateData
 * @property {string} site_id
 * @property {string} [CacheControl]
 * @property {string} [Policy]
 * @property {string} [XAmzAlgorithm]
 * @property {string} [XAmzCredential]
 * @property {string} [XAmzDate]
 * @property {string} [XAmzSignature]
 * @property {string} [acl]
 * @property {string} altText
 * @property {string} [bucket]
 * @property {string} contentType
 * @property {string} [contenttype]
 * @property {string} createdOn
 * @property {string} displayName
 * @property {string} fileHash
 * @property {string} fileName
 * @property {string} [folderId]
 * @property {string} hostedUrl
 * @property {string} id
 * @property {string} [key]
 * @property {string} lastUpdated
 * @property {string} originalFileName
 * @property {string} [parentFolder]
 * @property {string} siteId
 * @property {number} size
 * @property {string} [success_action_status]
 * @property {Array} variants
 */

/**
 * @typedef {Object} AssetUpdateData
 * @property {string} id
 * @property {string} [locale_id]
 * @property {string} [CacheControl]
 * @property {string} [Policy]
 * @property {string} [XAmzAlgorithm]
 * @property {string} [XAmzCredential]
 * @property {string} [XAmzDate]
 * @property {string} [XAmzSignature]
 * @property {string} [acl]
 * @property {string} [altText]
 * @property {string} [bucket]
 * @property {string} [contentType]
 * @property {string} [contenttype]
 * @property {string} [createdOn]
 * @property {string} [displayName]
 * @property {string} [fileHash]
 * @property {string} [fileName]
 * @property {string} [folderId]
 * @property {string} [hostedUrl]
 * @property {string} [key]
 * @property {string} [lastUpdated]
 * @property {string} [originalFileName]
 * @property {string} [parentFolder]
 * @property {string} [siteId]
 * @property {number} [size]
 * @property {string} [success_action_status]
 * @property {Array} [variants]
 */

/**
 * @typedef {Object} AssetRemoveMatch
 * @property {string} id
 */

/**
 * @typedef {Object} AssetFolder
 * @property {Array} [assets]
 * @property {string} [createdOn]
 * @property {string} [displayName]
 * @property {string} [id]
 * @property {string} [lastUpdated]
 * @property {string} [parentFolder]
 * @property {string} [siteId]
 */

/**
 * @typedef {Object} AssetFolderLoadMatch
 * @property {string} id
 */

/**
 * @typedef {Object} AssetFolderListMatch
 * @property {string} site_id
 */

/**
 * @typedef {Object} AssetFolderCreateData
 * @property {string} site_id
 * @property {Array} [assets]
 * @property {string} [createdOn]
 * @property {string} [displayName]
 * @property {string} [id]
 * @property {string} [lastUpdated]
 * @property {string} [parentFolder]
 * @property {string} [siteId]
 */

/**
 * @typedef {Object} Collection
 * @property {*} [additionalProperties]
 * @property {string} [createdOn]
 * @property {string} displayName
 * @property {Array} [fieldGroups]
 * @property {Array} fields
 * @property {string} [helpText]
 * @property {string} id
 * @property {boolean} [isRequired]
 * @property {string} [lastUpdated]
 * @property {string} singularName
 * @property {string} [slug]
 */

/**
 * @typedef {Object} CollectionLoadMatch
 * @property {string} id
 */

/**
 * @typedef {Object} CollectionListMatch
 * @property {string} site_id
 */

/**
 * @typedef {Object} CollectionCreateData
 * @property {string} site_id
 * @property {*} [additionalProperties]
 * @property {string} [createdOn]
 * @property {string} displayName
 * @property {Array} [fieldGroups]
 * @property {Array} fields
 * @property {string} [helpText]
 * @property {string} id
 * @property {boolean} [isRequired]
 * @property {string} [lastUpdated]
 * @property {string} singularName
 * @property {string} [slug]
 */

/**
 * @typedef {Object} CollectionUpdateData
 * @property {string} [field_id]
 * @property {string} id
 * @property {*} [additionalProperties]
 * @property {string} [createdOn]
 * @property {string} [displayName]
 * @property {Array} [fieldGroups]
 * @property {Array} [fields]
 * @property {string} [helpText]
 * @property {boolean} [isRequired]
 * @property {string} [lastUpdated]
 * @property {string} [singularName]
 * @property {string} [slug]
 */

/**
 * @typedef {Object} CollectionRemoveMatch
 * @property {string} [field_id]
 * @property {string} id
 */

/**
 * @typedef {Object} Comment
 * @property {Object} author
 * @property {string} breakpoint
 * @property {string} content
 * @property {string} createdOn
 * @property {string} id
 * @property {boolean} isResolved
 * @property {string} itemId
 * @property {string} lastUpdated
 * @property {string} localeId
 * @property {Array} mentionedUsers
 * @property {string} pageId
 * @property {boolean} resolved
 * @property {string} siteId
 * @property {string} url
 */

/**
 * @typedef {Object} CommentLoadMatch
 * @property {string} id
 * @property {string} site_id
 * @property {number} [limit]
 * @property {string} [locale_id]
 * @property {number} [offset]
 * @property {string} [sort_by]
 * @property {string} [sort_order]
 */

/**
 * @typedef {Object} CommentListMatch
 * @property {string} site_id
 * @property {number} [limit]
 * @property {string} [locale_id]
 * @property {number} [offset]
 * @property {string} [sort_by]
 * @property {string} [sort_order]
 */

/**
 * @typedef {Object} CommentCreateData
 * @property {string} id
 * @property {string} site_id
 * @property {Object} author
 * @property {string} breakpoint
 * @property {string} content
 * @property {string} createdOn
 * @property {boolean} isResolved
 * @property {string} itemId
 * @property {string} lastUpdated
 * @property {string} localeId
 * @property {Array} mentionedUsers
 * @property {string} pageId
 * @property {boolean} resolved
 * @property {string} siteId
 * @property {string} url
 */

/**
 * @typedef {Object} CommentUpdateData
 * @property {string} id
 * @property {string} site_id
 * @property {Object} [author]
 * @property {string} [breakpoint]
 * @property {string} [content]
 * @property {string} [createdOn]
 * @property {boolean} [isResolved]
 * @property {string} [itemId]
 * @property {string} [lastUpdated]
 * @property {string} [localeId]
 * @property {Array} [mentionedUsers]
 * @property {string} [pageId]
 * @property {boolean} [resolved]
 * @property {string} [siteId]
 * @property {string} [url]
 */

/**
 * @typedef {Object} Component
 * @property {string} [description]
 * @property {string} [group]
 * @property {string} id
 * @property {string} [name]
 * @property {boolean} [readonly]
 */

/**
 * @typedef {Object} ComponentListMatch
 * @property {string} site_id
 * @property {string} [branch_id]
 * @property {number} [limit]
 * @property {number} [offset]
 */

/**
 * @typedef {Object} ComponentCreateData
 * @property {string} id
 * @property {string} site_id
 * @property {string} [branch_id]
 * @property {string} [locale_id]
 * @property {string} [description]
 * @property {string} [group]
 * @property {string} [name]
 * @property {boolean} [readonly]
 */

/**
 * @typedef {Object} CustomCode
 * @property {Object} [attributes]
 * @property {boolean} [canCopy]
 * @property {string} [createdOn]
 * @property {string} displayName
 * @property {string} hostedLocation
 * @property {string} id
 * @property {string} integrityHash
 * @property {string} [lastUpdated]
 * @property {string} location
 * @property {Array} [scripts]
 * @property {string} sourceCode
 * @property {string} version
 */

/**
 * @typedef {Object} CustomCodeListMatch
 * @property {string} page_id
 */

/**
 * @typedef {Object} CustomCodeCreateData
 * @property {string} site_id
 * @property {Object} [attributes]
 * @property {boolean} [canCopy]
 * @property {string} [createdOn]
 * @property {string} displayName
 * @property {string} hostedLocation
 * @property {string} id
 * @property {string} integrityHash
 * @property {string} [lastUpdated]
 * @property {string} location
 * @property {Array} [scripts]
 * @property {string} sourceCode
 * @property {string} version
 */

/**
 * @typedef {Object} CustomCodeUpdateData
 * @property {string} site_id
 * @property {Object} [attributes]
 * @property {boolean} [canCopy]
 * @property {string} [createdOn]
 * @property {string} [displayName]
 * @property {string} [hostedLocation]
 * @property {string} [id]
 * @property {string} [integrityHash]
 * @property {string} [lastUpdated]
 * @property {string} [location]
 * @property {Array} [scripts]
 * @property {string} [sourceCode]
 * @property {string} [version]
 */

/**
 * @typedef {Object} CustomCodeRemoveMatch
 * @property {string} site_id
 */

/**
 * @typedef {Object} CustomFont
 * @property {Array} axes
 * @property {string} fileHash
 * @property {string} fileName
 * @property {string} fontDisplay
 * @property {string} fontFamily
 * @property {string} format
 * @property {string} hostedUrl
 * @property {string} id
 * @property {boolean} italic
 * @property {number} weight
 */

/**
 * @typedef {Object} CustomFontLoadMatch
 * @property {string} id
 * @property {string} site_id
 */

/**
 * @typedef {Object} CustomFontListMatch
 * @property {string} site_id
 * @property {number} [limit]
 * @property {number} [offset]
 */

/**
 * @typedef {Object} CustomFontCreateData
 * @property {string} site_id
 * @property {Array} axes
 * @property {string} fileHash
 * @property {string} fileName
 * @property {string} fontDisplay
 * @property {string} fontFamily
 * @property {string} format
 * @property {string} hostedUrl
 * @property {string} id
 * @property {boolean} italic
 * @property {number} weight
 */

/**
 * @typedef {Object} CustomFontUpdateData
 * @property {string} id
 * @property {string} site_id
 * @property {Array} [axes]
 * @property {string} [fileHash]
 * @property {string} [fileName]
 * @property {string} [fontDisplay]
 * @property {string} [fontFamily]
 * @property {string} [format]
 * @property {string} [hostedUrl]
 * @property {boolean} [italic]
 * @property {number} [weight]
 */

/**
 * @typedef {Object} CustomFontRemoveMatch
 * @property {string} id
 * @property {string} site_id
 */

/**
 * @typedef {Object} Form
 * @property {string} [createdOn]
 * @property {string} [dateSubmitted]
 * @property {string} [displayName]
 * @property {Object} [fields]
 * @property {string} [formElementId]
 * @property {string} [formId]
 * @property {Object} [formResponse]
 * @property {Object} [formSubmissionData]
 * @property {string} [id]
 * @property {string} [lastUpdated]
 * @property {string} [localeId]
 * @property {string} [pageId]
 * @property {string} [pageName]
 * @property {Object} [responseSettings]
 * @property {string} [siteDomainId]
 * @property {string} [siteId]
 * @property {string} [workspaceId]
 */

/**
 * @typedef {Object} FormLoadMatch
 * @property {string} form_submission_id
 */

/**
 * @typedef {Object} FormListMatch
 * @property {string} site_id
 * @property {string} [element_id]
 * @property {number} [limit]
 * @property {number} [offset]
 */

/**
 * @typedef {Object} FormUpdateData
 * @property {string} form_submission_id
 * @property {string} [site_id]
 * @property {string} [createdOn]
 * @property {string} [dateSubmitted]
 * @property {string} [displayName]
 * @property {Object} [fields]
 * @property {string} [formElementId]
 * @property {string} [formId]
 * @property {Object} [formResponse]
 * @property {Object} [formSubmissionData]
 * @property {string} [id]
 * @property {string} [lastUpdated]
 * @property {string} [localeId]
 * @property {string} [pageId]
 * @property {string} [pageName]
 * @property {Object} [responseSettings]
 * @property {string} [siteDomainId]
 * @property {string} [siteId]
 * @property {string} [workspaceId]
 */

/**
 * @typedef {Object} FormRemoveMatch
 * @property {string} form_submission_id
 * @property {string} [site_id]
 */

/**
 * @typedef {Object} Inventory
 * @property {string} [id]
 * @property {string} [inventoryType]
 * @property {number} [quantity]
 * @property {number} [updateQuantity]
 */

/**
 * @typedef {Object} InventoryLoadMatch
 * @property {string} collection_id
 * @property {string} item_id
 */

/**
 * @typedef {Object} InventoryUpdateData
 * @property {string} collection_id
 * @property {string} item_id
 * @property {string} [id]
 * @property {string} [inventoryType]
 * @property {number} [quantity]
 * @property {number} [updateQuantity]
 */

/**
 * @typedef {Object} Item
 * @property {string} [cmsLocaleId]
 * @property {string} [createdOn]
 * @property {Object} [fieldData]
 * @property {string} [id]
 * @property {boolean} [isArchived]
 * @property {boolean} [isDraft]
 * @property {Array} [items]
 * @property {string} [lastPublished]
 * @property {string} [lastUpdated]
 * @property {string} name
 * @property {string} slug
 */

/**
 * @typedef {Object} ItemLoadMatch
 * @property {string} collection_id
 * @property {string} id
 * @property {string} [cms_locale_id]
 * @property {string} [translatable]
 */

/**
 * @typedef {Object} ItemListMatch
 * @property {string} collection_id
 * @property {string} [cms_locale_id]
 * @property {Object} [created_on]
 * @property {Object} [filter]
 * @property {Object} [last_published]
 * @property {Object} [last_updated]
 * @property {number} [limit]
 * @property {string} [name]
 * @property {number} [offset]
 * @property {string} [slug]
 * @property {Object} [sort]
 * @property {string} [sort_by]
 * @property {string} [sort_order]
 * @property {string} [translatable]
 */

/**
 * @typedef {Object} ItemCreateData
 * @property {string} collection_id
 * @property {boolean} [skip_invalid_file]
 * @property {string} [cmsLocaleId]
 * @property {string} [createdOn]
 * @property {Object} [fieldData]
 * @property {string} [id]
 * @property {boolean} [isArchived]
 * @property {boolean} [isDraft]
 * @property {Array} [items]
 * @property {string} [lastPublished]
 * @property {string} [lastUpdated]
 * @property {string} name
 * @property {string} slug
 */

/**
 * @typedef {Object} ItemUpdateData
 * @property {string} collection_id
 * @property {string} [id]
 * @property {boolean} [skip_invalid_file]
 * @property {string} [cmsLocaleId]
 * @property {string} [createdOn]
 * @property {Object} [fieldData]
 * @property {boolean} [isArchived]
 * @property {boolean} [isDraft]
 * @property {Array} [items]
 * @property {string} [lastPublished]
 * @property {string} [lastUpdated]
 * @property {string} [name]
 * @property {string} [slug]
 */

/**
 * @typedef {Object} ItemRemoveMatch
 * @property {string} collection_id
 * @property {string} [id]
 * @property {string} [cms_locale_id]
 */

/**
 * @typedef {Object} Meta
 * @property {Object} [application]
 * @property {Object} [authorization]
 * @property {string} [email]
 * @property {string} [firstName]
 * @property {string} [id]
 * @property {string} [lastName]
 */

/**
 * @typedef {Object} MetaLoadMatch
 * @property {Object} [application]
 * @property {Object} [authorization]
 * @property {string} [email]
 * @property {string} [firstName]
 * @property {string} id
 * @property {string} [lastName]
 */

/**
 * @typedef {Object} Order
 * @property {string} [acceptedOn]
 * @property {Array} [allAddresses]
 * @property {*} [applicationFee]
 * @property {*} [billingAddress]
 * @property {string} [comment]
 * @property {Array} [customData]
 * @property {*} [customerInfo]
 * @property {*} [customerPaid]
 * @property {string} [disputeLastStatus]
 * @property {string} [disputeUpdatedOn]
 * @property {string} [disputedOn]
 * @property {Array} [downloadFiles]
 * @property {string} [fulfilledOn]
 * @property {boolean} [hasDownloads]
 * @property {string} [id]
 * @property {boolean} [isCustomerDeleted]
 * @property {boolean} [isShippingRequired]
 * @property {Object} [metadata]
 * @property {*} [netAmount]
 * @property {string} [orderComment]
 * @property {string} [orderId]
 * @property {string} [paymentProcessor]
 * @property {Object} [paypalDetails]
 * @property {Array} [purchasedItems]
 * @property {number} [purchasedItemsCount]
 * @property {string} [refundedOn]
 * @property {*} [shippingAddress]
 * @property {string} [shippingProvider]
 * @property {string} [shippingTracking]
 * @property {string} [shippingTrackingURL]
 * @property {string} [status]
 * @property {*} [stripeCard]
 * @property {*} [stripeDetails]
 * @property {*} [totals]
 */

/**
 * @typedef {Object} OrderLoadMatch
 * @property {string} id
 * @property {string} site_id
 */

/**
 * @typedef {Object} OrderListMatch
 * @property {string} site_id
 * @property {number} [limit]
 * @property {number} [offset]
 * @property {string} [status]
 */

/**
 * @typedef {Object} OrderCreateData
 * @property {string} id
 * @property {string} site_id
 * @property {string} [acceptedOn]
 * @property {Array} [allAddresses]
 * @property {*} [applicationFee]
 * @property {*} [billingAddress]
 * @property {string} [comment]
 * @property {Array} [customData]
 * @property {*} [customerInfo]
 * @property {*} [customerPaid]
 * @property {string} [disputeLastStatus]
 * @property {string} [disputeUpdatedOn]
 * @property {string} [disputedOn]
 * @property {Array} [downloadFiles]
 * @property {string} [fulfilledOn]
 * @property {boolean} [hasDownloads]
 * @property {boolean} [isCustomerDeleted]
 * @property {boolean} [isShippingRequired]
 * @property {Object} [metadata]
 * @property {*} [netAmount]
 * @property {string} [orderComment]
 * @property {string} [orderId]
 * @property {string} [paymentProcessor]
 * @property {Object} [paypalDetails]
 * @property {Array} [purchasedItems]
 * @property {number} [purchasedItemsCount]
 * @property {string} [refundedOn]
 * @property {*} [shippingAddress]
 * @property {string} [shippingProvider]
 * @property {string} [shippingTracking]
 * @property {string} [shippingTrackingURL]
 * @property {string} [status]
 * @property {*} [stripeCard]
 * @property {*} [stripeDetails]
 * @property {*} [totals]
 */

/**
 * @typedef {Object} OrderUpdateData
 * @property {string} id
 * @property {string} site_id
 * @property {string} [acceptedOn]
 * @property {Array} [allAddresses]
 * @property {*} [applicationFee]
 * @property {*} [billingAddress]
 * @property {string} [comment]
 * @property {Array} [customData]
 * @property {*} [customerInfo]
 * @property {*} [customerPaid]
 * @property {string} [disputeLastStatus]
 * @property {string} [disputeUpdatedOn]
 * @property {string} [disputedOn]
 * @property {Array} [downloadFiles]
 * @property {string} [fulfilledOn]
 * @property {boolean} [hasDownloads]
 * @property {boolean} [isCustomerDeleted]
 * @property {boolean} [isShippingRequired]
 * @property {Object} [metadata]
 * @property {*} [netAmount]
 * @property {string} [orderComment]
 * @property {string} [orderId]
 * @property {string} [paymentProcessor]
 * @property {Object} [paypalDetails]
 * @property {Array} [purchasedItems]
 * @property {number} [purchasedItemsCount]
 * @property {string} [refundedOn]
 * @property {*} [shippingAddress]
 * @property {string} [shippingProvider]
 * @property {string} [shippingTracking]
 * @property {string} [shippingTrackingURL]
 * @property {string} [status]
 * @property {*} [stripeCard]
 * @property {*} [stripeDetails]
 * @property {*} [totals]
 */

/**
 * @typedef {Object} Page
 * @property {boolean} [archived]
 * @property {string} [branchId]
 * @property {boolean} [canBranch]
 * @property {string} [collectionId]
 * @property {string} [createdOn]
 * @property {boolean} [draft]
 * @property {string} id
 * @property {boolean} [isBranch]
 * @property {string} [lastUpdated]
 * @property {string} [localeId]
 * @property {Object} [openGraph]
 * @property {string} [parentId]
 * @property {string} [publishedPath]
 * @property {Object} [seo]
 * @property {string} [siteId]
 * @property {string} [slug]
 * @property {string} [title]
 */

/**
 * @typedef {Object} PageLoadMatch
 * @property {string} id
 * @property {string} [locale_id]
 * @property {string} [translatable]
 */

/**
 * @typedef {Object} PageListMatch
 * @property {string} site_id
 * @property {number} [limit]
 * @property {string} [locale_id]
 * @property {number} [offset]
 */

/**
 * @typedef {Object} PageCreateData
 * @property {string} id
 * @property {string} locale_id
 * @property {boolean} [archived]
 * @property {string} [branchId]
 * @property {boolean} [canBranch]
 * @property {string} [collectionId]
 * @property {string} [createdOn]
 * @property {boolean} [draft]
 * @property {boolean} [isBranch]
 * @property {string} [lastUpdated]
 * @property {string} [localeId]
 * @property {Object} [openGraph]
 * @property {string} [parentId]
 * @property {string} [publishedPath]
 * @property {Object} [seo]
 * @property {string} [siteId]
 * @property {string} [slug]
 * @property {string} [title]
 */

/**
 * @typedef {Object} PageUpdateData
 * @property {string} id
 * @property {string} [locale_id]
 * @property {boolean} [archived]
 * @property {string} [branchId]
 * @property {boolean} [canBranch]
 * @property {string} [collectionId]
 * @property {string} [createdOn]
 * @property {boolean} [draft]
 * @property {boolean} [isBranch]
 * @property {string} [lastUpdated]
 * @property {string} [localeId]
 * @property {Object} [openGraph]
 * @property {string} [parentId]
 * @property {string} [publishedPath]
 * @property {Object} [seo]
 * @property {string} [siteId]
 * @property {string} [slug]
 * @property {string} [title]
 */

/**
 * @typedef {Object} PageRemoveMatch
 * @property {string} id
 */

/**
 * @typedef {Object} Product
 * @property {Array} [category]
 * @property {string} [defaultsku]
 * @property {string} [description]
 * @property {string} [ecproducttype]
 * @property {string} [id]
 * @property {string} [name]
 * @property {Object} [product]
 * @property {string} [publishStatus]
 * @property {boolean} [shippable]
 * @property {Object} sku
 * @property {Array} [skuproperties]
 * @property {Array} [skus]
 * @property {string} [slug]
 * @property {string} [taxcategory]
 */

/**
 * @typedef {Object} ProductLoadMatch
 * @property {string} id
 * @property {string} site_id
 */

/**
 * @typedef {Object} ProductListMatch
 * @property {string} site_id
 * @property {number} [limit]
 * @property {number} [offset]
 */

/**
 * @typedef {Object} ProductCreateData
 * @property {string} site_id
 * @property {Array} [category]
 * @property {string} [defaultsku]
 * @property {string} [description]
 * @property {string} [ecproducttype]
 * @property {string} [id]
 * @property {string} [name]
 * @property {Object} [product]
 * @property {string} [publishStatus]
 * @property {boolean} [shippable]
 * @property {Object} sku
 * @property {Array} [skuproperties]
 * @property {Array} [skus]
 * @property {string} [slug]
 * @property {string} [taxcategory]
 */

/**
 * @typedef {Object} ProductUpdateData
 * @property {string} id
 * @property {string} site_id
 * @property {Array} [category]
 * @property {string} [defaultsku]
 * @property {string} [description]
 * @property {string} [ecproducttype]
 * @property {string} [name]
 * @property {Object} [product]
 * @property {string} [publishStatus]
 * @property {boolean} [shippable]
 * @property {Object} [sku]
 * @property {Array} [skuproperties]
 * @property {Array} [skus]
 * @property {string} [slug]
 * @property {string} [taxcategory]
 */

/**
 * @typedef {Object} ProductsSkus
 * @property {Object} [compareatprice]
 * @property {string} [ecskubillingmethod]
 * @property {Object} [ecskusubscriptionplan]
 * @property {string} [id]
 * @property {string} [mainimage]
 * @property {string} name
 * @property {Object} price
 * @property {string} [publishStatus]
 * @property {string} [sku]
 * @property {Array} [skuproperties]
 * @property {Array} skus
 * @property {Object} [skuvalues]
 * @property {string} slug
 */

/**
 * @typedef {Object} ProductsSkusCreateData
 * @property {string} product_id
 * @property {string} site_id
 * @property {Object} [compareatprice]
 * @property {string} [ecskubillingmethod]
 * @property {Object} [ecskusubscriptionplan]
 * @property {string} [id]
 * @property {string} [mainimage]
 * @property {string} name
 * @property {Object} price
 * @property {string} [publishStatus]
 * @property {string} [sku]
 * @property {Array} [skuproperties]
 * @property {Array} skus
 * @property {Object} [skuvalues]
 * @property {string} slug
 */

/**
 * @typedef {Object} ProductsSkusUpdateData
 * @property {string} id
 * @property {string} product_id
 * @property {string} site_id
 * @property {Object} [compareatprice]
 * @property {string} [ecskubillingmethod]
 * @property {Object} [ecskusubscriptionplan]
 * @property {string} [mainimage]
 * @property {string} [name]
 * @property {Object} [price]
 * @property {string} [publishStatus]
 * @property {string} [sku]
 * @property {Array} [skuproperties]
 * @property {Array} [skus]
 * @property {Object} [skuvalues]
 * @property {string} [slug]
 */

/**
 * @typedef {Object} Setting
 * @property {string} [createdOn]
 * @property {string} [defaultCurrency]
 * @property {string} [siteId]
 */

/**
 * @typedef {Object} SettingLoadMatch
 * @property {string} site_id
 */

/**
 * @typedef {Object} Site
 * @property {string} [createdOn]
 * @property {Array} [customDomains]
 * @property {boolean} [dataCollectionEnabled]
 * @property {string} [dataCollectionType]
 * @property {string} [displayName]
 * @property {string} [fromUrl]
 * @property {string} id
 * @property {string} [lastPublished]
 * @property {string} [lastUpdated]
 * @property {Object} [locales]
 * @property {string} name
 * @property {string} [parentFolderId]
 * @property {string} [previewUrl]
 * @property {string} [shortName]
 * @property {string} [templateName]
 * @property {string} [timeZone]
 * @property {string} [toUrl]
 * @property {string} [workspaceId]
 */

/**
 * @typedef {Object} SiteLoadMatch
 * @property {string} id
 */

/**
 * @typedef {Object} SiteListMatch
 * @property {string} [createdOn]
 * @property {Array} [customDomains]
 * @property {boolean} [dataCollectionEnabled]
 * @property {string} [dataCollectionType]
 * @property {string} [displayName]
 * @property {string} [fromUrl]
 * @property {string} [id]
 * @property {string} [lastPublished]
 * @property {string} [lastUpdated]
 * @property {Object} [locales]
 * @property {string} [name]
 * @property {string} [parentFolderId]
 * @property {string} [previewUrl]
 * @property {string} [shortName]
 * @property {string} [templateName]
 * @property {string} [timeZone]
 * @property {string} [toUrl]
 * @property {string} [workspaceId]
 */

/**
 * @typedef {Object} SiteCreateData
 * @property {string} workspace_id
 * @property {string} [createdOn]
 * @property {Array} [customDomains]
 * @property {boolean} [dataCollectionEnabled]
 * @property {string} [dataCollectionType]
 * @property {string} [displayName]
 * @property {string} [fromUrl]
 * @property {string} id
 * @property {string} [lastPublished]
 * @property {string} [lastUpdated]
 * @property {Object} [locales]
 * @property {string} name
 * @property {string} [parentFolderId]
 * @property {string} [previewUrl]
 * @property {string} [shortName]
 * @property {string} [templateName]
 * @property {string} [timeZone]
 * @property {string} [toUrl]
 * @property {string} [workspaceId]
 */

/**
 * @typedef {Object} SiteUpdateData
 * @property {string} id
 * @property {string} [redirect_id]
 * @property {string} [createdOn]
 * @property {Array} [customDomains]
 * @property {boolean} [dataCollectionEnabled]
 * @property {string} [dataCollectionType]
 * @property {string} [displayName]
 * @property {string} [fromUrl]
 * @property {string} [lastPublished]
 * @property {string} [lastUpdated]
 * @property {Object} [locales]
 * @property {string} [name]
 * @property {string} [parentFolderId]
 * @property {string} [previewUrl]
 * @property {string} [shortName]
 * @property {string} [templateName]
 * @property {string} [timeZone]
 * @property {string} [toUrl]
 * @property {string} [workspaceId]
 */

/**
 * @typedef {Object} SiteRemoveMatch
 * @property {string} id
 * @property {string} [redirect_id]
 * @property {string} [tag_id]
 */

/**
 * @typedef {Object} SiteActivity
 * @property {string} [id]
 */

/**
 * @typedef {Object} SiteActivityListMatch
 * @property {string} id
 * @property {number} [limit]
 * @property {number} [offset]
 */

/**
 * @typedef {Object} Webhook
 * @property {string} [createdOn]
 * @property {Object} [filter]
 * @property {string} [id]
 * @property {string} [lastTriggered]
 * @property {string} [name]
 * @property {string} [siteId]
 * @property {string} [triggerType]
 * @property {string} [url]
 * @property {string} [workspaceId]
 */

/**
 * @typedef {Object} WebhookLoadMatch
 * @property {string} id
 */

/**
 * @typedef {Object} WebhookListMatch
 * @property {string} site_id
 */

/**
 * @typedef {Object} WebhookCreateData
 * @property {string} site_id
 * @property {string} [createdOn]
 * @property {Object} [filter]
 * @property {string} [id]
 * @property {string} [lastTriggered]
 * @property {string} [name]
 * @property {string} [siteId]
 * @property {string} [triggerType]
 * @property {string} [url]
 * @property {string} [workspaceId]
 */

/**
 * @typedef {Object} WebhookRemoveMatch
 * @property {string} id
 */

/**
 * @typedef {Object} WorkspceAuditLog
 * @property {Object} [actor]
 * @property {string} [timestamp]
 * @property {Object} [workspace]
 */

/**
 * @typedef {Object} WorkspceAuditLogListMatch
 * @property {string} workspace_id_or_slug
 * @property {string} [event_type]
 * @property {string} [from]
 * @property {number} [limit]
 * @property {number} [offset]
 * @property {string} [sort_order]
 * @property {string} [to]
 */

