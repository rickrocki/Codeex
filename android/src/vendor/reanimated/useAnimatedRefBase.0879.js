// Metro 879 · useAnimatedRefBase
module.exports = function(H) {
  // F880
  function make880(env) {
    return H.capture(function module879(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useAnimatedRefBase = make7362(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F7362 · useAnimatedRefBase
  function make7362(env) {
    return H.capture(function useAnimatedRefBase(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = H.scope(env);
      r2 = arg1;
      r4[0] = r2;
      r2 = arg2;
      r4[1] = r2;
      r2 = env;
      r2 = r2[2];
      r5 = r2.useRef;
      r3 = globalThis;
      r3 = H.globalValue("Map");
      r6 = void 0;
      r8 = r6;
      r3 = Reflect.construct(r3, []);
      r0 = void 0;
      r3 = H.isObject(r3) ? r3 : r6;
      r3 = Reflect.apply(r5, r0, [r3]);
      r3 = r3.current;
      r4[2] = r3;
      r3 = r2.useRef;
      r1 = null;
      r3 = Reflect.apply(r3, r0, [r1]);
      r4[3] = r3;
      r2 = r2.useRef;
      r2 = Reflect.apply(r2, r0, [r1]);
      r3 = r2.current;
      if (!(r3)) {
        r3 = make20935(r4);
        r4[4] = r3;
        r5 = make20936(r4);
        r4[5] = r5;
        r4 = make20937(r4);
        r3.observe = r4;
        r3.current = r1;
        r4 = make20938(r0);
        r3.getTag = r4;
        r2.current = r3;
      }
      r2 = r2.current;
      return r2;
    }, env);
  }

  // F20935 · fun
  function make20935(env) {
    return H.capture(function fun(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = H.scope(env);
            r5 = arg1;
            r4[0] = r5;
            if (r5) { block = 101; continue; }
            r2 = null;
            if (!(r5 === r2)) { block = 210; continue; }
            r6 = r3[3];
            r6.current = r2;
            r6 = r3[4];
            r0 = void 0;
            r7 = make31030(r0);
            r6.getTag = r7;
            r6.current = r2;
            r6 = r3[2];
            r6 = r6.size;
            if (!r6) { block = 87; continue; }
            r6 = globalThis;
            r7 = H.globalValue("queueMicrotask");
            r6 = r3[5];
            r6 = Reflect.apply(r7, r0, [r6]);
          case 87:
            r6 = r3[1];
            if (r6 == r2) { block = 210; continue; }
            r6 = Reflect.apply(r6, r0, []);
            block = 210; continue;
          case 101:
            r7 = r3[3];
            r6 = r3[0];
            r1 = void 0;
            r6 = Reflect.apply(r6, r1, [r5]);
            r7.current = r6;
            r8 = r3[4];
            r6 = make31028(r4);
            r8.getTag = r6;
            r8.current = r5;
            r6 = r3[2];
            r5 = r6.size;
            if (!r5) { block = 210; continue; }
            r0 = null;
            r2 = r8 == r0;
            r5 = void 0;
            if (r2) { block = 185; continue; }
            r7 = r8.getTag;
            r2 = r7 == r0;
            r5 = void 0;
            if (r2) { block = 185; continue; }
            r5 = Reflect.apply(r7, r8, []);
          case 185:
            if (!(r5 == r0)) { block = 191; continue; }
            r5 = null;
          case 191:
            r4[1] = r5;
            r5 = r6.forEach;
            r4 = make31029(r4);
            r4 = Reflect.apply(r5, r6, [r4]);
          case 210:
            r3 = r3[3];
            r3 = r3.current;
            return r3;
        }
      }
    }, env);
  }

  // F20936 · cleanUpObserversIfDetached
  function make20936(env) {
    return H.capture(function cleanUpObserversIfDetached() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[4];
      r2 = r2.current;
      r0 = null;
      if (!(!(r2 === r0))) {
        r3 = r1[2];
        r2 = r3.forEach;
        r1 = make31031(r1);
        r1 = Reflect.apply(r2, r3, [r1]);
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F20937
  function make20937(env) {
    return H.capture(function fn20937(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = env;
      r3 = H.scope(env);
      r7 = arg1;
      r3[0] = r7;
      r6 = r4[4];
      r0 = null;
      r2 = r6 == r0;
      r1 = void 0;
      r8 = void 0;
      if (!(r2)) {
        r5 = r6.getTag;
        r2 = r5 == r0;
        r8 = void 0;
        if (!(r2)) {
          r8 = Reflect.apply(r5, r6, []);
        }
      }
      if (!(!(r8 == r0))) {
        r8 = null;
      }
      r6 = r4[2];
      r5 = r6.set;
      r4 = {tag: null, cleanup: null};
      r4.tag = r8;
      r8 = Reflect.apply(r7, r1, [r8]);
      r4.cleanup = r8;
      r4 = Reflect.apply(r5, r6, [r7, r4]);
      r3 = make31032(r3);
      return r3;
    }, env);
  }

  // F20938
  function make20938(env) {
    return H.capture(function fn20938() {
      "use strict";
      return null;
    }, env);
  }

  // F31028
  function make31028(env) {
    return H.capture(function fn31028() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r4 = r2[0];
      r3 = r4.getScrollableNode;
      r0 = null;
      r1 = r3 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r2 = Reflect.apply(r3, r4, []);
      }
      if (!(r2)) {
        r3 = env.p.p;
        r5 = r3[0];
        r3 = r3[1];
        r3 = r3[1];
        r3 = Reflect.apply(r5, r0, [r3]);
        r3 = r3.findNodeHandle;
        r2 = Reflect.apply(r3, r0, [r4]);
      }
      return r2;
    }, env);
  }

  // F31029
  function make31029(env) {
    return H.capture(function fn31029(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      r2 = r1.tag;
      r1 = r1.cleanup;
      r3 = env;
      r5 = r3[1];
      if (!(r2 === r5)) {
        r0 = null;
        if (!(r1 == r0)) {
          r0 = void 0;
          r1 = Reflect.apply(r1, r0, []);
        }
        r4 = arg2;
        r1 = env.p;
        r3 = r1[2];
        r2 = r3.set;
        r1 = {tag: null, cleanup: null};
        r1.tag = r5;
        r0 = void 0;
        r5 = Reflect.apply(r4, r0, [r5]);
        r1.cleanup = r5;
        r1 = Reflect.apply(r2, r3, [r4, r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31030
  function make31030(env) {
    return H.capture(function fn31030() {
      "use strict";
      return null;
    }, env);
  }

  // F31031
  function make31031(env) {
    return H.capture(function fn31031(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      r2 = r1.tag;
      r1 = r1.cleanup;
      r0 = null;
      if (!(r2 === r0)) {
        if (!(r1 == r0)) {
          r0 = void 0;
          r1 = Reflect.apply(r1, r0, []);
        }
        r1 = env;
        r4 = arg2;
        r3 = r1[2];
        r2 = r3.set;
        r1 = {tag: null, cleanup: void 0};
        r1 = Reflect.apply(r2, r3, [r4, r1]);
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31032
  function make31032(env) {
    return H.capture(function fn31032() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env.p;
      r3 = r1[2];
      r1 = r3.get;
      r2 = env;
      r2 = r2[0];
      r4 = Reflect.apply(r1, r3, [r2]);
      r0 = null;
      if (!(r4 == r0)) {
        r1 = r4.cleanup;
        if (!(r1 == r0)) {
          r1 = Reflect.apply(r1, r4, []);
        }
      }
      r1 = r3.delete;
      r1 = Reflect.apply(r1, r3, [r2]);
      r0 = void 0;
      return r0;
    }, env);
  }

  return make880(void 0);
};
