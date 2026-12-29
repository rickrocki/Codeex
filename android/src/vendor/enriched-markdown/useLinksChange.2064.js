// Metro 2064 · useLinksChange
module.exports = function(H) {
  // F2065
  function make2065(env) {
    return H.capture(function module2064(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useLinksChange = make14480(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[0] = imported;
      return void 0;
    }, env);
  }

  // F14480 · useLinksChange
  function make14480(env) {
    return H.capture(function useLinksChange(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = H.scope(env);
      r6 = arg1;
      r2[0] = r6;
      r4 = arg2;
      r2[1] = r4;
      r5 = arg3;
      r3 = env;
      r3 = r3[0];
      r7 = r3.useRef;
      r0 = void 0;
      r7 = Reflect.apply(r7, r0, [r4]);
      r2[2] = r7;
      r8 = r3.useLayoutEffect;
      r7 = make25225(r2);
      r7 = Reflect.apply(r8, r0, [r7]);
      r7 = r3.useRef;
      r7 = Reflect.apply(r7, r0, [r0]);
      r2[3] = r7;
      if (r5) {
        r1 = null;
        r5 = r4 != r1;
      }
      r2[4] = r5;
      r4 = r3.useLayoutEffect;
      r3 = [];
      r3[0] = r6;
      r3[1] = r5;
      r2 = make25226(r2);
      r2 = Reflect.apply(r4, r0, [r2, r3]);
      return r0;
    }, env);
  }

  // F25224
  function make25224(env) {
    return H.capture(function fn25224(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5;
      r3 = arg1;
      r2 = env;
      r4 = r2[0];
      r2 = arg2;
      r2 = r4[r2];
      r5 = r3.url;
      r4 = r2.url;
      r0 = r5 === r4;
      if (r0) {
        r5 = r3.label;
        r4 = r2.label;
        r0 = r5 === r4;
      }
      if (r0) {
        r3 = r3.title;
        r2 = r2.title;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F25225
  function make25225(env) {
    return H.capture(function fn25225() {
      "use strict";
      const value = env[2];
      const value2 = env[1];
      value.current = value2;
      return void 0;
    }, env);
  }

  // F25226
  function make25226(env) {
    return H.capture(function fn25226() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r4 = r2[4];
            r3 = r2[3];
            if (r4) { block = 24; continue; }
            r1 = void 0;
            r3.current = r1;
            return r1;
          case 24:
            r7 = r3.current;
            if (!r7) { block = 82; continue; }
            r4 = r2[0];
            r5 = H.scope(null);
            r5[0] = r4;
            r6 = r7.length;
            r4 = r4.length;
            r4 = r6 === r4;
            if (!r4) { block = 79; continue; }
            r6 = r7.every;
            r5 = make25224(r5);
            r4 = Reflect.apply(r6, r7, [r5]);
          case 79:
            if (r4) { block = 132; continue; }
          case 82:
            r5 = r2[0];
            r3.current = r5;
            r4 = r2[2];
            r3 = r4.current;
            r1 = null;
            if (r3 == r1) { block = 128; continue; }
            r2 = [];
            r8 = 0;
            r10 = r2;
            r9 = r5;
            r0 = H.append(r10, r9, r8);
            r2 = Reflect.apply(r3, r4, [r2]);
          case 128:
            r1 = void 0;
            return r1;
          case 132:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  return make2065(void 0);
};
