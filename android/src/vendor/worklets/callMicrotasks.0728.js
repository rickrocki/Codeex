// Metro 728 · callMicrotasks
module.exports = function(H) {
  // F729
  function make729(env) {
    return H.capture(function module728(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      r6 = H.scope(env);
      r5 = metroRequire;
      r6[0] = r5;
      r4 = exports;
      r3 = dependencies;
      r6[1] = r3;
      r7 = globalThis;
      r11 = H.globalValue("Object");
      r10 = r11.defineProperty;
      r9 = "__esModule";
      r8 = {value: true};
      r8 = Reflect.apply(r10, r11, [r4, r9, r8]);
      r1 = void 0;
      r4.callMicrotasks = r1;
      r4.isShareableRef = r1;
      r11 = H.globalValue("Object");
      r10 = r11.defineProperty;
      r9 = {enumerable: true, get: null};
      r8 = make6607(r6);
      r9.get = r8;
      r8 = "makeShareable";
      r8 = Reflect.apply(r10, r11, [r4, r8, r9]);
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r7 = {enumerable: true, get: null};
      r6 = make6608(r6);
      r7.get = r6;
      r6 = "makeShareableCloneOnUIRecursive";
      r6 = Reflect.apply(r8, r9, [r4, r6, r7]);
      r4.makeShareableCloneRecursive = r1;
      r4.serializableMappingCache = r1;
      r4.shareableMappingCache = r1;
      r6 = r3[0];
      r6 = Reflect.apply(r5, r1, [r6]);
      r6 = r6.createSerializable;
      r4.makeShareableCloneRecursive = r6;
      r6 = r3[0];
      r6 = Reflect.apply(r5, r1, [r6]);
      r6 = r6.isSerializableRef;
      r4.isShareableRef = r6;
      r6 = r3[1];
      r6 = Reflect.apply(r5, r1, [r6]);
      r6 = r6.serializableMappingCache;
      r4.serializableMappingCache = r6;
      r3 = r3[1];
      r3 = Reflect.apply(r5, r1, [r3]);
      r3 = r3.serializableMappingCache;
      r4.shareableMappingCache = r3;
      r6 = [];
      r3 = {code: "(function callMicrotasks_Pnpm_deprecatedTs1(){})"};
      r6[0] = r3;
      r5 = r6;
      r3 = H.begin(r5);
      step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
      r5 = r3;
      r2 = r5 === r1;
      r5 = void 0;
      if (!(r2)) {
        r5 = r6;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r3 = make20585(r1);
      r0 = 2444743836321.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r4.callMicrotasks = r3;
      return r1;
    }, env);
  }

  // F6607 · get
  function make6607(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.makeShareable;
    }, env);
  }

  // F6608 · get
  function make6608(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.makeShareableCloneOnUIRecursive;
    }, env);
  }

  // F20585 · callMicrotasks
  function make20585(env) {
    return H.capture(function callMicrotasks() {
      "use strict";
      return void 0;
    }, env);
  }

  return make729(void 0);
};
