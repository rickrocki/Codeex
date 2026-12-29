// Metro 1670 · useClonedAndRemappedConfig
module.exports = function(H) {
  // F1671
  function make1671(env) {
    return H.capture(function module1670(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_resolveInternalConfigProps = make11718(scope);
      scope[3] = fn_resolveInternalConfigProps;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.prepareConfigForNativeSide = make11719(scope);
      exports.resolveInternalConfigProps = fn_resolveInternalConfigProps;
      exports.useClonedAndRemappedConfig = make11720(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const global_Map = H.globalValue("Map");
      const value3 = Reflect.construct(global_Map, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[4] = value4;
      scope[5] = make11721(void 0);
      return void 0;
    }, env);
  }

  // F11718 · resolveInternalConfigProps
  function make11718(env) {
    return H.capture(function resolveInternalConfigProps(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = arg1;
      r4 = r2[0];
      r2 = r2[1];
      r5 = r2[1];
      r0 = void 0;
      r5 = Reflect.apply(r4, r0, [r5]);
      r5 = r5.isTestEnv;
      r5 = Reflect.apply(r5, r0, []);
      if (r5) {
        r5 = r3.disableReanimated;
        if (!(!(r5 === r0))) {
          r1 = true;
          r3.disableReanimated = r1;
        }
      }
      r5 = r3.useAnimated;
      if (!(r5)) {
        r6 = r2[2];
        r6 = Reflect.apply(r4, r0, [r6]);
        r7 = r6.isNativeAnimatedEvent;
        r6 = r3.onUpdate;
        r5 = Reflect.apply(r7, r0, [r6]);
      }
      r3.dispatchesAnimatedEvents = r5;
      r5 = r3.dispatchesAnimatedEvents;
      if (r5) {
        r1 = true;
        r3.disableReanimated = r1;
      }
      r6 = r3.disableReanimated;
      r5 = !r6;
      if (!(r6)) {
        r6 = r2[3];
        r6 = Reflect.apply(r4, r0, [r6]);
        r6 = r6.Reanimated;
        r5 = r6 !== r0;
      }
      if (r5) {
        r6 = r2[4];
        r6 = Reflect.apply(r4, r0, [r6]);
        r6 = r6.hasWorkletEventHandlers;
        r5 = Reflect.apply(r6, r0, [r3]);
      }
      if (r5) {
        r6 = r3.dispatchesAnimatedEvents;
        r5 = !r6;
      }
      r3.shouldUseReanimatedDetector = r5;
      r2 = r2[2];
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.shouldHandleTouchEvents;
      r2 = Reflect.apply(r2, r0, [r3]);
      r3.needsPointerData = r2;
      return r0;
    }, env);
  }

  // F11719 · prepareConfigForNativeSide
  function make11719(env) {
    return H.capture(function prepareConfigForNativeSide(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r9 = env;
              r3 = arg2;
              r5 = void 0;
              r8 = void 0;
              r7 = void 0;
              r6 = void 0;
              r1 = r9[0];
              r11 = r1;
              r0 = r9[1];
              r10 = r0;
              r0 = r0[5];
              r0 = Reflect.apply(r1, r5, [r0]);
              r0 = r0.applyProductionTestIDFilter;
              r0 = Reflect.apply(r0, r5, []);
              r1 = r3.shouldUseReanimatedDetector;
              if (!r1) { block = 91; continue; }
              r2 = r11;
              r0 = r10;
              r0 = r0[4];
              r0 = Reflect.apply(r2, r5, [r0]);
              r2 = r0.maybeUnpackValue;
              r0 = r3.runOnJS;
              r0 = Reflect.apply(r2, r5, [r0]);
              r1 = !r0;
            case 91:
              handler = -1;
              r4 = arg1;
              r0 = {dispatchesReanimatedEvents: null};
              r0.dispatchesReanimatedEvents = r1;
              r2 = r11;
              r1 = r10;
              r1 = r1[5];
              r1 = Reflect.apply(r2, r5, [r1]);
              r2 = r1.PropsWhiteLists;
              r1 = r2.get;
              r4 = Reflect.apply(r1, r2, [r4]);
              r1 = null;
              if (!(r4 == r1)) { block = 162; continue; }
              r2 = r11;
              r1 = r10;
              r1 = r1[5];
              r1 = Reflect.apply(r2, r5, [r1]);
              r4 = r1.EMPTY_WHITE_LIST;
            case 162:
              handler = -1;
              r1 = globalThis;
              r2 = H.globalValue("Object");
              r1 = r2.entries;
              r1 = Reflect.apply(r1, r2, [r3]);
              r3 = r1;
              r2 = H.begin(r3);
              r1 = "hitSlop";
            case 190:
              handler = -1;
              r12 = r3;
              step = H.next(r2); if (step) { r13 = step.value; } else { r2 = r13 = void 0; };
              r12 = r2;
              if (r12 === r5) { block = 466; continue; }
              handler = 459;
              r15 = r13;
              r12 = H.begin(r15);
              r13 = r15;
              step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
              r13 = r12;
              r13 = r13 === r5;
              r14 = void 0;
              if (r13) { block = 235; continue; }
              r14 = r16;
            case 235:
              handler = 459;
              r8 = r14;
              r14 = void 0;
              if (r13) { block = 268; continue; }
              step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
              r15 = r12;
              r15 = r15 === r5;
              r14 = void 0;
              r13 = r15;
              if (r15) { block = 268; continue; }
              r14 = r16;
              r13 = r15;
            case 268:
              handler = 459;
              r7 = r14;
              if (r13) { block = 277; continue; }
              H.close(r12, false);
            case 277:
              handler = 459;
              r13 = r9[0];
              r11 = r13;
              r12 = r9[1];
              r10 = r12;
              r12 = r12[5];
              r12 = Reflect.apply(r13, r5, [r12]);
              r14 = r12.allowedNativeProps;
              r13 = r14.has;
              r12 = r8;
              r12 = Reflect.apply(r13, r14, [r12]);
              if (r12) { block = 380; continue; }
              r13 = r4.has;
              r12 = r8;
              r12 = Reflect.apply(r13, r4, [r12]);
              if (r12) { block = 380; continue; }
              r13 = r11;
              r12 = r10;
              r12 = r12[5];
              r12 = Reflect.apply(r13, r5, [r12]);
              r14 = r12.PropsToFilter;
              r13 = r14.has;
              r12 = r8;
              r12 = Reflect.apply(r13, r14, [r12]);
              if (!r12) { block = 454; continue; }
              block = 190; continue;
            case 380:
              handler = 459;
              r13 = r11;
              r12 = r10;
              r12 = r12[4];
              r12 = Reflect.apply(r13, r5, [r12]);
              r13 = r12.maybeUnpackValue;
              r12 = r7;
              r6 = Reflect.apply(r13, r5, [r12]);
              r13 = r8;
              if (r13 === r1) { block = 421; continue; }
              r12 = r6;
              block = 450; continue;
            case 421:
              handler = 459;
              r15 = r11;
              r14 = r10;
              r14 = r14[6];
              r14 = Reflect.apply(r15, r5, [r14]);
              r15 = r14.normalizeHitSlop;
              r14 = r6;
              r12 = Reflect.apply(r15, r5, [r14]);
            case 450:
              handler = 459;
              r0[r13] = r12;
            case 454:
              handler = 459;
              block = 190; continue;
            case 459:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 466:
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

  // F11720 · useClonedAndRemappedConfig
  function make11720(env) {
    return H.capture(function useClonedAndRemappedConfig(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r1 = H.scope(env);
      r6 = arg1;
      r1[0] = r6;
      r5 = arguments[1];
      r0 = void 0;
      if (!(!(r5 === r0))) {
        r5 = r2[4];
      }
      r1[1] = r5;
      r4 = arguments[2];
      if (!(!(r4 === r0))) {
        r4 = r2[5];
      }
      r1[2] = r4;
      r2 = r2[2];
      r3 = r2.useMemo;
      r2 = [];
      r2[0] = r6;
      r2[1] = r5;
      r2[2] = r4;
      r1 = make23255(r1);
      r1 = Reflect.apply(r3, r0, [r1, r2]);
      return r1;
    }, env);
  }

  // F11721 · DEFAULT_PROPS_TRANSFORMER
  function make11721(env) {
    return H.capture(function DEFAULT_PROPS_TRANSFORMER(arg1) {
      return arg1;
    }, env);
  }

  // F23254
  function make23254(env) {
    return H.capture(function fn23254(arg1, arg2) {
      var r0, r1, r2, r3, r4;
      r2 = arg2;
      r1 = env;
      r1 = r1[0];
      r0 = r2 in r1;
      if (r0) {
        r4 = arg1;
        r3 = r1[r2];
        r1[r4] = r3;
        r0 = delete r1[r2];
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23255
  function make23255(env) {
    return H.capture(function fn23255() {
      const value = env[0];
      const value2 = {};
      H.spread(value2, value);
      const value3 = env[2];
      const value4 = env[1];
      const scope = H.scope(null);
      scope[0] = value2;
      const get_forEach = value4.forEach;
      const value5 = make23254(scope);
      Reflect.apply(get_forEach, value4, [value5]);
      const value6 = value3(value2);
      const get_p = env.p;
      const value7 = get_p[3];
      value7(value6);
      return value6;
    }, env);
  }

  return make1671(void 0);
};
