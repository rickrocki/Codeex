// Metro 856 · JSPropsUpdaterNative
module.exports = function(H) {
  // F857
  function make857(env) {
    return H.capture(function module856(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = H.scope(env);
      r1 = global;
      r4[0] = r1;
      r1 = metroRequire;
      r4[1] = r1;
      r2 = exports;
      r1 = dependencies;
      r4[2] = r1;
      r3 = globalThis;
      r7 = H.globalValue("Object");
      r6 = r7.defineProperty;
      r5 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r6, r7, [r2, r5, r1]);
      r0 = void 0;
      r2.default = r0;
      r1 = {code: "(function pnpm_JSPropsUpdaterNativeTs1(){let[viewTag,jsProps]=this.__closure;global._tagToJSPropNamesMapping[viewTag]=Object.fromEntries(jsProps.map(function(propName){return[propName,true];}));})"};
      r4[3] = r1;
      r1 = {code: "(function pnpm_JSPropsUpdaterNativeTs2(){let[viewTag]=this.__closure;delete global._tagToJSPropNamesMapping[viewTag];})"};
      r4[4] = r1;
      r4[5] = r0;
      r1 = make7293(r0); r5 = r1.prototype;
      r7 = r5;
      r6 = "registerComponent";
      r5 = make7294(r4);
      H.own(r7, r6, r5, false);
      r6 = "unregisterComponent";
      r5 = make7295(r4);
      H.own(r7, r6, r5, false);
      r6 = "updateProps";
      r5 = make7296(r4);
      H.own(r7, r6, r5, false);
      r4[5] = r1;
      r3 = H.globalValue("Map");
      r4 = void 0;
      r11 = r4;
      r3 = Reflect.construct(r3, []);
      r3 = H.isObject(r3) ? r3 : r4;
      H.own(r1, "_tagToComponentMapping", r3);
      r1 = r1.prototype;
      r1 = H.objectOf(r1);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F7293 · JSPropsUpdaterNative
  function make7293(env) {
    return H.capture(function JSPropsUpdaterNative() {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      return H.objectOf(get_prototype);
    }, env);
  }

  // F7294 · registerComponent
  function make7294(env) {
    return H.capture(function registerComponent(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      r6 = env;
      r8 = arg1;
      r4 = r8.getComponentViewTag;
      r4 = Reflect.apply(r4, r8, []);
      r5 = r6[5];
      r7 = r5._tagToComponentMapping;
      r5 = r7.set;
      r5 = Reflect.apply(r5, r7, [r4, r8]);
      r7 = r6[1];
      r5 = r6[2];
      r5 = r5[0];
      r2 = void 0;
      r5 = Reflect.apply(r7, r2, [r5]);
      r5 = r5.scheduleOnUI;
      r7 = r6[3];
      r6 = [];
      r6[0] = r7;
      r6[1] = r4;
      r4 = arg2;
      r6[2] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r4[1] = r2;
      r10 = r6;
      r7 = H.begin(r10);
      r6 = r10;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r9 = void 0;
      if (!(r1)) {
        r8 = r10;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r11 = r7;
        r3 = r11 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r8;
          r1 = r3;
        }
      }
      r4[0] = r9;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
        r11 = r7;
        r3 = r11 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r10;
          r1 = r3;
        }
      }
      r4[1] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make30994(r4);
      r7 = [];
      r7[0] = r9;
      r7[1] = r8;
      r4.__closure = r7;
      r0 = 5387571609022.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r4 = Reflect.apply(r5, r2, [r4]);
      return r2;
    }, env);
  }

  // F7295 · unregisterComponent
  function make7295(env) {
    return H.capture(function unregisterComponent(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      r6 = env;
      r5 = arg1;
      r4 = r5.getComponentViewTag;
      r4 = Reflect.apply(r4, r5, []);
      r5 = r6[5];
      r7 = r5._tagToComponentMapping;
      r5 = r7.delete;
      r5 = Reflect.apply(r5, r7, [r4]);
      r7 = r6[1];
      r5 = r6[2];
      r5 = r5[0];
      r2 = void 0;
      r5 = Reflect.apply(r7, r2, [r5]);
      r5 = r5.scheduleOnUI;
      r7 = r6[4];
      r6 = [];
      r6[0] = r7;
      r6[1] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r9 = r6;
      r7 = H.begin(r9);
      r6 = r9;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
        r10 = r7;
        r3 = r10 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r9;
          r1 = r3;
        }
      }
      r4[0] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make30995(r4);
      r7 = [];
      r7[0] = r8;
      r4.__closure = r7;
      r0 = 14671416118448.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r4 = Reflect.apply(r5, r2, [r4]);
      return r2;
    }, env);
  }

  // F7296 · updateProps
  function make7296(env) {
    return H.capture(function updateProps(arg1) {
      "use strict";
      const get_forEach = arg1.forEach;
      const value = make20886(env);
      Reflect.apply(get_forEach, arg1, [value]);
      return void 0;
    }, env);
  }

  // F20886
  function make20886(env) {
    return H.capture(function fn20886(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r4 = r1.tag;
      r3 = r1.updates;
      r1 = env;
      r1 = r1[5];
      r2 = r1._tagToComponentMapping;
      r1 = r2.get;
      r2 = Reflect.apply(r1, r2, [r4]);
      r0 = null;
      if (!(r2 == r0)) {
        r1 = r2.setNativeProps;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30994 · pnpm_JSPropsUpdaterNativeTs1
  function make30994(env) {
    return H.capture(function pnpm_JSPropsUpdaterNativeTs1() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const get__tagToJSPropNamesMapping = value._tagToJSPropNamesMapping;
      const value2 = env[0];
      const global_Object = H.globalValue("Object");
      const get_fromEntries = global_Object.fromEntries;
      const value3 = env[1];
      const get_map = value3.map;
      const value4 = make36191(void 0);
      const value5 = Reflect.apply(get_map, value3, [value4]);
      const value6 = Reflect.apply(get_fromEntries, global_Object, [value5]);
      get__tagToJSPropNamesMapping[value2] = value6;
      return void 0;
    }, env);
  }

  // F30995 · pnpm_JSPropsUpdaterNativeTs2
  function make30995(env) {
    return H.capture(function pnpm_JSPropsUpdaterNativeTs2() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const get__tagToJSPropNamesMapping = value._tagToJSPropNamesMapping;
      const value2 = env[0];
      delete get__tagToJSPropNamesMapping[value2];
      return void 0;
    }, env);
  }

  // F36191
  function make36191(env) {
    return H.capture(function fn36191(arg1) {
      "use strict";
      const value = [];
      value[0] = arg1;
      value[1] = true;
      return value;
    }, env);
  }

  return make857(void 0);
};
