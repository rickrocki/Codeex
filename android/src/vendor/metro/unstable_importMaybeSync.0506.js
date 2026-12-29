// Metro 506 · unstable_importMaybeSync
module.exports = function(H) {
  // F507
  function make507(env) {
    return H.capture(function module506(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = global;
      scope[1] = metroRequire;
      scope[2] = dependencies;
      scope[4] = make5722(scope);
      const fn_asyncRequire = make5723(scope);
      scope[5] = make5724(scope);
      const get___METRO_GLOBAL_PREFIX__ = globalThis.__METRO_GLOBAL_PREFIX__;
      scope[3] = get___METRO_GLOBAL_PREFIX__;
      fn_asyncRequire.unstable_importMaybeSync = make5725(scope);
      fn_asyncRequire.prefetch = make5726(scope);
      moduleRecord.exports = fn_asyncRequire;
      return void 0;
    }, env);
  }

  // F5722 · asyncRequireImpl
  function make5722(env) {
    return H.capture(function asyncRequireImpl(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = env;
      r3 = H.scope(env);
      r7 = arg1;
      r3[0] = r7;
      r8 = r4[0];
      r11 = r4[3];
      r6 = globalThis;
      r5 = H.globalValue("HermesInternal");
      r10 = r5.concat;
      r9 = "__loadBundleAsync";
      r5 = "";
      r5 = Reflect.apply(r10, r5, [r11, r9]);
      r8 = r8[r5];
      r1 = null;
      r2 = r8 != r1;
      r0 = void 0;
      r5 = void 0;
      if (r2) {
        r9 = arg2;
        r6 = H.globalValue("String");
        r6 = Reflect.apply(r6, r0, [r7]);
        r2 = r9 != r1;
        r5 = void 0;
        if (r2) {
          r6 = r9[r6];
          r2 = r6 != r1;
          r5 = void 0;
          if (r2) {
            r5 = Reflect.apply(r8, r0, [r6]);
          }
        }
      }
      if (!(!(r5 == r1))) {
        r6 = r4[1];
        r4 = r6.importAll;
        r4 = Reflect.apply(r4, r6, [r7]);
        return r4;
      }
      r4 = make20192(r3);
      r3 = r5.then;
      r3 = Reflect.apply(r3, r5, [r4]);
      return r3;
    }, env);
  }

  // F5723 · asyncRequire
  function make5723(env) {
    return H.capture(function asyncRequire(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = this;
      r2 = env;
      r2 = r2[5];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F5724 · _asyncRequire
  function make5724(env) {
    return H.capture(function _asyncRequire() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r0 = void 0;
      r1 = void 0;
      r3 = this;
      r4 = env;
      r5 = r4[1];
      r2 = r4[2];
      r2 = r2[0];
      r6 = Reflect.apply(r5, r0, [r2]);
      r5 = r6.default;
      r2 = make20193(r4);
      r2 = Reflect.apply(r5, r6, [r2]);
      r4[5] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r8 = r2;
        r7 = r3;
        r1 = Reflect.apply(r8, r7, arguments);
      }
      return r1;
    }, env);
  }

  // F5725 · unstable_importMaybeSync
  function make5725(env) {
    return H.capture(function unstable_importMaybeSync(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = env;
      r7 = arg1;
      r4 = H.scope(env);
      r4[0] = r7;
      r8 = r3[0];
      r11 = r3[3];
      r5 = globalThis;
      r6 = H.globalValue("HermesInternal");
      r10 = r6.concat;
      r9 = "__loadBundleAsync";
      r6 = "";
      r6 = Reflect.apply(r10, r6, [r11, r9]);
      r8 = r8[r6];
      r1 = null;
      r2 = r8 != r1;
      r0 = void 0;
      r6 = void 0;
      if (r2) {
        r9 = arg2;
        r5 = H.globalValue("String");
        r5 = Reflect.apply(r5, r0, [r7]);
        r2 = r9 != r1;
        r6 = void 0;
        if (r2) {
          r5 = r9[r5];
          r2 = r5 != r1;
          r6 = void 0;
          if (r2) {
            r6 = Reflect.apply(r8, r0, [r5]);
          }
        }
      }
      if (!(!(r6 == r1))) {
        r5 = r3[1];
        r3 = r5.importAll;
        r3 = Reflect.apply(r3, r5, [r7]);
      } else {
        r5 = make20192(r4);
        r4 = r6.then;
        r3 = Reflect.apply(r4, r6, [r5]);
      }
      return r3;
    }, env);
  }

  // F5726
  function make5726(env) {
    return H.capture(function fn5726(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r5 = r3[0];
      r8 = r3[3];
      r3 = globalThis;
      r4 = H.globalValue("HermesInternal");
      r7 = r4.concat;
      r6 = "__loadBundleAsync";
      r4 = "";
      r4 = Reflect.apply(r7, r4, [r8, r6]);
      r4 = r5[r4];
      r1 = null;
      r2 = r4 != r1;
      r0 = void 0;
      r6 = void 0;
      if (r2) {
        r7 = arg1;
        r5 = arg2;
        r3 = H.globalValue("String");
        r3 = Reflect.apply(r3, r0, [r7]);
        r2 = r5 != r1;
        r6 = void 0;
        if (r2) {
          r3 = r5[r3];
          r2 = r3 != r1;
          r6 = void 0;
          if (r2) {
            r6 = Reflect.apply(r4, r0, [r3]);
          }
        }
      }
      if (!(r6 == r1)) {
        r5 = r6.then;
        r4 = make20195(r0);
        r3 = make20194(r0);
        r3 = Reflect.apply(r5, r6, [r3, r4]);
      }
      return r0;
    }, env);
  }

  // F20192 · importAll
  function make20192(env) {
    return H.capture(function importAll() {
      "use strict";
      const get_p = env.p;
      const value = get_p[1];
      const get_importAll = value.importAll;
      const value2 = env[0];
      return Reflect.apply(get_importAll, value, [value2]);
    }, env);
  }

  // F20193
  function make20193(env) {
    return H.capture(function fn20193(arg1, arg2, arg3) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = 0;
      return H.generator(make30780(scope));
    }, env);
  }

  // F20194
  function make20194(env) {
    return H.capture(function fn20194() {
      "use strict";
      return void 0;
    }, env);
  }

  // F20195
  function make20195(env) {
    return H.capture(function fn20195() {
      "use strict";
      return void 0;
    }, env);
  }

  // F30780 · ?anon_0_
  function make30780(env) {
    return H.capture(function fn30780(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 172; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 135; continue; }
              handler = 124;
              r2 = r4;
              r1[2] = r4;
              r5 = 1;
              if (r3 === r5) { block = 115; continue; }
              if (r3 === r4) { block = 96; continue; }
              r9 = r1[0];
              r8 = r1[1];
              r5 = env.p;
              r7 = r5[4];
              r5 = 0;
              r7 = Reflect.apply(r7, r5, [r9, r8]);
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 96:
              handler = 124;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 115:
              handler = 124;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 124:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 135:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 170; continue; }
              if (r3 === r4) { block = 158; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 158:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 170:
              handler = -1;
              throw r0;
            case 172:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make507(void 0);
};
