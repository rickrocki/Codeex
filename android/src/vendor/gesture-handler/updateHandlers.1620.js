// Metro 1620 · updateHandlers
module.exports = function(H) {
  // F1621
  function make1621(env) {
    return H.capture(function module1620(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.updateHandlers = make11566(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      return void 0;
    }, env);
  }

  // F11566 · updateHandlers
  function make11566(env) {
    return H.capture(function updateHandlers(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r5 = H.scope(env);
            r7 = arg1;
            r5[0] = r7;
            r10 = arg2;
            r9 = arg3;
            r5[1] = r9;
            r8 = r10.prepare;
            r8 = Reflect.apply(r8, r10, []);
            r8 = r9.length;
            r0 = 0;
            r4 = r0 < r8;
            r2 = 1;
            r3 = void 0;
            if (!r4) { block = 164; continue; }
          case 52:
            r8 = r7.attachedGestures;
            r8 = r8[r0];
            r11 = r6[0];
            r10 = r6[1];
            r10 = r10[2];
            r10 = Reflect.apply(r11, r3, [r10]);
            r10 = r10.checkGestureCallbacksForWorklets;
            r10 = Reflect.apply(r10, r3, [r8]);
            r10 = r9[r0];
            r11 = r10.handlerTag;
            r10 = r8.handlerTag;
            r1 = r0;
            if (r11 === r10) { block = 151; continue; }
            r11 = r9[r1];
            r10 = r8.handlerTag;
            r11.handlerTag = r10;
            r10 = r9[r1];
            r10 = r10.handlers;
            r8 = r8.handlerTag;
            r10.handlerTag = r8;
          case 151:
            r0 = r1 + r2;
            r8 = r9.length;
            if (r0 < r8) { block = 52; continue; }
          case 164:
            r8 = r7.attachedGestures;
            r5[2] = r8;
            r4 = true;
            r7.hasExternalRelations = r4;
            r7 = r6[0];
            r6 = r6[1];
            r6 = r6[3];
            r6 = Reflect.apply(r7, r3, [r6]);
            r6 = r6.ghQueueMicrotask;
            r5 = make23182(r5);
            r5 = Reflect.apply(r6, r3, [r5]);
            return r3;
        }
      }
    }, env);
  }

  // F23182
  function make23182(env) {
    return H.capture(function fn23182() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r9 = r10[0];
            r11 = r9.isMounted;
            if (r11) { block = 20; continue; }
            r4 = void 0;
            return r4;
          case 20:
            r13 = r10[2];
            r9 = r9.attachedGestures;
            if (!(r13 === r9)) { block = 528; continue; }
            r11 = r13.length;
            r12 = r10[1];
            r9 = r12.length;
            r5 = r11 !== r9;
            r9 = r12.length;
            r0 = 0;
            r3 = r0 < r9;
            r9 = env.p;
            r4 = void 0;
            r2 = 1;
            r7 = r5;
            if (!r3) { block = 407; continue; }
          case 83:
            r14 = r10[2];
            r18 = r14[r0];
            r11 = r18.handlers;
            r16 = r11.gestureId;
            r15 = r10[1];
            r11 = r15[r0];
            r11 = r11.handlers;
            r11 = r11.gestureId;
            r1 = r0;
            r6 = r5;
            r3 = r6;
            if (r16 === r11) { block = 163; continue; }
            r11 = r15[r1];
            r11 = r11.shouldUseReanimated;
            if (r11) { block = 161; continue; }
            r11 = r18.shouldUseReanimated;
            r3 = r6;
            if (!r11) { block = 163; continue; }
          case 161:
            r3 = true;
          case 163:
            r11 = r15[r1];
            r11 = r11.config;
            r18.config = r11;
            r11 = r15[r1];
            r11 = r11.handlers;
            r18.handlers = r11;
            r11 = r9[2];
            r20 = r11.default;
            r19 = r20.setGestureHandlerConfig;
            r17 = r18.handlerTag;
            r21 = r9[0];
            r16 = r9[1];
            r16 = r16[4];
            r16 = Reflect.apply(r21, r4, [r16]);
            r22 = r16.filterConfig;
            r21 = r18.config;
            r23 = r9[0];
            r16 = r9[1];
            r16 = r16[2];
            r16 = Reflect.apply(r23, r4, [r16]);
            r16 = r16.ALLOWED_PROPS;
            r16 = Reflect.apply(r22, r4, [r21, r16]);
            r16 = Reflect.apply(r19, r20, [r17, r16]);
            r19 = r11.default;
            r17 = r19.configureRelations;
            r16 = r18.handlerTag;
            r20 = r9[0];
            r11 = r9[1];
            r11 = r11[2];
            r11 = Reflect.apply(r20, r4, [r11]);
            r11 = r11.extractGestureRelations;
            r11 = Reflect.apply(r11, r4, [r18]);
            r11 = Reflect.apply(r17, r19, [r16, r11]);
            r16 = r9[0];
            r11 = r9[1];
            r11 = r11[5];
            r11 = Reflect.apply(r16, r4, [r11]);
            r17 = r11.registerHandler;
            r16 = r18.handlerTag;
            r11 = r18.config;
            r11 = r11.testId;
            r11 = Reflect.apply(r17, r4, [r16, r18, r11]);
            r0 = r1 + r2;
            r11 = r15.length;
            r5 = r3;
            r7 = r5;
            r12 = r15;
            r13 = r14;
            if (r0 < r11) { block = 83; continue; }
          case 407:
            r10 = r10[0];
            r14 = r9[0];
            r11 = r9[1];
            r11 = r11[2];
            r11 = Reflect.apply(r14, r4, [r11]);
            r11 = r11.hasExternalRelations;
            r11 = Reflect.apply(r11, r4, [r12]);
            r10.hasExternalRelations = r11;
            r11 = r10.animatedHandlers;
            if (!r11) { block = 499; continue; }
            if (!r7) { block = 499; continue; }
            r12 = r13.filter;
            r11 = make32020(r4);
            r13 = Reflect.apply(r12, r13, [r11]);
            r12 = r13.map;
            r11 = make32021(r4);
            r11 = Reflect.apply(r12, r13, [r11]);
            r10 = r10.animatedHandlers;
            r10.value = r11;
          case 499:
            r10 = r9[0];
            r9 = r9[1];
            r9 = r9[4];
            r9 = Reflect.apply(r10, r4, [r9]);
            r9 = r9.scheduleFlushOperations;
            r9 = Reflect.apply(r9, r4, []);
            return r4;
          case 528:
            r4 = void 0;
            return r4;
        }
      }
    }, env);
  }

  // F32020
  function make32020(env) {
    return H.capture(function fn32020(arg1) {
      return arg1.shouldUseReanimated;
    }, env);
  }

  // F32021
  function make32021(env) {
    return H.capture(function fn32021(arg1) {
      return arg1.handlers;
    }, env);
  }

  return make1621(void 0);
};
