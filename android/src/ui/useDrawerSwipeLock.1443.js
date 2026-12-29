// Metro 1443 · useDrawerSwipeLock
module.exports = function(H) {
  // F1444
  function make1444(env) {
    return H.capture(function module1443(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make10053(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.drawerSwipeLocked = void 0;
      exports.useDrawerSwipeLock = make10052(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const get_makeMutable = imported2.makeMutable;
      const value4 = get_makeMutable(false);
      exports.drawerSwipeLocked = value4;
      scope[3] = value4;
      scope[4] = 0;
      return void 0;
    }, env);
  }

  // F10052 · useDrawerSwipeLock
  function make10052(env) {
    return H.capture(function useDrawerSwipeLock(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r5 = H.scope(env);
      r8 = arg1;
      r5[0] = r8;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[2];
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r3 = r3.c;
      r0 = 3;
      r7 = Reflect.apply(r3, r1, [r0]);
      r3 = r7[0];
      if (!(!(r3 === r8))) {
        r4 = r7[1];
        r3 = r7[2];
      } else {
        r5 = make22489(r5);
        r6 = [];
        r6[0] = r8;
        r0 = 0;
        r7[r0] = r8;
        r0 = 1;
        r7[r0] = r5;
        r0 = 2;
        r7[r0] = r6;
        r3 = r6;
        r4 = r5;
      }
      r2 = r2[2];
      r2 = r2.useEffect;
      r2 = Reflect.apply(r2, r1, [r4, r3]);
      return r1;
    }, env);
  }

  // F10053 · _temp
  function make10053(env) {
    return H.capture(function _temp() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r4 = globalThis;
      r5 = H.globalValue("Math");
      r4 = r5.max;
      r6 = r3[4];
      r0 = 1;
      r1 = r6 - r0;
      r0 = 0;
      r4 = Reflect.apply(r4, r5, [r0, r1]);
      r3[4] = r4;
      if (!(!(r4 === r0))) {
        r3 = r3[3];
        r2 = false;
        r3.value = r2;
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F22489 · t0
  function make22489(env) {
    return H.capture(function t0() {
      var r0, r1, r2, r3;
      r2 = env;
      r2 = r2[0];
      if (!(r2)) {
        r1 = void 0;
        return r1;
      }
      r2 = env.p;
      r3 = r2[4];
      r0 = 1;
      r3 = r3 + r0;
      r2[4] = r3;
      r3 = r2[3];
      r1 = true;
      r3.value = r1;
      r2 = r2[5];
      return r2;
    }, env);
  }

  return make1444(void 0);
};
