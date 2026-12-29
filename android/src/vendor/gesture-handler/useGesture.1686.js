// Metro 1686 · useGesture
module.exports = function(H) {
  // F1687
  function make1687(env) {
    return H.capture(function module1686(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useGesture = make11751(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F11751 · useGesture
  function make11751(env) {
    return H.capture(function useGesture(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r1 = env;
      r3 = H.scope(env);
      r6 = arg1;
      r3[0] = r6;
      r7 = arg2;
      r3[1] = r7;
      r4 = r1[2];
      r8 = r4.useMemo;
      r0 = void 0;
      r5 = [];
      r2 = make23284(r1);
      r8 = Reflect.apply(r8, r0, [r2, r5]);
      r3[2] = r8;
      r9 = r4.useMemo;
      r5 = [];
      r2 = make23285(r3);
      r5 = Reflect.apply(r9, r0, [r2, r5]);
      r2 = r7.disableReanimated;
      if (!(!(r2 === r5))) {
        r5 = r1[0];
        r2 = r1[1];
        r9 = r2[3];
        r9 = Reflect.apply(r5, r0, [r9]);
        r9 = r9.useGestureCallbacks;
        r9 = Reflect.apply(r9, r0, [r8, r7]);
        r12 = r9.jsEventHandler;
        r3[3] = r12;
        r11 = r9.reanimatedEventHandler;
        r3[4] = r11;
        r10 = r9.animatedEventHandler;
        r3[5] = r10;
        r9 = r7.shouldUseReanimatedDetector;
        if (r9) {
          if (!(r11)) {
            r9 = globalThis;
            r9 = H.globalValue("Error");
            r2 = r2[2];
            r2 = Reflect.apply(r5, r0, [r2]);
            r5 = r2.tagMessage;
            r2 = "Failed to create reanimated event handlers.";
            r14 = Reflect.apply(r5, r0, [r2]);
            r5 = void 0;
            r15 = r5;
            r2 = Reflect.construct(r9, [r14]);
            r2 = H.isObject(r2) ? r2 : r5;
            throw r2;
          }
        }
        r9 = r4.useMemo;
        r5 = [];
        r5[0] = r8;
        r2 = r7.simultaneousWith;
        r5[1] = r2;
        r2 = r7.requireToFail;
        r5[2] = r2;
        r2 = r7.block;
        r5[3] = r2;
        r2 = make23286(r3);
        r2 = Reflect.apply(r9, r0, [r2, r5]);
        r3[6] = r2;
        r9 = r4.useMemo;
        r5 = [];
        r5[0] = r8;
        r5[1] = r6;
        r5[2] = r7;
        r5[3] = r12;
        r5[4] = r11;
        r5[5] = r10;
        r5[6] = r2;
        r2 = make23287(r3);
        r2 = Reflect.apply(r9, r0, [r2, r5]);
        r3[7] = r2;
        r10 = r4.useEffect;
        r9 = [];
        r9[0] = r6;
        r9[1] = r8;
        r5 = make23288(r3);
        r5 = Reflect.apply(r10, r0, [r5, r9]);
        r5 = r4.useEffect;
        r4 = [];
        r4[0] = r8;
        r4[1] = r7;
        r4[2] = r6;
        r4[3] = r2;
        r3 = make23289(r3);
        r3 = Reflect.apply(r5, r0, [r3, r4]);
        return r2;
      }
      r2 = globalThis;
      r3 = H.globalValue("Error");
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[2];
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.tagMessage;
      r1 = "The \"disableReanimated\" property must not be changed after the handler is created.";
      r14 = Reflect.apply(r2, r0, [r1]);
      r2 = void 0;
      r15 = r2;
      r1 = Reflect.construct(r3, [r14]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F23284
  function make23284(env) {
    return H.capture(function fn23284() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_getNextHandlerTag = value4.getNextHandlerTag;
      return get_getNextHandlerTag();
    }, env);
  }

  // F23285
  function make23285(env) {
    return H.capture(function fn23285() {
      const value = env[1];
      return value.disableReanimated;
    }, env);
  }

  // F23286
  function make23286(env) {
    return H.capture(function fn23286() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_prepareRelations = value4.prepareRelations;
      const value5 = {simultaneousWith: null, requireToFail: null, block: null};
      const value6 = env[1];
      const get_simultaneousWith = value6.simultaneousWith;
      value5.simultaneousWith = get_simultaneousWith;
      const get_requireToFail = value6.requireToFail;
      value5.requireToFail = get_requireToFail;
      const get_block = value6.block;
      value5.block = get_block;
      const value7 = env[2];
      return get_prepareRelations(value5, value7);
    }, env);
  }

  // F23287
  function make23287(env) {
    return H.capture(function fn23287() {
      const value = {handlerTag: null, type: null, config: null, detectorCallbacks: null, gestureRelations: null};
      const value2 = env[2];
      value.handlerTag = value2;
      const value3 = env[0];
      value.type = value3;
      const value4 = env[1];
      value.config = value4;
      const value5 = {jsEventHandler: null, animatedEventHandler: null, reanimatedEventHandler: null};
      const value6 = env[3];
      value5.jsEventHandler = value6;
      const value7 = env[5];
      value5.animatedEventHandler = value7;
      const value8 = env[4];
      value5.reanimatedEventHandler = value8;
      value.detectorCallbacks = value5;
      const value9 = env[6];
      value.gestureRelations = value9;
      const global_Object = H.globalValue("Object");
      const get_defineProperties = global_Object.defineProperties;
      const value10 = {type: null, config: null, detectorCallbacks: null, gestureRelations: null};
      const value11 = {enumerable: false};
      value10.type = value11;
      const value12 = {enumerable: false};
      value10.config = value12;
      const value13 = {enumerable: false};
      value10.detectorCallbacks = value13;
      const value14 = {enumerable: false};
      value10.gestureRelations = value14;
      Reflect.apply(get_defineProperties, global_Object, [value, value10]);
      return value;
    }, env);
  }

  // F23288
  function make23288(env) {
    return H.capture(function fn23288() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_NativeProxy = value4.NativeProxy;
      const get_createGestureHandler = get_NativeProxy.createGestureHandler;
      const value5 = env[0];
      const value6 = env[2];
      const value7 = {};
      Reflect.apply(get_createGestureHandler, get_NativeProxy, [value5, value6, value7]);
      const value8 = value2[6];
      const value9 = value(value8);
      const get_scheduleFlushOperations = value9.scheduleFlushOperations;
      get_scheduleFlushOperations();
      return make32050(env);
    }, env);
  }

  // F23289
  function make23289(env) {
    return H.capture(function fn23289() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_prepareConfigForNativeSide = value4.prepareConfigForNativeSide;
      const value5 = env[0];
      const value6 = env[1];
      const value7 = get_prepareConfigForNativeSide(value5, value6);
      const value8 = value2[5];
      const value9 = value(value8);
      const get_NativeProxy = value9.NativeProxy;
      const get_setGestureHandlerConfig = get_NativeProxy.setGestureHandlerConfig;
      const value10 = env[2];
      Reflect.apply(get_setGestureHandlerConfig, get_NativeProxy, [value10, value7]);
      scope[0] = false;
      const value11 = value2[6];
      const value12 = value(value11);
      const get_scheduleOperationToBeFlushed = value12.scheduleOperationToBeFlushed;
      const value13 = make32051(scope);
      get_scheduleOperationToBeFlushed(value13);
      const value14 = value2[6];
      const value15 = value(value14);
      const get_scheduleFlushOperations = value15.scheduleFlushOperations;
      get_scheduleFlushOperations();
      const value16 = value2[7];
      const value17 = value(value16);
      const get_registerGesture = value17.registerGesture;
      const value18 = env[7];
      get_registerGesture(value10, value18);
      return make32052(scope);
    }, env);
  }

  // F32050
  function make32050(env) {
    return H.capture(function fn32050() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_NativeProxy = value4.NativeProxy;
      const get_dropGestureHandler = get_NativeProxy.dropGestureHandler;
      const value5 = env[2];
      Reflect.apply(get_dropGestureHandler, get_NativeProxy, [value5]);
      const value6 = value2[6];
      const value7 = value(value6);
      const get_scheduleFlushOperations = value7.scheduleFlushOperations;
      get_scheduleFlushOperations();
      return void 0;
    }, env);
  }

  // F32051
  function make32051(env) {
    return H.capture(function fn32051() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r0 = r1[0];
      if (!(r0)) {
        r1 = env.p.p;
        r2 = r1[0];
        r1 = r1[1];
        r1 = r1[4];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        r3 = r1.bindSharedValues;
        r1 = env.p;
        r2 = r1[1];
        r1 = r1[2];
        r1 = Reflect.apply(r3, r0, [r2, r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F32052
  function make32052(env) {
    return H.capture(function fn32052() {
      env[0] = true;
      const value = env.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[4];
      const value5 = value2(value4);
      const get_unbindSharedValues = value5.unbindSharedValues;
      const get_p = env.p;
      const value6 = get_p[1];
      const value7 = get_p[2];
      get_unbindSharedValues(value6, value7);
      const value8 = value3[7];
      const value9 = value2(value8);
      const get_unregisterGesture = value9.unregisterGesture;
      get_unregisterGesture(value7);
      return void 0;
    }, env);
  }

  return make1687(void 0);
};
