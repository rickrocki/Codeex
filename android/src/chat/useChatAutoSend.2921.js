// Metro 2921 · useChatAutoSend
module.exports = function(H) {
  // F2922
  function make2922(env) {
    return H.capture(function module2921(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatAutoSend = make18772(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F18772 · useChatAutoSend
  function make18772(env) {
    return H.capture(function useChatAutoSend(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r8 = H.scope(env);
            r4 = arg1;
            r6 = r3[0];
            r5 = r3[1];
            r5 = r5[1];
            r1 = void 0;
            r5 = Reflect.apply(r6, r1, [r5]);
            r5 = r5.c;
            r0 = 21;
            r5 = Reflect.apply(r5, r1, [r0]);
            r14 = r4.autoSend;
            r8[0] = r14;
            r12 = r4.sessionId;
            r8[1] = r12;
            r15 = r4.send;
            r8[2] = r15;
            r17 = r4.onAutoSendDone;
            r8[3] = r17;
            r16 = r4.onCollectForwardedMentions;
            r8[4] = r16;
            r13 = r4.dropPendingRow;
            r8[5] = r13;
            r10 = r4.setInput;
            r8[6] = r10;
            r11 = r4.setAttachments;
            r8[7] = r11;
            r18 = r4.forwardedFiles;
            r3 = r3[2];
            r4 = r3.useRef;
            r2 = false;
            r4 = Reflect.apply(r4, r1, [r2]);
            r8[8] = r4;
            r4 = r3.useRef;
            r4 = Reflect.apply(r4, r1, [r2]);
            r8[9] = r4;
            r4 = r3.useRef;
            r2 = null;
            r6 = Reflect.apply(r4, r1, [r2]);
            r8[10] = r6;
            r4 = r5[0];
            if (!(r4 === r14)) { block = 222; continue; }
            r4 = r5[1];
            if (!(r4 === r17)) { block = 222; continue; }
            r4 = r5[2];
            if (!(r4 === r16)) { block = 222; continue; }
            r4 = r5[3];
            if (!(r4 === r15)) { block = 222; continue; }
            r4 = r5[4];
            if (!(r4 === r12)) { block = 222; continue; }
            r9 = r5[5];
            block = 271; continue;
          case 222:
            r4 = make29662(r8);
            r0 = 0;
            r5[r0] = r14;
            r0 = 1;
            r5[r0] = r17;
            r0 = 2;
            r5[r0] = r16;
            r0 = 3;
            r5[r0] = r15;
            r0 = 4;
            r5[r0] = r12;
            r0 = 5;
            r5[r0] = r4;
            r9 = r4;
          case 271:
            r4 = r5[6];
            if (!(r4 === r14)) { block = 325; continue; }
            r4 = r5[7];
            if (!(r4 === r18)) { block = 325; continue; }
            r4 = r5[8];
            if (!(r4 === r17)) { block = 325; continue; }
            r4 = r5[9];
            if (!(r4 === r16)) { block = 325; continue; }
            r4 = r5[10];
            if (!(r4 === r15)) { block = 325; continue; }
            r4 = r5[11];
            if (!(r4 === r12)) { block = 325; continue; }
            r7 = r5[12];
            block = 405; continue;
          case 325:
            r4 = [];
            r4[0] = r14;
            r4[1] = r12;
            r4[2] = r15;
            r4[3] = r17;
            r4[4] = r16;
            r4[5] = r18;
            r0 = 6;
            r5[r0] = r14;
            r0 = 7;
            r5[r0] = r18;
            r0 = 8;
            r5[r0] = r17;
            r0 = 9;
            r5[r0] = r16;
            r0 = 10;
            r5[r0] = r15;
            r0 = 11;
            r5[r0] = r12;
            r0 = 12;
            r5[r0] = r4;
            r7 = r4;
          case 405:
            r4 = r3.useEffect;
            r4 = Reflect.apply(r4, r1, [r9, r7]);
            r4 = r5[13];
            if (!(r4 === r14)) { block = 466; continue; }
            r4 = r5[14];
            if (!(r4 === r13)) { block = 466; continue; }
            r4 = r5[15];
            if (!(r4 === r12)) { block = 466; continue; }
            r4 = r5[16];
            if (!(r4 === r11)) { block = 466; continue; }
            r4 = r5[17];
            if (!(r4 === r10)) { block = 466; continue; }
            r7 = r5[18];
            r4 = r5[19];
            block = 550; continue;
          case 466:
            r8 = make29663(r8);
            r9 = [];
            r9[0] = r14;
            r9[1] = r12;
            r9[2] = r13;
            r9[3] = r10;
            r9[4] = r11;
            r0 = 13;
            r5[r0] = r14;
            r0 = 14;
            r5[r0] = r13;
            r0 = 15;
            r5[r0] = r12;
            r0 = 16;
            r5[r0] = r11;
            r0 = 17;
            r5[r0] = r10;
            r0 = 18;
            r5[r0] = r8;
            r0 = 19;
            r5[r0] = r9;
            r4 = r9;
            r7 = r8;
          case 550:
            r3 = r3.useEffect;
            r3 = Reflect.apply(r3, r1, [r7, r4]);
            r4 = r5[20];
            r3 = globalThis;
            r8 = H.globalValue("Symbol");
            r7 = r8.for;
            r3 = "react.memo_cache_sentinel";
            r3 = Reflect.apply(r7, r8, [r3]);
            if (r4 === r3) { block = 597; continue; }
            r3 = r5[20];
            block = 617; continue;
          case 597:
            r4 = {pendingAutoSendRef: null};
            r4.pendingAutoSendRef = r6;
            r0 = 20;
            r5[r0] = r4;
            r3 = r4;
          case 617:
            return r3;
        }
      }
    }, env);
  }

  // F29662 · t1
  function make29662(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r6 = env;
      r7 = r6[0];
      if (r7) {
        r10 = r6[8];
        r7 = r10.current;
        if (!(r7)) {
          r14 = r6[1];
          if (r14) {
            r8 = r6[10];
            r7 = r8.current;
            r3 = void 0;
            r9 = void 0;
            if (!(r7)) {
              r12 = r6[4];
              r4 = null;
              r4 = r12 == r4;
              r11 = void 0;
              if (!(r4)) {
                r11 = Reflect.apply(r12, r3, []);
              }
              r9 = r11;
            }
            r4 = null;
            if (!(r9 === r4)) {
              r5 = true;
              r10.current = r5;
              r8.current = r4;
              r8 = r6[3];
              if (!(r8 == r4)) {
                r8 = Reflect.apply(r8, r3, []);
              }
              r8 = env.p;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[2];
              r8 = Reflect.apply(r10, r3, [r8]);
              r12 = r8.traceMark;
              r5 = r7 == r4;
              r11 = void 0;
              if (!(r5)) {
                r8 = r7.attachments;
                r11 = r8.length;
              }
              if (!(!(r11 == r4))) {
                r11 = 0;
              }
              r0 = 0;
              if (r7) {
                r0 = 1;
              }
              r8 = globalThis;
              r8 = H.globalValue("HermesInternal");
              r13 = r8.concat;
              r10 = " prepared=";
              r8 = "session=";
              r15 = Reflect.apply(r13, r8, [r14, r10, r0]);
              r18 = "session:auto-send";
              r19 = void 0;
              r17 = 0;
              r16 = r11;
              r8 = Reflect.apply(r12, r19, [r18, r17, r16, r15]);
              r6 = r6[2];
              if (!(r7)) {
                r4 = r9 == r4;
                r8 = void 0;
                if (!(r4)) {
                  r8 = r9.mentions;
                }
                r8 = Reflect.apply(r6, r3, [r3, r8]);
                return r3;
              }
              r19 = void 0;
              r18 = void 0;
              r17 = void 0;
              r16 = void 0;
              r15 = r7;
              r6 = Reflect.apply(r6, r19, [r18, r17, r16, r15]);
              return r3;
            }
            return r3;
          }
        }
      }
      r3 = void 0;
      return r3;
    }, env);
  }

  // F29663 · t3
  function make29663(env) {
    return H.capture(function t3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r2 = r3[0];
      r1 = r3[9];
      if (!(r2)) {
        r2 = r1.current;
        if (r2) {
          r2 = r3[1];
          if (!(r2)) {
            r2 = r3[8];
            r2 = r2.current;
            if (!(r2)) {
              r2 = H.scope(null);
              r5 = r3[10];
              r4 = r5.current;
              r2[0] = r4;
              if (!(r4)) {
                r0 = void 0;
                return r0;
              }
              r0 = null;
              r5.current = r0;
              r5 = r3[5];
              r7 = r4.clientMessageId;
              r4 = globalThis;
              r4 = H.globalValue("HermesInternal");
              r6 = r4.concat;
              r4 = "pending-";
              r4 = Reflect.apply(r6, r4, [r7]);
              r0 = void 0;
              r4 = Reflect.apply(r5, r0, [r4]);
              r5 = r3[6];
              r4 = make35438(r2);
              r4 = Reflect.apply(r5, r0, [r4]);
              r3 = r3[7];
              r2 = make35439(r2);
              r2 = Reflect.apply(r3, r0, [r2]);
              return r0;
            }
          }
        }
        r0 = void 0;
        return r0;
      }
      r0 = true;
      r1.current = r0;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35438
  function make35438(env) {
    return H.capture(function fn35438(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      r0 = arg1;
      r1 = r0.trim;
      r1 = Reflect.apply(r1, r0, []);
      if (!(r1)) {
        r1 = env;
        r1 = r1[0];
        r0 = r1.input;
      }
      return r0;
    }, env);
  }

  // F35439
  function make35439(env) {
    return H.capture(function fn35439(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r2 = r1.length;
      r0 = 0;
      if (!(r2 > r0)) {
        r2 = env;
        r2 = r2[0];
        r1 = r2.attachments;
      }
      return r1;
    }, env);
  }

  return make2922(void 0);
};
