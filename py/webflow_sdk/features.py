# Webflow SDK feature factory

from webflow_sdk.feature.base_feature import WebflowBaseFeature
from webflow_sdk.feature.debug_feature import WebflowDebugFeature
from webflow_sdk.feature.idempotency_feature import WebflowIdempotencyFeature
from webflow_sdk.feature.metrics_feature import WebflowMetricsFeature
from webflow_sdk.feature.paging_feature import WebflowPagingFeature
from webflow_sdk.feature.ratelimit_feature import WebflowRatelimitFeature
from webflow_sdk.feature.retry_feature import WebflowRetryFeature
from webflow_sdk.feature.test_feature import WebflowTestFeature
from webflow_sdk.feature.timeout_feature import WebflowTimeoutFeature


_FEATURES = {
    "base": lambda: WebflowBaseFeature(),
    "debug": lambda: WebflowDebugFeature(),
    "idempotency": lambda: WebflowIdempotencyFeature(),
    "metrics": lambda: WebflowMetricsFeature(),
    "paging": lambda: WebflowPagingFeature(),
    "ratelimit": lambda: WebflowRatelimitFeature(),
    "retry": lambda: WebflowRetryFeature(),
    "test": lambda: WebflowTestFeature(),
    "timeout": lambda: WebflowTimeoutFeature(),
}


def _make_feature(name):
    factory = _FEATURES.get(name)
    if factory is not None:
        return factory()
    return _FEATURES["base"]()


# True when this SDK was generated with the named feature class - the
# constructor's tolerance for extend-carried features reads this (an
# active name with no generated class must not become a BaseFeature
# stray when an extend instance carries it).
def _has_feature(name):
    return name in _FEATURES
