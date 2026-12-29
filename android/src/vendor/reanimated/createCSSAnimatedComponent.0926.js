// Metro 926 · createCSSAnimatedComponent
module.exports = function(H) {
  // F927
  function make927(env) {
    return H.capture(function module926(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = exports;
      scope[2] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      const value2 = {createCSSAnimatedComponent: true, cubicBezier: true, linear: true, steps: true};
      scope[3] = value2;
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make7443(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "createCSSAnimatedComponent", value3]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make7444(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "cubicBezier", value4]);
      const global_Object4 = H.globalValue("Object");
      const get_defineProperty4 = global_Object4.defineProperty;
      const value5 = {enumerable: true, get: null};
      value5.get = make7445(scope);
      Reflect.apply(get_defineProperty4, global_Object4, [exports, "linear", value5]);
      const global_Object5 = H.globalValue("Object");
      const get_defineProperty5 = global_Object5.defineProperty;
      const value6 = {enumerable: true, get: null};
      value6.get = make7446(scope);
      Reflect.apply(get_defineProperty5, global_Object5, [exports, "steps", value6]);
      const global_Object6 = H.globalValue("Object");
      const get_keys = global_Object6.keys;
      const value7 = dependencies[2];
      const imported = metroRequire(value7);
      const value8 = Reflect.apply(get_keys, global_Object6, [imported]);
      const get_forEach = value8.forEach;
      const value9 = make7447(scope);
      Reflect.apply(get_forEach, value8, [value9]);
      return void 0;
    }, env);
  }

  // F7443 · get
  function make7443(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.createAnimatedComponent;
    }, env);
  }

  // F7444 · get
  function make7444(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.cubicBezier;
    }, env);
  }

  // F7445 · get
  function make7445(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.linear;
    }, env);
  }

  // F7446 · get
  function make7446(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.steps;
    }, env);
  }

  // F7447
  function make7447(env) {
    return H.capture(function fn7447(arg1) {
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
            r3 = r3[2];
            r0 = void 0;
            r3 = Reflect.apply(r8, r0, [r3]);
            r3 = r3[r6];
            if (r4 === r3) { block = 162; continue; }
          case 125:
            r4 = H.globalValue("Object");
            r3 = r4.defineProperty;
            r2 = {enumerable: true, get: null};
            r7 = make21012(r7);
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

  // F21012 · get
  function make21012(env) {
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

  return make927(void 0);
};
