// Metro 2928 · useChatPageWarmup
module.exports = function(H) {
  // F2929
  function make2929(env) {
    return H.capture(function module2928(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatPageWarmup = make18784(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F18784 · useChatPageWarmup
  function make18784(env) {
    return H.capture(function useChatPageWarmup(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r3 = H.scope(env);
      r6 = arg1;
      r11 = r6.api;
      r3[0] = r11;
      r7 = r6.sessionId;
      r3[1] = r7;
      r10 = r6.chatReady;
      r3[2] = r10;
      r8 = r6.newSession;
      r3[3] = r8;
      r5 = r6.historySettled;
      r4 = r6.contentSettled;
      r9 = r6.messagesLength;
      r3[4] = r9;
      r12 = r6.onReady;
      r1 = void 0;
      r3[5] = r1;
      r3[6] = r1;
      r3[7] = r1;
      r3[8] = r1;
      if (!(r4)) {
        if (r5) {
          r0 = 0;
          r5 = r9 > r0;
        }
        r4 = r5;
      }
      r5 = env;
      r3[5] = r4;
      r5 = r5[2];
      r6 = r5.useRef;
      r6 = Reflect.apply(r6, r1, [r12]);
      r3[6] = r6;
      r6.current = r12;
      r6 = r5.useRef;
      r2 = false;
      r6 = Reflect.apply(r6, r1, [r2]);
      r3[7] = r6;
      r12 = r5.useRef;
      r12 = Reflect.apply(r12, r1, [r7]);
      r13 = r12.current;
      if (!(r13 === r7)) {
        r12.current = r7;
        r6.current = r2;
      }
      r13 = r5.useEffect;
      r12 = [];
      r12[0] = r4;
      r12[1] = r9;
      r12[2] = r7;
      r6 = make29703(r3);
      r6 = Reflect.apply(r13, r1, [r6, r12]);
      r12 = r5.useRef;
      r6 = "";
      r6 = Reflect.apply(r12, r1, [r6]);
      r3[8] = r6;
      r6 = r5.useEffect;
      r5 = [];
      r5[0] = r11;
      r5[1] = r10;
      r5[2] = r9;
      r5[3] = r8;
      r5[4] = r7;
      r3 = make29704(r3);
      r3 = Reflect.apply(r6, r1, [r3, r5]);
      r3 = {contentReady: null};
      r3.contentReady = r4;
      return r3;
    }, env);
  }

  // F29703
  function make29703(env) {
    return H.capture(function fn29703() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[7];
      r4 = r3.current;
      if (!(r4)) {
        r4 = r2[4];
        r0 = 0;
        if (!(!(r4 === r0))) {
          r4 = r2[5];
          if (r4) {
            r4 = r3.current;
            if (!(r4)) {
              r1 = true;
              r3.current = r1;
              r3 = r2[6];
              r2 = r3.current;
              r1 = null;
              if (!(r2 == r1)) {
                r2 = Reflect.apply(r2, r3, []);
              }
            }
          }
        }
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F29704
  function make29704(env) {
    return H.capture(function fn29704() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r4 = r2[1];
            if (r4) { block = 14; continue; }
            r1 = void 0;
            return r1;
          case 14:
            r3 = r2[2];
            if (r3) { block = 25; continue; }
            r1 = void 0;
            return r1;
          case 25:
            r3 = r2[3];
            if (!r3) { block = 42; continue; }
            r3 = r2[4];
            r0 = 0;
            if (r3 === r0) { block = 106; continue; }
          case 42:
            r3 = r2[8];
            r5 = r3.current;
            if (r5 === r4) { block = 102; continue; }
            r3.current = r4;
            r3 = env.p;
            r5 = r3[0];
            r3 = r3[1];
            r3 = r3[1];
            r1 = void 0;
            r3 = Reflect.apply(r5, r1, [r3]);
            r3 = r3.refreshExtensionCards;
            r2 = make35472(r2);
            r2 = Reflect.apply(r3, r1, [r4, r2]);
            return r1;
          case 102:
            r1 = void 0;
            return r1;
          case 106:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F35472
  function make35472(env) {
    return H.capture(function fn35472(arg1) {
      const value = env[0];
      const get_extensionCards = value.extensionCards;
      return Reflect.apply(get_extensionCards, value, [arg1]);
    }, env);
  }

  return make2929(void 0);
};
