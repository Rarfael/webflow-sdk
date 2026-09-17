package core

var UtilityRegistrar func(u *Utility)

var NewBaseFeatureFunc func() Feature

var NewDebugFeatureFunc func() Feature

var NewIdempotencyFeatureFunc func() Feature

var NewMetricsFeatureFunc func() Feature

var NewPagingFeatureFunc func() Feature

var NewRatelimitFeatureFunc func() Feature

var NewRetryFeatureFunc func() Feature

var NewTestFeatureFunc func() Feature

var NewTimeoutFeatureFunc func() Feature

var NewAnalyzeEntityFunc func(client *WebflowSDK, entopts map[string]any) WebflowEntity

var NewAssetEntityFunc func(client *WebflowSDK, entopts map[string]any) WebflowEntity

var NewAssetFolderEntityFunc func(client *WebflowSDK, entopts map[string]any) WebflowEntity

var NewCollectionEntityFunc func(client *WebflowSDK, entopts map[string]any) WebflowEntity

var NewCommentEntityFunc func(client *WebflowSDK, entopts map[string]any) WebflowEntity

var NewComponentEntityFunc func(client *WebflowSDK, entopts map[string]any) WebflowEntity

var NewCustomCodeEntityFunc func(client *WebflowSDK, entopts map[string]any) WebflowEntity

var NewCustomFontEntityFunc func(client *WebflowSDK, entopts map[string]any) WebflowEntity

var NewFormEntityFunc func(client *WebflowSDK, entopts map[string]any) WebflowEntity

var NewInventoryEntityFunc func(client *WebflowSDK, entopts map[string]any) WebflowEntity

var NewItemEntityFunc func(client *WebflowSDK, entopts map[string]any) WebflowEntity

var NewMetaEntityFunc func(client *WebflowSDK, entopts map[string]any) WebflowEntity

var NewOrderEntityFunc func(client *WebflowSDK, entopts map[string]any) WebflowEntity

var NewPageEntityFunc func(client *WebflowSDK, entopts map[string]any) WebflowEntity

var NewProductEntityFunc func(client *WebflowSDK, entopts map[string]any) WebflowEntity

var NewProductsSkusEntityFunc func(client *WebflowSDK, entopts map[string]any) WebflowEntity

var NewSettingEntityFunc func(client *WebflowSDK, entopts map[string]any) WebflowEntity

var NewSiteEntityFunc func(client *WebflowSDK, entopts map[string]any) WebflowEntity

var NewSiteActivityEntityFunc func(client *WebflowSDK, entopts map[string]any) WebflowEntity

var NewWebhookEntityFunc func(client *WebflowSDK, entopts map[string]any) WebflowEntity

var NewWorkspceAuditLogEntityFunc func(client *WebflowSDK, entopts map[string]any) WebflowEntity

