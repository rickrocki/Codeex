// Metro 2356 · useRowPressPreview
module.exports = function(H) {
  // F2357
  function make2357(env) {
    return H.capture(function module2356(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.PRESS_STALE_MS = void 0;
      exports.ROW_PRESS_DELAY_MS = void 0;
      exports.ROW_PRESS_DURATION_MS = void 0;
      exports.ROW_RELEASE_DURATION_MS = void 0;
      exports.useRowPressPreview = make16382(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      exports.ROW_PRESS_DELAY_MS = 40;
      exports.ROW_PRESS_DURATION_MS = 80;
      exports.ROW_RELEASE_DURATION_MS = 100;
      exports.PRESS_STALE_MS = 5000;
      return void 0;
    }, env);
  }

  // F16382 · useRowPressPreview
  function make16382(env) {
    return H.capture(function useRowPressPreview() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      r4 = env;
      r6 = r4[0];
      r5 = r4[1];
      r5 = r5[1];
      r2 = void 0;
      r5 = Reflect.apply(r6, r2, [r5]);
      r5 = r5.c;
      r0 = 5;
      r6 = Reflect.apply(r5, r2, [r0]);
      r4 = r4[2];
      r4 = r4.useState;
      r1 = null;
      r7 = Reflect.apply(r4, r2, [r1]);
      r4 = r7;
      r5 = H.begin(r4);
      r7 = r4;
      step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
      r7 = r5;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r8;
      }
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r5); if (step) { r4 = step.value; } else { r5 = r4 = void 0; };
        r9 = r5;
        r3 = r9 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r4;
          r1 = r3;
        }
      }
      r4 = H.scope(null);
      r4[0] = r8;
      if (!(r1)) {
        H.close(r5, false);
      }
      r9 = r6[0];
      r5 = globalThis;
      r10 = H.globalValue("Symbol");
      r8 = r10.for;
      r12 = "react.memo_cache_sentinel";
      r8 = Reflect.apply(r8, r10, [r12]);
      if (!(r9 === r8)) {
        r10 = r6[0];
      } else {
        r8 = make26904(r4);
        r0 = 0;
        r6[r0] = r8;
        r10 = r8;
      }
      r9 = r6[1];
      r11 = H.globalValue("Symbol");
      r8 = r11.for;
      r8 = Reflect.apply(r8, r11, [r12]);
      if (!(r9 === r8)) {
        r9 = r6[1];
      } else {
        r8 = make26905(r4);
        r0 = 1;
        r6[r0] = r8;
        r9 = r8;
      }
      r8 = r6[2];
      r11 = H.globalValue("Symbol");
      r5 = r11.for;
      r5 = Reflect.apply(r5, r11, [r12]);
      if (!(r8 === r5)) {
        r8 = r6[2];
      } else {
        r4 = make26906(r4);
        r0 = 2;
        r6[r0] = r4;
        r8 = r4;
      }
      r4 = r6[3];
      if (!(!(r4 === r7))) {
        r4 = r6[4];
      } else {
        r5 = {pressedKey: null, pressRow: null, releaseRow: null, clearPressed: null};
        r5.pressedKey = r7;
        r5.pressRow = r10;
        r5.releaseRow = r9;
        r5.clearPressed = r8;
        r0 = 3;
        r6[r0] = r7;
        r0 = 4;
        r6[r0] = r5;
        r4 = r5;
      }
      return r4;
    }, env);
  }

  // F26904 · t0
  function make26904(env) {
    return H.capture(function t0(arg1) {
      const value = env[0];
      return value(arg1);
    }, env);
  }

  // F26905 · t1
  function make26905(env) {
    return H.capture(function t1(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[0];
      const value2 = make33952(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F26906 · t2
  function make26906(env) {
    return H.capture(function t2() {
      const value = env[0];
      return value(null);
    }, env);
  }

  // F33952
  function make33952(env) {
    return H.capture(function fn33952(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r0 = env;
      r2 = r0[0];
      r0 = null;
      if (!(r1 === r2)) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  return make2357(void 0);
};
