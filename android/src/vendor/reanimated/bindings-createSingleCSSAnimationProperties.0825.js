// Metro 825 · bindings-createSingleCSSAnimationProperties
module.exports = function(H) {
  // F826
  function make826(env) {
    return H.capture(function module825(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = exports;
      scope[2] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      const global_Object2 = H.globalValue("Object");
      const get_keys = global_Object2.keys;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const value3 = Reflect.apply(get_keys, global_Object2, [imported]);
      const get_forEach = value3.forEach;
      const value4 = make7137(scope);
      Reflect.apply(get_forEach, value3, [value4]);
      const global_Object3 = H.globalValue("Object");
      const get_keys2 = global_Object3.keys;
      const value5 = dependencies[1];
      const imported2 = metroRequire(value5);
      const value6 = Reflect.apply(get_keys2, global_Object3, [imported2]);
      const get_forEach2 = value6.forEach;
      const value7 = make7138(scope);
      Reflect.apply(get_forEach2, value6, [value7]);
      const global_Object4 = H.globalValue("Object");
      const get_keys3 = global_Object4.keys;
      const value8 = dependencies[2];
      const imported3 = metroRequire(value8);
      const value9 = Reflect.apply(get_keys3, global_Object4, [imported3]);
      const get_forEach3 = value9.forEach;
      const value10 = make7139(scope);
      Reflect.apply(get_forEach3, value9, [value10]);
      return void 0;
    }, env);
  }

  // F7137
  function make7137(env) {
    return H.capture(function fn7137(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = H.scope(env);
            r6 = arg1;
            r7[0] = r6;
            r2 = "default";
            if (r6 === r2) { block = 112; continue; }
            r2 = "__esModule";
            if (r6 === r2) { block = 112; continue; }
            r2 = env;
            r5 = r2[1];
            r0 = r6 in r5;
            if (!r0) { block = 71; continue; }
            r3 = r5[r6];
            r4 = r2[0];
            r2 = r2[2];
            r2 = r2[0];
            r0 = void 0;
            r2 = Reflect.apply(r4, r0, [r2]);
            r2 = r2[r6];
            if (r3 === r2) { block = 110; continue; }
          case 71:
            r2 = globalThis;
            r4 = H.globalValue("Object");
            r3 = r4.defineProperty;
            r2 = {enumerable: true, get: null};
            r7 = make20848(r7);
            r2.get = r7;
            r2 = Reflect.apply(r3, r4, [r5, r6, r2]);
            r1 = void 0;
            return r1;
          case 110:
            return r0;
          case 112:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F7138
  function make7138(env) {
    return H.capture(function fn7138(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = H.scope(env);
            r6 = arg1;
            r7[0] = r6;
            r2 = "default";
            if (r6 === r2) { block = 112; continue; }
            r2 = "__esModule";
            if (r6 === r2) { block = 112; continue; }
            r2 = env;
            r5 = r2[1];
            r0 = r6 in r5;
            if (!r0) { block = 71; continue; }
            r3 = r5[r6];
            r4 = r2[0];
            r2 = r2[2];
            r2 = r2[1];
            r0 = void 0;
            r2 = Reflect.apply(r4, r0, [r2]);
            r2 = r2[r6];
            if (r3 === r2) { block = 110; continue; }
          case 71:
            r2 = globalThis;
            r4 = H.globalValue("Object");
            r3 = r4.defineProperty;
            r2 = {enumerable: true, get: null};
            r7 = make20849(r7);
            r2.get = r7;
            r2 = Reflect.apply(r3, r4, [r5, r6, r2]);
            r1 = void 0;
            return r1;
          case 110:
            return r0;
          case 112:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F7139
  function make7139(env) {
    return H.capture(function fn7139(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = H.scope(env);
            r6 = arg1;
            r7[0] = r6;
            r2 = "default";
            if (r6 === r2) { block = 112; continue; }
            r2 = "__esModule";
            if (r6 === r2) { block = 112; continue; }
            r2 = env;
            r5 = r2[1];
            r0 = r6 in r5;
            if (!r0) { block = 71; continue; }
            r3 = r5[r6];
            r4 = r2[0];
            r2 = r2[2];
            r2 = r2[2];
            r0 = void 0;
            r2 = Reflect.apply(r4, r0, [r2]);
            r2 = r2[r6];
            if (r3 === r2) { block = 110; continue; }
          case 71:
            r2 = globalThis;
            r4 = H.globalValue("Object");
            r3 = r4.defineProperty;
            r2 = {enumerable: true, get: null};
            r7 = make20850(r7);
            r2.get = r7;
            r2 = Reflect.apply(r3, r4, [r5, r6, r2]);
            r1 = void 0;
            return r1;
          case 110:
            return r0;
          case 112:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F20848 · get
  function make20848(env) {
    return H.capture(function get() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[2];
      const value3 = value2[0];
      const value4 = value(value3);
      const value5 = env[0];
      return value4[value5];
    }, env);
  }

  // F20849 · get
  function make20849(env) {
    return H.capture(function get() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[2];
      const value3 = value2[1];
      const value4 = value(value3);
      const value5 = env[0];
      return value4[value5];
    }, env);
  }

  // F20850 · get
  function make20850(env) {
    return H.capture(function get() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[2];
      const value3 = value2[2];
      const value4 = value(value3);
      const value5 = env[0];
      return value4[value5];
    }, env);
  }

  return make826(void 0);
};
