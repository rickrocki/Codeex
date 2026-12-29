// Metro 2135 · getDeviceApis
module.exports = function(H) {
  // F2136
  function make2136(env) {
    return H.capture(function module2135(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.getDeviceApis = make15008(scope);
      exports.getDeviceName = make15010(scope);
      exports.setDeviceApis = make15007(scope);
      exports.setDeviceNames = make15009(scope);
      scope[0] = null;
      scope[1] = null;
      return void 0;
    }, env);
  }

  // F15007 · setDeviceApis
  function make15007(env) {
    return H.capture(function setDeviceApis(arg1) {
      env[0] = arg1;
      return void 0;
    }, env);
  }

  // F15008 · getDeviceApis
  function make15008(env) {
    return H.capture(function getDeviceApis() {
      return env[0];
    }, env);
  }

  // F15009 · setDeviceNames
  function make15009(env) {
    return H.capture(function setDeviceNames(arg1) {
      env[1] = arg1;
      return void 0;
    }, env);
  }

  // F15010 · getDeviceName
  function make15010(env) {
    return H.capture(function getDeviceName(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = env;
      r3 = r0[1];
      r0 = r3;
      if (r0) {
        r2 = arg1;
        r1 = r3.get;
        r0 = Reflect.apply(r1, r3, [r2]);
      }
      if (!(r0)) {
        r0 = "";
      }
      return r0;
    }, env);
  }

  return make2136(void 0);
};
