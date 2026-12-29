// Metro 1574 · transformIntoHandlerTags
module.exports = function(H) {
  // F1575
  function make1575(env) {
    return H.capture(function module1574(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make11402(void 0);
      const fn_transformIntoHandlerTags = make11404(scope);
      scope[5] = fn_transformIntoHandlerTags;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.filterConfig = make11403(scope);
      exports.findNodeHandle = make11405(scope);
      exports.scheduleFlushOperations = make11406(scope);
      exports.scheduleOperationToBeFlushed = make11407(scope);
      exports.selectProperties = void 0;
      exports.transformIntoHandlerTags = fn_transformIntoHandlerTags;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const get_default = imported2.default;
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      const value5 = Reflect.apply(get_default, imported2, [imported3]);
      scope[3] = value5;
      exports.selectProperties = make11408(void 0);
      const value6 = [];
      scope[6] = value6;
      scope[7] = false;
      return void 0;
    }, env);
  }

  // F11402 · isConfigParam
  function make11402(env) {
    return H.capture(function isConfigParam(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r1 = void 0;
      r0 = r4 !== r1;
      if (r0) {
        r3 = globalThis;
        r3 = H.globalValue("Object");
        r3 = Reflect.apply(r3, r1, [r4]);
        r1 = r4 !== r3;
        if (!(r1)) {
          r3 = "__isNative";
          r2 = r3 in r4;
          r1 = !r2;
        }
        r0 = r1;
      }
      r4 = arg2;
      if (r0) {
        r3 = "onHandlerStateChange";
        r0 = r4 !== r3;
      }
      if (r0) {
        r3 = "onGestureEvent";
        r0 = r4 !== r3;
      }
      return r0;
    }, env);
  }

  // F11403 · filterConfig
  function make11403(env) {
    return H.capture(function filterConfig(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r10 = env;
              r9 = arg1;
              r2 = arguments[2];
              r8 = void 0;
              if (!(r2 === r8)) { block = 17; continue; }
              r2 = {};
            case 17:
              handler = -1;
              r1 = arg2;
              r7 = void 0;
              r6 = void 0;
              r0 = {};
              r15 = r0;
              r14 = r2;
              r2 = H.spread(r15, r14);
              r5 = r1;
              r2 = H.begin(r5);
              r4 = "hitSlop";
              r3 = "waitFor";
              r1 = "simultaneousHandlers";
            case 54:
              handler = -1;
              r11 = r5;
              step = H.next(r2); if (step) { r13 = step.value; } else { r2 = r13 = void 0; };
              r11 = r2;
              if (r11 === r8) { block = 180; continue; }
              handler = 173;
              r7 = r13;
              r12 = r9[r13];
              r6 = r12;
              r11 = r10[4];
              r11 = Reflect.apply(r11, r8, [r12, r13]);
              if (!r11) { block = 171; continue; }
              r11 = r7;
              if (r11 === r1) { block = 145; continue; }
              r11 = r7;
              if (r11 === r3) { block = 145; continue; }
              r11 = r7;
              if (!(r11 === r4)) { block = 161; continue; }
              r12 = r10[0];
              r11 = r10[1];
              r11 = r11[3];
              r11 = Reflect.apply(r12, r8, [r11]);
              r12 = r11.normalizeHitSlop;
              r11 = r6;
              r6 = Reflect.apply(r12, r8, [r11]);
              block = 161; continue;
            case 145:
              handler = 173;
              r12 = r10[5];
              r11 = r7;
              r11 = r9[r11];
              r6 = Reflect.apply(r12, r8, [r11]);
            case 161:
              handler = 173;
              r12 = r7;
              r11 = r6;
              r0[r12] = r11;
            case 171:
              handler = 173;
              block = 54; continue;
            case 173:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 180:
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

  // F11404 · transformIntoHandlerTags
  function make11404(env) {
    return H.capture(function transformIntoHandlerTags(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_toArray = value4.toArray;
      const value5 = get_toArray(arg1);
      const get_map = value5.map;
      const value6 = make23125(env);
      const value7 = Reflect.apply(get_map, value5, [value6]);
      const get_filter = value7.filter;
      const value8 = make23126(void 0);
      return Reflect.apply(get_filter, value7, [value8]);
    }, env);
  }

  // F11405 · findNodeHandle
  function make11405(env) {
    return H.capture(function findNodeHandle(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r1 = r1[2];
      r2 = r1.findNodeHandle;
      r0 = void 0;
      r1 = arg1;
      r1 = Reflect.apply(r2, r0, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = null;
      }
      return r1;
    }, env);
  }

  // F11406 · scheduleFlushOperations
  function make11406(env) {
    return H.capture(function scheduleFlushOperations() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r0 = r1[7];
      if (!(r0)) {
        r0 = true;
        r1[7] = r0;
        r3 = r1[0];
        r2 = r1[1];
        r2 = r2[6];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r2.ghQueueMicrotask;
        r1 = make23127(r1);
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F11407 · scheduleOperationToBeFlushed
  function make11407(env) {
    return H.capture(function scheduleOperationToBeFlushed(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r4 = r1[6];
      r3 = r4.push;
      r2 = arg1;
      r2 = Reflect.apply(r3, r4, [r2]);
      r0 = r1[7];
      if (!(r0)) {
        r0 = true;
        r1[7] = r0;
        r3 = r1[0];
        r2 = r1[1];
        r2 = r2[6];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r2.ghQueueMicrotask;
        r1 = make23127(r1);
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F11408 · selectProperties
  function make11408(env) {
    return H.capture(function selectProperties(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const global_Object = H.globalValue("Object");
      const get_fromEntries = global_Object.fromEntries;
      const get_filter = arg2.filter;
      const value = make23128(scope);
      const value2 = Reflect.apply(get_filter, arg2, [value]);
      const get_map = value2.map;
      const value3 = make23129(scope);
      const value4 = Reflect.apply(get_map, value2, [value3]);
      return Reflect.apply(get_fromEntries, global_Object, [value4]);
    }, env);
  }

  // F23125
  function make23125(env) {
    return H.capture(function fn23125(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r4 = arg1;
      r5 = r3[0];
      r3 = r3[1];
      r3 = r3[5];
      r1 = void 0;
      r3 = Reflect.apply(r5, r1, [r3]);
      r3 = r3.handlerIDToTag;
      r3 = r3[r4];
      if (!(r3)) {
        r5 = r4.current;
        r2 = null;
        r2 = r5 == r2;
        r4 = void 0;
        if (!(r2)) {
          r4 = r5.handlerTag;
        }
        r3 = r4;
      }
      if (!(r3)) {
        r3 = -1;
      }
      return r3;
    }, env);
  }

  // F23126
  function make23126(env) {
    return H.capture(function fn23126(arg1) {
      return arg1 > 0;
    }, env);
  }

  // F23127
  function make23127(env) {
    return H.capture(function fn23127() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r0 = r2[6];
              r1 = r0;
              r3 = H.begin(r1);
              r0 = void 0;
            case 15:
              handler = -1;
              r4 = r1;
              step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
              r5 = r3;
              if (r5 === r0) { block = 42; continue; }
              handler = 35;
              r4 = Reflect.apply(r4, r0, []);
              block = 15; continue;
            case 35:
              handler = -1;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 42:
              handler = -1;
              r1 = [];
              r2[6] = r1;
              r1 = r2[3];
              r3 = r1.default;
              r1 = r3.flushOperations;
              r1 = Reflect.apply(r1, r3, []);
              r1 = false;
              r2[7] = r1;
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

  // F23128
  function make23128(env) {
    return H.capture(function fn23128(arg1) {
      const value = env[0];
      return arg1 in value;
    }, env);
  }

  // F23129
  function make23129(env) {
    return H.capture(function fn23129(arg1) {
      const value = [];
      value[0] = arg1;
      const value2 = env[0];
      const value3 = value2[arg1];
      value[1] = value3;
      return value;
    }, env);
  }

  return make1575(void 0);
};
