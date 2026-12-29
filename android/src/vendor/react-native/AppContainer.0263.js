// Metro 263 · AppContainer
module.exports = function(H) {
  // F264
  function make264(env) {
    return H.capture(function module263(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const value = {};
      const fn_getAppContainer = make4662(scope);
      H.accessors(value, "AppContainer", fn_getAppContainer, void 0, true);
      const fn_getAssetSourceResolver = make4663(scope);
      H.accessors(value, "AssetSourceResolver", fn_getAssetSourceResolver, void 0, true);
      const fn_getConditionallyIgnoredEventHandlers = make4664(scope);
      H.accessors(value, "ConditionallyIgnoredEventHandlers", fn_getConditionallyIgnoredEventHandlers, void 0, true);
      const fn_getcustomDirectEventTypes = make4665(scope);
      H.accessors(value, "customDirectEventTypes", fn_getcustomDirectEventTypes, void 0, true);
      const fn_getdispatchCommand = make4666(scope);
      H.accessors(value, "dispatchCommand", fn_getdispatchCommand, void 0, true);
      const fn_getDevLoadingView = make4667(scope);
      H.accessors(value, "DevLoadingView", fn_getDevLoadingView, void 0, true);
      const fn_getgetDevServer = make4668(scope);
      H.accessors(value, "getDevServer", fn_getgetDevServer, void 0, true);
      const fn_getHMRClient = make4669(scope);
      H.accessors(value, "HMRClient", fn_getHMRClient, void 0, true);
      const fn_getNativeExceptionsManager = make4670(scope);
      H.accessors(value, "NativeExceptionsManager", fn_getNativeExceptionsManager, void 0, true);
      const fn_getNativeRedBox = make4671(scope);
      H.accessors(value, "NativeRedBox", fn_getNativeRedBox, void 0, true);
      const fn_getNativeSourceCode = make4672(scope);
      H.accessors(value, "NativeSourceCode", fn_getNativeSourceCode, void 0, true);
      const fn_getPressabilityDebugView = make4673(scope);
      H.accessors(value, "PressabilityDebugView", fn_getPressabilityDebugView, void 0, true);
      const fn_getcolorAttribute = make4674(scope);
      H.accessors(value, "colorAttribute", fn_getcolorAttribute, void 0, true);
      const fn_getinsetsDiffer = make4675(scope);
      H.accessors(value, "insetsDiffer", fn_getinsetsDiffer, void 0, true);
      const fn_getpointsDiffer = make4676(scope);
      H.accessors(value, "pointsDiffer", fn_getpointsDiffer, void 0, true);
      const fn_getprocessColorArray = make4677(scope);
      H.accessors(value, "processColorArray", fn_getprocessColorArray, void 0, true);
      const fn_getRenderer = make4678(scope);
      H.accessors(value, "Renderer", fn_getRenderer, void 0, true);
      moduleRecord.exports = value;
      return void 0;
    }, env);
  }

  // F4662 · get AppContainer
  function make4662(env) {
    return H.capture(function fn4662() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F4663 · get AssetSourceResolver
  function make4663(env) {
    return H.capture(function fn4663() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F4664 · get ConditionallyIgnoredEventHandlers
  function make4664(env) {
    return H.capture(function fn4664() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.ConditionallyIgnoredEventHandlers;
    }, env);
  }

  // F4665 · get customDirectEventTypes
  function make4665(env) {
    return H.capture(function fn4665() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.customDirectEventTypes;
    }, env);
  }

  // F4666 · get dispatchCommand
  function make4666(env) {
    return H.capture(function fn4666() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.dispatchCommand;
    }, env);
  }

  // F4667 · get DevLoadingView
  function make4667(env) {
    return H.capture(function fn4667() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F4668 · get getDevServer
  function make4668(env) {
    return H.capture(function fn4668() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F4669 · get HMRClient
  function make4669(env) {
    return H.capture(function fn4669() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F4670 · get NativeExceptionsManager
  function make4670(env) {
    return H.capture(function fn4670() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[8];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F4671 · get NativeRedBox
  function make4671(env) {
    return H.capture(function fn4671() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[9];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F4672 · get NativeSourceCode
  function make4672(env) {
    return H.capture(function fn4672() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[10];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F4673 · get PressabilityDebugView
  function make4673(env) {
    return H.capture(function fn4673() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[11];
      const value4 = value(value3);
      return value4.PressabilityDebugView;
    }, env);
  }

  // F4674 · get colorAttribute
  function make4674(env) {
    return H.capture(function fn4674() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[12];
      const value4 = value(value3);
      return value4.colorAttribute;
    }, env);
  }

  // F4675 · get insetsDiffer
  function make4675(env) {
    return H.capture(function fn4675() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[13];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F4676 · get pointsDiffer
  function make4676(env) {
    return H.capture(function fn4676() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[14];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F4677 · get processColorArray
  function make4677(env) {
    return H.capture(function fn4677() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[15];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F4678 · get Renderer
  function make4678(env) {
    return H.capture(function fn4678() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      return value(value3);
    }, env);
  }

  return make264(void 0);
};
