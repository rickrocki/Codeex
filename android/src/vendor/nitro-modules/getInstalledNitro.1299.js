// Metro 1299 · getInstalledNitro
module.exports = function(H) {
  // F1300
  function make1300(env) {
    return H.capture(function module1299(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = exports;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.NitroModules = void 0;
      exports.getInstalledNitro = make9952(void 0);
      exports.getNitroModules = make9953(scope);
      exports.isRuntimeAlive = make9954(void 0);
      const value2 = dependencies[0];
      metroRequire(value2);
      return void 0;
    }, env);
  }

  // F9952 · getInstalledNitro
  function make9952(env) {
    return H.capture(function getInstalledNitro() {
      const global_globalThis = H.globalValue("globalThis");
      return global_globalThis.NitroModulesProxy;
    }, env);
  }

  // F9953 · getNitroModules
  function make9953(env) {
    return H.capture(function getNitroModules() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = globalThis;
      r2 = H.globalValue("globalThis");
      r2 = r2.NitroModulesProxy;
      r0 = null;
      if (!(r2 == r0)) {
        r3 = env;
        r3 = r3[0];
        r3.NitroModules = r2;
        return r2;
      }
      r3 = H.globalValue("Error");
      r2 = void 0;
      r4 = "Nitro is not installed in this JavaScript runtime. Initialize the host integration before using NitroModules.";
      r5 = r2;
      r1 = Reflect.construct(r3, [r4]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F9954 · isRuntimeAlive
  function make9954(env) {
    return H.capture(function isRuntimeAlive() {
      var r0, r1, r2, r3;
      r2 = globalThis;
      r3 = H.globalValue("globalThis");
      r3 = r3.__nitroJsiCache;
      r2 = H.globalValue("globalThis");
      r2 = r2.__nitroDispatcher;
      r1 = null;
      r0 = r3 != r1;
      if (r0) {
        r0 = r2 != r1;
      }
      return r0;
    }, env);
  }

  return make1300(void 0);
};
