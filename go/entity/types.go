// Typed models for the Webflow SDK.
//
// GENERATED from the API model: main.kit.entity.<e>.fields[] and per-op
// params (op.<name>.points[].args.params[]). Field/param types come from the
// canonical type sentinels via @voxgig/sdkgen canonToType (source of truth:
// @voxgig/apidef VALID_CANON). Do not edit by hand.
package entity

import (
	"encoding/json"

	"github.com/voxgig-sdk/webflow-sdk/go/core"
)

// Analyze is the typed data model for the analyze entity.
type Analyze struct {
	AttributeKey string `json:"attributeKey"`
	AverageSeconds float64 `json:"averageSeconds"`
	CmsContext *[]any `json:"cmsContext,omitempty"`
	CollectionId *string `json:"collectionId,omitempty"`
	ComponentContext *[]any `json:"componentContext,omitempty"`
	Count int `json:"count"`
	EventId string `json:"eventId"`
	ItemSlug *string `json:"itemSlug,omitempty"`
	Name string `json:"name"`
	PageId string `json:"pageId"`
	PageName *string `json:"pageName,omitempty"`
	PageviewCount int `json:"pageviewCount"`
	SessionCount int `json:"sessionCount"`
	Timeseries *[]any `json:"timeseries,omitempty"`
	Timestamp string `json:"timestamp"`
	Title string `json:"title"`
	UserCount int `json:"userCount"`
}

// AnalyzeListMatch is the typed request payload for Analyze.ListTyped.
type AnalyzeListMatch struct {
	SiteId string `json:"site_id"`
	Browser *string `json:"browser,omitempty"`
	Country *string `json:"country,omitempty"`
	DeviceType *string `json:"device_type,omitempty"`
	Dimension *string `json:"dimension,omitempty"`
	EndTime string `json:"end_time"`
	Filter *map[string]any `json:"filter,omitempty"`
	Limit *int `json:"limit,omitempty"`
	MetricScope *string `json:"metric_scope,omitempty"`
	PagePath *string `json:"page_path,omitempty"`
	Referrer *string `json:"referrer,omitempty"`
	StartTime string `json:"start_time"`
	TrafficSource *string `json:"traffic_source,omitempty"`
	UtmCampaign *string `json:"utm_campaign,omitempty"`
	UtmMedium *string `json:"utm_medium,omitempty"`
	UtmSource *string `json:"utm_source,omitempty"`
	SortBy *any `json:"sort_by,omitempty"`
	Timeseries *map[string]any `json:"timeseries,omitempty"`
	BucketTimeZone *string `json:"bucket_time_zone,omitempty"`
}

// Asset is the typed data model for the asset entity.
type Asset struct {
	CacheControl *string `json:"CacheControl,omitempty"`
	Policy *string `json:"Policy,omitempty"`
	XAmzAlgorithm *string `json:"XAmzAlgorithm,omitempty"`
	XAmzCredential *string `json:"XAmzCredential,omitempty"`
	XAmzDate *string `json:"XAmzDate,omitempty"`
	XAmzSignature *string `json:"XAmzSignature,omitempty"`
	Acl *string `json:"acl,omitempty"`
	AltText string `json:"altText"`
	Bucket *string `json:"bucket,omitempty"`
	ContentType string `json:"contentType"`
	Contenttype *string `json:"contenttype,omitempty"`
	CreatedOn string `json:"createdOn"`
	DisplayName string `json:"displayName"`
	FileHash string `json:"fileHash"`
	FileName string `json:"fileName"`
	FolderId *string `json:"folderId,omitempty"`
	HostedUrl string `json:"hostedUrl"`
	Id string `json:"id"`
	Key *string `json:"key,omitempty"`
	LastUpdated string `json:"lastUpdated"`
	OriginalFileName string `json:"originalFileName"`
	ParentFolder *string `json:"parentFolder,omitempty"`
	SiteId string `json:"siteId"`
	Size int `json:"size"`
	SuccessActionStatus *string `json:"success_action_status,omitempty"`
	Variants []any `json:"variants"`
}

// AssetLoadMatch is the typed request payload for Asset.LoadTyped.
type AssetLoadMatch struct {
	Id string `json:"id"`
	LocaleId *string `json:"locale_id,omitempty"`
}

// AssetListMatch is the typed request payload for Asset.ListTyped.
type AssetListMatch struct {
	SiteId string `json:"site_id"`
	FolderId *string `json:"folder_id,omitempty"`
	Limit *int `json:"limit,omitempty"`
	LocaleId *string `json:"locale_id,omitempty"`
	Offset *int `json:"offset,omitempty"`
}

// AssetCreateData is the typed request payload for Asset.CreateTyped.
type AssetCreateData struct {
	SiteId string `json:"site_id"`
	CacheControl *string `json:"CacheControl,omitempty"`
	Policy *string `json:"Policy,omitempty"`
	XAmzAlgorithm *string `json:"XAmzAlgorithm,omitempty"`
	XAmzCredential *string `json:"XAmzCredential,omitempty"`
	XAmzDate *string `json:"XAmzDate,omitempty"`
	XAmzSignature *string `json:"XAmzSignature,omitempty"`
	Acl *string `json:"acl,omitempty"`
	AltText string `json:"altText"`
	Bucket *string `json:"bucket,omitempty"`
	ContentType string `json:"contentType"`
	Contenttype *string `json:"contenttype,omitempty"`
	CreatedOn string `json:"createdOn"`
	DisplayName string `json:"displayName"`
	FileHash string `json:"fileHash"`
	FileName string `json:"fileName"`
	FolderId *string `json:"folderId,omitempty"`
	HostedUrl string `json:"hostedUrl"`
	Id string `json:"id"`
	Key *string `json:"key,omitempty"`
	LastUpdated string `json:"lastUpdated"`
	OriginalFileName string `json:"originalFileName"`
	ParentFolder *string `json:"parentFolder,omitempty"`
	SiteId2 string `json:"siteId"`
	Size int `json:"size"`
	SuccessActionStatus *string `json:"success_action_status,omitempty"`
	Variants []any `json:"variants"`
}

// AssetUpdateData is the typed request payload for Asset.UpdateTyped.
type AssetUpdateData struct {
	Id string `json:"id"`
	LocaleId *string `json:"locale_id,omitempty"`
	CacheControl *string `json:"CacheControl,omitempty"`
	Policy *string `json:"Policy,omitempty"`
	XAmzAlgorithm *string `json:"XAmzAlgorithm,omitempty"`
	XAmzCredential *string `json:"XAmzCredential,omitempty"`
	XAmzDate *string `json:"XAmzDate,omitempty"`
	XAmzSignature *string `json:"XAmzSignature,omitempty"`
	Acl *string `json:"acl,omitempty"`
	AltText *string `json:"altText,omitempty"`
	Bucket *string `json:"bucket,omitempty"`
	ContentType *string `json:"contentType,omitempty"`
	Contenttype *string `json:"contenttype,omitempty"`
	CreatedOn *string `json:"createdOn,omitempty"`
	DisplayName *string `json:"displayName,omitempty"`
	FileHash *string `json:"fileHash,omitempty"`
	FileName *string `json:"fileName,omitempty"`
	FolderId *string `json:"folderId,omitempty"`
	HostedUrl *string `json:"hostedUrl,omitempty"`
	Key *string `json:"key,omitempty"`
	LastUpdated *string `json:"lastUpdated,omitempty"`
	OriginalFileName *string `json:"originalFileName,omitempty"`
	ParentFolder *string `json:"parentFolder,omitempty"`
	SiteId *string `json:"siteId,omitempty"`
	Size *int `json:"size,omitempty"`
	SuccessActionStatus *string `json:"success_action_status,omitempty"`
	Variants *[]any `json:"variants,omitempty"`
}

// AssetRemoveMatch is the typed request payload for Asset.RemoveTyped.
type AssetRemoveMatch struct {
	Id string `json:"id"`
}

// AssetFolder is the typed data model for the asset_folder entity.
type AssetFolder struct {
	Assets *[]any `json:"assets,omitempty"`
	CreatedOn *string `json:"createdOn,omitempty"`
	DisplayName *string `json:"displayName,omitempty"`
	Id *string `json:"id,omitempty"`
	LastUpdated *string `json:"lastUpdated,omitempty"`
	ParentFolder *string `json:"parentFolder,omitempty"`
	SiteId *string `json:"siteId,omitempty"`
}

// AssetFolderLoadMatch is the typed request payload for AssetFolder.LoadTyped.
type AssetFolderLoadMatch struct {
	Id string `json:"id"`
}

// AssetFolderListMatch is the typed request payload for AssetFolder.ListTyped.
type AssetFolderListMatch struct {
	SiteId string `json:"site_id"`
}

// AssetFolderCreateData is the typed request payload for AssetFolder.CreateTyped.
type AssetFolderCreateData struct {
	SiteId string `json:"site_id"`
	Assets *[]any `json:"assets,omitempty"`
	CreatedOn *string `json:"createdOn,omitempty"`
	DisplayName *string `json:"displayName,omitempty"`
	Id *string `json:"id,omitempty"`
	LastUpdated *string `json:"lastUpdated,omitempty"`
	ParentFolder *string `json:"parentFolder,omitempty"`
	SiteId2 *string `json:"siteId,omitempty"`
}

// Collection is the typed data model for the collection entity.
type Collection struct {
	AdditionalProperties *any `json:"additionalProperties,omitempty"`
	CreatedOn *string `json:"createdOn,omitempty"`
	DisplayName string `json:"displayName"`
	FieldGroups *[]any `json:"fieldGroups,omitempty"`
	Fields []any `json:"fields"`
	HelpText *string `json:"helpText,omitempty"`
	Id string `json:"id"`
	IsRequired *bool `json:"isRequired,omitempty"`
	LastUpdated *string `json:"lastUpdated,omitempty"`
	SingularName string `json:"singularName"`
	Slug *string `json:"slug,omitempty"`
}

// CollectionLoadMatch is the typed request payload for Collection.LoadTyped.
type CollectionLoadMatch struct {
	Id string `json:"id"`
}

// CollectionListMatch is the typed request payload for Collection.ListTyped.
type CollectionListMatch struct {
	SiteId string `json:"site_id"`
}

// CollectionCreateData is the typed request payload for Collection.CreateTyped.
type CollectionCreateData struct {
	SiteId string `json:"site_id"`
	AdditionalProperties *any `json:"additionalProperties,omitempty"`
	CreatedOn *string `json:"createdOn,omitempty"`
	DisplayName string `json:"displayName"`
	FieldGroups *[]any `json:"fieldGroups,omitempty"`
	Fields []any `json:"fields"`
	HelpText *string `json:"helpText,omitempty"`
	Id string `json:"id"`
	IsRequired *bool `json:"isRequired,omitempty"`
	LastUpdated *string `json:"lastUpdated,omitempty"`
	SingularName string `json:"singularName"`
	Slug *string `json:"slug,omitempty"`
}

// CollectionUpdateData is the typed request payload for Collection.UpdateTyped.
type CollectionUpdateData struct {
	FieldId *string `json:"field_id,omitempty"`
	Id string `json:"id"`
	AdditionalProperties *any `json:"additionalProperties,omitempty"`
	CreatedOn *string `json:"createdOn,omitempty"`
	DisplayName *string `json:"displayName,omitempty"`
	FieldGroups *[]any `json:"fieldGroups,omitempty"`
	Fields *[]any `json:"fields,omitempty"`
	HelpText *string `json:"helpText,omitempty"`
	IsRequired *bool `json:"isRequired,omitempty"`
	LastUpdated *string `json:"lastUpdated,omitempty"`
	SingularName *string `json:"singularName,omitempty"`
	Slug *string `json:"slug,omitempty"`
}

// CollectionRemoveMatch is the typed request payload for Collection.RemoveTyped.
type CollectionRemoveMatch struct {
	FieldId *string `json:"field_id,omitempty"`
	Id string `json:"id"`
}

// Comment is the typed data model for the comment entity.
type Comment struct {
	Author map[string]any `json:"author"`
	Breakpoint string `json:"breakpoint"`
	Content string `json:"content"`
	CreatedOn string `json:"createdOn"`
	Id string `json:"id"`
	IsResolved bool `json:"isResolved"`
	ItemId string `json:"itemId"`
	LastUpdated string `json:"lastUpdated"`
	LocaleId string `json:"localeId"`
	MentionedUsers []any `json:"mentionedUsers"`
	PageId string `json:"pageId"`
	Resolved bool `json:"resolved"`
	SiteId string `json:"siteId"`
	Url string `json:"url"`
}

// CommentLoadMatch is the typed request payload for Comment.LoadTyped.
type CommentLoadMatch struct {
	Id string `json:"id"`
	SiteId string `json:"site_id"`
	Limit *int `json:"limit,omitempty"`
	LocaleId *string `json:"locale_id,omitempty"`
	Offset *int `json:"offset,omitempty"`
	SortBy *string `json:"sort_by,omitempty"`
	SortOrder *string `json:"sort_order,omitempty"`
}

// CommentListMatch is the typed request payload for Comment.ListTyped.
type CommentListMatch struct {
	SiteId string `json:"site_id"`
	Limit *int `json:"limit,omitempty"`
	LocaleId *string `json:"locale_id,omitempty"`
	Offset *int `json:"offset,omitempty"`
	SortBy *string `json:"sort_by,omitempty"`
	SortOrder *string `json:"sort_order,omitempty"`
}

// CommentCreateData is the typed request payload for Comment.CreateTyped.
type CommentCreateData struct {
	Id string `json:"id"`
	SiteId string `json:"site_id"`
	Author map[string]any `json:"author"`
	Breakpoint string `json:"breakpoint"`
	Content string `json:"content"`
	CreatedOn string `json:"createdOn"`
	IsResolved bool `json:"isResolved"`
	ItemId string `json:"itemId"`
	LastUpdated string `json:"lastUpdated"`
	LocaleId string `json:"localeId"`
	MentionedUsers []any `json:"mentionedUsers"`
	PageId string `json:"pageId"`
	Resolved bool `json:"resolved"`
	SiteId2 string `json:"siteId"`
	Url string `json:"url"`
}

// CommentUpdateData is the typed request payload for Comment.UpdateTyped.
type CommentUpdateData struct {
	Id string `json:"id"`
	SiteId string `json:"site_id"`
	Author *map[string]any `json:"author,omitempty"`
	Breakpoint *string `json:"breakpoint,omitempty"`
	Content *string `json:"content,omitempty"`
	CreatedOn *string `json:"createdOn,omitempty"`
	IsResolved *bool `json:"isResolved,omitempty"`
	ItemId *string `json:"itemId,omitempty"`
	LastUpdated *string `json:"lastUpdated,omitempty"`
	LocaleId *string `json:"localeId,omitempty"`
	MentionedUsers *[]any `json:"mentionedUsers,omitempty"`
	PageId *string `json:"pageId,omitempty"`
	Resolved *bool `json:"resolved,omitempty"`
	SiteId2 *string `json:"siteId,omitempty"`
	Url *string `json:"url,omitempty"`
}

// Component is the typed data model for the component entity.
type Component struct {
	Description *string `json:"description,omitempty"`
	Group *string `json:"group,omitempty"`
	Id string `json:"id"`
	Name *string `json:"name,omitempty"`
	Readonly *bool `json:"readonly,omitempty"`
}

// ComponentListMatch is the typed request payload for Component.ListTyped.
type ComponentListMatch struct {
	SiteId string `json:"site_id"`
	BranchId *string `json:"branch_id,omitempty"`
	Limit *int `json:"limit,omitempty"`
	Offset *int `json:"offset,omitempty"`
}

// ComponentCreateData is the typed request payload for Component.CreateTyped.
type ComponentCreateData struct {
	Id string `json:"id"`
	SiteId string `json:"site_id"`
	BranchId *string `json:"branch_id,omitempty"`
	LocaleId *string `json:"locale_id,omitempty"`
	Description *string `json:"description,omitempty"`
	Group *string `json:"group,omitempty"`
	Name *string `json:"name,omitempty"`
	Readonly *bool `json:"readonly,omitempty"`
}

// CustomCode is the typed data model for the custom_code entity.
type CustomCode struct {
	Attributes *map[string]any `json:"attributes,omitempty"`
	CanCopy *bool `json:"canCopy,omitempty"`
	CreatedOn *string `json:"createdOn,omitempty"`
	DisplayName string `json:"displayName"`
	HostedLocation string `json:"hostedLocation"`
	Id string `json:"id"`
	IntegrityHash string `json:"integrityHash"`
	LastUpdated *string `json:"lastUpdated,omitempty"`
	Location string `json:"location"`
	Scripts *[]any `json:"scripts,omitempty"`
	SourceCode string `json:"sourceCode"`
	Version string `json:"version"`
}

// CustomCodeListMatch is the typed request payload for CustomCode.ListTyped.
type CustomCodeListMatch struct {
	PageId string `json:"page_id"`
}

// CustomCodeCreateData is the typed request payload for CustomCode.CreateTyped.
type CustomCodeCreateData struct {
	SiteId string `json:"site_id"`
	Attributes *map[string]any `json:"attributes,omitempty"`
	CanCopy *bool `json:"canCopy,omitempty"`
	CreatedOn *string `json:"createdOn,omitempty"`
	DisplayName string `json:"displayName"`
	HostedLocation string `json:"hostedLocation"`
	Id string `json:"id"`
	IntegrityHash string `json:"integrityHash"`
	LastUpdated *string `json:"lastUpdated,omitempty"`
	Location string `json:"location"`
	Scripts *[]any `json:"scripts,omitempty"`
	SourceCode string `json:"sourceCode"`
	Version string `json:"version"`
}

// CustomCodeUpdateData is the typed request payload for CustomCode.UpdateTyped.
type CustomCodeUpdateData struct {
	SiteId string `json:"site_id"`
	Attributes *map[string]any `json:"attributes,omitempty"`
	CanCopy *bool `json:"canCopy,omitempty"`
	CreatedOn *string `json:"createdOn,omitempty"`
	DisplayName *string `json:"displayName,omitempty"`
	HostedLocation *string `json:"hostedLocation,omitempty"`
	Id *string `json:"id,omitempty"`
	IntegrityHash *string `json:"integrityHash,omitempty"`
	LastUpdated *string `json:"lastUpdated,omitempty"`
	Location *string `json:"location,omitempty"`
	Scripts *[]any `json:"scripts,omitempty"`
	SourceCode *string `json:"sourceCode,omitempty"`
	Version *string `json:"version,omitempty"`
}

// CustomCodeRemoveMatch is the typed request payload for CustomCode.RemoveTyped.
type CustomCodeRemoveMatch struct {
	SiteId string `json:"site_id"`
}

// CustomFont is the typed data model for the custom_font entity.
type CustomFont struct {
	Axes []any `json:"axes"`
	FileHash string `json:"fileHash"`
	FileName string `json:"fileName"`
	FontDisplay string `json:"fontDisplay"`
	FontFamily string `json:"fontFamily"`
	Format string `json:"format"`
	HostedUrl string `json:"hostedUrl"`
	Id string `json:"id"`
	Italic bool `json:"italic"`
	Weight int `json:"weight"`
}

// CustomFontLoadMatch is the typed request payload for CustomFont.LoadTyped.
type CustomFontLoadMatch struct {
	Id string `json:"id"`
	SiteId string `json:"site_id"`
}

// CustomFontListMatch is the typed request payload for CustomFont.ListTyped.
type CustomFontListMatch struct {
	SiteId string `json:"site_id"`
	Limit *int `json:"limit,omitempty"`
	Offset *int `json:"offset,omitempty"`
}

// CustomFontCreateData is the typed request payload for CustomFont.CreateTyped.
type CustomFontCreateData struct {
	SiteId string `json:"site_id"`
	Axes []any `json:"axes"`
	FileHash string `json:"fileHash"`
	FileName string `json:"fileName"`
	FontDisplay string `json:"fontDisplay"`
	FontFamily string `json:"fontFamily"`
	Format string `json:"format"`
	HostedUrl string `json:"hostedUrl"`
	Id string `json:"id"`
	Italic bool `json:"italic"`
	Weight int `json:"weight"`
}

// CustomFontUpdateData is the typed request payload for CustomFont.UpdateTyped.
type CustomFontUpdateData struct {
	Id string `json:"id"`
	SiteId string `json:"site_id"`
	Axes *[]any `json:"axes,omitempty"`
	FileHash *string `json:"fileHash,omitempty"`
	FileName *string `json:"fileName,omitempty"`
	FontDisplay *string `json:"fontDisplay,omitempty"`
	FontFamily *string `json:"fontFamily,omitempty"`
	Format *string `json:"format,omitempty"`
	HostedUrl *string `json:"hostedUrl,omitempty"`
	Italic *bool `json:"italic,omitempty"`
	Weight *int `json:"weight,omitempty"`
}

// CustomFontRemoveMatch is the typed request payload for CustomFont.RemoveTyped.
type CustomFontRemoveMatch struct {
	Id string `json:"id"`
	SiteId string `json:"site_id"`
}

// Form is the typed data model for the form entity.
type Form struct {
	CreatedOn *string `json:"createdOn,omitempty"`
	DateSubmitted *string `json:"dateSubmitted,omitempty"`
	DisplayName *string `json:"displayName,omitempty"`
	Fields *map[string]any `json:"fields,omitempty"`
	FormElementId *string `json:"formElementId,omitempty"`
	FormId *string `json:"formId,omitempty"`
	FormResponse *map[string]any `json:"formResponse,omitempty"`
	FormSubmissionData *map[string]any `json:"formSubmissionData,omitempty"`
	Id *string `json:"id,omitempty"`
	LastUpdated *string `json:"lastUpdated,omitempty"`
	LocaleId *string `json:"localeId,omitempty"`
	PageId *string `json:"pageId,omitempty"`
	PageName *string `json:"pageName,omitempty"`
	ResponseSettings *map[string]any `json:"responseSettings,omitempty"`
	SiteDomainId *string `json:"siteDomainId,omitempty"`
	SiteId *string `json:"siteId,omitempty"`
	WorkspaceId *string `json:"workspaceId,omitempty"`
}

// FormLoadMatch is the typed request payload for Form.LoadTyped.
type FormLoadMatch struct {
	FormSubmissionId string `json:"form_submission_id"`
}

// FormListMatch is the typed request payload for Form.ListTyped.
type FormListMatch struct {
	SiteId string `json:"site_id"`
	ElementId *string `json:"element_id,omitempty"`
	Limit *int `json:"limit,omitempty"`
	Offset *int `json:"offset,omitempty"`
}

// FormUpdateData is the typed request payload for Form.UpdateTyped.
type FormUpdateData struct {
	FormSubmissionId string `json:"form_submission_id"`
	SiteId *string `json:"site_id,omitempty"`
	CreatedOn *string `json:"createdOn,omitempty"`
	DateSubmitted *string `json:"dateSubmitted,omitempty"`
	DisplayName *string `json:"displayName,omitempty"`
	Fields *map[string]any `json:"fields,omitempty"`
	FormElementId *string `json:"formElementId,omitempty"`
	FormId *string `json:"formId,omitempty"`
	FormResponse *map[string]any `json:"formResponse,omitempty"`
	FormSubmissionData *map[string]any `json:"formSubmissionData,omitempty"`
	Id *string `json:"id,omitempty"`
	LastUpdated *string `json:"lastUpdated,omitempty"`
	LocaleId *string `json:"localeId,omitempty"`
	PageId *string `json:"pageId,omitempty"`
	PageName *string `json:"pageName,omitempty"`
	ResponseSettings *map[string]any `json:"responseSettings,omitempty"`
	SiteDomainId *string `json:"siteDomainId,omitempty"`
	SiteId2 *string `json:"siteId,omitempty"`
	WorkspaceId *string `json:"workspaceId,omitempty"`
}

// FormRemoveMatch is the typed request payload for Form.RemoveTyped.
type FormRemoveMatch struct {
	FormSubmissionId string `json:"form_submission_id"`
	SiteId *string `json:"site_id,omitempty"`
}

// Inventory is the typed data model for the inventory entity.
type Inventory struct {
	Id *string `json:"id,omitempty"`
	InventoryType *string `json:"inventoryType,omitempty"`
	Quantity *float64 `json:"quantity,omitempty"`
	UpdateQuantity *float64 `json:"updateQuantity,omitempty"`
}

// InventoryLoadMatch is the typed request payload for Inventory.LoadTyped.
type InventoryLoadMatch struct {
	CollectionId string `json:"collection_id"`
	ItemId string `json:"item_id"`
}

// InventoryUpdateData is the typed request payload for Inventory.UpdateTyped.
type InventoryUpdateData struct {
	CollectionId string `json:"collection_id"`
	ItemId string `json:"item_id"`
	Id *string `json:"id,omitempty"`
	InventoryType *string `json:"inventoryType,omitempty"`
	Quantity *float64 `json:"quantity,omitempty"`
	UpdateQuantity *float64 `json:"updateQuantity,omitempty"`
}

// Item is the typed data model for the item entity.
type Item struct {
	CmsLocaleId *string `json:"cmsLocaleId,omitempty"`
	CreatedOn *string `json:"createdOn,omitempty"`
	FieldData *map[string]any `json:"fieldData,omitempty"`
	Id *string `json:"id,omitempty"`
	IsArchived *bool `json:"isArchived,omitempty"`
	IsDraft *bool `json:"isDraft,omitempty"`
	Items *[]any `json:"items,omitempty"`
	LastPublished *string `json:"lastPublished,omitempty"`
	LastUpdated *string `json:"lastUpdated,omitempty"`
	Name string `json:"name"`
	Slug string `json:"slug"`
}

// ItemLoadMatch is the typed request payload for Item.LoadTyped.
type ItemLoadMatch struct {
	CollectionId string `json:"collection_id"`
	Id string `json:"id"`
	CmsLocaleId *string `json:"cms_locale_id,omitempty"`
	Translatable *string `json:"translatable,omitempty"`
}

// ItemListMatch is the typed request payload for Item.ListTyped.
type ItemListMatch struct {
	CollectionId string `json:"collection_id"`
	CmsLocaleId *string `json:"cms_locale_id,omitempty"`
	CreatedOn *map[string]any `json:"created_on,omitempty"`
	Filter *map[string]any `json:"filter,omitempty"`
	LastPublished *map[string]any `json:"last_published,omitempty"`
	LastUpdated *map[string]any `json:"last_updated,omitempty"`
	Limit *int `json:"limit,omitempty"`
	Name *string `json:"name,omitempty"`
	Offset *int `json:"offset,omitempty"`
	Slug *string `json:"slug,omitempty"`
	Sort *map[string]any `json:"sort,omitempty"`
	SortBy *string `json:"sort_by,omitempty"`
	SortOrder *string `json:"sort_order,omitempty"`
	Translatable *string `json:"translatable,omitempty"`
}

// ItemCreateData is the typed request payload for Item.CreateTyped.
type ItemCreateData struct {
	CollectionId string `json:"collection_id"`
	SkipInvalidFile *bool `json:"skip_invalid_file,omitempty"`
	CmsLocaleId *string `json:"cmsLocaleId,omitempty"`
	CreatedOn *string `json:"createdOn,omitempty"`
	FieldData *map[string]any `json:"fieldData,omitempty"`
	Id *string `json:"id,omitempty"`
	IsArchived *bool `json:"isArchived,omitempty"`
	IsDraft *bool `json:"isDraft,omitempty"`
	Items *[]any `json:"items,omitempty"`
	LastPublished *string `json:"lastPublished,omitempty"`
	LastUpdated *string `json:"lastUpdated,omitempty"`
	Name string `json:"name"`
	Slug string `json:"slug"`
}

// ItemUpdateData is the typed request payload for Item.UpdateTyped.
type ItemUpdateData struct {
	CollectionId string `json:"collection_id"`
	Id *string `json:"id,omitempty"`
	SkipInvalidFile *bool `json:"skip_invalid_file,omitempty"`
	CmsLocaleId *string `json:"cmsLocaleId,omitempty"`
	CreatedOn *string `json:"createdOn,omitempty"`
	FieldData *map[string]any `json:"fieldData,omitempty"`
	IsArchived *bool `json:"isArchived,omitempty"`
	IsDraft *bool `json:"isDraft,omitempty"`
	Items *[]any `json:"items,omitempty"`
	LastPublished *string `json:"lastPublished,omitempty"`
	LastUpdated *string `json:"lastUpdated,omitempty"`
	Name *string `json:"name,omitempty"`
	Slug *string `json:"slug,omitempty"`
}

// ItemRemoveMatch is the typed request payload for Item.RemoveTyped.
type ItemRemoveMatch struct {
	CollectionId string `json:"collection_id"`
	Id *string `json:"id,omitempty"`
	CmsLocaleId *string `json:"cms_locale_id,omitempty"`
}

// Meta is the typed data model for the meta entity.
type Meta struct {
	Application *map[string]any `json:"application,omitempty"`
	Authorization *map[string]any `json:"authorization,omitempty"`
	Email *string `json:"email,omitempty"`
	FirstName *string `json:"firstName,omitempty"`
	Id *string `json:"id,omitempty"`
	LastName *string `json:"lastName,omitempty"`
}

// MetaLoadMatch is the typed request payload for Meta.LoadTyped.
type MetaLoadMatch struct {
	Application *map[string]any `json:"application,omitempty"`
	Authorization *map[string]any `json:"authorization,omitempty"`
	Email *string `json:"email,omitempty"`
	FirstName *string `json:"firstName,omitempty"`
	Id string `json:"id"`
	LastName *string `json:"lastName,omitempty"`
}

// Order is the typed data model for the order entity.
type Order struct {
	AcceptedOn *string `json:"acceptedOn,omitempty"`
	AllAddresses *[]any `json:"allAddresses,omitempty"`
	ApplicationFee *any `json:"applicationFee,omitempty"`
	BillingAddress *any `json:"billingAddress,omitempty"`
	Comment *string `json:"comment,omitempty"`
	CustomData *[]any `json:"customData,omitempty"`
	CustomerInfo *any `json:"customerInfo,omitempty"`
	CustomerPaid *any `json:"customerPaid,omitempty"`
	DisputeLastStatus *string `json:"disputeLastStatus,omitempty"`
	DisputeUpdatedOn *string `json:"disputeUpdatedOn,omitempty"`
	DisputedOn *string `json:"disputedOn,omitempty"`
	DownloadFiles *[]any `json:"downloadFiles,omitempty"`
	FulfilledOn *string `json:"fulfilledOn,omitempty"`
	HasDownloads *bool `json:"hasDownloads,omitempty"`
	Id *string `json:"id,omitempty"`
	IsCustomerDeleted *bool `json:"isCustomerDeleted,omitempty"`
	IsShippingRequired *bool `json:"isShippingRequired,omitempty"`
	Metadata *map[string]any `json:"metadata,omitempty"`
	NetAmount *any `json:"netAmount,omitempty"`
	OrderComment *string `json:"orderComment,omitempty"`
	OrderId *string `json:"orderId,omitempty"`
	PaymentProcessor *string `json:"paymentProcessor,omitempty"`
	PaypalDetails *map[string]any `json:"paypalDetails,omitempty"`
	PurchasedItems *[]any `json:"purchasedItems,omitempty"`
	PurchasedItemsCount *float64 `json:"purchasedItemsCount,omitempty"`
	RefundedOn *string `json:"refundedOn,omitempty"`
	ShippingAddress *any `json:"shippingAddress,omitempty"`
	ShippingProvider *string `json:"shippingProvider,omitempty"`
	ShippingTracking *string `json:"shippingTracking,omitempty"`
	ShippingTrackingURL *string `json:"shippingTrackingURL,omitempty"`
	Status *string `json:"status,omitempty"`
	StripeCard *any `json:"stripeCard,omitempty"`
	StripeDetails *any `json:"stripeDetails,omitempty"`
	Totals *any `json:"totals,omitempty"`
}

// OrderLoadMatch is the typed request payload for Order.LoadTyped.
type OrderLoadMatch struct {
	Id string `json:"id"`
	SiteId string `json:"site_id"`
}

// OrderListMatch is the typed request payload for Order.ListTyped.
type OrderListMatch struct {
	SiteId string `json:"site_id"`
	Limit *int `json:"limit,omitempty"`
	Offset *int `json:"offset,omitempty"`
	Status *string `json:"status,omitempty"`
}

// OrderCreateData is the typed request payload for Order.CreateTyped.
type OrderCreateData struct {
	Id string `json:"id"`
	SiteId string `json:"site_id"`
	AcceptedOn *string `json:"acceptedOn,omitempty"`
	AllAddresses *[]any `json:"allAddresses,omitempty"`
	ApplicationFee *any `json:"applicationFee,omitempty"`
	BillingAddress *any `json:"billingAddress,omitempty"`
	Comment *string `json:"comment,omitempty"`
	CustomData *[]any `json:"customData,omitempty"`
	CustomerInfo *any `json:"customerInfo,omitempty"`
	CustomerPaid *any `json:"customerPaid,omitempty"`
	DisputeLastStatus *string `json:"disputeLastStatus,omitempty"`
	DisputeUpdatedOn *string `json:"disputeUpdatedOn,omitempty"`
	DisputedOn *string `json:"disputedOn,omitempty"`
	DownloadFiles *[]any `json:"downloadFiles,omitempty"`
	FulfilledOn *string `json:"fulfilledOn,omitempty"`
	HasDownloads *bool `json:"hasDownloads,omitempty"`
	IsCustomerDeleted *bool `json:"isCustomerDeleted,omitempty"`
	IsShippingRequired *bool `json:"isShippingRequired,omitempty"`
	Metadata *map[string]any `json:"metadata,omitempty"`
	NetAmount *any `json:"netAmount,omitempty"`
	OrderComment *string `json:"orderComment,omitempty"`
	OrderId *string `json:"orderId,omitempty"`
	PaymentProcessor *string `json:"paymentProcessor,omitempty"`
	PaypalDetails *map[string]any `json:"paypalDetails,omitempty"`
	PurchasedItems *[]any `json:"purchasedItems,omitempty"`
	PurchasedItemsCount *float64 `json:"purchasedItemsCount,omitempty"`
	RefundedOn *string `json:"refundedOn,omitempty"`
	ShippingAddress *any `json:"shippingAddress,omitempty"`
	ShippingProvider *string `json:"shippingProvider,omitempty"`
	ShippingTracking *string `json:"shippingTracking,omitempty"`
	ShippingTrackingURL *string `json:"shippingTrackingURL,omitempty"`
	Status *string `json:"status,omitempty"`
	StripeCard *any `json:"stripeCard,omitempty"`
	StripeDetails *any `json:"stripeDetails,omitempty"`
	Totals *any `json:"totals,omitempty"`
}

// OrderUpdateData is the typed request payload for Order.UpdateTyped.
type OrderUpdateData struct {
	Id string `json:"id"`
	SiteId string `json:"site_id"`
	AcceptedOn *string `json:"acceptedOn,omitempty"`
	AllAddresses *[]any `json:"allAddresses,omitempty"`
	ApplicationFee *any `json:"applicationFee,omitempty"`
	BillingAddress *any `json:"billingAddress,omitempty"`
	Comment *string `json:"comment,omitempty"`
	CustomData *[]any `json:"customData,omitempty"`
	CustomerInfo *any `json:"customerInfo,omitempty"`
	CustomerPaid *any `json:"customerPaid,omitempty"`
	DisputeLastStatus *string `json:"disputeLastStatus,omitempty"`
	DisputeUpdatedOn *string `json:"disputeUpdatedOn,omitempty"`
	DisputedOn *string `json:"disputedOn,omitempty"`
	DownloadFiles *[]any `json:"downloadFiles,omitempty"`
	FulfilledOn *string `json:"fulfilledOn,omitempty"`
	HasDownloads *bool `json:"hasDownloads,omitempty"`
	IsCustomerDeleted *bool `json:"isCustomerDeleted,omitempty"`
	IsShippingRequired *bool `json:"isShippingRequired,omitempty"`
	Metadata *map[string]any `json:"metadata,omitempty"`
	NetAmount *any `json:"netAmount,omitempty"`
	OrderComment *string `json:"orderComment,omitempty"`
	OrderId *string `json:"orderId,omitempty"`
	PaymentProcessor *string `json:"paymentProcessor,omitempty"`
	PaypalDetails *map[string]any `json:"paypalDetails,omitempty"`
	PurchasedItems *[]any `json:"purchasedItems,omitempty"`
	PurchasedItemsCount *float64 `json:"purchasedItemsCount,omitempty"`
	RefundedOn *string `json:"refundedOn,omitempty"`
	ShippingAddress *any `json:"shippingAddress,omitempty"`
	ShippingProvider *string `json:"shippingProvider,omitempty"`
	ShippingTracking *string `json:"shippingTracking,omitempty"`
	ShippingTrackingURL *string `json:"shippingTrackingURL,omitempty"`
	Status *string `json:"status,omitempty"`
	StripeCard *any `json:"stripeCard,omitempty"`
	StripeDetails *any `json:"stripeDetails,omitempty"`
	Totals *any `json:"totals,omitempty"`
}

// Page is the typed data model for the page entity.
type Page struct {
	Archived *bool `json:"archived,omitempty"`
	BranchId *string `json:"branchId,omitempty"`
	CanBranch *bool `json:"canBranch,omitempty"`
	CollectionId *string `json:"collectionId,omitempty"`
	CreatedOn *string `json:"createdOn,omitempty"`
	Draft *bool `json:"draft,omitempty"`
	Id string `json:"id"`
	IsBranch *bool `json:"isBranch,omitempty"`
	LastUpdated *string `json:"lastUpdated,omitempty"`
	LocaleId *string `json:"localeId,omitempty"`
	OpenGraph *map[string]any `json:"openGraph,omitempty"`
	ParentId *string `json:"parentId,omitempty"`
	PublishedPath *string `json:"publishedPath,omitempty"`
	Seo *map[string]any `json:"seo,omitempty"`
	SiteId *string `json:"siteId,omitempty"`
	Slug *string `json:"slug,omitempty"`
	Title *string `json:"title,omitempty"`
}

// PageLoadMatch is the typed request payload for Page.LoadTyped.
type PageLoadMatch struct {
	Id string `json:"id"`
	LocaleId *string `json:"locale_id,omitempty"`
	Translatable *string `json:"translatable,omitempty"`
}

// PageListMatch is the typed request payload for Page.ListTyped.
type PageListMatch struct {
	SiteId string `json:"site_id"`
	Limit *int `json:"limit,omitempty"`
	LocaleId *string `json:"locale_id,omitempty"`
	Offset *int `json:"offset,omitempty"`
}

// PageCreateData is the typed request payload for Page.CreateTyped.
type PageCreateData struct {
	Id string `json:"id"`
	LocaleId string `json:"locale_id"`
	Archived *bool `json:"archived,omitempty"`
	BranchId *string `json:"branchId,omitempty"`
	CanBranch *bool `json:"canBranch,omitempty"`
	CollectionId *string `json:"collectionId,omitempty"`
	CreatedOn *string `json:"createdOn,omitempty"`
	Draft *bool `json:"draft,omitempty"`
	IsBranch *bool `json:"isBranch,omitempty"`
	LastUpdated *string `json:"lastUpdated,omitempty"`
	LocaleId2 *string `json:"localeId,omitempty"`
	OpenGraph *map[string]any `json:"openGraph,omitempty"`
	ParentId *string `json:"parentId,omitempty"`
	PublishedPath *string `json:"publishedPath,omitempty"`
	Seo *map[string]any `json:"seo,omitempty"`
	SiteId *string `json:"siteId,omitempty"`
	Slug *string `json:"slug,omitempty"`
	Title *string `json:"title,omitempty"`
}

// PageUpdateData is the typed request payload for Page.UpdateTyped.
type PageUpdateData struct {
	Id string `json:"id"`
	LocaleId *string `json:"locale_id,omitempty"`
	Archived *bool `json:"archived,omitempty"`
	BranchId *string `json:"branchId,omitempty"`
	CanBranch *bool `json:"canBranch,omitempty"`
	CollectionId *string `json:"collectionId,omitempty"`
	CreatedOn *string `json:"createdOn,omitempty"`
	Draft *bool `json:"draft,omitempty"`
	IsBranch *bool `json:"isBranch,omitempty"`
	LastUpdated *string `json:"lastUpdated,omitempty"`
	LocaleId2 *string `json:"localeId,omitempty"`
	OpenGraph *map[string]any `json:"openGraph,omitempty"`
	ParentId *string `json:"parentId,omitempty"`
	PublishedPath *string `json:"publishedPath,omitempty"`
	Seo *map[string]any `json:"seo,omitempty"`
	SiteId *string `json:"siteId,omitempty"`
	Slug *string `json:"slug,omitempty"`
	Title *string `json:"title,omitempty"`
}

// PageRemoveMatch is the typed request payload for Page.RemoveTyped.
type PageRemoveMatch struct {
	Id string `json:"id"`
}

// Product is the typed data model for the product entity.
type Product struct {
	Category *[]any `json:"category,omitempty"`
	Defaultsku *string `json:"defaultsku,omitempty"`
	Description *string `json:"description,omitempty"`
	Ecproducttype *string `json:"ecproducttype,omitempty"`
	Id *string `json:"id,omitempty"`
	Name *string `json:"name,omitempty"`
	Product *map[string]any `json:"product,omitempty"`
	PublishStatus *string `json:"publishStatus,omitempty"`
	Shippable *bool `json:"shippable,omitempty"`
	Sku map[string]any `json:"sku"`
	Skuproperties *[]any `json:"skuproperties,omitempty"`
	Skus *[]any `json:"skus,omitempty"`
	Slug *string `json:"slug,omitempty"`
	Taxcategory *string `json:"taxcategory,omitempty"`
}

// ProductLoadMatch is the typed request payload for Product.LoadTyped.
type ProductLoadMatch struct {
	Id string `json:"id"`
	SiteId string `json:"site_id"`
}

// ProductListMatch is the typed request payload for Product.ListTyped.
type ProductListMatch struct {
	SiteId string `json:"site_id"`
	Limit *int `json:"limit,omitempty"`
	Offset *int `json:"offset,omitempty"`
}

// ProductCreateData is the typed request payload for Product.CreateTyped.
type ProductCreateData struct {
	SiteId string `json:"site_id"`
	Category *[]any `json:"category,omitempty"`
	Defaultsku *string `json:"defaultsku,omitempty"`
	Description *string `json:"description,omitempty"`
	Ecproducttype *string `json:"ecproducttype,omitempty"`
	Id *string `json:"id,omitempty"`
	Name *string `json:"name,omitempty"`
	Product *map[string]any `json:"product,omitempty"`
	PublishStatus *string `json:"publishStatus,omitempty"`
	Shippable *bool `json:"shippable,omitempty"`
	Sku map[string]any `json:"sku"`
	Skuproperties *[]any `json:"skuproperties,omitempty"`
	Skus *[]any `json:"skus,omitempty"`
	Slug *string `json:"slug,omitempty"`
	Taxcategory *string `json:"taxcategory,omitempty"`
}

// ProductUpdateData is the typed request payload for Product.UpdateTyped.
type ProductUpdateData struct {
	Id string `json:"id"`
	SiteId string `json:"site_id"`
	Category *[]any `json:"category,omitempty"`
	Defaultsku *string `json:"defaultsku,omitempty"`
	Description *string `json:"description,omitempty"`
	Ecproducttype *string `json:"ecproducttype,omitempty"`
	Name *string `json:"name,omitempty"`
	Product *map[string]any `json:"product,omitempty"`
	PublishStatus *string `json:"publishStatus,omitempty"`
	Shippable *bool `json:"shippable,omitempty"`
	Sku *map[string]any `json:"sku,omitempty"`
	Skuproperties *[]any `json:"skuproperties,omitempty"`
	Skus *[]any `json:"skus,omitempty"`
	Slug *string `json:"slug,omitempty"`
	Taxcategory *string `json:"taxcategory,omitempty"`
}

// ProductsSkus is the typed data model for the products__skus entity.
type ProductsSkus struct {
	Compareatprice *map[string]any `json:"compareatprice,omitempty"`
	Ecskubillingmethod *string `json:"ecskubillingmethod,omitempty"`
	Ecskusubscriptionplan *map[string]any `json:"ecskusubscriptionplan,omitempty"`
	Id *string `json:"id,omitempty"`
	Mainimage *string `json:"mainimage,omitempty"`
	Name string `json:"name"`
	Price map[string]any `json:"price"`
	PublishStatus *string `json:"publishStatus,omitempty"`
	Sku *string `json:"sku,omitempty"`
	Skuproperties *[]any `json:"skuproperties,omitempty"`
	Skus []any `json:"skus"`
	Skuvalues *map[string]any `json:"skuvalues,omitempty"`
	Slug string `json:"slug"`
}

// ProductsSkusCreateData is the typed request payload for ProductsSkus.CreateTyped.
type ProductsSkusCreateData struct {
	ProductId string `json:"product_id"`
	SiteId string `json:"site_id"`
	Compareatprice *map[string]any `json:"compareatprice,omitempty"`
	Ecskubillingmethod *string `json:"ecskubillingmethod,omitempty"`
	Ecskusubscriptionplan *map[string]any `json:"ecskusubscriptionplan,omitempty"`
	Id *string `json:"id,omitempty"`
	Mainimage *string `json:"mainimage,omitempty"`
	Name string `json:"name"`
	Price map[string]any `json:"price"`
	PublishStatus *string `json:"publishStatus,omitempty"`
	Sku *string `json:"sku,omitempty"`
	Skuproperties *[]any `json:"skuproperties,omitempty"`
	Skus []any `json:"skus"`
	Skuvalues *map[string]any `json:"skuvalues,omitempty"`
	Slug string `json:"slug"`
}

// ProductsSkusUpdateData is the typed request payload for ProductsSkus.UpdateTyped.
type ProductsSkusUpdateData struct {
	Id string `json:"id"`
	ProductId string `json:"product_id"`
	SiteId string `json:"site_id"`
	Compareatprice *map[string]any `json:"compareatprice,omitempty"`
	Ecskubillingmethod *string `json:"ecskubillingmethod,omitempty"`
	Ecskusubscriptionplan *map[string]any `json:"ecskusubscriptionplan,omitempty"`
	Mainimage *string `json:"mainimage,omitempty"`
	Name *string `json:"name,omitempty"`
	Price *map[string]any `json:"price,omitempty"`
	PublishStatus *string `json:"publishStatus,omitempty"`
	Sku *string `json:"sku,omitempty"`
	Skuproperties *[]any `json:"skuproperties,omitempty"`
	Skus *[]any `json:"skus,omitempty"`
	Skuvalues *map[string]any `json:"skuvalues,omitempty"`
	Slug *string `json:"slug,omitempty"`
}

// Setting is the typed data model for the setting entity.
type Setting struct {
	CreatedOn *string `json:"createdOn,omitempty"`
	DefaultCurrency *string `json:"defaultCurrency,omitempty"`
	SiteId *string `json:"siteId,omitempty"`
}

// SettingLoadMatch is the typed request payload for Setting.LoadTyped.
type SettingLoadMatch struct {
	SiteId string `json:"site_id"`
}

// Site is the typed data model for the site entity.
type Site struct {
	CreatedOn *string `json:"createdOn,omitempty"`
	CustomDomains *[]any `json:"customDomains,omitempty"`
	DataCollectionEnabled *bool `json:"dataCollectionEnabled,omitempty"`
	DataCollectionType *string `json:"dataCollectionType,omitempty"`
	DisplayName *string `json:"displayName,omitempty"`
	FromUrl *string `json:"fromUrl,omitempty"`
	Id string `json:"id"`
	LastPublished *string `json:"lastPublished,omitempty"`
	LastUpdated *string `json:"lastUpdated,omitempty"`
	Locales *map[string]any `json:"locales,omitempty"`
	Name string `json:"name"`
	ParentFolderId *string `json:"parentFolderId,omitempty"`
	PreviewUrl *string `json:"previewUrl,omitempty"`
	ShortName *string `json:"shortName,omitempty"`
	TemplateName *string `json:"templateName,omitempty"`
	TimeZone *string `json:"timeZone,omitempty"`
	ToUrl *string `json:"toUrl,omitempty"`
	WorkspaceId *string `json:"workspaceId,omitempty"`
}

// SiteLoadMatch is the typed request payload for Site.LoadTyped.
type SiteLoadMatch struct {
	Id string `json:"id"`
}

// SiteListMatch is the typed request payload for Site.ListTyped.
type SiteListMatch struct {
	CreatedOn *string `json:"createdOn,omitempty"`
	CustomDomains *[]any `json:"customDomains,omitempty"`
	DataCollectionEnabled *bool `json:"dataCollectionEnabled,omitempty"`
	DataCollectionType *string `json:"dataCollectionType,omitempty"`
	DisplayName *string `json:"displayName,omitempty"`
	FromUrl *string `json:"fromUrl,omitempty"`
	Id *string `json:"id,omitempty"`
	LastPublished *string `json:"lastPublished,omitempty"`
	LastUpdated *string `json:"lastUpdated,omitempty"`
	Locales *map[string]any `json:"locales,omitempty"`
	Name *string `json:"name,omitempty"`
	ParentFolderId *string `json:"parentFolderId,omitempty"`
	PreviewUrl *string `json:"previewUrl,omitempty"`
	ShortName *string `json:"shortName,omitempty"`
	TemplateName *string `json:"templateName,omitempty"`
	TimeZone *string `json:"timeZone,omitempty"`
	ToUrl *string `json:"toUrl,omitempty"`
	WorkspaceId *string `json:"workspaceId,omitempty"`
}

// SiteCreateData is the typed request payload for Site.CreateTyped.
type SiteCreateData struct {
	WorkspaceId string `json:"workspace_id"`
	CreatedOn *string `json:"createdOn,omitempty"`
	CustomDomains *[]any `json:"customDomains,omitempty"`
	DataCollectionEnabled *bool `json:"dataCollectionEnabled,omitempty"`
	DataCollectionType *string `json:"dataCollectionType,omitempty"`
	DisplayName *string `json:"displayName,omitempty"`
	FromUrl *string `json:"fromUrl,omitempty"`
	Id string `json:"id"`
	LastPublished *string `json:"lastPublished,omitempty"`
	LastUpdated *string `json:"lastUpdated,omitempty"`
	Locales *map[string]any `json:"locales,omitempty"`
	Name string `json:"name"`
	ParentFolderId *string `json:"parentFolderId,omitempty"`
	PreviewUrl *string `json:"previewUrl,omitempty"`
	ShortName *string `json:"shortName,omitempty"`
	TemplateName *string `json:"templateName,omitempty"`
	TimeZone *string `json:"timeZone,omitempty"`
	ToUrl *string `json:"toUrl,omitempty"`
	WorkspaceId2 *string `json:"workspaceId,omitempty"`
}

// SiteUpdateData is the typed request payload for Site.UpdateTyped.
type SiteUpdateData struct {
	Id string `json:"id"`
	RedirectId *string `json:"redirect_id,omitempty"`
	CreatedOn *string `json:"createdOn,omitempty"`
	CustomDomains *[]any `json:"customDomains,omitempty"`
	DataCollectionEnabled *bool `json:"dataCollectionEnabled,omitempty"`
	DataCollectionType *string `json:"dataCollectionType,omitempty"`
	DisplayName *string `json:"displayName,omitempty"`
	FromUrl *string `json:"fromUrl,omitempty"`
	LastPublished *string `json:"lastPublished,omitempty"`
	LastUpdated *string `json:"lastUpdated,omitempty"`
	Locales *map[string]any `json:"locales,omitempty"`
	Name *string `json:"name,omitempty"`
	ParentFolderId *string `json:"parentFolderId,omitempty"`
	PreviewUrl *string `json:"previewUrl,omitempty"`
	ShortName *string `json:"shortName,omitempty"`
	TemplateName *string `json:"templateName,omitempty"`
	TimeZone *string `json:"timeZone,omitempty"`
	ToUrl *string `json:"toUrl,omitempty"`
	WorkspaceId *string `json:"workspaceId,omitempty"`
}

// SiteRemoveMatch is the typed request payload for Site.RemoveTyped.
type SiteRemoveMatch struct {
	Id string `json:"id"`
	RedirectId *string `json:"redirect_id,omitempty"`
	TagId *string `json:"tag_id,omitempty"`
}

// SiteActivity is the typed data model for the site_activity entity.
type SiteActivity struct {
	Id *string `json:"id,omitempty"`
}

// SiteActivityListMatch is the typed request payload for SiteActivity.ListTyped.
type SiteActivityListMatch struct {
	Id string `json:"id"`
	Limit *int `json:"limit,omitempty"`
	Offset *int `json:"offset,omitempty"`
}

// Webhook is the typed data model for the webhook entity.
type Webhook struct {
	CreatedOn *string `json:"createdOn,omitempty"`
	Filter *map[string]any `json:"filter,omitempty"`
	Id *string `json:"id,omitempty"`
	LastTriggered *string `json:"lastTriggered,omitempty"`
	Name *string `json:"name,omitempty"`
	SiteId *string `json:"siteId,omitempty"`
	TriggerType *string `json:"triggerType,omitempty"`
	Url *string `json:"url,omitempty"`
	WorkspaceId *string `json:"workspaceId,omitempty"`
}

// WebhookLoadMatch is the typed request payload for Webhook.LoadTyped.
type WebhookLoadMatch struct {
	Id string `json:"id"`
}

// WebhookListMatch is the typed request payload for Webhook.ListTyped.
type WebhookListMatch struct {
	SiteId string `json:"site_id"`
}

// WebhookCreateData is the typed request payload for Webhook.CreateTyped.
type WebhookCreateData struct {
	SiteId string `json:"site_id"`
	CreatedOn *string `json:"createdOn,omitempty"`
	Filter *map[string]any `json:"filter,omitempty"`
	Id *string `json:"id,omitempty"`
	LastTriggered *string `json:"lastTriggered,omitempty"`
	Name *string `json:"name,omitempty"`
	SiteId2 *string `json:"siteId,omitempty"`
	TriggerType *string `json:"triggerType,omitempty"`
	Url *string `json:"url,omitempty"`
	WorkspaceId *string `json:"workspaceId,omitempty"`
}

// WebhookRemoveMatch is the typed request payload for Webhook.RemoveTyped.
type WebhookRemoveMatch struct {
	Id string `json:"id"`
}

// WorkspceAuditLog is the typed data model for the workspce_audit_log entity.
type WorkspceAuditLog struct {
	Actor *map[string]any `json:"actor,omitempty"`
	Timestamp *string `json:"timestamp,omitempty"`
	Workspace *map[string]any `json:"workspace,omitempty"`
}

// WorkspceAuditLogListMatch is the typed request payload for WorkspceAuditLog.ListTyped.
type WorkspceAuditLogListMatch struct {
	WorkspaceIdOrSlug string `json:"workspace_id_or_slug"`
	EventType *string `json:"event_type,omitempty"`
	From *string `json:"from,omitempty"`
	Limit *int `json:"limit,omitempty"`
	Offset *int `json:"offset,omitempty"`
	SortOrder *string `json:"sort_order,omitempty"`
	To *string `json:"to,omitempty"`
}

// asMap turns a typed request/data struct into the map[string]any the
// runtime op pipeline consumes, honouring the json tags above.
func asMap(v any) map[string]any {
	out := map[string]any{}
	b, err := json.Marshal(v)
	if err != nil {
		return out
	}
	_ = json.Unmarshal(b, &out)
	return out
}

// entityData unwraps an entity to its data map.
//
// Operations resolve to the ENTITY, not the raw data (see AGENTS.md), and an
// entity's fields are UNEXPORTED — marshalling one directly yields `{}`, so
// every typed accessor would silently hand back a zero-valued struct. The
// typed boundary therefore takes the data hop first.
func entityData(v any) any {
	if ent, ok := v.(core.Entity); ok {
		return ent.Data()
	}
	return v
}

// typedFrom decodes a runtime value (an entity, or the map[string]any the op
// pipeline produced) into a typed model T via a JSON round-trip. On any error
// it returns the zero value of T; the op's own (value, error) tuple carries
// the real error.
func typedFrom[T any](v any) T {
	var out T
	v = entityData(v)
	if v == nil {
		return out
	}
	b, err := json.Marshal(v)
	if err != nil {
		return out
	}
	_ = json.Unmarshal(b, &out)
	return out
}

// typedSliceFrom decodes a runtime list value into a typed slice []T via a
// JSON round-trip, for list ops. `list` resolves to a slice of ENTITY
// instances, so each element takes the data hop.
func typedSliceFrom[T any](v any) []T {
	var out []T
	if v == nil {
		return out
	}
	if list, ok := v.([]any); ok {
		unwrapped := make([]any, 0, len(list))
		for _, item := range list {
			unwrapped = append(unwrapped, entityData(item))
		}
		v = unwrapped
	}
	b, err := json.Marshal(v)
	if err != nil {
		return out
	}
	_ = json.Unmarshal(b, &out)
	return out
}
