<?php
declare(strict_types=1);

// Typed models for the Webflow SDK.
//
// GENERATED from the API model: main.kit.entity.<e>.fields[] and per-op
// params (op.<name>.points[].args.params[]). Field/param types come from the
// canonical type sentinels via @voxgig/sdkgen canonToType (source of truth:
// @voxgig/apidef VALID_CANON). Do not edit by hand.
//
// These are documentation-grade value objects (PHP 8 typed properties),
// registered on the composer classmap autoload. The SDK boundary exchanges
// assoc-arrays; these classes name the shapes for tooling and typed callers.

/** Analyze entity data model. */
class Analyze
{
    public string $attributeKey;
    public float $averageSeconds;
    public ?array $cmsContext = null;
    public ?string $collectionId = null;
    public ?array $componentContext = null;
    public int $count;
    public string $eventId;
    public ?string $itemSlug = null;
    public string $name;
    public string $pageId;
    public ?string $pageName = null;
    public int $pageviewCount;
    public int $sessionCount;
    public ?array $timeseries = null;
    public string $timestamp;
    public string $title;
    public int $userCount;
}

/** Request payload for Analyze#list. */
class AnalyzeListMatch
{
    public string $site_id;
    public ?string $browser = null;
    public ?string $country = null;
    public ?string $device_type = null;
    public ?string $dimension = null;
    public string $end_time;
    public ?array $filter = null;
    public ?int $limit = null;
    public ?string $metric_scope = null;
    public ?string $page_path = null;
    public ?string $referrer = null;
    public string $start_time;
    public ?string $traffic_source = null;
    public ?string $utm_campaign = null;
    public ?string $utm_medium = null;
    public ?string $utm_source = null;
    public mixed $sort_by = null;
    public ?array $timeseries = null;
    public ?string $bucket_time_zone = null;
}

/** Asset entity data model. */
class Asset
{
    public ?string $CacheControl = null;
    public ?string $Policy = null;
    public ?string $XAmzAlgorithm = null;
    public ?string $XAmzCredential = null;
    public ?string $XAmzDate = null;
    public ?string $XAmzSignature = null;
    public ?string $acl = null;
    public string $altText;
    public ?string $bucket = null;
    public string $contentType;
    public ?string $contenttype = null;
    public string $createdOn;
    public string $displayName;
    public string $fileHash;
    public string $fileName;
    public ?string $folderId = null;
    public string $hostedUrl;
    public string $id;
    public ?string $key = null;
    public string $lastUpdated;
    public string $originalFileName;
    public ?string $parentFolder = null;
    public string $siteId;
    public int $size;
    public ?string $success_action_status = null;
    public array $variants;
}

/** Request payload for Asset#load. */
class AssetLoadMatch
{
    public string $id;
    public ?string $locale_id = null;
}

/** Request payload for Asset#list. */
class AssetListMatch
{
    public string $site_id;
    public ?string $folder_id = null;
    public ?int $limit = null;
    public ?string $locale_id = null;
    public ?int $offset = null;
}

/** Request payload for Asset#create. */
class AssetCreateData
{
    public string $site_id;
    public ?string $CacheControl = null;
    public ?string $Policy = null;
    public ?string $XAmzAlgorithm = null;
    public ?string $XAmzCredential = null;
    public ?string $XAmzDate = null;
    public ?string $XAmzSignature = null;
    public ?string $acl = null;
    public string $altText;
    public ?string $bucket = null;
    public string $contentType;
    public ?string $contenttype = null;
    public string $createdOn;
    public string $displayName;
    public string $fileHash;
    public string $fileName;
    public ?string $folderId = null;
    public string $hostedUrl;
    public string $id;
    public ?string $key = null;
    public string $lastUpdated;
    public string $originalFileName;
    public ?string $parentFolder = null;
    public string $siteId;
    public int $size;
    public ?string $success_action_status = null;
    public array $variants;
}

/** Request payload for Asset#update. */
class AssetUpdateData
{
    public string $id;
    public ?string $locale_id = null;
    public ?string $CacheControl = null;
    public ?string $Policy = null;
    public ?string $XAmzAlgorithm = null;
    public ?string $XAmzCredential = null;
    public ?string $XAmzDate = null;
    public ?string $XAmzSignature = null;
    public ?string $acl = null;
    public ?string $altText = null;
    public ?string $bucket = null;
    public ?string $contentType = null;
    public ?string $contenttype = null;
    public ?string $createdOn = null;
    public ?string $displayName = null;
    public ?string $fileHash = null;
    public ?string $fileName = null;
    public ?string $folderId = null;
    public ?string $hostedUrl = null;
    public ?string $key = null;
    public ?string $lastUpdated = null;
    public ?string $originalFileName = null;
    public ?string $parentFolder = null;
    public ?string $siteId = null;
    public ?int $size = null;
    public ?string $success_action_status = null;
    public ?array $variants = null;
}

/** Request payload for Asset#remove. */
class AssetRemoveMatch
{
    public string $id;
}

/** AssetFolder entity data model. */
class AssetFolder
{
    public ?array $assets = null;
    public ?string $createdOn = null;
    public ?string $displayName = null;
    public ?string $id = null;
    public ?string $lastUpdated = null;
    public ?string $parentFolder = null;
    public ?string $siteId = null;
}

/** Request payload for AssetFolder#load. */
class AssetFolderLoadMatch
{
    public string $id;
}

/** Request payload for AssetFolder#list. */
class AssetFolderListMatch
{
    public string $site_id;
}

/** Request payload for AssetFolder#create. */
class AssetFolderCreateData
{
    public string $site_id;
    public ?array $assets = null;
    public ?string $createdOn = null;
    public ?string $displayName = null;
    public ?string $id = null;
    public ?string $lastUpdated = null;
    public ?string $parentFolder = null;
    public ?string $siteId = null;
}

/** Collection entity data model. */
class Collection
{
    public mixed $additionalProperties = null;
    public ?string $createdOn = null;
    public string $displayName;
    public ?array $fieldGroups = null;
    public array $fields;
    public ?string $helpText = null;
    public string $id;
    public ?bool $isRequired = null;
    public ?string $lastUpdated = null;
    public string $singularName;
    public ?string $slug = null;
}

/** Request payload for Collection#load. */
class CollectionLoadMatch
{
    public string $id;
}

/** Request payload for Collection#list. */
class CollectionListMatch
{
    public string $site_id;
}

/** Request payload for Collection#create. */
class CollectionCreateData
{
    public string $site_id;
    public mixed $additionalProperties = null;
    public ?string $createdOn = null;
    public string $displayName;
    public ?array $fieldGroups = null;
    public array $fields;
    public ?string $helpText = null;
    public string $id;
    public ?bool $isRequired = null;
    public ?string $lastUpdated = null;
    public string $singularName;
    public ?string $slug = null;
}

/** Request payload for Collection#update. */
class CollectionUpdateData
{
    public ?string $field_id = null;
    public string $id;
    public mixed $additionalProperties = null;
    public ?string $createdOn = null;
    public ?string $displayName = null;
    public ?array $fieldGroups = null;
    public ?array $fields = null;
    public ?string $helpText = null;
    public ?bool $isRequired = null;
    public ?string $lastUpdated = null;
    public ?string $singularName = null;
    public ?string $slug = null;
}

/** Request payload for Collection#remove. */
class CollectionRemoveMatch
{
    public ?string $field_id = null;
    public string $id;
}

/** Comment entity data model. */
class Comment
{
    public array $author;
    public string $breakpoint;
    public string $content;
    public string $createdOn;
    public string $id;
    public bool $isResolved;
    public string $itemId;
    public string $lastUpdated;
    public string $localeId;
    public array $mentionedUsers;
    public string $pageId;
    public bool $resolved;
    public string $siteId;
    public string $url;
}

/** Request payload for Comment#load. */
class CommentLoadMatch
{
    public string $id;
    public string $site_id;
    public ?int $limit = null;
    public ?string $locale_id = null;
    public ?int $offset = null;
    public ?string $sort_by = null;
    public ?string $sort_order = null;
}

/** Request payload for Comment#list. */
class CommentListMatch
{
    public string $site_id;
    public ?int $limit = null;
    public ?string $locale_id = null;
    public ?int $offset = null;
    public ?string $sort_by = null;
    public ?string $sort_order = null;
}

/** Request payload for Comment#create. */
class CommentCreateData
{
    public string $id;
    public string $site_id;
    public array $author;
    public string $breakpoint;
    public string $content;
    public string $createdOn;
    public bool $isResolved;
    public string $itemId;
    public string $lastUpdated;
    public string $localeId;
    public array $mentionedUsers;
    public string $pageId;
    public bool $resolved;
    public string $siteId;
    public string $url;
}

/** Request payload for Comment#update. */
class CommentUpdateData
{
    public string $id;
    public string $site_id;
    public ?array $author = null;
    public ?string $breakpoint = null;
    public ?string $content = null;
    public ?string $createdOn = null;
    public ?bool $isResolved = null;
    public ?string $itemId = null;
    public ?string $lastUpdated = null;
    public ?string $localeId = null;
    public ?array $mentionedUsers = null;
    public ?string $pageId = null;
    public ?bool $resolved = null;
    public ?string $siteId = null;
    public ?string $url = null;
}

/** Component entity data model. */
class Component
{
    public ?string $description = null;
    public ?string $group = null;
    public string $id;
    public ?string $name = null;
    public ?bool $readonly = null;
}

/** Request payload for Component#list. */
class ComponentListMatch
{
    public string $site_id;
    public ?string $branch_id = null;
    public ?int $limit = null;
    public ?int $offset = null;
}

/** Request payload for Component#create. */
class ComponentCreateData
{
    public string $id;
    public string $site_id;
    public ?string $branch_id = null;
    public ?string $locale_id = null;
    public ?string $description = null;
    public ?string $group = null;
    public ?string $name = null;
    public ?bool $readonly = null;
}

/** CustomCode entity data model. */
class CustomCode
{
    public ?array $attributes = null;
    public ?bool $canCopy = null;
    public ?string $createdOn = null;
    public string $displayName;
    public string $hostedLocation;
    public string $id;
    public string $integrityHash;
    public ?string $lastUpdated = null;
    public string $location;
    public ?array $scripts = null;
    public string $sourceCode;
    public string $version;
}

/** Request payload for CustomCode#list. */
class CustomCodeListMatch
{
    public string $page_id;
}

/** Request payload for CustomCode#create. */
class CustomCodeCreateData
{
    public string $site_id;
    public ?array $attributes = null;
    public ?bool $canCopy = null;
    public ?string $createdOn = null;
    public string $displayName;
    public string $hostedLocation;
    public string $id;
    public string $integrityHash;
    public ?string $lastUpdated = null;
    public string $location;
    public ?array $scripts = null;
    public string $sourceCode;
    public string $version;
}

/** Request payload for CustomCode#update. */
class CustomCodeUpdateData
{
    public string $site_id;
    public ?array $attributes = null;
    public ?bool $canCopy = null;
    public ?string $createdOn = null;
    public ?string $displayName = null;
    public ?string $hostedLocation = null;
    public ?string $id = null;
    public ?string $integrityHash = null;
    public ?string $lastUpdated = null;
    public ?string $location = null;
    public ?array $scripts = null;
    public ?string $sourceCode = null;
    public ?string $version = null;
}

/** Request payload for CustomCode#remove. */
class CustomCodeRemoveMatch
{
    public string $site_id;
}

/** CustomFont entity data model. */
class CustomFont
{
    public array $axes;
    public string $fileHash;
    public string $fileName;
    public string $fontDisplay;
    public string $fontFamily;
    public string $format;
    public string $hostedUrl;
    public string $id;
    public bool $italic;
    public int $weight;
}

/** Request payload for CustomFont#load. */
class CustomFontLoadMatch
{
    public string $id;
    public string $site_id;
}

/** Request payload for CustomFont#list. */
class CustomFontListMatch
{
    public string $site_id;
    public ?int $limit = null;
    public ?int $offset = null;
}

/** Request payload for CustomFont#create. */
class CustomFontCreateData
{
    public string $site_id;
    public array $axes;
    public string $fileHash;
    public string $fileName;
    public string $fontDisplay;
    public string $fontFamily;
    public string $format;
    public string $hostedUrl;
    public string $id;
    public bool $italic;
    public int $weight;
}

/** Request payload for CustomFont#update. */
class CustomFontUpdateData
{
    public string $id;
    public string $site_id;
    public ?array $axes = null;
    public ?string $fileHash = null;
    public ?string $fileName = null;
    public ?string $fontDisplay = null;
    public ?string $fontFamily = null;
    public ?string $format = null;
    public ?string $hostedUrl = null;
    public ?bool $italic = null;
    public ?int $weight = null;
}

/** Request payload for CustomFont#remove. */
class CustomFontRemoveMatch
{
    public string $id;
    public string $site_id;
}

/** Form entity data model. */
class Form
{
    public ?string $createdOn = null;
    public ?string $dateSubmitted = null;
    public ?string $displayName = null;
    public ?array $fields = null;
    public ?string $formElementId = null;
    public ?string $formId = null;
    public ?array $formResponse = null;
    public ?array $formSubmissionData = null;
    public ?string $id = null;
    public ?string $lastUpdated = null;
    public ?string $localeId = null;
    public ?string $pageId = null;
    public ?string $pageName = null;
    public ?array $responseSettings = null;
    public ?string $siteDomainId = null;
    public ?string $siteId = null;
    public ?string $workspaceId = null;
}

/** Request payload for Form#load. */
class FormLoadMatch
{
    public string $form_submission_id;
}

/** Request payload for Form#list. */
class FormListMatch
{
    public string $site_id;
    public ?string $element_id = null;
    public ?int $limit = null;
    public ?int $offset = null;
}

/** Request payload for Form#update. */
class FormUpdateData
{
    public string $form_submission_id;
    public ?string $site_id = null;
    public ?string $createdOn = null;
    public ?string $dateSubmitted = null;
    public ?string $displayName = null;
    public ?array $fields = null;
    public ?string $formElementId = null;
    public ?string $formId = null;
    public ?array $formResponse = null;
    public ?array $formSubmissionData = null;
    public ?string $id = null;
    public ?string $lastUpdated = null;
    public ?string $localeId = null;
    public ?string $pageId = null;
    public ?string $pageName = null;
    public ?array $responseSettings = null;
    public ?string $siteDomainId = null;
    public ?string $siteId = null;
    public ?string $workspaceId = null;
}

/** Request payload for Form#remove. */
class FormRemoveMatch
{
    public string $form_submission_id;
    public ?string $site_id = null;
}

/** Inventory entity data model. */
class Inventory
{
    public ?string $id = null;
    public ?string $inventoryType = null;
    public ?float $quantity = null;
    public ?float $updateQuantity = null;
}

/** Request payload for Inventory#load. */
class InventoryLoadMatch
{
    public string $collection_id;
    public string $item_id;
}

/** Request payload for Inventory#update. */
class InventoryUpdateData
{
    public string $collection_id;
    public string $item_id;
    public ?string $id = null;
    public ?string $inventoryType = null;
    public ?float $quantity = null;
    public ?float $updateQuantity = null;
}

/** Item entity data model. */
class Item
{
    public ?string $cmsLocaleId = null;
    public ?string $createdOn = null;
    public ?array $fieldData = null;
    public ?string $id = null;
    public ?bool $isArchived = null;
    public ?bool $isDraft = null;
    public ?array $items = null;
    public ?string $lastPublished = null;
    public ?string $lastUpdated = null;
    public string $name;
    public string $slug;
}

/** Request payload for Item#load. */
class ItemLoadMatch
{
    public string $collection_id;
    public string $id;
    public ?string $cms_locale_id = null;
    public ?string $translatable = null;
}

/** Request payload for Item#list. */
class ItemListMatch
{
    public string $collection_id;
    public ?string $cms_locale_id = null;
    public ?array $created_on = null;
    public ?array $filter = null;
    public ?array $last_published = null;
    public ?array $last_updated = null;
    public ?int $limit = null;
    public ?string $name = null;
    public ?int $offset = null;
    public ?string $slug = null;
    public ?array $sort = null;
    public ?string $sort_by = null;
    public ?string $sort_order = null;
    public ?string $translatable = null;
}

/** Request payload for Item#create. */
class ItemCreateData
{
    public string $collection_id;
    public ?bool $skip_invalid_file = null;
    public ?string $cmsLocaleId = null;
    public ?string $createdOn = null;
    public ?array $fieldData = null;
    public ?string $id = null;
    public ?bool $isArchived = null;
    public ?bool $isDraft = null;
    public ?array $items = null;
    public ?string $lastPublished = null;
    public ?string $lastUpdated = null;
    public string $name;
    public string $slug;
}

/** Request payload for Item#update. */
class ItemUpdateData
{
    public string $collection_id;
    public ?string $id = null;
    public ?bool $skip_invalid_file = null;
    public ?string $cmsLocaleId = null;
    public ?string $createdOn = null;
    public ?array $fieldData = null;
    public ?bool $isArchived = null;
    public ?bool $isDraft = null;
    public ?array $items = null;
    public ?string $lastPublished = null;
    public ?string $lastUpdated = null;
    public ?string $name = null;
    public ?string $slug = null;
}

/** Request payload for Item#remove. */
class ItemRemoveMatch
{
    public string $collection_id;
    public ?string $id = null;
    public ?string $cms_locale_id = null;
}

/** Meta entity data model. */
class Meta
{
    public ?array $application = null;
    public ?array $authorization = null;
    public ?string $email = null;
    public ?string $firstName = null;
    public ?string $id = null;
    public ?string $lastName = null;
}

/** Request payload for Meta#load. */
class MetaLoadMatch
{
    public ?array $application = null;
    public ?array $authorization = null;
    public ?string $email = null;
    public ?string $firstName = null;
    public string $id;
    public ?string $lastName = null;
}

/** Order entity data model. */
class Order
{
    public ?string $acceptedOn = null;
    public ?array $allAddresses = null;
    public mixed $applicationFee = null;
    public mixed $billingAddress = null;
    public ?string $comment = null;
    public ?array $customData = null;
    public mixed $customerInfo = null;
    public mixed $customerPaid = null;
    public ?string $disputeLastStatus = null;
    public ?string $disputeUpdatedOn = null;
    public ?string $disputedOn = null;
    public ?array $downloadFiles = null;
    public ?string $fulfilledOn = null;
    public ?bool $hasDownloads = null;
    public ?string $id = null;
    public ?bool $isCustomerDeleted = null;
    public ?bool $isShippingRequired = null;
    public ?array $metadata = null;
    public mixed $netAmount = null;
    public ?string $orderComment = null;
    public ?string $orderId = null;
    public ?string $paymentProcessor = null;
    public ?array $paypalDetails = null;
    public ?array $purchasedItems = null;
    public ?float $purchasedItemsCount = null;
    public ?string $refundedOn = null;
    public mixed $shippingAddress = null;
    public ?string $shippingProvider = null;
    public ?string $shippingTracking = null;
    public ?string $shippingTrackingURL = null;
    public ?string $status = null;
    public mixed $stripeCard = null;
    public mixed $stripeDetails = null;
    public mixed $totals = null;
}

/** Request payload for Order#load. */
class OrderLoadMatch
{
    public string $id;
    public string $site_id;
}

/** Request payload for Order#list. */
class OrderListMatch
{
    public string $site_id;
    public ?int $limit = null;
    public ?int $offset = null;
    public ?string $status = null;
}

/** Request payload for Order#create. */
class OrderCreateData
{
    public string $id;
    public string $site_id;
    public ?string $acceptedOn = null;
    public ?array $allAddresses = null;
    public mixed $applicationFee = null;
    public mixed $billingAddress = null;
    public ?string $comment = null;
    public ?array $customData = null;
    public mixed $customerInfo = null;
    public mixed $customerPaid = null;
    public ?string $disputeLastStatus = null;
    public ?string $disputeUpdatedOn = null;
    public ?string $disputedOn = null;
    public ?array $downloadFiles = null;
    public ?string $fulfilledOn = null;
    public ?bool $hasDownloads = null;
    public ?bool $isCustomerDeleted = null;
    public ?bool $isShippingRequired = null;
    public ?array $metadata = null;
    public mixed $netAmount = null;
    public ?string $orderComment = null;
    public ?string $orderId = null;
    public ?string $paymentProcessor = null;
    public ?array $paypalDetails = null;
    public ?array $purchasedItems = null;
    public ?float $purchasedItemsCount = null;
    public ?string $refundedOn = null;
    public mixed $shippingAddress = null;
    public ?string $shippingProvider = null;
    public ?string $shippingTracking = null;
    public ?string $shippingTrackingURL = null;
    public ?string $status = null;
    public mixed $stripeCard = null;
    public mixed $stripeDetails = null;
    public mixed $totals = null;
}

/** Request payload for Order#update. */
class OrderUpdateData
{
    public string $id;
    public string $site_id;
    public ?string $acceptedOn = null;
    public ?array $allAddresses = null;
    public mixed $applicationFee = null;
    public mixed $billingAddress = null;
    public ?string $comment = null;
    public ?array $customData = null;
    public mixed $customerInfo = null;
    public mixed $customerPaid = null;
    public ?string $disputeLastStatus = null;
    public ?string $disputeUpdatedOn = null;
    public ?string $disputedOn = null;
    public ?array $downloadFiles = null;
    public ?string $fulfilledOn = null;
    public ?bool $hasDownloads = null;
    public ?bool $isCustomerDeleted = null;
    public ?bool $isShippingRequired = null;
    public ?array $metadata = null;
    public mixed $netAmount = null;
    public ?string $orderComment = null;
    public ?string $orderId = null;
    public ?string $paymentProcessor = null;
    public ?array $paypalDetails = null;
    public ?array $purchasedItems = null;
    public ?float $purchasedItemsCount = null;
    public ?string $refundedOn = null;
    public mixed $shippingAddress = null;
    public ?string $shippingProvider = null;
    public ?string $shippingTracking = null;
    public ?string $shippingTrackingURL = null;
    public ?string $status = null;
    public mixed $stripeCard = null;
    public mixed $stripeDetails = null;
    public mixed $totals = null;
}

/** Page entity data model. */
class Page
{
    public ?bool $archived = null;
    public ?string $branchId = null;
    public ?bool $canBranch = null;
    public ?string $collectionId = null;
    public ?string $createdOn = null;
    public ?bool $draft = null;
    public string $id;
    public ?bool $isBranch = null;
    public ?string $lastUpdated = null;
    public ?string $localeId = null;
    public ?array $openGraph = null;
    public ?string $parentId = null;
    public ?string $publishedPath = null;
    public ?array $seo = null;
    public ?string $siteId = null;
    public ?string $slug = null;
    public ?string $title = null;
}

/** Request payload for Page#load. */
class PageLoadMatch
{
    public string $id;
    public ?string $locale_id = null;
    public ?string $translatable = null;
}

/** Request payload for Page#list. */
class PageListMatch
{
    public string $site_id;
    public ?int $limit = null;
    public ?string $locale_id = null;
    public ?int $offset = null;
}

/** Request payload for Page#create. */
class PageCreateData
{
    public string $id;
    public string $locale_id;
    public ?bool $archived = null;
    public ?string $branchId = null;
    public ?bool $canBranch = null;
    public ?string $collectionId = null;
    public ?string $createdOn = null;
    public ?bool $draft = null;
    public ?bool $isBranch = null;
    public ?string $lastUpdated = null;
    public ?string $localeId = null;
    public ?array $openGraph = null;
    public ?string $parentId = null;
    public ?string $publishedPath = null;
    public ?array $seo = null;
    public ?string $siteId = null;
    public ?string $slug = null;
    public ?string $title = null;
}

/** Request payload for Page#update. */
class PageUpdateData
{
    public string $id;
    public ?string $locale_id = null;
    public ?bool $archived = null;
    public ?string $branchId = null;
    public ?bool $canBranch = null;
    public ?string $collectionId = null;
    public ?string $createdOn = null;
    public ?bool $draft = null;
    public ?bool $isBranch = null;
    public ?string $lastUpdated = null;
    public ?string $localeId = null;
    public ?array $openGraph = null;
    public ?string $parentId = null;
    public ?string $publishedPath = null;
    public ?array $seo = null;
    public ?string $siteId = null;
    public ?string $slug = null;
    public ?string $title = null;
}

/** Request payload for Page#remove. */
class PageRemoveMatch
{
    public string $id;
}

/** Product entity data model. */
class Product
{
    public ?array $category = null;
    public ?string $defaultsku = null;
    public ?string $description = null;
    public ?string $ecproducttype = null;
    public ?string $id = null;
    public ?string $name = null;
    public ?array $product = null;
    public ?string $publishStatus = null;
    public ?bool $shippable = null;
    public array $sku;
    public ?array $skuproperties = null;
    public ?array $skus = null;
    public ?string $slug = null;
    public ?string $taxcategory = null;
}

/** Request payload for Product#load. */
class ProductLoadMatch
{
    public string $id;
    public string $site_id;
}

/** Request payload for Product#list. */
class ProductListMatch
{
    public string $site_id;
    public ?int $limit = null;
    public ?int $offset = null;
}

/** Request payload for Product#create. */
class ProductCreateData
{
    public string $site_id;
    public ?array $category = null;
    public ?string $defaultsku = null;
    public ?string $description = null;
    public ?string $ecproducttype = null;
    public ?string $id = null;
    public ?string $name = null;
    public ?array $product = null;
    public ?string $publishStatus = null;
    public ?bool $shippable = null;
    public array $sku;
    public ?array $skuproperties = null;
    public ?array $skus = null;
    public ?string $slug = null;
    public ?string $taxcategory = null;
}

/** Request payload for Product#update. */
class ProductUpdateData
{
    public string $id;
    public string $site_id;
    public ?array $category = null;
    public ?string $defaultsku = null;
    public ?string $description = null;
    public ?string $ecproducttype = null;
    public ?string $name = null;
    public ?array $product = null;
    public ?string $publishStatus = null;
    public ?bool $shippable = null;
    public ?array $sku = null;
    public ?array $skuproperties = null;
    public ?array $skus = null;
    public ?string $slug = null;
    public ?string $taxcategory = null;
}

/** ProductsSkus entity data model. */
class ProductsSkus
{
    public ?array $compareatprice = null;
    public ?string $ecskubillingmethod = null;
    public ?array $ecskusubscriptionplan = null;
    public ?string $id = null;
    public ?string $mainimage = null;
    public string $name;
    public array $price;
    public ?string $publishStatus = null;
    public ?string $sku = null;
    public ?array $skuproperties = null;
    public array $skus;
    public ?array $skuvalues = null;
    public string $slug;
}

/** Request payload for ProductsSkus#create. */
class ProductsSkusCreateData
{
    public string $product_id;
    public string $site_id;
    public ?array $compareatprice = null;
    public ?string $ecskubillingmethod = null;
    public ?array $ecskusubscriptionplan = null;
    public ?string $id = null;
    public ?string $mainimage = null;
    public string $name;
    public array $price;
    public ?string $publishStatus = null;
    public ?string $sku = null;
    public ?array $skuproperties = null;
    public array $skus;
    public ?array $skuvalues = null;
    public string $slug;
}

/** Request payload for ProductsSkus#update. */
class ProductsSkusUpdateData
{
    public string $id;
    public string $product_id;
    public string $site_id;
    public ?array $compareatprice = null;
    public ?string $ecskubillingmethod = null;
    public ?array $ecskusubscriptionplan = null;
    public ?string $mainimage = null;
    public ?string $name = null;
    public ?array $price = null;
    public ?string $publishStatus = null;
    public ?string $sku = null;
    public ?array $skuproperties = null;
    public ?array $skus = null;
    public ?array $skuvalues = null;
    public ?string $slug = null;
}

/** Setting entity data model. */
class Setting
{
    public ?string $createdOn = null;
    public ?string $defaultCurrency = null;
    public ?string $siteId = null;
}

/** Request payload for Setting#load. */
class SettingLoadMatch
{
    public string $site_id;
}

/** Site entity data model. */
class Site
{
    public ?string $createdOn = null;
    public ?array $customDomains = null;
    public ?bool $dataCollectionEnabled = null;
    public ?string $dataCollectionType = null;
    public ?string $displayName = null;
    public ?string $fromUrl = null;
    public string $id;
    public ?string $lastPublished = null;
    public ?string $lastUpdated = null;
    public ?array $locales = null;
    public string $name;
    public ?string $parentFolderId = null;
    public ?string $previewUrl = null;
    public ?string $shortName = null;
    public ?string $templateName = null;
    public ?string $timeZone = null;
    public ?string $toUrl = null;
    public ?string $workspaceId = null;
}

/** Request payload for Site#load. */
class SiteLoadMatch
{
    public string $id;
}

/** Request payload for Site#list. */
class SiteListMatch
{
    public ?string $createdOn = null;
    public ?array $customDomains = null;
    public ?bool $dataCollectionEnabled = null;
    public ?string $dataCollectionType = null;
    public ?string $displayName = null;
    public ?string $fromUrl = null;
    public ?string $id = null;
    public ?string $lastPublished = null;
    public ?string $lastUpdated = null;
    public ?array $locales = null;
    public ?string $name = null;
    public ?string $parentFolderId = null;
    public ?string $previewUrl = null;
    public ?string $shortName = null;
    public ?string $templateName = null;
    public ?string $timeZone = null;
    public ?string $toUrl = null;
    public ?string $workspaceId = null;
}

/** Request payload for Site#create. */
class SiteCreateData
{
    public string $workspace_id;
    public ?string $createdOn = null;
    public ?array $customDomains = null;
    public ?bool $dataCollectionEnabled = null;
    public ?string $dataCollectionType = null;
    public ?string $displayName = null;
    public ?string $fromUrl = null;
    public string $id;
    public ?string $lastPublished = null;
    public ?string $lastUpdated = null;
    public ?array $locales = null;
    public string $name;
    public ?string $parentFolderId = null;
    public ?string $previewUrl = null;
    public ?string $shortName = null;
    public ?string $templateName = null;
    public ?string $timeZone = null;
    public ?string $toUrl = null;
    public ?string $workspaceId = null;
}

/** Request payload for Site#update. */
class SiteUpdateData
{
    public string $id;
    public ?string $redirect_id = null;
    public ?string $createdOn = null;
    public ?array $customDomains = null;
    public ?bool $dataCollectionEnabled = null;
    public ?string $dataCollectionType = null;
    public ?string $displayName = null;
    public ?string $fromUrl = null;
    public ?string $lastPublished = null;
    public ?string $lastUpdated = null;
    public ?array $locales = null;
    public ?string $name = null;
    public ?string $parentFolderId = null;
    public ?string $previewUrl = null;
    public ?string $shortName = null;
    public ?string $templateName = null;
    public ?string $timeZone = null;
    public ?string $toUrl = null;
    public ?string $workspaceId = null;
}

/** Request payload for Site#remove. */
class SiteRemoveMatch
{
    public string $id;
    public ?string $redirect_id = null;
    public ?string $tag_id = null;
}

/** SiteActivity entity data model. */
class SiteActivity
{
    public ?string $id = null;
}

/** Request payload for SiteActivity#list. */
class SiteActivityListMatch
{
    public string $id;
    public ?int $limit = null;
    public ?int $offset = null;
}

/** Webhook entity data model. */
class Webhook
{
    public ?string $createdOn = null;
    public ?array $filter = null;
    public ?string $id = null;
    public ?string $lastTriggered = null;
    public ?string $name = null;
    public ?string $siteId = null;
    public ?string $triggerType = null;
    public ?string $url = null;
    public ?string $workspaceId = null;
}

/** Request payload for Webhook#load. */
class WebhookLoadMatch
{
    public string $id;
}

/** Request payload for Webhook#list. */
class WebhookListMatch
{
    public string $site_id;
}

/** Request payload for Webhook#create. */
class WebhookCreateData
{
    public string $site_id;
    public ?string $createdOn = null;
    public ?array $filter = null;
    public ?string $id = null;
    public ?string $lastTriggered = null;
    public ?string $name = null;
    public ?string $siteId = null;
    public ?string $triggerType = null;
    public ?string $url = null;
    public ?string $workspaceId = null;
}

/** Request payload for Webhook#remove. */
class WebhookRemoveMatch
{
    public string $id;
}

/** WorkspceAuditLog entity data model. */
class WorkspceAuditLog
{
    public ?array $actor = null;
    public ?string $timestamp = null;
    public ?array $workspace = null;
}

/** Request payload for WorkspceAuditLog#list. */
class WorkspceAuditLogListMatch
{
    public string $workspace_id_or_slug;
    public ?string $event_type = null;
    public ?string $from = null;
    public ?int $limit = null;
    public ?int $offset = null;
    public ?string $sort_order = null;
    public ?string $to = null;
}

