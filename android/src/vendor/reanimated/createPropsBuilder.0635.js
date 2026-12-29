// Metro 635 · createPropsBuilder
module.exports = function(H) {
  // F636
  function make636(env) {
    return H.capture(function module635(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = exports;
      scope[2] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      const value2 = {createPropsBuilder: true, stylePropsBuilder: true};
      scope[3] = value2;
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make6141(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "createPropsBuilder", value3]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make6142(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "stylePropsBuilder", value4]);
      const global_Object4 = H.globalValue("Object");
      const get_keys = global_Object4.keys;
      const value5 = dependencies[1];
      const imported = metroRequire(value5);
      const value6 = Reflect.apply(get_keys, global_Object4, [imported]);
      const get_forEach = value6.forEach;
      const value7 = make6143(scope);
      Reflect.apply(get_forEach, value6, [value7]);
      const value8 = dependencies[2];
      const imported2 = metroRequire(value8);
      const get_default = imported2.default;
      const value9 = dependencies[3];
      const imported3 = metroRequire(value9);
      const value10 = Reflect.apply(get_default, imported2, [imported3]);
      scope[4] = value10;
      const global_Object5 = H.globalValue("Object");
      const get_keys2 = global_Object5.keys;
      const value11 = dependencies[4];
      const imported4 = metroRequire(value11);
      const value12 = Reflect.apply(get_keys2, global_Object5, [imported4]);
      const get_forEach2 = value12.forEach;
      const value13 = make6144(scope);
      Reflect.apply(get_forEach2, value12, [value13]);
      const global_Object6 = H.globalValue("Object");
      const get_keys3 = global_Object6.keys;
      const value14 = dependencies[5];
      const imported5 = metroRequire(value14);
      const value15 = Reflect.apply(get_keys3, global_Object6, [imported5]);
      const get_forEach3 = value15.forEach;
      const value16 = make6145(scope);
      Reflect.apply(get_forEach3, value15, [value16]);
      const global_Object7 = H.globalValue("Object");
      const get_keys4 = global_Object7.keys;
      const value17 = dependencies[6];
      const imported6 = metroRequire(value17);
      const value18 = Reflect.apply(get_keys4, global_Object7, [imported6]);
      const get_forEach4 = value18.forEach;
      const value19 = make6146(scope);
      Reflect.apply(get_forEach4, value18, [value19]);
      return void 0;
    }, env);
  }

  // F6141 · get
  function make6141(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[4];
      return value.default;
    }, env);
  }

  // F6142 · get
  function make6142(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.stylePropsBuilder;
    }, env);
  }

  // F6143
  function make6143(env) {
    return H.capture(function fn6143(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = H.scope(env);
            r6 = arg1;
            r7[0] = r6;
            r2 = "default";
            if (r6 === r2) { block = 168; continue; }
            r2 = "__esModule";
            if (r6 === r2) { block = 168; continue; }
            r3 = env;
            r2 = globalThis;
            r4 = H.globalValue("Object");
            r4 = r4.prototype;
            r8 = r4.hasOwnProperty;
            r4 = r8.call;
            r5 = r3[3];
            if (r4 === Function.prototype.call) { block = 75; continue; }
            r4 = Reflect.apply(r4, r8, [r5, r6]);
            block = 80; continue;
          case 75:
            r4 = Reflect.apply(r8, r5, [r6]);
          case 80:
            if (r4) { block = 164; continue; }
            r5 = r3[1];
            r0 = r6 in r5;
            if (!r0) { block = 125; continue; }
            r4 = r5[r6];
            r8 = r3[0];
            r3 = r3[2];
            r3 = r3[1];
            r0 = void 0;
            r3 = Reflect.apply(r8, r0, [r3]);
            r3 = r3[r6];
            if (r4 === r3) { block = 162; continue; }
          case 125:
            r4 = H.globalValue("Object");
            r3 = r4.defineProperty;
            r2 = {enumerable: true, get: null};
            r7 = make20309(r7);
            r2.get = r7;
            r2 = Reflect.apply(r3, r4, [r5, r6, r2]);
            r1 = void 0;
            return r1;
          case 162:
            return r0;
          case 164:
            r0 = void 0;
            return r0;
          case 168:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F6144
  function make6144(env) {
    return H.capture(function fn6144(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = H.scope(env);
            r6 = arg1;
            r7[0] = r6;
            r2 = "default";
            if (r6 === r2) { block = 168; continue; }
            r2 = "__esModule";
            if (r6 === r2) { block = 168; continue; }
            r3 = env;
            r2 = globalThis;
            r4 = H.globalValue("Object");
            r4 = r4.prototype;
            r8 = r4.hasOwnProperty;
            r4 = r8.call;
            r5 = r3[3];
            if (r4 === Function.prototype.call) { block = 75; continue; }
            r4 = Reflect.apply(r4, r8, [r5, r6]);
            block = 80; continue;
          case 75:
            r4 = Reflect.apply(r8, r5, [r6]);
          case 80:
            if (r4) { block = 164; continue; }
            r5 = r3[1];
            r0 = r6 in r5;
            if (!r0) { block = 125; continue; }
            r4 = r5[r6];
            r8 = r3[0];
            r3 = r3[2];
            r3 = r3[4];
            r0 = void 0;
            r3 = Reflect.apply(r8, r0, [r3]);
            r3 = r3[r6];
            if (r4 === r3) { block = 162; continue; }
          case 125:
            r4 = H.globalValue("Object");
            r3 = r4.defineProperty;
            r2 = {enumerable: true, get: null};
            r7 = make20310(r7);
            r2.get = r7;
            r2 = Reflect.apply(r3, r4, [r5, r6, r2]);
            r1 = void 0;
            return r1;
          case 162:
            return r0;
          case 164:
            r0 = void 0;
            return r0;
          case 168:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F6145
  function make6145(env) {
    return H.capture(function fn6145(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = H.scope(env);
            r6 = arg1;
            r7[0] = r6;
            r2 = "default";
            if (r6 === r2) { block = 168; continue; }
            r2 = "__esModule";
            if (r6 === r2) { block = 168; continue; }
            r3 = env;
            r2 = globalThis;
            r4 = H.globalValue("Object");
            r4 = r4.prototype;
            r8 = r4.hasOwnProperty;
            r4 = r8.call;
            r5 = r3[3];
            if (r4 === Function.prototype.call) { block = 75; continue; }
            r4 = Reflect.apply(r4, r8, [r5, r6]);
            block = 80; continue;
          case 75:
            r4 = Reflect.apply(r8, r5, [r6]);
          case 80:
            if (r4) { block = 164; continue; }
            r5 = r3[1];
            r0 = r6 in r5;
            if (!r0) { block = 125; continue; }
            r4 = r5[r6];
            r8 = r3[0];
            r3 = r3[2];
            r3 = r3[5];
            r0 = void 0;
            r3 = Reflect.apply(r8, r0, [r3]);
            r3 = r3[r6];
            if (r4 === r3) { block = 162; continue; }
          case 125:
            r4 = H.globalValue("Object");
            r3 = r4.defineProperty;
            r2 = {enumerable: true, get: null};
            r7 = make20311(r7);
            r2.get = r7;
            r2 = Reflect.apply(r3, r4, [r5, r6, r2]);
            r1 = void 0;
            return r1;
          case 162:
            return r0;
          case 164:
            r0 = void 0;
            return r0;
          case 168:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F6146
  function make6146(env) {
    return H.capture(function fn6146(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = H.scope(env);
            r6 = arg1;
            r7[0] = r6;
            r2 = "default";
            if (r6 === r2) { block = 168; continue; }
            r2 = "__esModule";
            if (r6 === r2) { block = 168; continue; }
            r3 = env;
            r2 = globalThis;
            r4 = H.globalValue("Object");
            r4 = r4.prototype;
            r8 = r4.hasOwnProperty;
            r4 = r8.call;
            r5 = r3[3];
            if (r4 === Function.prototype.call) { block = 75; continue; }
            r4 = Reflect.apply(r4, r8, [r5, r6]);
            block = 80; continue;
          case 75:
            r4 = Reflect.apply(r8, r5, [r6]);
          case 80:
            if (r4) { block = 164; continue; }
            r5 = r3[1];
            r0 = r6 in r5;
            if (!r0) { block = 125; continue; }
            r4 = r5[r6];
            r8 = r3[0];
            r3 = r3[2];
            r3 = r3[6];
            r0 = void 0;
            r3 = Reflect.apply(r8, r0, [r3]);
            r3 = r3[r6];
            if (r4 === r3) { block = 162; continue; }
          case 125:
            r4 = H.globalValue("Object");
            r3 = r4.defineProperty;
            r2 = {enumerable: true, get: null};
            r7 = make20312(r7);
            r2.get = r7;
            r2 = Reflect.apply(r3, r4, [r5, r6, r2]);
            r1 = void 0;
            return r1;
          case 162:
            return r0;
          case 164:
            r0 = void 0;
            return r0;
          case 168:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F20309 · get
  function make20309(env) {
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

  // F20310 · get
  function make20310(env) {
    return H.capture(function get() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[2];
      const value3 = value2[4];
      const value4 = value(value3);
      const value5 = env[0];
      return value4[value5];
    }, env);
  }

  // F20311 · get
  function make20311(env) {
    return H.capture(function get() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[2];
      const value3 = value2[5];
      const value4 = value(value3);
      const value5 = env[0];
      return value4[value5];
    }, env);
  }

  // F20312 · get
  function make20312(env) {
    return H.capture(function get() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[2];
      const value3 = value2[6];
      const value4 = value(value3);
      const value5 = env[0];
      return value4[value5];
    }, env);
  }

  return make636(void 0);
};
