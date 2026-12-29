// Metro 318 · useMergeRefs
module.exports = function(H) {
  // F319
  function make319(env) {
    return H.capture(function module318(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make5023(scope);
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

  // F5023 · useMergeRefs
  function make5023(env) {
    return H.capture(function useMergeRefs() {
      const scope = H.scope(null);
      const value = H.rest(arguments, 0);
      scope[0] = value;
      const value2 = env[0];
      const get_useCallback = value2.useCallback;
      const value3 = [];
      H.append(value3, value, 0);
      const value4 = make19676(scope);
      return get_useCallback(value4, value3);
    }, env);
  }

  // F19676
  function make19676(env) {
    return H.capture(function fn19676(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[0];
      const get_map = value.map;
      const value2 = make30524(scope);
      const value3 = Reflect.apply(get_map, value, [value2]);
      scope[1] = value3;
      return make30525(scope);
    }, env);
  }

  // F30524
  function make30524(env) {
    return H.capture(function fn30524(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = H.scope(null);
      r3 = arg1;
      r2[0] = r3;
      if (!(typeof r3 === "function")) {
        r0 = null;
        if (!(!(r3 == r0))) {
          r0 = void 0;
          return r0;
        }
        r4 = r1[0];
        r3.current = r4;
        r4 = make35925(r2);
        return r4;
      }
      r1 = r1[0];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      if (!(typeof r1 === "function")) {
        r1 = make35924(r2);
      }
      return r1;
    }, env);
  }

  // F30525
  function make30525(env) {
    return H.capture(function fn30525() {
      const value = env[1];
      const get_forEach = value.forEach;
      const value2 = make35926(void 0);
      return Reflect.apply(get_forEach, value, [value2]);
    }, env);
  }

  // F35924
  function make35924(env) {
    return H.capture(function fn35924() {
      const value = env[0];
      value(null);
      return void 0;
    }, env);
  }

  // F35925
  function make35925(env) {
    return H.capture(function fn35925() {
      const value = env[0];
      value.current = null;
      return void 0;
    }, env);
  }

  // F35926
  function make35926(env) {
    return H.capture(function fn35926(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r3 = arg1;
      r0 = null;
      r1 = r3 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r2 = Reflect.apply(r3, r0, []);
      }
      return r2;
    }, env);
  }

  return make319(void 0);
};
