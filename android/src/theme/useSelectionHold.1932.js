// Metro 1932 · useSelectionHold
module.exports = function(H) {
  // F1933
  function make1933(env) {
    return H.capture(function module1932(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.IS_HARMONY = void 0;
      exports.useSelectionHold = make13608(scope);
      exports.withSelectionHold = make13609(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = dependencies[1];
      metroRequire(value3);
      exports.IS_HARMONY = false;
      scope[3] = false;
      scope[4] = 400;
      scope[5] = 12;
      const value4 = {code: "(function useSelectionHoldTs1(){let[longPressed]=this.__closure;longPressed.value=true;})"};
      scope[6] = value4;
      return void 0;
    }, env);
  }

  // F13608 · useSelectionHold
  function make13608(env) {
    return H.capture(function useSelectionHold(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_useSharedValue = value4.useSharedValue;
      const value5 = get_useSharedValue(false);
      scope[1] = value5;
      const value6 = env[2];
      const get_useMemo = value6.useMemo;
      const value7 = [];
      value7[0] = arg1;
      value7[1] = value5;
      const value8 = make24519(scope);
      const value9 = get_useMemo(value8, value7);
      const value10 = {longPressed: null, holdGesture: null};
      value10.longPressed = value5;
      value10.holdGesture = value9;
      return value10;
    }, env);
  }

  // F13609 · withSelectionHold
  function make13609(env) {
    return H.capture(function withSelectionHold(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r5 = arg1;
      r0 = r2[3];
      r1 = r5;
      if (r0) {
        r4 = arg2;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[3];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r3 = r2.Gesture;
        r2 = r3.Simultaneous;
        r1 = Reflect.apply(r2, r3, [r5, r4]);
      }
      return r1;
    }, env);
  }

  // F24519
  function make24519(env) {
    return H.capture(function fn24519() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      r4 = env;
      r7 = env.p;
      r6 = r7[0];
      r5 = r7[1];
      r5 = r5[3];
      r2 = void 0;
      r5 = Reflect.apply(r6, r2, [r5]);
      r6 = r5.Gesture;
      r5 = r6.LongPress;
      r8 = Reflect.apply(r5, r6, []);
      r6 = r8.enabled;
      r5 = r7[3];
      if (r5) {
        r5 = r4[0];
      }
      r6 = Reflect.apply(r6, r8, [r5]);
      r5 = r6.minDuration;
      r1 = r7[4];
      r6 = Reflect.apply(r5, r6, [r1]);
      r5 = r6.maxDistance;
      r1 = r7[5];
      r6 = Reflect.apply(r5, r6, [r1]);
      r5 = r6.onStart;
      r8 = r7[6];
      r7 = [];
      r7[0] = r8;
      r4 = r4[1];
      r7[1] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r10 = r7;
      r8 = H.begin(r10);
      r7 = r10;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r7 = r8;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r9;
      }
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
        r11 = r8;
        r3 = r11 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r10;
          r1 = r3;
        }
      }
      r4[0] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r4 = make37029(r4);
      r8 = [];
      r8[0] = r9;
      r4.__closure = r8;
      r0 = 8681682410696.0;
      r4.__workletHash = r0;
      r4.__initData = r7;
      r4 = Reflect.apply(r5, r6, [r4]);
      return r4;
    }, env);
  }

  // F37029 · useSelectionHoldTs1
  function make37029(env) {
    return H.capture(function useSelectionHoldTs1() {
      const value = env[0];
      value.value = true;
      return void 0;
    }, env);
  }

  return make1933(void 0);
};
