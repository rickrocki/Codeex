// Metro 1615 · useDetectorUpdater
module.exports = function(H) {
  // F1616
  function make1616(env) {
    return H.capture(function module1615(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useDetectorUpdater = make11558(scope);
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
      return void 0;
    }, env);
  }

  // F11558 · useDetectorUpdater
  function make11558(env) {
    return H.capture(function useDetectorUpdater(arg1, arg2, arg3, arg4, arg5) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_useForceRender = value4.useForceRender;
      const value5 = get_useForceRender();
      scope[5] = value5;
      const value6 = env[2];
      const get_useCallback = value6.useCallback;
      const value7 = [];
      value7[0] = value5;
      value7[1] = arg4;
      value7[2] = arg3;
      value7[3] = arg2;
      value7[4] = arg1;
      value7[5] = arg5;
      const value8 = make23177(scope);
      return get_useCallback(value8, value7);
    }, env);
  }

  // F23177
  function make23177(env) {
    return H.capture(function fn23177(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = env.p;
            r4 = r3[3];
            r7 = r4.default;
            r6 = r3[0];
            r5 = r3[1];
            r3 = r5[4];
            r0 = void 0;
            r3 = Reflect.apply(r6, r0, [r3]);
            r8 = r3.resolveHostInstance;
            r3 = r2[0];
            r4 = r3.viewRef;
            r4 = Reflect.apply(r8, r0, [r4]);
            r4 = Reflect.apply(r7, r0, [r4]);
            r7 = r3.previousViewTag;
            r1 = r4 !== r7;
            if (r1) { block = 142; continue; }
            r7 = r5[5];
            r7 = Reflect.apply(r6, r0, [r7]);
            r7 = r7.needsToReattach;
            r10 = r2[1];
            r9 = r2[2];
            r7 = Reflect.apply(r7, r0, [r10, r9]);
            if (r7) { block = 142; continue; }
            r7 = arg1;
            if (r7) { block = 253; continue; }
            r7 = r5[8];
            r7 = Reflect.apply(r6, r0, [r7]);
            r8 = r7.updateHandlers;
            r7 = r2[3];
            r7 = Reflect.apply(r8, r0, [r10, r7, r9]);
            block = 253; continue;
          case 142:
            r7 = r5[6];
            r7 = Reflect.apply(r6, r0, [r7]);
            r8 = r7.dropHandlers;
            r7 = r2[1];
            r8 = Reflect.apply(r8, r0, [r7]);
            r5 = r5[7];
            r5 = Reflect.apply(r6, r0, [r5]);
            r6 = r5.attachHandlers;
            r5 = {preparedGesture: null, gestureConfig: null, gesturesToAttach: null, webEventHandlersRef: null, viewTag: null};
            r5.preparedGesture = r7;
            r7 = r2[3];
            r5.gestureConfig = r7;
            r7 = r2[2];
            r5.gesturesToAttach = r7;
            r7 = r2[4];
            r5.webEventHandlersRef = r7;
            r5.viewTag = r4;
            r5 = Reflect.apply(r6, r0, [r5]);
            if (!r1) { block = 253; continue; }
            r3.previousViewTag = r4;
            r1 = true;
            r3.forceRebuildReanimatedEvent = r1;
            r2 = r2[5];
            r2 = Reflect.apply(r2, r0, []);
          case 253:
            return r0;
        }
      }
    }, env);
  }

  return make1616(void 0);
};
