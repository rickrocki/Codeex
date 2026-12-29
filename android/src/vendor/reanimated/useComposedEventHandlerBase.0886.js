// Metro 886 · useComposedEventHandlerBase
module.exports = function(H) {
  // F887
  function make887(env) {
    return H.capture(function module886(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useComposedEventHandlerBase = make7375(scope);
      const value2 = {code: "(function pnpm_useComposedEventHandlerCommonTs1(event){let[workletsMap]=this.__closure;if(workletsMap[event.eventName]){workletsMap[event.eventName].forEach(function(worklet){return worklet(event);});}})"};
      scope[2] = value2;
      return void 0;
    }, env);
  }

  // F7375 · useComposedEventHandlerBase
  function make7375(env) {
    return H.capture(function useComposedEventHandlerBase(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      r8 = env;
      r6 = H.scope(env);
      r11 = arg1;
      r12 = {};
      r6[0] = r12;
      r4 = globalThis;
      r5 = H.globalValue("Set");
      r7 = void 0;
      r17 = r7;
      r5 = Reflect.construct(r5, []);
      r9 = H.isObject(r5) ? r5 : r7;
      r6[1] = r9;
      r5 = {};
      r6[2] = r5;
      r10 = r11.filter;
      r2 = void 0;
      r7 = make20953(r2);
      r10 = Reflect.apply(r10, r11, [r7]);
      r7 = r10.forEach;
      r6 = make20954(r6);
      r6 = Reflect.apply(r7, r10, [r6]);
      r10 = r8[0];
      r6 = r8[1];
      r7 = r6[1];
      r7 = Reflect.apply(r10, r2, [r7]);
      r11 = r7.useHandler;
      r7 = arg2;
      r7 = Reflect.apply(r11, r2, [r12, r7]);
      r7 = r7.doDependenciesDiffer;
      r6 = r6[2];
      r6 = Reflect.apply(r10, r2, [r6]);
      r6 = r6.useEvent;
      r10 = r8[2];
      r8 = [];
      r8[0] = r10;
      r8[1] = r5;
      r5 = H.scope(null);
      r5[0] = r2;
      r12 = r8;
      r10 = H.begin(r12);
      r8 = r12;
      step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
      r8 = r10;
      r1 = r8 === r2;
      r8 = void 0;
      if (!(r1)) {
        r8 = r11;
      }
      r11 = void 0;
      if (!(r1)) {
        step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
        r13 = r10;
        r3 = r13 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r12;
          r1 = r3;
        }
      }
      r5[0] = r11;
      if (!(r1)) {
        H.close(r10, false);
      }
      r5 = make31037(r5);
      r10 = [];
      r10[0] = r11;
      r5.__closure = r10;
      r0 = 3763357161525.0;
      r5.__workletHash = r0;
      r5.__initData = r8;
      r8 = H.globalValue("Array");
      r4 = r8.from;
      r4 = Reflect.apply(r4, r8, [r9]);
      r4 = Reflect.apply(r6, r2, [r5, r4, r7]);
      return r4;
    }, env);
  }

  // F20953
  function make20953(env) {
    return H.capture(function fn20953(arg1) {
      "use strict";
      return arg1 !== null;
    }, env);
  }

  // F20954
  function make20954(env) {
    return H.capture(function fn20954(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = H.scope(env);
      r3 = arg1;
      r3 = r3.workletEventHandler;
      r2[0] = r3;
      r4 = env.p;
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[0];
      r0 = void 0;
      r4 = Reflect.apply(r5, r0, [r4]);
      r4 = r4.WorkletEventHandler;
      r1 = r3 instanceof r4;
      if (r1) {
        r4 = r3.eventNames;
        r3 = r4.forEach;
        r2 = make31036(r2);
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      return r0;
    }, env);
  }

  // F31036
  function make31036(env) {
    return H.capture(function fn31036(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = env;
      r4 = arg1;
      r2 = env.p;
      r3 = r2[1];
      r1 = r3.add;
      r1 = Reflect.apply(r1, r3, [r4]);
      r3 = r2[2];
      r1 = r3[r4];
      if (!(r1)) {
        r1 = r5[0];
        r7 = r1.worklet;
        r6 = [];
        r6[0] = r7;
        r3[r4] = r6;
      } else {
        r8 = r3[r4];
        r7 = r8.push;
        r5 = r5[0];
        r6 = r5.worklet;
        r6 = Reflect.apply(r7, r8, [r6]);
        r1 = r5;
      }
      r3 = r3[r4];
      r6 = r3.length;
      r3 = globalThis;
      r3 = H.globalValue("HermesInternal");
      r5 = r3.concat;
      r3 = "";
      r3 = Reflect.apply(r5, r3, [r6]);
      r3 = r4 + r3;
      r2 = r2[0];
      r1 = r1.worklet;
      r2[r3] = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31037 · pnpm_useComposedEventHandlerCommonTs1
  function make31037(env) {
    return H.capture(function pnpm_useComposedEventHandlerCommonTs1(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = H.scope(null);
      r2 = arg1;
      r1[0] = r2;
      r3 = env;
      r3 = r3[0];
      r4 = r2.eventName;
      r4 = r3[r4];
      if (r4) {
        r2 = r2.eventName;
        r3 = r3[r2];
        r2 = r3.forEach;
        r1 = make36205(r1);
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36205
  function make36205(env) {
    return H.capture(function fn36205(arg1) {
      "use strict";
      const value = env[0];
      return arg1(value);
    }, env);
  }

  return make887(void 0);
};
