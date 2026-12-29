// Metro 88 · ReactNativeDocumentElementInstanceHandleImpl
module.exports = function(H) {
  // F89
  function make89(env) {
    return H.capture(function module88(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.createReactNativeDocumentElementInstanceHandle = make3882(scope);
      exports.getNativeElementReferenceFromReactNativeDocumentElementInstanceHandle = make3883(void 0);
      exports.getPublicInstanceFromReactNativeDocumentElementInstanceHandle = make3885(void 0);
      exports.isReactNativeDocumentElementInstanceHandle = make3887(scope);
      exports.setNativeElementReferenceForReactNativeDocumentElementInstanceHandle = make3884(void 0);
      exports.setPublicInstanceForReactNativeDocumentElementInstanceHandle = make3886(void 0);
      scope[0] = make3888(void 0);
      return void 0;
    }, env);
  }

  // F3882 · createReactNativeDocumentElementInstanceHandle
  function make3882(env) {
    return H.capture(function createReactNativeDocumentElementInstanceHandle() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r0 = env;
      r0 = r0[0];
      r1 = void 0;
      if (!(typeof r0 === "function")) {
        r2 = "Trying to call a non-function";
        r1 = H.invalid(r2);
      }
      r0 = r0.prototype;
      r0 = H.objectOf(r0);
      return r0;
    }, env);
  }

  // F3883 · getNativeElementReferenceFromReactNativeDocumentElementInstanceHandle
  function make3883(env) {
    return H.capture(function getNativeElementReferenceFromReactNativeDocumentElementInstanceHandle(arg1) {
      return arg1.nativeElementReference;
    }, env);
  }

  // F3884 · setNativeElementReferenceForReactNativeDocumentElementInstanceHandle
  function make3884(env) {
    return H.capture(function setNativeElementReferenceForReactNativeDocumentElementInstanceHandle(arg1, arg2) {
      arg1.nativeElementReference = arg2;
      return void 0;
    }, env);
  }

  // F3885 · getPublicInstanceFromReactNativeDocumentElementInstanceHandle
  function make3885(env) {
    return H.capture(function getPublicInstanceFromReactNativeDocumentElementInstanceHandle(arg1) {
      return arg1.publicInstance;
    }, env);
  }

  // F3886 · setPublicInstanceForReactNativeDocumentElementInstanceHandle
  function make3886(env) {
    return H.capture(function setPublicInstanceForReactNativeDocumentElementInstanceHandle(arg1, arg2) {
      arg1.publicInstance = arg2;
      return void 0;
    }, env);
  }

  // F3887 · isReactNativeDocumentElementInstanceHandle
  function make3887(env) {
    return H.capture(function isReactNativeDocumentElementInstanceHandle(arg1) {
      const value = env[0];
      return arg1 instanceof value;
    }, env);
  }

  // F3888 · ReactNativeDocumentElementInstanceHandleImpl
  function make3888(env) {
    return H.capture(function ReactNativeDocumentElementInstanceHandleImpl() {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      return H.objectOf(get_prototype);
    }, env);
  }

  return make89(void 0);
};
