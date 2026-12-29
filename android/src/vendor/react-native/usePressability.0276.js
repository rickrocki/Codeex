// Metro 276 · usePressability
module.exports = function(H) {
  // F277
  function make277(env) {
    return H.capture(function module276(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make4697(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[1] = imported3;
      return void 0;
    }, env);
  }

  // F4697 · usePressability
  function make4697(env) {
    return H.capture(function usePressability(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r6 = env;
      r2 = H.scope(null);
      r5 = arg1;
      r2[0] = r5;
      r3 = r6[1];
      r4 = r3.useRef;
      r1 = null;
      r0 = void 0;
      r4 = Reflect.apply(r4, r0, [r1]);
      if (!(r5 == r1)) {
        r7 = r4.current;
        if (!(!(r7 == r1))) {
          r6 = r6[0];
          r6 = r6.default;
          r7 = void 0;
          r10 = r7;
          r9 = r5;
          r6 = Reflect.construct(r6, [r9]);
          r6 = H.isObject(r6) ? r6 : r7;
          r4.current = r6;
        }
      }
      r4 = r4.current;
      r2[1] = r4;
      r7 = r3.useInsertionEffect;
      r6 = [];
      r6[0] = r5;
      r6[1] = r4;
      r5 = make19561(r2);
      r5 = Reflect.apply(r7, r0, [r5, r6]);
      r5 = r3.useInsertionEffect;
      r3 = [];
      r3[0] = r4;
      r2 = make19562(r2);
      r2 = Reflect.apply(r5, r0, [r2, r3]);
      r0 = r4 == r1;
      r2 = null;
      if (!(r0)) {
        r3 = r4.getEventHandlers;
        r2 = Reflect.apply(r3, r4, []);
      }
      return r2;
    }, env);
  }

  // F19561
  function make19561(env) {
    return H.capture(function fn19561() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[0];
      r0 = null;
      if (!(r3 == r0)) {
        r2 = r1[1];
        if (!(r2 == r0)) {
          r1 = r2.configure;
          r1 = Reflect.apply(r1, r2, [r3]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19562
  function make19562(env) {
    return H.capture(function fn19562() {
      var r0, r1, r2;
      r1 = env;
      r2 = r1[1];
      r0 = null;
      if (!(!(r2 == r0))) {
        r0 = void 0;
        return r0;
      }
      r1 = make30494(r1);
      return r1;
    }, env);
  }

  // F30494
  function make30494(env) {
    return H.capture(function fn30494() {
      const value = env[1];
      const get_reset = value.reset;
      Reflect.apply(get_reset, value, []);
      return void 0;
    }, env);
  }

  return make277(void 0);
};
