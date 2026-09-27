

import Path from 'node:path'
import * as Fs from 'node:fs'

import { test, describe, afterEach } from 'node:test'
import assert from 'node:assert'
import { createLiveTransport } from '../../live-runner'
import { runLiveEntity } from '../../live-entity'


import { WebflowSDK, BaseFeature, stdutil } from '../../..'

import {
  envOverride,
  liveClientOptions,
  liveDelay,
  loadEnvLocal,
  makeCtrl,
  makeMatch,
  makeReqdata,
  makeStepData,
  makeValid,
  maybeSkipControl,
} from '../../utility'


loadEnvLocal(__dirname + '/../../../.env.local')


describe('SiteEntity', async () => {

  // Per-test live pacing. Delay is read from sdk-test-control.json's
  // `test.live.delayMs`; only sleeps when WEBFLOW_TEST_LIVE=TRUE.
  afterEach(liveDelay('WEBFLOW_TEST_LIVE'))

  test('instance', async () => {
    const testsdk = WebflowSDK.test()
    const ent = testsdk.Site()
    assert(null != ent)
  })


  test('basic', async (t) => {

    const live = 'TRUE' === process.env.WEBFLOW_TEST_LIVE
    for (const op of ['create', 'list', 'update', 'load', 'remove']) {
      if (!live && maybeSkipControl(t, 'entityOp', 'site.' + op, live)) return
    }

    
    const setup = basicSetup()
    if (setup.live) {
      return runLiveEntity(setup, {"active":true,"alias":{"field":{}},"fields":{"createdOn":{"a":true,"fo":"date-time","h":"Created On","n":"createdOn","r":false,"sh":"Date the Site was created","t":"`$STRING`","key$":"createdOn","index$":0},"customDomains":{"a":true,"h":"Custom Domains","n":"customDomains","r":false,"t":"`$ARRAY`","key$":"customDomains","index$":1},"dataCollectionEnabled":{"a":true,"h":"Data Collection Enabled","n":"dataCollectionEnabled","r":false,"sh":"Indicates if data collection is enabled for the site.","t":"`$BOOLEAN`","key$":"dataCollectionEnabled","index$":2},"dataCollectionType":{"a":true,"h":"Data Collection Type","n":"dataCollectionType","r":false,"sh":"The type of data collection enabled for the site.","t":"`$STRING`","key$":"dataCollectionType","index$":3},"displayName":{"a":true,"h":"Display Name","n":"displayName","r":false,"sh":"Name given to Site","t":"`$STRING`","key$":"displayName","index$":4},"fromUrl":{"a":true,"h":"From Url","n":"fromUrl","r":false,"sh":"The source URL path that will be redirected.","t":"`$STRING`","key$":"fromUrl","index$":5},"id":{"a":true,"fo":"objectid","h":"Id","n":"id","op":{"update":{"req":false,"type":"`$STRING`"}},"r":true,"ro":true,"sh":"Unique identifier for the Site","t":"`$STRING`","key$":"id","index$":6},"lastPublished":{"a":true,"fo":"date-time","h":"Last Published","n":"lastPublished","r":false,"sh":"Date the Site was last published","t":"`$STRING`","key$":"lastPublished","index$":7},"lastUpdated":{"a":true,"fo":"date-time","h":"Last Updated","n":"lastUpdated","r":false,"sh":"Date the Site was last updated","t":"`$STRING`","key$":"lastUpdated","index$":8},"locales":{"a":true,"h":"Locales","n":"locales","r":false,"t":"`$OBJECT`","key$":"locales","index$":9},"name":{"a":true,"h":"Name","n":"name","op":{"update":{"req":false,"type":"`$STRING`"}},"r":true,"sh":"The name of the site","t":"`$STRING`","key$":"name","index$":10},"parentFolderId":{"a":true,"fo":"objectid","h":"Parent Folder Id","n":"parentFolderId","r":false,"sh":"The ID of the parent folder the Site exists in","t":"`$STRING`","key$":"parentFolderId","index$":11},"previewUrl":{"a":true,"fo":"uri","h":"Preview Url","n":"previewUrl","r":false,"sh":"URL of a generated image for the given Site","t":"`$STRING`","key$":"previewUrl","index$":12},"shortName":{"a":true,"h":"Short Name","n":"shortName","r":false,"sh":"Slugified version of name","t":"`$STRING`","key$":"shortName","index$":13},"templateName":{"a":true,"h":"Template Name","n":"templateName","r":false,"sh":"The workspace or marketplace template to use","t":"`$STRING`","key$":"templateName","index$":14},"timeZone":{"a":true,"h":"Time Zone","n":"timeZone","r":false,"sh":"Site timezone set under Site Settings","t":"`$STRING`","key$":"timeZone","index$":15},"toUrl":{"a":true,"h":"To Url","n":"toUrl","r":false,"sh":"The target URL path where the user or client will be redirected.","t":"`$STRING`","key$":"toUrl","index$":16},"workspaceId":{"a":true,"fo":"objectid","h":"Workspace Id","n":"workspaceId","r":false,"sh":"Unique identifier for the Workspace","t":"`$STRING`","key$":"workspaceId","index$":17}},"id":{"field":"id","name":"id"},"name":"site","op":{"create":{"input":"data","name":"create","points":[{"a":true,"co":{"id":"POST /sites/{site_id}/publish","source":"openapi3","version":2},"g":{"params":[{"a":true,"ex":"580e63e98c9a982ac9b8b741","k":"param","n":"id","or":"site_id","r":true,"t":"`$STRING`","index$":0}]},"k":"http","m":"POST","o":"/sites/{site_id}/publish","q":{"$action":"publish","exist":["id"]},"r":{"param":{"site_id":"id"}},"s":[{"lit":"sites"},{"var":"id"},{"lit":"publish"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0},{"a":true,"co":{"id":"POST /sites/{site_id}/redirects","source":"openapi3","version":2},"g":{"params":[{"a":true,"ex":"580e63e98c9a982ac9b8b741","k":"param","n":"id","or":"site_id","r":true,"t":"`$STRING`","index$":0}]},"k":"http","m":"POST","o":"/sites/{site_id}/redirects","q":{"$action":"redirect","exist":["id"]},"r":{"param":{"site_id":"id"}},"s":[{"lit":"sites"},{"var":"id"},{"lit":"redirects"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":1},{"a":true,"co":{"id":"POST /workspaces/{workspace_id}/sites","source":"openapi3","version":2},"g":{"params":[{"a":true,"ex":"580e63e98c9a982ac9b8b741","k":"param","n":"workspace_id","or":"workspace_id","r":true,"t":"`$STRING`","index$":0}]},"k":"http","m":"POST","o":"/workspaces/{workspace_id}/sites","q":{"exist":["workspace_id"]},"r":{},"s":[{"lit":"workspaces"},{"var":"workspace_id"},{"lit":"sites"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":2}],"key$":"create"},"list":{"input":"data","name":"list","points":[{"a":true,"co":{"id":"GET /sites/{site_id}/custom_domains","source":"openapi3","version":2},"g":{"params":[{"a":true,"ex":"580e63e98c9a982ac9b8b741","k":"param","n":"id","or":"site_id","r":true,"t":"`$STRING`","index$":0}]},"k":"http","m":"GET","o":"/sites/{site_id}/custom_domains","q":{"$action":"custom_domain","exist":["id"]},"r":{"param":{"site_id":"id"}},"s":[{"lit":"sites"},{"var":"id"},{"lit":"custom_domains"}],"t":{"req":"`reqdata`","res":"`body.customDomains`"},"index$":0},{"a":true,"co":{"id":"GET /sites/{site_id}/integrations/google_tags","source":"openapi3","version":2},"g":{"params":[{"a":true,"ex":"580e63e98c9a982ac9b8b741","k":"param","n":"id","or":"site_id","r":true,"t":"`$STRING`","index$":0}]},"k":"http","m":"GET","o":"/sites/{site_id}/integrations/google_tags","q":{"$action":"integration_google_tag","exist":["id"]},"r":{"param":{"site_id":"id"}},"s":[{"lit":"sites"},{"var":"id"},{"lit":"integrations"},{"lit":"google_tags"}],"t":{"req":"`reqdata`","res":"`body.googleTagIds`"},"index$":1},{"a":true,"co":{"id":"GET /sites/{site_id}/redirects","source":"openapi3","version":2},"g":{"params":[{"a":true,"ex":"580e63e98c9a982ac9b8b741","k":"param","n":"id","or":"site_id","r":true,"t":"`$STRING`","index$":0}]},"k":"http","m":"GET","o":"/sites/{site_id}/redirects","q":{"$action":"redirect","exist":["id"]},"r":{"param":{"site_id":"id"}},"s":[{"lit":"sites"},{"var":"id"},{"lit":"redirects"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":2},{"a":true,"co":{"id":"GET /sites/{site_id}/robots_txt","source":"openapi3","version":2},"g":{"params":[{"a":true,"ex":"580e63e98c9a982ac9b8b741","k":"param","n":"id","or":"site_id","r":true,"t":"`$STRING`","index$":0}]},"k":"http","m":"GET","o":"/sites/{site_id}/robots_txt","q":{"$action":"robots_txt","exist":["id"]},"r":{"param":{"site_id":"id"}},"s":[{"lit":"sites"},{"var":"id"},{"lit":"robots_txt"}],"t":{"req":"`reqdata`","res":"`body.rules`"},"index$":3},{"a":true,"co":{"id":"GET /sites","source":"openapi3","version":2},"g":{},"k":"http","m":"GET","o":"/sites","q":{},"r":{},"s":[{"lit":"sites"}],"t":{"req":"`reqdata`","res":"`body.sites`"},"index$":4}],"key$":"list"},"load":{"input":"data","name":"load","points":[{"a":true,"co":{"id":"GET /sites/{site_id}","source":"openapi3","version":2},"g":{"params":[{"a":true,"ex":"580e63e98c9a982ac9b8b741","k":"param","n":"id","or":"site_id","r":true,"t":"`$STRING`","index$":0}]},"k":"http","m":"GET","o":"/sites/{site_id}","q":{"exist":["id"]},"r":{"param":{"site_id":"id"}},"s":[{"lit":"sites"},{"var":"id"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0},{"a":true,"co":{"id":"GET /sites/{site_id}/plan","source":"openapi3","version":2},"g":{"params":[{"a":true,"ex":"580e63e98c9a982ac9b8b741","k":"param","n":"id","or":"site_id","r":true,"t":"`$STRING`","index$":0}]},"k":"http","m":"GET","o":"/sites/{site_id}/plan","q":{"$action":"plan","exist":["id"]},"r":{"param":{"site_id":"id"}},"s":[{"lit":"sites"},{"var":"id"},{"lit":"plan"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":1}],"key$":"load"},"remove":{"input":"data","name":"remove","points":[{"a":true,"co":{"id":"DELETE /sites/{site_id}/redirects/{redirect_id}","source":"openapi3","version":2},"g":{"params":[{"a":true,"ex":"580e63e98c9a982ac9b8b741","k":"param","n":"id","or":"site_id","r":true,"t":"`$STRING`","index$":0},{"a":true,"ex":"66c4cb9a20cac35ed19500e6","k":"param","n":"redirect_id","or":"redirect_id","r":true,"t":"`$STRING`","index$":1}]},"k":"http","m":"DELETE","o":"/sites/{site_id}/redirects/{redirect_id}","q":{"exist":["id","redirect_id"]},"r":{"param":{"site_id":"id"}},"s":[{"lit":"sites"},{"var":"id"},{"lit":"redirects"},{"var":"redirect_id"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0},{"a":true,"co":{"id":"DELETE /sites/{site_id}/integrations/google_tags/{tag_id}","source":"openapi3","version":2},"g":{"params":[{"a":true,"ex":"580e63e98c9a982ac9b8b741","k":"param","n":"id","or":"site_id","r":true,"t":"`$STRING`","index$":0},{"a":true,"ex":"G-XXXXXXXXXX","k":"param","n":"tag_id","or":"tag_id","r":true,"t":"`$STRING`","index$":1}]},"k":"http","m":"DELETE","o":"/sites/{site_id}/integrations/google_tags/{tag_id}","q":{"exist":["id","tag_id"]},"r":{"param":{"site_id":"id"}},"s":[{"lit":"sites"},{"var":"id"},{"lit":"integrations"},{"lit":"google_tags"},{"var":"tag_id"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":1},{"a":true,"co":{"id":"DELETE /sites/{site_id}","source":"openapi3","version":2},"g":{"params":[{"a":true,"ex":"580e63e98c9a982ac9b8b741","k":"param","n":"id","or":"site_id","r":true,"t":"`$STRING`","index$":0}]},"k":"http","m":"DELETE","o":"/sites/{site_id}","q":{"exist":["id"]},"r":{"param":{"site_id":"id"}},"s":[{"lit":"sites"},{"var":"id"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":2},{"a":true,"co":{"id":"DELETE /sites/{site_id}/integrations/google_tags","source":"openapi3","version":2},"g":{"params":[{"a":true,"ex":"580e63e98c9a982ac9b8b741","k":"param","n":"id","or":"site_id","r":true,"t":"`$STRING`","index$":0}]},"k":"http","m":"DELETE","o":"/sites/{site_id}/integrations/google_tags","q":{"$action":"integration_google_tag","exist":["id"]},"r":{"param":{"site_id":"id"}},"s":[{"lit":"sites"},{"var":"id"},{"lit":"integrations"},{"lit":"google_tags"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":3},{"a":true,"co":{"id":"DELETE /sites/{site_id}/robots_txt","source":"openapi3","version":2},"g":{"params":[{"a":true,"ex":"580e63e98c9a982ac9b8b741","k":"param","n":"id","or":"site_id","r":true,"t":"`$STRING`","index$":0}]},"k":"http","m":"DELETE","o":"/sites/{site_id}/robots_txt","q":{"$action":"robots_txt","exist":["id"]},"r":{"param":{"site_id":"id"}},"s":[{"lit":"sites"},{"var":"id"},{"lit":"robots_txt"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":4},{"a":true,"co":{"id":"DELETE /sites/{site_id}/well_known","source":"openapi3","version":2},"g":{"params":[{"a":true,"ex":"580e63e98c9a982ac9b8b741","k":"param","n":"id","or":"site_id","r":true,"t":"`$STRING`","index$":0}]},"k":"http","m":"DELETE","o":"/sites/{site_id}/well_known","q":{"$action":"well_known","exist":["id"]},"r":{"param":{"site_id":"id"}},"s":[{"lit":"sites"},{"var":"id"},{"lit":"well_known"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":5}],"key$":"remove"},"update":{"input":"data","name":"update","points":[{"a":true,"co":{"id":"PATCH /sites/{site_id}/redirects/{redirect_id}","source":"openapi3","version":2},"g":{"params":[{"a":true,"ex":"580e63e98c9a982ac9b8b741","k":"param","n":"id","or":"site_id","r":true,"t":"`$STRING`","index$":0},{"a":true,"ex":"66c4cb9a20cac35ed19500e6","k":"param","n":"redirect_id","or":"redirect_id","r":true,"t":"`$STRING`","index$":1}]},"k":"http","m":"PATCH","o":"/sites/{site_id}/redirects/{redirect_id}","q":{"exist":["id","redirect_id"]},"r":{"param":{"site_id":"id"}},"s":[{"lit":"sites"},{"var":"id"},{"lit":"redirects"},{"var":"redirect_id"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0},{"a":true,"co":{"id":"PATCH /sites/{site_id}","source":"openapi3","version":2},"g":{"params":[{"a":true,"ex":"580e63e98c9a982ac9b8b741","k":"param","n":"id","or":"site_id","r":true,"t":"`$STRING`","index$":0}]},"k":"http","m":"PATCH","o":"/sites/{site_id}","q":{"exist":["id"]},"r":{"param":{"site_id":"id"}},"s":[{"lit":"sites"},{"var":"id"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":1},{"a":true,"co":{"id":"PATCH /sites/{site_id}/integrations/google_tags","source":"openapi3","version":2},"g":{"params":[{"a":true,"ex":"580e63e98c9a982ac9b8b741","k":"param","n":"id","or":"site_id","r":true,"t":"`$STRING`","index$":0}]},"k":"http","m":"PATCH","o":"/sites/{site_id}/integrations/google_tags","q":{"$action":"integration_google_tag","exist":["id"]},"r":{"param":{"site_id":"id"}},"s":[{"lit":"sites"},{"var":"id"},{"lit":"integrations"},{"lit":"google_tags"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":2},{"a":true,"co":{"id":"PATCH /sites/{site_id}/robots_txt","source":"openapi3","version":2},"g":{"params":[{"a":true,"ex":"580e63e98c9a982ac9b8b741","k":"param","n":"id","or":"site_id","r":true,"t":"`$STRING`","index$":0}]},"k":"http","m":"PATCH","o":"/sites/{site_id}/robots_txt","q":{"$action":"robots_txt","exist":["id"]},"r":{"param":{"site_id":"id"}},"s":[{"lit":"sites"},{"var":"id"},{"lit":"robots_txt"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":3},{"a":true,"co":{"id":"PUT /sites/{site_id}/robots_txt","source":"openapi3","version":2},"g":{"params":[{"a":true,"ex":"580e63e98c9a982ac9b8b741","k":"param","n":"id","or":"site_id","r":true,"t":"`$STRING`","index$":0}]},"k":"http","m":"PUT","o":"/sites/{site_id}/robots_txt","q":{"$action":"robots_txt","exist":["id"]},"r":{"param":{"site_id":"id"}},"s":[{"lit":"sites"},{"var":"id"},{"lit":"robots_txt"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":4},{"a":true,"co":{"id":"PUT /sites/{site_id}/well_known","source":"openapi3","version":2},"g":{"params":[{"a":true,"ex":"580e63e98c9a982ac9b8b741","k":"param","n":"id","or":"site_id","r":true,"t":"`$STRING`","index$":0}]},"k":"http","m":"PUT","o":"/sites/{site_id}/well_known","q":{"$action":"well_known","exist":["id"]},"r":{"param":{"site_id":"id"}},"s":[{"lit":"sites"},{"var":"id"},{"lit":"well_known"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":5}],"key$":"update"}},"relations":{"ancestors":[]},"key$":"site","name__orig":"site","Name":"Site","name_":"site","name-":"site","NAME":"SITE","index$":17}, {"active":true,"entity":"site","key$":"BasicSiteFlow","kind":"basic","name":"BasicSiteFlow","param":{},"step":[{"a":true,"d":{},"i":{"ref":"site_ref01"},"m":{"workspace_id":"workspace01"},"o":"create","s":[],"v":[],"index$":0},{"a":true,"d":{},"i":{},"m":{},"o":"list","s":[],"v":[{"apply":"ItemExists","def":{"ref":"site_ref01"}}],"index$":1},{"a":true,"d":{},"i":{"ref":"site_ref01","srcdatavar":"site_ref01_data","suffix":"_up0","textfield":"createdOn"},"m":{},"o":"update","s":[{"apply":"TextFieldMark","def":{"mark":"Mark01-site_ref01"}}],"v":[],"index$":2},{"a":true,"d":{},"i":{"ref":"site_ref01","srcdatavar":"site_ref01_data","suffix":"_dt0"},"m":{"id":"site01"},"o":"load","s":[],"v":[{"apply":"TextFieldMark","def":{"mark":"Mark01-site_ref01"}}],"index$":3},{"a":true,"d":{},"i":{"ref":"site_ref01","suffix":"_rm0"},"m":{"id":"site01"},"o":"remove","s":[],"v":[],"index$":4},{"a":true,"d":{},"i":{"suffix":"_rt0"},"m":{},"o":"list","s":[],"v":[{"apply":"ItemNotExists","def":{"ref":"site_ref01"}}],"index$":5}]}, 'Site', {"POST /sites/{site_id}/publish":{"protocol":"http","requestBody":{"content":{"application/json":{"schema":{"type":"object","properties":{"customDomains":{"description":"Array of Custom Domain IDs to publish","type":"array","items":{"description":"The ID of the Custom Domain","type":"string","example":"589a331aa51e760df7ccb89d"},"example":["660c6449dd97ebc7346ac629","660c6449dd97ebc7346ac62f"]},"publishToWebflowSubdomain":{"description":"Choice of whether to publish to the default Webflow Subdomain","type":"boolean","default":false,"example":false},"pageId":{"description":"The ID of the page to publish","type":"string","example":"64abc123def4567890abcde1"}}},"examples":{"DomainIDs":{"value":{"customDomains":["660c6449dd97ebc7346ac629","660c6449dd97ebc7346ac62f"],"publishToWebflowSubdomain":false}}}}}},"parameters":[{"name":"site_id","in":"path","description":"Unique identifier for a Site","example":"580e63e98c9a982ac9b8b741","required":true,"schema":{"type":"string","format":"objectid","default":null},"index$":0}]},"POST /sites/{site_id}/redirects":{"protocol":"http","requestBody":{"content":{"application/json":{"schema":{"type":"object","description":"A single redirection rule, specifying a source URL and a destination URL.","properties":{"id":{"type":"string","description":"The ID of the specific redirect rule","example":"66c4cb9a20cac35ed19500e6","readOnly":true},"fromUrl":{"type":"string","description":"The source URL path that will be redirected.","example":"/mostly-harmless"},"toUrl":{"type":"string","description":"The target URL path where the user or client will be redirected.","example":"/earth"}},"example":{"id":"42e1a2b7aa1a13f768a0042a","fromUrl":"/mostly-harmless","toUrl":"/earth"}}}}},"parameters":[{"name":"site_id","in":"path","description":"Unique identifier for a Site","example":"580e63e98c9a982ac9b8b741","required":true,"schema":{"type":"string","format":"objectid","default":null},"index$":0}]},"POST /workspaces/{workspace_id}/sites":{"protocol":"http","requestBody":{"content":{"application/json":{"schema":{"required":["name"],"properties":{"name":{"type":"string","example":"The Hitchhiker's Guide to the Galaxy","description":"The name of the site","key$":"name"},"templateName":{"type":"string","example":"Megadodo Publications - Guide Template","description":"The workspace or marketplace template to use","key$":"templateName"},"parentFolderId":{"type":"string","nullable":true,"example":"a9c420f9347c2139b248e913","description":"MegaDodo Publications - Potential Book Ideas","key$":"parentFolderId"}},"index$":1}}}},"parameters":[{"name":"workspace_id","in":"path","description":"Unique identifier for a Workspace","example":"580e63e98c9a982ac9b8b741","required":true,"schema":{"type":"string","format":"objectid","default":null},"index$":0}]},"GET /sites/{site_id}/custom_domains":{"protocol":"http","parameters":[{"name":"site_id","in":"path","description":"Unique identifier for a Site","example":"580e63e98c9a982ac9b8b741","required":true,"schema":{"type":"string","format":"objectid","default":null},"index$":0}]},"GET /sites/{site_id}/integrations/google_tags":{"protocol":"http","parameters":[{"name":"site_id","in":"path","description":"Unique identifier for a Site","example":"580e63e98c9a982ac9b8b741","required":true,"schema":{"type":"string","format":"objectid","default":null},"index$":0}]},"GET /sites/{site_id}/redirects":{"protocol":"http","parameters":[{"name":"site_id","in":"path","description":"Unique identifier for a Site","example":"580e63e98c9a982ac9b8b741","required":true,"schema":{"type":"string","format":"objectid","default":null},"index$":0}]},"GET /sites/{site_id}/robots_txt":{"protocol":"http","parameters":[{"name":"site_id","in":"path","description":"Unique identifier for a Site","example":"580e63e98c9a982ac9b8b741","required":true,"schema":{"type":"string","format":"objectid","default":null},"index$":0}]},"GET /sites":{"protocol":"http","parameters":[]},"GET /sites/{site_id}":{"protocol":"http","parameters":[{"name":"site_id","in":"path","description":"Unique identifier for a Site","example":"580e63e98c9a982ac9b8b741","required":true,"schema":{"type":"string","format":"objectid","default":null},"index$":0}]},"GET /sites/{site_id}/plan":{"protocol":"http","parameters":[{"name":"site_id","in":"path","description":"Unique identifier for a Site","example":"580e63e98c9a982ac9b8b741","required":true,"schema":{"type":"string","format":"objectid","default":null},"index$":0}]},"DELETE /sites/{site_id}/redirects/{redirect_id}":{"protocol":"http","parameters":[{"name":"site_id","in":"path","description":"Unique identifier for a Site","example":"580e63e98c9a982ac9b8b741","required":true,"schema":{"type":"string","format":"objectid","default":null},"index$":0},{"name":"redirect_id","in":"path","description":"Unique identifier site redirect","example":"66c4cb9a20cac35ed19500e6","required":true,"schema":{"type":"string","format":"objectid","default":null},"index$":1}]},"DELETE /sites/{site_id}/integrations/google_tags/{tag_id}":{"protocol":"http","parameters":[{"name":"site_id","in":"path","description":"Unique identifier for a Site","example":"580e63e98c9a982ac9b8b741","required":true,"schema":{"type":"string","format":"objectid","default":null},"index$":0},{"name":"tag_id","in":"path","description":"The Google Tag ID (e.g. G-XXXXXXXXXX)","example":"G-XXXXXXXXXX","required":true,"schema":{"type":"string","default":null},"index$":1}]},"DELETE /sites/{site_id}":{"protocol":"http","parameters":[{"name":"site_id","in":"path","description":"Unique identifier for a Site","example":"580e63e98c9a982ac9b8b741","required":true,"schema":{"type":"string","format":"objectid","default":null},"index$":0}]},"DELETE /sites/{site_id}/integrations/google_tags":{"protocol":"http","parameters":[{"name":"site_id","in":"path","description":"Unique identifier for a Site","example":"580e63e98c9a982ac9b8b741","required":true,"schema":{"type":"string","format":"objectid","default":null},"index$":0}]},"DELETE /sites/{site_id}/robots_txt":{"protocol":"http","requestBody":{"content":{"application/json":{"schema":{"type":"object","description":"The robots.txt file for a given site","properties":{"rules":{"type":"array","description":"List of rules for user agents.","items":{"type":"object","properties":{"userAgent":{"type":"string","description":"The user agent the rules apply to.","example":"googlebot"},"allows":{"type":"array","description":"List of paths allowed for this user agent.","items":{}},"disallows":{"type":"array","description":"List of paths disallowed for this user agent.","items":{}}},"required":["userAgent"]}},"sitemap":{"type":"string","description":"URL to the sitemap.","example":"https://heartofgold.ship/sitemap.xml"}},"example":{"rules":[{"userAgent":"googlebot","allows":[],"disallows":["/vogon-poetry","/total-perspective-vortex"]}],"sitemap":"https://heartofgold.ship/sitemap.xml"}},"example":{"rules":[{"userAgent":"*","allows":[],"disallows":["/bubbles"]}]}}}},"parameters":[{"name":"site_id","in":"path","description":"Unique identifier for a Site","example":"580e63e98c9a982ac9b8b741","required":true,"schema":{"type":"string","format":"objectid","default":null},"index$":0}]},"DELETE /sites/{site_id}/well_known":{"protocol":"http","requestBody":{"content":{"application/json":{"schema":{"properties":{"fileNames":{"type":"array","description":"A list of file names to delete","items":{"type":"string"},"example":["apple-app-site-association"]}}}}}},"parameters":[{"name":"site_id","in":"path","description":"Unique identifier for a Site","example":"580e63e98c9a982ac9b8b741","required":true,"schema":{"type":"string","format":"objectid","default":null},"index$":0}]},"PATCH /sites/{site_id}/redirects/{redirect_id}":{"protocol":"http","requestBody":{"content":{"application/json":{"schema":{"type":"object","description":"A single redirection rule, specifying a source URL and a destination URL.","properties":{"id":{"type":"string","description":"The ID of the specific redirect rule","example":"66c4cb9a20cac35ed19500e6","readOnly":true,"key$":"id"},"fromUrl":{"type":"string","description":"The source URL path that will be redirected.","example":"/mostly-harmless","key$":"fromUrl"},"toUrl":{"type":"string","description":"The target URL path where the user or client will be redirected.","example":"/earth","key$":"toUrl"}},"example":{"id":"42e1a2b7aa1a13f768a0042a","fromUrl":"/mostly-harmless","toUrl":"/earth"},"index$":1}}}},"parameters":[{"name":"site_id","in":"path","description":"Unique identifier for a Site","example":"580e63e98c9a982ac9b8b741","required":true,"schema":{"type":"string","format":"objectid","default":null},"index$":0},{"name":"redirect_id","in":"path","description":"Unique identifier site redirect","example":"66c4cb9a20cac35ed19500e6","required":true,"schema":{"type":"string","format":"objectid","default":null},"index$":1}]},"PATCH /sites/{site_id}":{"protocol":"http","requestBody":{"content":{"application/json":{"schema":{"properties":{"name":{"type":"string","example":"Super Cool Site","description":"The name of the site","key$":"name"},"parentFolderId":{"type":"string","nullable":true,"example":"a9c420f9347c2139b248e913","description":"The parent folder ID of the site","key$":"parentFolderId"}},"index$":1}}}},"parameters":[{"name":"site_id","in":"path","description":"Unique identifier for a Site","example":"580e63e98c9a982ac9b8b741","required":true,"schema":{"type":"string","format":"objectid","default":null},"index$":0}]},"PATCH /sites/{site_id}/integrations/google_tags":{"protocol":"http","requestBody":{"required":true,"content":{"application/json":{"schema":{"type":"object","description":"A list of Google Tags configured for a site.","required":["googleTagIds"],"properties":{"googleTagIds":{"type":"array","description":"List of Google Tags configured for a site, sorted by order.","items":{"type":"object","description":"A Google Tag associated with a site.","required":["tagId","displayName"],"properties":{"order":{"type":"integer","description":"Display order of the tag. Optional on input; always present on output. Auto-assigned for new tags and renormalized after deletion.","example":1},"displayName":{"type":"string","description":"A human-readable label for the tag.","example":"Main Analytics Tag"},"tagId":{"type":"string","description":"The Google Tag ID. Accepts G-, GT-, AW-, and DC- prefixes. Rejects UA- prefixes.","pattern":"^(?![Uu][Aa]-)[a-zA-Z]{1,3}-[a-zA-Z0-9]{3,}$","example":"G-XXXXXXXXXX"}}}}}},"examples":{"GoogleTagIds":{"value":{"googleTagIds":[{"order":0,"displayName":"Main Analytics Tag","tagId":"G-1234567890"}]}}}}}},"parameters":[{"name":"site_id","in":"path","description":"Unique identifier for a Site","example":"580e63e98c9a982ac9b8b741","required":true,"schema":{"type":"string","format":"objectid","default":null},"index$":0}]},"PATCH /sites/{site_id}/robots_txt":{"protocol":"http","requestBody":{"content":{"application/json":{"schema":{"type":"object","description":"The robots.txt file for a given site","properties":{"rules":{"type":"array","description":"List of rules for user agents.","items":{"type":"object","properties":{"userAgent":{"type":"string","description":"The user agent the rules apply to.","example":"googlebot"},"allows":{"type":"array","description":"List of paths allowed for this user agent.","items":{}},"disallows":{"type":"array","description":"List of paths disallowed for this user agent.","items":{}}},"required":["userAgent"]}},"sitemap":{"type":"string","description":"URL to the sitemap.","example":"https://heartofgold.ship/sitemap.xml"}},"example":{"rules":[{"userAgent":"googlebot","allows":[],"disallows":["/vogon-poetry","/total-perspective-vortex"]}],"sitemap":"https://heartofgold.ship/sitemap.xml"}}}}},"parameters":[{"name":"site_id","in":"path","description":"Unique identifier for a Site","example":"580e63e98c9a982ac9b8b741","required":true,"schema":{"type":"string","format":"objectid","default":null},"index$":0}]},"PUT /sites/{site_id}/robots_txt":{"protocol":"http","requestBody":{"content":{"application/json":{"schema":{"type":"object","description":"The robots.txt file for a given site","properties":{"rules":{"type":"array","description":"List of rules for user agents.","items":{"type":"object","properties":{"userAgent":{"type":"string","description":"The user agent the rules apply to.","example":"googlebot"},"allows":{"type":"array","description":"List of paths allowed for this user agent.","items":{}},"disallows":{"type":"array","description":"List of paths disallowed for this user agent.","items":{}}},"required":["userAgent"]}},"sitemap":{"type":"string","description":"URL to the sitemap.","example":"https://heartofgold.ship/sitemap.xml"}},"example":{"rules":[{"userAgent":"googlebot","allows":[],"disallows":["/vogon-poetry","/total-perspective-vortex"]}],"sitemap":"https://heartofgold.ship/sitemap.xml"}}}}},"parameters":[{"name":"site_id","in":"path","description":"Unique identifier for a Site","example":"580e63e98c9a982ac9b8b741","required":true,"schema":{"type":"string","format":"objectid","default":null},"index$":0}]},"PUT /sites/{site_id}/well_known":{"protocol":"http","requestBody":{"content":{"application/json":{"schema":{"type":"object","required":["fileName","fileData"],"properties":{"fileName":{"type":"string","description":"The name of the file","examples":{"example1":{"summary":"Apple App Site Association","value":"apple-app-site-association.txt"},"example2":{"summary":"Apple Developer Merchant ID Domain Association","value":"apple-developer-merchantid-domain-association.txt"}}},"fileData":{"type":"string","description":"The contents of the file","examples":{"example1":{"summary":"Apple App Site Association File Example","value":"{\n  \"applinks\": {\n    \"apps\": [],\n    \"details\": [\n      {\n        \"appID\": \"ABCDE12345.com.example.app\",\n        \"paths\": [ \"/*\", \"/some/path/*\" ]\n      }\n    ]\n  }\n}\n"},"example2":{"summary":"Apple Developer Merchant ID Domain Association File Example","value":"{\n  \"merchantId\": \"merchant.com.example\",\n  \"merchantName\": \"Example Inc.\",\n  \"domainAssociation\": \"web\"\n}\n"}}},"contentType":{"type":"string","default":"application/json","description":"The content type of the file. Defaults to application/json","enum":["application/json","text/plain"],"example":"application/json"}},"examples":{"appleAppSiteAssociation":{"summary":"Apple App Site Association","value":{"fileName":"apple-app-site-association.txt","fileData":"{\n  \"applinks\": {\n    \"apps\": [],\n    \"details\": [\n  {\n    \"appID\": \"ABCDE12345.com.example.app\",\n    \"paths\": [ \"/*\", \"/some/path/*\" ]\n      }\n    ]\n  }\n}\n","contentType":"application/json"}},"appleDeveloperMerchantIdDomainAssociation":{"summary":"Apple Developer Merchant ID Domain Association","value":{"fileName":"apple-developer-merchantid-domain-association.txt","fileData":"{\n  \"merchantId\": \"merchant.com.example\",\n  \"merchantName\": \"Example Inc.\",\n  \"domainAssociation\": \"web\"\n}\n","contentType":"text/plain"}}}}}}},"parameters":[{"name":"site_id","in":"path","description":"Unique identifier for a Site","example":"580e63e98c9a982ac9b8b741","required":true,"schema":{"type":"string","format":"objectid","default":null},"index$":0}]}})
    }
    const client = setup.client
    const struct = setup.struct

    const isempty = struct.isempty
    const select = struct.select


    // CREATE
    const site_ref01_ent = client.Site()
    let site_ref01_data = setup.data.new.site['site_ref01']
    site_ref01_data['workspace_id'] = setup.idmap['workspace01']

    site_ref01_data = (await site_ref01_ent.create(site_ref01_data)).data()
    assert(null != site_ref01_data.id)


    // LIST
    const site_ref01_match: any = {}

    const site_ref01_list = (await site_ref01_ent.list(site_ref01_match)).map((e: any) => e.data())

    assert(!isempty(select(site_ref01_list, { id: site_ref01_data.id })))


    // UPDATE
    const site_ref01_data_up0: any = {}
    site_ref01_data_up0.id = site_ref01_data.id

    const site_ref01_markdef_up0 = { name: 'createdOn', value: 'Mark01-site_ref01_' + setup.now }
    ;(site_ref01_data_up0 as any)[site_ref01_markdef_up0.name] = site_ref01_markdef_up0.value

    const site_ref01_resdata_up0 = (await site_ref01_ent.update(site_ref01_data_up0)).data()
    assert(site_ref01_resdata_up0.id === site_ref01_data_up0.id)

    assert((site_ref01_resdata_up0 as any)[site_ref01_markdef_up0.name] === site_ref01_markdef_up0.value)


    // LOAD
    const site_ref01_match_dt0: any = {}
    site_ref01_match_dt0.id = site_ref01_data.id
    const site_ref01_data_dt0 = (await site_ref01_ent.load(site_ref01_match_dt0)).data()
    assert(site_ref01_data_dt0.id === site_ref01_data.id)


    // REMOVE
    const site_ref01_match_rm0: any = { id: site_ref01_data.id }
    await site_ref01_ent.remove(site_ref01_match_rm0)
  

    // LIST
    const site_ref01_match_rt0: any = {}

    const site_ref01_list_rt0 = (await site_ref01_ent.list(site_ref01_match_rt0)).map((e: any) => e.data())

    assert(isempty(select(site_ref01_list_rt0, { id: site_ref01_data.id })))


  })
})



function basicSetup(extra?: any) {
  // TODO: fix test def options
  const options: any = {} // null

  // TODO: needs test utility to resolve path
  const entityDataFile =
    Path.resolve(__dirname, 
      '../../../../.sdk/test/entity/site/SiteTestData.json')

  // TODO: file ready util needed?
  const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8')

  // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
  const entityData = JSON.parse(entityDataSource)

  options.entity = entityData.existing

  let client = WebflowSDK.test(options, extra)
  const struct = client.utility().struct
  const merge = struct.merge
  const transform = struct.transform

  let idmap = transform(
    ['site01','site02','site03','workspace01'],
    {
      '`$PACK`': ['', {
        '`$KEY`': '`$COPY`',
        '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
      }]
    })

  const env = envOverride({
    'WEBFLOW_TEST_SITE_ENTID': idmap,
    'WEBFLOW_TEST_LIVE': 'FALSE',
    'WEBFLOW_TEST_EXPLAIN': 'FALSE',
    'WEBFLOW_APIKEY': '',
  })

  idmap = env['WEBFLOW_TEST_SITE_ENTID']

  const live = 'TRUE' === env.WEBFLOW_TEST_LIVE

  const transport = createLiveTransport()
  if (live) {
    const rawIds = process.env['WEBFLOW_TEST_SITE_ENTID']
    idmap = rawIds && rawIds.trim() ? JSON.parse(rawIds) : {}
    if (!idmap || Array.isArray(idmap) || typeof idmap !== 'object') {
      throw new Error('Live ENTID must be a JSON object')
    }
    client = new WebflowSDK(merge([
      // FIRST, so the generated fields below win: sdk-test-control.json's
      // test.client.options adds to the live client, it does not redirect it.
      liveClientOptions(),
      {
        apikey: env.WEBFLOW_APIKEY,
      },
      // 'extra || {}', not a bare 'extra': struct.merge returns UNDEFINED when the
      // last entry is undefined, and basicSetup is normally called with no
      // argument at all - so a bare 'extra' silently discarded the apikey
      // and server values above and handed the SDK undefined. Harmless
      // while there was nothing in that object; not harmless now.
      extra || {},
      { system: { fetch: transport.fetch } }
    ]))
  }

  const setup = {
    idmap,
    env,
    options,
    client,
    struct,
    data: entityData,
    explain: 'TRUE' === env.WEBFLOW_TEST_EXPLAIN,
    live,
    transport,
    now: Date.now(),
  }

  return setup
}
  
