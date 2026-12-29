// Metro 1656 · useJSResponderHandler
module.exports = function(H) {
  // F1657
  function make1657(env) {
    return H.capture(function module1656(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make11678(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useJSResponderHandler = make11679(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[3] = make11680(void 0);
      return void 0;
    }, env);
  }

  // F11678 · isSupportedGesture
  function make11678(env) {
    return H.capture(function isSupportedGesture(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = env;
      r2 = H.scope(env);
      r3 = arg1;
      r4 = arg2;
      r2[0] = r4;
      r7 = r5[0];
      r5 = r5[1];
      r6 = r5[1];
      r0 = void 0;
      r6 = Reflect.apply(r7, r0, [r6]);
      r6 = r6.isComposedGesture;
      r6 = Reflect.apply(r6, r0, [r3]);
      if (!(r6)) {
        r6 = r5[1];
        r6 = Reflect.apply(r7, r0, [r6]);
        r8 = r6.maybeUnpackValue;
        r6 = r3.config;
        r6 = r6.enabled;
        r6 = Reflect.apply(r8, r0, [r6]);
        r1 = false;
        if (!(r6 === r1)) {
          r6 = r3.type;
          r8 = r5[2];
          r8 = Reflect.apply(r7, r0, [r8]);
          r8 = r8.SingleGestureName;
          r8 = r8.Tap;
          if (!(r8 === r6)) {
            r8 = r5[2];
            r8 = Reflect.apply(r7, r0, [r8]);
            r8 = r8.SingleGestureName;
            r8 = r8.LongPress;
            if (!(r8 === r6)) {
              r8 = r5[2];
              r8 = Reflect.apply(r7, r0, [r8]);
              r8 = r8.SingleGestureName;
              r8 = r8.Fling;
              if (!(r8 === r6)) {
                r8 = r5[2];
                r8 = Reflect.apply(r7, r0, [r8]);
                r8 = r8.SingleGestureName;
                r8 = r8.Hover;
                if (!(r8 === r6)) {
                  r5 = r5[2];
                  r5 = Reflect.apply(r7, r0, [r5]);
                  r5 = r5.SingleGestureName;
                  r5 = r5.Native;
                  if (!(r5 === r6)) {
                    return r1;
                  }
                  if (r4) {
                    r5 = r3.config;
                    r5 = r5.countNativeAsHandled;
                    r4 = r5 !== r1;
                  }
                  return r4;
                }
              }
            }
          }
          r0 = true;
          return r0;
        }
        return r1;
      }
      r4 = r3.gestures;
      r3 = r4.some;
      r2 = make23237(r2);
      r2 = Reflect.apply(r3, r4, [r2]);
      return r2;
    }, env);
  }

  // F11679 · useJSResponderHandler
  function make11679(env) {
    return H.capture(function useJSResponderHandler(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = H.scope(env);
      r8 = arg1;
      r3[0] = r8;
      r7 = arguments[1];
      r0 = void 0;
      if (!(!(r7 === r0))) {
        r7 = true;
      }
      r2 = env;
      r3[1] = r7;
      r3[2] = r0;
      r5 = r2[2];
      r6 = r5.use;
      r9 = r2[0];
      r4 = r2[1];
      r4 = r4[3];
      r4 = Reflect.apply(r9, r0, [r4]);
      r4 = r4.JSResponderContext;
      r4 = Reflect.apply(r6, r0, [r4]);
      r3[2] = r4;
      r6 = r5.useCallback;
      r5 = [];
      r5[0] = r4;
      r5[1] = r8;
      r5[2] = r7;
      r3 = make23238(r3);
      r3 = Reflect.apply(r6, r0, [r3, r5]);
      r0 = null;
      if (!(!(r4 == r0))) {
        r3 = r2[3];
      }
      r2 = {handleStartShouldSetResponder: null};
      r2.handleStartShouldSetResponder = r3;
      return r2;
    }, env);
  }

  // F11680 · ignoreResponderEvent
  function make11680(env) {
    return H.capture(function ignoreResponderEvent() {
      return false;
    }, env);
  }

  // F23237
  function make23237(env) {
    return H.capture(function fn23237(arg1) {
      const get_p = env.p;
      const value = get_p[4];
      const value2 = env[0];
      return value(arg1, value2);
    }, env);
  }

  // F23238
  function make23238(env) {
    return H.capture(function fn23238() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r6 = r2[0];
      r0 = void 0;
      if (!(r6 === r0)) {
        r3 = env.p;
        r5 = r3[4];
        r4 = r2[1];
        r4 = Reflect.apply(r5, r0, [r6, r4]);
        if (r4) {
          r4 = r3[0];
          r3 = r3[1];
          r3 = r3[3];
          r3 = Reflect.apply(r4, r0, [r3]);
          r3 = r3.updateResponderEventValue;
          r2 = r2[2];
          r1 = true;
          r2 = Reflect.apply(r3, r0, [r2, r1]);
        }
      }
      r1 = false;
      return r1;
    }, env);
  }

  return make1657(void 0);
};
