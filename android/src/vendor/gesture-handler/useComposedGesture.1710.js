// Metro 1710 · useComposedGesture
module.exports = function(H) {
  // F1711
  function make1711(env) {
    return H.capture(function module1710(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useComposedGesture = make11787(scope);
      return void 0;
    }, env);
  }

  // F11787 · useComposedGesture
  function make11787(env) {
    return H.capture(function useComposedGesture(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = H.scope(env);
            r11 = arg1;
            r5[0] = r11;
            r15 = 1;
            r7 = H.rest(arguments, r15);
            r1 = void 0;
            r5[1] = r1;
            r6 = r7.flatMap;
            r4 = make23359(r5);
            r6 = Reflect.apply(r6, r7, [r4]);
            r5[1] = r6;
            r7 = r6.flatMap;
            r4 = make23360(r3);
            r12 = Reflect.apply(r7, r6, [r4]);
            r4 = r3[0];
            r3 = r3[1];
            r7 = r3[0];
            r7 = Reflect.apply(r4, r1, [r7]);
            r7 = r7.containsDuplicates;
            r7 = Reflect.apply(r7, r1, [r12]);
            if (r7) { block = 378; continue; }
            r7 = {shouldUseReanimatedDetector: null, dispatchesAnimatedEvents: null};
            r9 = r6.some;
            r8 = make23361(r1);
            r8 = Reflect.apply(r9, r6, [r8]);
            r7.shouldUseReanimatedDetector = r8;
            r9 = r6.some;
            r8 = make23362(r1);
            r8 = Reflect.apply(r9, r6, [r8]);
            r7.dispatchesAnimatedEvents = r8;
            r8 = r7.shouldUseReanimatedDetector;
            if (!r8) { block = 161; continue; }
            r8 = r7.dispatchesAnimatedEvents;
            if (r8) { block = 327; continue; }
          case 161:
            r8 = r3[2];
            r8 = Reflect.apply(r4, r1, [r8]);
            r13 = r8.Reanimated;
            r2 = null;
            r2 = r13 == r2;
            r9 = void 0;
            if (r2) { block = 213; continue; }
            r10 = r13.useComposedEventHandler;
            r14 = r6.map;
            r8 = make23364(r1);
            r8 = Reflect.apply(r14, r6, [r8]);
            r9 = Reflect.apply(r10, r13, [r8]);
          case 213:
            r10 = r6.filter;
            r8 = make23365(r1);
            r10 = Reflect.apply(r10, r6, [r8]);
            r8 = r10.length;
            r0 = 0;
            r2 = r8 > r0;
            r8 = void 0;
            if (!r2) { block = 260; continue; }
            r10 = r10[0];
            r10 = r10.detectorCallbacks;
            r8 = r10.animatedEventHandler;
          case 260:
            r10 = make23363(r5);
            r5 = {handlerTags: null, type: null, config: null, detectorCallbacks: null, externalSimultaneousHandlers: null, gestures: null};
            r5.handlerTags = r12;
            r5.type = r11;
            r5.config = r7;
            r7 = {jsEventHandler: null, reanimatedEventHandler: null, animatedEventHandler: null};
            r7.jsEventHandler = r10;
            r7.reanimatedEventHandler = r9;
            r7.animatedEventHandler = r8;
            r5.detectorCallbacks = r7;
            r7 = [];
            r5.externalSimultaneousHandlers = r7;
            r5.gestures = r6;
            return r5;
          case 327:
            r5 = globalThis;
            r7 = H.globalValue("Error");
            r5 = r3[1];
            r5 = Reflect.apply(r4, r1, [r5]);
            r6 = r5.tagMessage;
            r5 = "Composed gestures cannot use both Reanimated and Animated events at the same time.";
            r15 = Reflect.apply(r6, r1, [r5]);
            r6 = void 0;
            r16 = r6;
            r5 = Reflect.construct(r7, [r15]);
            r5 = H.isObject(r5) ? r5 : r6;
            throw r5;
          case 378:
            r5 = globalThis;
            r5 = H.globalValue("Error");
            r3 = r3[1];
            r3 = Reflect.apply(r4, r1, [r3]);
            r4 = r3.tagMessage;
            r3 = "Each gesture can be used only once in the gesture composition.";
            r15 = Reflect.apply(r4, r1, [r3]);
            r4 = void 0;
            r16 = r4;
            r3 = Reflect.construct(r5, [r15]);
            r3 = H.isObject(r3) ? r3 : r4;
            throw r3;
        }
      }
    }, env);
  }

  // F23359
  function make23359(env) {
    return H.capture(function fn23359(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r1 = env.p;
            r3 = r1[0];
            r1 = r1[1];
            r1 = r1[0];
            r0 = void 0;
            r1 = Reflect.apply(r3, r0, [r1]);
            r1 = r1.isComposedGesture;
            r1 = Reflect.apply(r1, r0, [r2]);
            if (!r1) { block = 55; continue; }
            r1 = env;
            r3 = r2.type;
            r1 = r1[0];
            if (r3 === r1) { block = 65; continue; }
          case 55:
            r1 = [];
            r1[0] = r2;
            block = 71; continue;
          case 65:
            r1 = r2.gestures;
          case 71:
            return r1;
        }
      }
    }, env);
  }

  // F23360
  function make23360(env) {
    return H.capture(function fn23360(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = arg1;
      r3 = r1[0];
      r1 = r1[1];
      r1 = r1[0];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.isComposedGesture;
      r1 = Reflect.apply(r1, r0, [r2]);
      if (!(r1)) {
        r3 = r2.handlerTag;
        r1 = [];
        r1[0] = r3;
      } else {
        r1 = r2.handlerTags;
      }
      return r1;
    }, env);
  }

  // F23361
  function make23361(env) {
    return H.capture(function fn23361(arg1) {
      const get_config = arg1.config;
      return get_config.shouldUseReanimatedDetector;
    }, env);
  }

  // F23362
  function make23362(env) {
    return H.capture(function fn23362(arg1) {
      const get_config = arg1.config;
      return get_config.dispatchesAnimatedEvents;
    }, env);
  }

  // F23363 · jsEventHandler
  function make23363(env) {
    return H.capture(function jsEventHandler(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r0 = void 0;
              r4 = void 0;
              r1 = env;
              r5 = r1[1];
              r1 = r5;
              r2 = H.begin(r1);
            case 20:
              handler = -1;
              r5 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r6 = r2;
              if (r6 === r0) { block = 81; continue; }
              handler = 74;
              r4 = r5;
              r5 = r5.detectorCallbacks;
              r5 = r5.jsEventHandler;
              if (!r5) { block = 72; continue; }
              r5 = r4;
              r6 = r5.detectorCallbacks;
              r5 = r6.jsEventHandler;
              r5 = Reflect.apply(r5, r6, [r3]);
            case 72:
              handler = 74;
              block = 20; continue;
            case 74:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 81:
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

  // F23364
  function make23364(env) {
    return H.capture(function fn23364(arg1) {
      var r0, r1;
      r1 = arg1;
      r1 = r1.detectorCallbacks;
      r1 = r1.reanimatedEventHandler;
      if (!(r1)) {
        r1 = null;
      }
      return r1;
    }, env);
  }

  // F23365
  function make23365(env) {
    return H.capture(function fn23365(arg1) {
      const get_detectorCallbacks = arg1.detectorCallbacks;
      const get_animatedEventHandler = get_detectorCallbacks.animatedEventHandler;
      return get_animatedEventHandler !== void 0;
    }, env);
  }

  return make1711(void 0);
};
