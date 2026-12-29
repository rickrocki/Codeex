// Metro 487 · vibrate
module.exports = function(H) {
  // F488
  function make488(env) {
    return H.capture(function module487(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[0];
      const imported3 = metroRequire(value4);
      const get_default2 = imported3.default;
      const value5 = dependencies[2];
      const imported4 = metroRequire(value5);
      const value6 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[0] = value6;
      scope[1] = 400;
      const value7 = {vibrate: null, cancel: null};
      value7.vibrate = make5569(scope);
      value7.cancel = make5570(scope);
      exports.default = value7;
      return void 0;
    }, env);
  }

  // F5569 · vibrate
  function make5569(env) {
    return H.capture(function vibrate() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = env;
      r6 = arguments[0];
      r2 = void 0;
      if (!(!(r6 === r2))) {
        r6 = r4[1];
      }
      r8 = arguments[1];
      if (!(!(r8 === r2))) {
        r8 = false;
      }
      if (!(typeof r6 === "number")) {
        r5 = globalThis;
        r9 = H.globalValue("Array");
        r7 = r9.isArray;
        r7 = Reflect.apply(r7, r9, [r6]);
        if (!(r7)) {
          r9 = H.globalValue("Error");
          r7 = void 0;
          r11 = "Vibration pattern should be a number or array";
          r12 = r7;
          r5 = Reflect.construct(r9, [r11]);
          r5 = H.isObject(r5) ? r5 : r7;
          throw r5;
        }
        r5 = r4[0];
        r7 = r5.default;
        r5 = r7.vibrateByPattern;
        r0 = -1;
        if (r8) {
          r0 = 0;
        }
        r5 = Reflect.apply(r5, r7, [r6, r0]);
      } else {
        r4 = r4[0];
        r5 = r4.default;
        r4 = r5.vibrate;
        r4 = Reflect.apply(r4, r5, [r6]);
      }
      return r2;
    }, env);
  }

  // F5570 · cancel
  function make5570(env) {
    return H.capture(function cancel() {
      const value = env[0];
      const get_default = value.default;
      const get_cancel = get_default.cancel;
      Reflect.apply(get_cancel, get_default, []);
      return void 0;
    }, env);
  }

  return make488(void 0);
};
