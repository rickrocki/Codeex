// Metro 223 · BatchedBridge
module.exports = function(H) {
  // F224
  function make224(env) {
    return H.capture(function module223(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const value = {};
      const fn_getBatchedBridge = make4544(scope);
      H.accessors(value, "BatchedBridge", fn_getBatchedBridge, void 0, true);
      const fn_getReactNativeFeatureFlags = make4545(scope);
      H.accessors(value, "ReactNativeFeatureFlags", fn_getReactNativeFeatureFlags, void 0, true);
      const fn_getReactNativeViewConfigRegistry = make4546(scope);
      H.accessors(value, "ReactNativeViewConfigRegistry", fn_getReactNativeViewConfigRegistry, void 0, true);
      const fn_getfabricUIManager = make4547(scope);
      H.accessors(value, "fabricUIManager", fn_getfabricUIManager, void 0, true);
      const fn_getdeepFreezeAndThrowOnMutationInDev = make4548(scope);
      H.accessors(value, "deepFreezeAndThrowOnMutationInDev", fn_getdeepFreezeAndThrowOnMutationInDev, void 0, true);
      const fn_getReactFiberErrorDialog = make4549(scope);
      H.accessors(value, "ReactFiberErrorDialog", fn_getReactFiberErrorDialog, void 0, true);
      const fn_getRawEventEmitter = make4550(scope);
      H.accessors(value, "RawEventEmitter", fn_getRawEventEmitter, void 0, true);
      const fn_getcreateAttributePayload = make4551(scope);
      H.accessors(value, "createAttributePayload", fn_getcreateAttributePayload, void 0, true);
      const fn_getdiffAttributePayloads = make4552(scope);
      H.accessors(value, "diffAttributePayloads", fn_getdiffAttributePayloads, void 0, true);
      const fn_getcreatePublicRootInstance = make4553(scope);
      H.accessors(value, "createPublicRootInstance", fn_getcreatePublicRootInstance, void 0, true);
      const fn_getcreatePublicInstance = make4554(scope);
      H.accessors(value, "createPublicInstance", fn_getcreatePublicInstance, void 0, true);
      const fn_getcreatePublicTextInstance = make4555(scope);
      H.accessors(value, "createPublicTextInstance", fn_getcreatePublicTextInstance, void 0, true);
      const fn_getgetNativeTagFromPublicInstance = make4556(scope);
      H.accessors(value, "getNativeTagFromPublicInstance", fn_getgetNativeTagFromPublicInstance, void 0, true);
      const fn_getgetNodeFromPublicInstance = make4557(scope);
      H.accessors(value, "getNodeFromPublicInstance", fn_getgetNodeFromPublicInstance, void 0, true);
      const fn_getgetInternalInstanceHandleFromPublicInsta = make4558(scope);
      H.accessors(value, "getInternalInstanceHandleFromPublicInstance", fn_getgetInternalInstanceHandleFromPublicInsta, void 0, true);
      const fn_getdispatchNativeEvent = make4559(scope);
      H.accessors(value, "dispatchNativeEvent", fn_getdispatchNativeEvent, void 0, true);
      moduleRecord.exports = value;
      return void 0;
    }, env);
  }

  // F4544 · get BatchedBridge
  function make4544(env) {
    return H.capture(function fn4544() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F4545 · get ReactNativeFeatureFlags
  function make4545(env) {
    return H.capture(function fn4545() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      return value(value3);
    }, env);
  }

  // F4546 · get ReactNativeViewConfigRegistry
  function make4546(env) {
    return H.capture(function fn4546() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      return value(value3);
    }, env);
  }

  // F4547 · get fabricUIManager
  function make4547(env) {
    return H.capture(function fn4547() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_getFabricUIManager = value4.getFabricUIManager;
      return Reflect.apply(get_getFabricUIManager, value4, []);
    }, env);
  }

  // F4548 · get deepFreezeAndThrowOnMutationInDev
  function make4548(env) {
    return H.capture(function fn4548() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F4549 · get ReactFiberErrorDialog
  function make4549(env) {
    return H.capture(function fn4549() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F4550 · get RawEventEmitter
  function make4550(env) {
    return H.capture(function fn4550() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F4551 · get createAttributePayload
  function make4551(env) {
    return H.capture(function fn4551() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      return value4.create;
    }, env);
  }

  // F4552 · get diffAttributePayloads
  function make4552(env) {
    return H.capture(function fn4552() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      return value4.diff;
    }, env);
  }

  // F4553 · get createPublicRootInstance
  function make4553(env) {
    return H.capture(function fn4553() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[8];
      const value4 = value(value3);
      return value4.createPublicRootInstance;
    }, env);
  }

  // F4554 · get createPublicInstance
  function make4554(env) {
    return H.capture(function fn4554() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[8];
      const value4 = value(value3);
      return value4.createPublicInstance;
    }, env);
  }

  // F4555 · get createPublicTextInstance
  function make4555(env) {
    return H.capture(function fn4555() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[8];
      const value4 = value(value3);
      return value4.createPublicTextInstance;
    }, env);
  }

  // F4556 · get getNativeTagFromPublicInstance
  function make4556(env) {
    return H.capture(function fn4556() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[8];
      const value4 = value(value3);
      return value4.getNativeTagFromPublicInstance;
    }, env);
  }

  // F4557 · get getNodeFromPublicInstance
  function make4557(env) {
    return H.capture(function fn4557() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[8];
      const value4 = value(value3);
      return value4.getNodeFromPublicInstance;
    }, env);
  }

  // F4558 · get getInternalInstanceHandleFromPublicInstance
  function make4558(env) {
    return H.capture(function fn4558() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[8];
      const value4 = value(value3);
      return value4.getInternalInstanceHandleFromPublicInstance;
    }, env);
  }

  // F4559 · get dispatchNativeEvent
  function make4559(env) {
    return H.capture(function fn4559() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[9];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  return make224(void 0);
};
