// Metro 2062 · useImageSources
module.exports = function(H) {
  // F2063
  function make2063(env) {
    return H.capture(function module2062(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make14472(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useImageSources = make14473(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = [];
      scope[3] = value3;
      return void 0;
    }, env);
  }

  // F14472 · toNativeHeaders
  function make14472(env) {
    return H.capture(function toNativeHeaders(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      if (!(r3)) {
        r1 = env;
        r1 = r1[3];
        return r1;
      }
      r1 = globalThis;
      r2 = H.globalValue("Object");
      r1 = r2.entries;
      r3 = Reflect.apply(r1, r2, [r3]);
      r2 = r3.map;
      r0 = void 0;
      r1 = make25216(r0);
      r3 = Reflect.apply(r2, r3, [r1]);
      r2 = r3.sort;
      r1 = make25217(r0);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F14473 · useImageSources
  function make14473(env) {
    return H.capture(function useImageSources(arg1, arg2, arg3) {
      "use strict";
      const scope = H.scope(env);
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_useResolvedImageSources = value4.useResolvedImageSources;
      const value5 = get_useResolvedImageSources(arg1, arg2, arg3);
      scope[0] = value5;
      const value6 = env[2];
      const get_useMemo = value6.useMemo;
      const value7 = [];
      value7[0] = value5;
      const value8 = make25218(scope);
      return get_useMemo(value8, value7);
    }, env);
  }

  // F25216
  function make25216(env) {
    return H.capture(function fn25216(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, step;
      r6 = arg1;
      r3 = H.begin(r6);
      r4 = r6;
      step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
      r5 = r3;
      r1 = void 0;
      r0 = r5 === r1;
      r5 = void 0;
      if (!(r0)) {
        r5 = r4;
      }
      r4 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
        r7 = r3;
        r2 = r7 === r1;
        r4 = void 0;
        r0 = r2;
        if (!(r2)) {
          r4 = r6;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r3 = {name: null, value: null};
      r3.name = r5;
      r3.value = r4;
      return r3;
    }, env);
  }

  // F25217
  function make25217(env) {
    return H.capture(function fn25217(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7;
      r5 = arg1;
      r4 = arg2;
      r7 = r5.name;
      r6 = r4.name;
      r3 = r7 < r6;
      r0 = -1;
      if (!(r3)) {
        r5 = r5.name;
        r4 = r4.name;
        r3 = r5 > r4;
        r1 = 0;
        if (r3) {
          r1 = 1;
        }
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F25218
  function make25218(env) {
    return H.capture(function fn25218() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = void 0;
              r12 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r0 = env;
              r1 = r0[0];
              if (r1) { block = 22; continue; }
              return r8;
            case 22:
              handler = -1;
              r0 = [];
              r7 = r1;
              r2 = H.begin(r7);
              r6 = env.p;
              r5 = 0;
              r4 = "";
              r3 = "pending";
              r1 = "markdown";
            case 49:
              handler = -1;
              r13 = r7;
              step = H.next(r2); if (step) { r14 = step.value; } else { r2 = r14 = void 0; };
              r13 = r2;
              if (r13 === r8) { block = 302; continue; }
              handler = 295;
              r16 = r14;
              r13 = H.begin(r16);
              r14 = r16;
              step = H.next(r13); if (step) { r17 = step.value; } else { r13 = r17 = void 0; };
              r14 = r13;
              r14 = r14 === r8;
              r15 = void 0;
              if (r14) { block = 94; continue; }
              r15 = r17;
            case 94:
              handler = 295;
              r12 = r15;
              r15 = void 0;
              if (r14) { block = 127; continue; }
              step = H.next(r13); if (step) { r17 = step.value; } else { r13 = r17 = void 0; };
              r16 = r13;
              r16 = r16 === r8;
              r15 = void 0;
              r14 = r16;
              if (r16) { block = 127; continue; }
              r15 = r17;
              r14 = r16;
            case 127:
              handler = 295;
              r11 = r15;
              if (r14) { block = 136; continue; }
              H.close(r13, false);
            case 136:
              handler = 295;
              r13 = r11;
              r13 = r13.state;
              if (r13 === r1) { block = 290; continue; }
              r13 = r11;
              r13 = r13.state;
              if (r13 === r3) { block = 250; continue; }
              r13 = r11;
              r13 = r13.source;
              r16 = r13.uri;
              r10 = r16;
              r9 = r13.headers;
              r14 = r0.push;
              r13 = {id: null, uri: null, headers: null};
              r15 = r12;
              r13.id = r15;
              r15 = r4;
              if (!(typeof r16 === "string")) { block = 220; continue; }
              r15 = r10;
            case 220:
              handler = 295;
              r13.uri = r15;
              r16 = r6[4];
              r15 = r9;
              r15 = Reflect.apply(r16, r5, [r15]);
              r13.headers = r15;
              r13 = Reflect.apply(r14, r0, [r13]);
              block = 49; continue;
            case 250:
              handler = 295;
              r14 = r0.push;
              r13 = {id: null, uri: "", headers: null};
              r15 = r12;
              r13.id = r15;
              r15 = r6[3];
              r13.headers = r15;
              r13 = Reflect.apply(r14, r0, [r13]);
              block = 49; continue;
            case 290:
              handler = 295;
              block = 49; continue;
            case 295:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 302:
              handler = -1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2063(void 0);
};
