// Metro 384 · getConstants
module.exports = function(H) {
  // F385
  function make385(env) {
    return H.capture(function module384(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      const get_getEnforcing = value4.getEnforcing;
      const value5 = Reflect.apply(get_getEnforcing, value4, ["StatusBarManager"]);
      scope[0] = value5;
      scope[1] = null;
      const value6 = {getConstants: null, setStyle: null, setHidden: null};
      value6.getConstants = make5339(scope);
      value6.setStyle = make5340(scope);
      value6.setHidden = make5341(scope);
      exports.default = value6;
      return void 0;
    }, env);
  }

  // F5339 · getConstants
  function make5339(env) {
    return H.capture(function getConstants() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[1];
      r0 = null;
      if (!(!(r2 == r0))) {
        r3 = r1[0];
        r2 = r3.getConstants;
        r2 = Reflect.apply(r2, r3, []);
        r1[1] = r2;
      }
      r1 = r1[1];
      return r1;
    }, env);
  }

  // F5340 · setStyle
  function make5340(env) {
    return H.capture(function setStyle(arg1) {
      const value = env[0];
      const get_setStyle = value.setStyle;
      Reflect.apply(get_setStyle, value, [arg1]);
      return void 0;
    }, env);
  }

  // F5341 · setHidden
  function make5341(env) {
    return H.capture(function setHidden(arg1) {
      const value = env[0];
      const get_setHidden = value.setHidden;
      Reflect.apply(get_setHidden, value, [arg1]);
      return void 0;
    }, env);
  }

  return make385(void 0);
};
