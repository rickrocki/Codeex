// Metro 87 · createReactNativeDocumentInstanceHandle
module.exports = function(H) {
  // F88
  function make88(env) {
    return H.capture(function module87(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.createReactNativeDocumentInstanceHandle = make3878(void 0);
      exports.getNativeNodeReferenceFromReactNativeDocumentInstanceHandle = make3879(void 0);
      exports.getPublicInstanceFromReactNativeDocumentInstanceHandle = make3880(scope);
      exports.isReactNativeDocumentInstanceHandle = make3881(void 0);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      return void 0;
    }, env);
  }

  // F3878 · createReactNativeDocumentInstanceHandle
  function make3878(env) {
    return H.capture(function createReactNativeDocumentInstanceHandle(arg1) {
      return arg1;
    }, env);
  }

  // F3879 · getNativeNodeReferenceFromReactNativeDocumentInstanceHandle
  function make3879(env) {
    return H.capture(function getNativeNodeReferenceFromReactNativeDocumentInstanceHandle(arg1) {
      return arg1;
    }, env);
  }

  // F3880 · getPublicInstanceFromReactNativeDocumentInstanceHandle
  function make3880(env) {
    return H.capture(function getPublicInstanceFromReactNativeDocumentInstanceHandle(arg1) {
      const value = env[0];
      const get_getPublicInstanceFromRootTag = value.getPublicInstanceFromRootTag;
      const global_Number = H.globalValue("Number");
      const value2 = global_Number(arg1);
      return Reflect.apply(get_getPublicInstanceFromRootTag, value, [value2]);
    }, env);
  }

  // F3881 · isReactNativeDocumentInstanceHandle
  function make3881(env) {
    return H.capture(function isReactNativeDocumentInstanceHandle(arg1) {
      var r0, r1, r2, r3, r4;
      r4 = arg1;
      r2 = typeof r4 === "number";
      if (!(!(typeof r4 === "number"))) {
        r0 = 10;
        r1 = r4 % r0;
        r0 = 1;
        r2 = r1 === r0;
      }
      return r2;
    }, env);
  }

  return make88(void 0);
};
