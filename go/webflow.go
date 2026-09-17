package voxgigwebflowsdk

import (
	"github.com/voxgig-sdk/webflow-sdk/go/core"
	"github.com/voxgig-sdk/webflow-sdk/go/entity"
	"github.com/voxgig-sdk/webflow-sdk/go/feature"
	_ "github.com/voxgig-sdk/webflow-sdk/go/utility"
)

// Type aliases preserve external API.
type WebflowSDK = core.WebflowSDK
type Context = core.Context
type Utility = core.Utility
type Feature = core.Feature
type Entity = core.Entity
type WebflowEntity = core.WebflowEntity
type FetcherFunc = core.FetcherFunc
type Spec = core.Spec
type Result = core.Result
type Response = core.Response
type Operation = core.Operation
type Control = core.Control
type WebflowError = core.WebflowError

// BaseFeature from feature package.
type BaseFeature = feature.BaseFeature

func init() {
	core.NewBaseFeatureFunc = func() core.Feature {
		return feature.NewBaseFeature()
	}
	core.NewDebugFeatureFunc = func() core.Feature {
		return feature.NewDebugFeature()
	}
	core.NewIdempotencyFeatureFunc = func() core.Feature {
		return feature.NewIdempotencyFeature()
	}
	core.NewMetricsFeatureFunc = func() core.Feature {
		return feature.NewMetricsFeature()
	}
	core.NewPagingFeatureFunc = func() core.Feature {
		return feature.NewPagingFeature()
	}
	core.NewRatelimitFeatureFunc = func() core.Feature {
		return feature.NewRatelimitFeature()
	}
	core.NewRetryFeatureFunc = func() core.Feature {
		return feature.NewRetryFeature()
	}
	core.NewTestFeatureFunc = func() core.Feature {
		return feature.NewTestFeature()
	}
	core.NewTimeoutFeatureFunc = func() core.Feature {
		return feature.NewTimeoutFeature()
	}
	core.NewAnalyzeEntityFunc = func(client *core.WebflowSDK, entopts map[string]any) core.WebflowEntity {
		return entity.NewAnalyzeEntity(client, entopts)
	}
	core.NewAssetEntityFunc = func(client *core.WebflowSDK, entopts map[string]any) core.WebflowEntity {
		return entity.NewAssetEntity(client, entopts)
	}
	core.NewAssetFolderEntityFunc = func(client *core.WebflowSDK, entopts map[string]any) core.WebflowEntity {
		return entity.NewAssetFolderEntity(client, entopts)
	}
	core.NewCollectionEntityFunc = func(client *core.WebflowSDK, entopts map[string]any) core.WebflowEntity {
		return entity.NewCollectionEntity(client, entopts)
	}
	core.NewCommentEntityFunc = func(client *core.WebflowSDK, entopts map[string]any) core.WebflowEntity {
		return entity.NewCommentEntity(client, entopts)
	}
	core.NewComponentEntityFunc = func(client *core.WebflowSDK, entopts map[string]any) core.WebflowEntity {
		return entity.NewComponentEntity(client, entopts)
	}
	core.NewCustomCodeEntityFunc = func(client *core.WebflowSDK, entopts map[string]any) core.WebflowEntity {
		return entity.NewCustomCodeEntity(client, entopts)
	}
	core.NewCustomFontEntityFunc = func(client *core.WebflowSDK, entopts map[string]any) core.WebflowEntity {
		return entity.NewCustomFontEntity(client, entopts)
	}
	core.NewFormEntityFunc = func(client *core.WebflowSDK, entopts map[string]any) core.WebflowEntity {
		return entity.NewFormEntity(client, entopts)
	}
	core.NewInventoryEntityFunc = func(client *core.WebflowSDK, entopts map[string]any) core.WebflowEntity {
		return entity.NewInventoryEntity(client, entopts)
	}
	core.NewItemEntityFunc = func(client *core.WebflowSDK, entopts map[string]any) core.WebflowEntity {
		return entity.NewItemEntity(client, entopts)
	}
	core.NewMetaEntityFunc = func(client *core.WebflowSDK, entopts map[string]any) core.WebflowEntity {
		return entity.NewMetaEntity(client, entopts)
	}
	core.NewOrderEntityFunc = func(client *core.WebflowSDK, entopts map[string]any) core.WebflowEntity {
		return entity.NewOrderEntity(client, entopts)
	}
	core.NewPageEntityFunc = func(client *core.WebflowSDK, entopts map[string]any) core.WebflowEntity {
		return entity.NewPageEntity(client, entopts)
	}
	core.NewProductEntityFunc = func(client *core.WebflowSDK, entopts map[string]any) core.WebflowEntity {
		return entity.NewProductEntity(client, entopts)
	}
	core.NewProductsSkusEntityFunc = func(client *core.WebflowSDK, entopts map[string]any) core.WebflowEntity {
		return entity.NewProductsSkusEntity(client, entopts)
	}
	core.NewSettingEntityFunc = func(client *core.WebflowSDK, entopts map[string]any) core.WebflowEntity {
		return entity.NewSettingEntity(client, entopts)
	}
	core.NewSiteEntityFunc = func(client *core.WebflowSDK, entopts map[string]any) core.WebflowEntity {
		return entity.NewSiteEntity(client, entopts)
	}
	core.NewSiteActivityEntityFunc = func(client *core.WebflowSDK, entopts map[string]any) core.WebflowEntity {
		return entity.NewSiteActivityEntity(client, entopts)
	}
	core.NewWebhookEntityFunc = func(client *core.WebflowSDK, entopts map[string]any) core.WebflowEntity {
		return entity.NewWebhookEntity(client, entopts)
	}
	core.NewWorkspceAuditLogEntityFunc = func(client *core.WebflowSDK, entopts map[string]any) core.WebflowEntity {
		return entity.NewWorkspceAuditLogEntity(client, entopts)
	}
}

// Constructor re-exports.
var NewWebflowSDK = core.NewWebflowSDK
var TestSDK = core.TestSDK
var NewContext = core.NewContext
var NewSpec = core.NewSpec
var NewResult = core.NewResult
var NewResponse = core.NewResponse
var NewOperation = core.NewOperation
var MakeConfig = core.MakeConfig
var SharedConfig = core.SharedConfig

// No-arg convenience constructors. Go has no default-argument syntax,
// so these aliases let callers write `sdk.New()` / `sdk.Test()`
// instead of `sdk.NewWebflowSDK(nil)` / `sdk.TestSDK(nil, nil)`
// for the common no-options case.
func New() *WebflowSDK  { return NewWebflowSDK(nil) }
func Test() *WebflowSDK { return TestSDK(nil, nil) }
var NewBaseFeature = feature.NewBaseFeature
var NewDebugFeature = feature.NewDebugFeature
var NewIdempotencyFeature = feature.NewIdempotencyFeature
var NewMetricsFeature = feature.NewMetricsFeature
var NewPagingFeature = feature.NewPagingFeature
var NewRatelimitFeature = feature.NewRatelimitFeature
var NewRetryFeature = feature.NewRetryFeature
var NewTestFeature = feature.NewTestFeature
var NewTimeoutFeature = feature.NewTimeoutFeature
