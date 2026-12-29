// Metro 1859 · goBack
module.exports = function(H) {
  // F1860
  function make1860(env) {
    return H.capture(function module1859(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.Commands = void 0;
      exports.__INTERNAL_VIEW_CONFIG = void 0;
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[0];
      const imported3 = metroRequire(value4);
      const get_default2 = imported3.default;
      const value5 = dependencies[2];
      const imported4 = metroRequire(value5);
      Reflect.apply(get_default2, imported3, [imported4]);
      const value6 = dependencies[3];
      const imported5 = metroRequire(value6);
      const get_NativeComponentRegistry = imported5.NativeComponentRegistry;
      const value7 = {uiViewClassName: "RNCWebView", directEventTypes: null, validAttributes: null};
      const value8 = {topContentSizeChange: null, topRenderProcessGone: null, topContentProcessDidTerminate: null, topCustomMenuSelection: null, topFileDownload: null, topLoadingError: null, topLoadingSubResourceError: null, topLoadingFinish: null, topLoadingProgress: null, topLoadingStart: null, topHttpError: null, topMessage: null, topOpenWindow: null, topScroll: null, topShouldStartLoadWithRequest: null};
      const value9 = {registrationName: "onContentSizeChange"};
      value8.topContentSizeChange = value9;
      const value10 = {registrationName: "onRenderProcessGone"};
      value8.topRenderProcessGone = value10;
      const value11 = {registrationName: "onContentProcessDidTerminate"};
      value8.topContentProcessDidTerminate = value11;
      const value12 = {registrationName: "onCustomMenuSelection"};
      value8.topCustomMenuSelection = value12;
      const value13 = {registrationName: "onFileDownload"};
      value8.topFileDownload = value13;
      const value14 = {registrationName: "onLoadingError"};
      value8.topLoadingError = value14;
      const value15 = {registrationName: "onLoadingSubResourceError"};
      value8.topLoadingSubResourceError = value15;
      const value16 = {registrationName: "onLoadingFinish"};
      value8.topLoadingFinish = value16;
      const value17 = {registrationName: "onLoadingProgress"};
      value8.topLoadingProgress = value17;
      const value18 = {registrationName: "onLoadingStart"};
      value8.topLoadingStart = value18;
      const value19 = {registrationName: "onHttpError"};
      value8.topHttpError = value19;
      const value20 = {registrationName: "onMessage"};
      value8.topMessage = value20;
      const value21 = {registrationName: "onOpenWindow"};
      value8.topOpenWindow = value21;
      const value22 = {registrationName: "onScroll"};
      value8.topScroll = value22;
      const value23 = {registrationName: "onShouldStartLoadWithRequest"};
      value8.topShouldStartLoadWithRequest = value23;
      value7.directEventTypes = value8;
      const value24 = {allowFileAccess: true, allowsProtectedMedia: true, allowsFullscreenVideo: true, androidLayerType: true, cacheMode: true, domStorageEnabled: true, downloadingMessage: true, forceDarkOn: true, geolocationEnabled: true, lackPermissionToDownloadMessage: true, messagingModuleName: true, minimumFontSize: true, mixedContentMode: true, nestedScrollEnabled: true, overScrollMode: true, saveFormDataDisabled: true, scalesPageToFit: true, setBuiltInZoomControls: true, setDisplayZoomControls: true, setSupportMultipleWindows: true, textZoom: true, thirdPartyCookiesEnabled: true, hasOnScroll: true, allowingReadAccessToURL: true, allowsBackForwardNavigationGestures: true, allowsInlineMediaPlayback: true, allowsPictureInPictureMediaPlayback: true, allowsAirPlayForMediaPlayback: true, allowsLinkPreview: true, automaticallyAdjustContentInsets: true, autoManageStatusBarEnabled: true, bounces: true, contentInset: true, contentInsetAdjustmentBehavior: true, contentMode: true, dataDetectorTypes: true, decelerationRate: true, directionalLockEnabled: true, enableApplePay: true, hideKeyboardAccessoryView: true, keyboardDisplayRequiresUserAction: true, limitsNavigationsToAppBoundDomains: true, mediaCapturePermissionGrantType: true, pagingEnabled: true, pageZoom: true, pullToRefreshEnabled: true, refreshControlLightMode: true, removeIosKeyboardObserver: true, scrollEnabled: true, sharedCookiesEnabled: true, textInteractionEnabled: true, useSharedProcessPool: true, menuItems: true, suppressMenuItems: true, hasOnFileDownload: true, fraudulentWebsiteWarningEnabled: true, allowFileAccessFromFileURLs: true, allowUniversalAccessFromFileURLs: true, applicationNameForUserAgent: true, basicAuthCredential: true, cacheEnabled: true, incognito: true, injectedJavaScript: true, injectedJavaScriptBeforeContentLoaded: true, injectedJavaScriptForMainFrameOnly: true, injectedJavaScriptBeforeContentLoadedForMainFrameOnly: true, javaScriptCanOpenWindowsAutomatically: true, javaScriptEnabled: true, webviewDebuggingEnabled: true, mediaPlaybackRequiresUserAction: true, messagingEnabled: true, hasOnOpenWindowEvent: true, showsHorizontalScrollIndicator: true, showsVerticalScrollIndicator: true, indicatorStyle: true, newSource: true, userAgent: true, injectedJavaScriptObject: true, paymentRequestEnabled: true};
      const value25 = dependencies[4];
      const imported6 = metroRequire(value25);
      const get_ConditionallyIgnoredEventHandlers = imported6.ConditionallyIgnoredEventHandlers;
      const value26 = {onContentSizeChange: true, onRenderProcessGone: true, onContentProcessDidTerminate: true, onCustomMenuSelection: true, onFileDownload: true, onLoadingError: true, onLoadingSubResourceError: true, onLoadingFinish: true, onLoadingProgress: true, onLoadingStart: true, onHttpError: true, onMessage: true, onOpenWindow: true, onScroll: true, onShouldStartLoadWithRequest: true};
      const value27 = Reflect.apply(get_ConditionallyIgnoredEventHandlers, imported6, [value26]);
      H.spread(value24, value27);
      value7.validAttributes = value24;
      exports.__INTERNAL_VIEW_CONFIG = value7;
      scope[2] = value7;
      const get_get = get_NativeComponentRegistry.get;
      const value28 = make12969(scope);
      const value29 = Reflect.apply(get_get, get_NativeComponentRegistry, ["RNCWebView", value28]);
      exports.default = value29;
      const value30 = {goBack: null, goForward: null, reload: null, stopLoading: null, injectJavaScript: null, requestFocus: null, postMessage: null, zoomIn: null, zoomOut: null, loadUrl: null, clearFormData: null, clearCache: null, clearHistory: null};
      value30.goBack = make12970(scope);
      value30.goForward = make12971(scope);
      value30.reload = make12972(scope);
      value30.stopLoading = make12973(scope);
      value30.injectJavaScript = make12974(scope);
      value30.requestFocus = make12975(scope);
      value30.postMessage = make12976(scope);
      value30.zoomIn = make12977(scope);
      value30.zoomOut = make12978(scope);
      value30.loadUrl = make12979(scope);
      value30.clearFormData = make12980(scope);
      value30.clearCache = make12981(scope);
      value30.clearHistory = make12982(scope);
      exports.Commands = value30;
      return void 0;
    }, env);
  }

  // F12969
  function make12969(env) {
    return H.capture(function fn12969() {
      return env[2];
    }, env);
  }

  // F12970 · goBack
  function make12970(env) {
    return H.capture(function goBack(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      Reflect.apply(get_dispatchCommand, value4, [arg1, "goBack", value5]);
      return void 0;
    }, env);
  }

  // F12971 · goForward
  function make12971(env) {
    return H.capture(function goForward(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      Reflect.apply(get_dispatchCommand, value4, [arg1, "goForward", value5]);
      return void 0;
    }, env);
  }

  // F12972 · reload
  function make12972(env) {
    return H.capture(function reload(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      Reflect.apply(get_dispatchCommand, value4, [arg1, "reload", value5]);
      return void 0;
    }, env);
  }

  // F12973 · stopLoading
  function make12973(env) {
    return H.capture(function stopLoading(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      Reflect.apply(get_dispatchCommand, value4, [arg1, "stopLoading", value5]);
      return void 0;
    }, env);
  }

  // F12974 · injectJavaScript
  function make12974(env) {
    return H.capture(function injectJavaScript(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      value5[0] = arg2;
      Reflect.apply(get_dispatchCommand, value4, [arg1, "injectJavaScript", value5]);
      return void 0;
    }, env);
  }

  // F12975 · requestFocus
  function make12975(env) {
    return H.capture(function requestFocus(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      Reflect.apply(get_dispatchCommand, value4, [arg1, "requestFocus", value5]);
      return void 0;
    }, env);
  }

  // F12976 · postMessage
  function make12976(env) {
    return H.capture(function postMessage(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      value5[0] = arg2;
      Reflect.apply(get_dispatchCommand, value4, [arg1, "postMessage", value5]);
      return void 0;
    }, env);
  }

  // F12977 · zoomIn
  function make12977(env) {
    return H.capture(function zoomIn(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      Reflect.apply(get_dispatchCommand, value4, [arg1, "zoomIn", value5]);
      return void 0;
    }, env);
  }

  // F12978 · zoomOut
  function make12978(env) {
    return H.capture(function zoomOut(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      Reflect.apply(get_dispatchCommand, value4, [arg1, "zoomOut", value5]);
      return void 0;
    }, env);
  }

  // F12979 · loadUrl
  function make12979(env) {
    return H.capture(function loadUrl(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      value5[0] = arg2;
      Reflect.apply(get_dispatchCommand, value4, [arg1, "loadUrl", value5]);
      return void 0;
    }, env);
  }

  // F12980 · clearFormData
  function make12980(env) {
    return H.capture(function clearFormData(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      Reflect.apply(get_dispatchCommand, value4, [arg1, "clearFormData", value5]);
      return void 0;
    }, env);
  }

  // F12981 · clearCache
  function make12981(env) {
    return H.capture(function clearCache(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      value5[0] = arg2;
      Reflect.apply(get_dispatchCommand, value4, [arg1, "clearCache", value5]);
      return void 0;
    }, env);
  }

  // F12982 · clearHistory
  function make12982(env) {
    return H.capture(function clearHistory(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      Reflect.apply(get_dispatchCommand, value4, [arg1, "clearHistory", value5]);
      return void 0;
    }, env);
  }

  return make1860(void 0);
};
