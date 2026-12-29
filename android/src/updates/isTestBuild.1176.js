// Metro 1176 · isTestBuild
module.exports = function(H) {
  // F1177
  function make1177(env) {
    return H.capture(function module1176(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.isTestBuild = make8963(scope);
      exports.refreshStorefrontCountry = make8964(scope);
      exports.storefrontCountry = make8961(scope);
      exports.storefrontLookupCountry = make8962(scope);
      const value2 = dependencies[0];
      metroRequire(value2);
      return void 0;
    }, env);
  }

  // F8961 · storefrontCountry
  function make8961(env) {
    return H.capture(function storefrontCountry() {
      var r0, r1, r2;
      r2 = env;
      r1 = r2[0];
      r0 = void 0;
      if (!(!(r1 === r0))) {
        r0 = null;
        r2[0] = r0;
        return r0;
      }
      return r1;
    }, env);
  }

  // F8962 · storefrontLookupCountry
  function make8962(env) {
    return H.capture(function storefrontLookupCountry() {
      var r0, r1, r2;
      r2 = env;
      r1 = r2[2];
      r0 = void 0;
      if (!(!(r1 === r0))) {
        r0 = null;
        r2[2] = r0;
        return r0;
      }
      return r1;
    }, env);
  }

  // F8963 · isTestBuild
  function make8963(env) {
    return H.capture(function isTestBuild() {
      var r0, r1, r2;
      r2 = env;
      r1 = r2[1];
      r0 = void 0;
      if (!(!(r1 === r0))) {
        r0 = false;
        r2[1] = r0;
        return r0;
      }
      return r1;
    }, env);
  }

  // F8964 · refreshStorefrontCountry
  function make8964(env) {
    return H.capture(function refreshStorefrontCountry() {
      var r0, r1, r2;
      r2 = env;
      r0 = void 0;
      r2[2] = r0;
      r0 = r2[0];
      if (!(typeof r0 === "string")) {
        r1 = null;
        r2[0] = r1;
        return r1;
      }
      return r0;
    }, env);
  }

  return make1177(void 0);
};
