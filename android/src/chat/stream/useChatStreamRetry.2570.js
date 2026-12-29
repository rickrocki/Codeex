// Metro 2570 · useChatStreamRetry
module.exports = function(H) {
  // F2571
  function make2571(env) {
    return H.capture(function module2570(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatStreamRetry = make17484(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      return void 0;
    }, env);
  }

  // F17484 · useChatStreamRetry
  function make17484(env) {
    return H.capture(function useChatStreamRetry(arg1) {
      const scope = H.scope(env);
      const get_mountedRef = arg1.mountedRef;
      scope[0] = get_mountedRef;
      const get_setError = arg1.setError;
      scope[1] = get_setError;
      const get_setLoading = arg1.setLoading;
      scope[2] = get_setLoading;
      const get_resync = arg1.resync;
      scope[3] = get_resync;
      const get_syncRunningState = arg1.syncRunningState;
      scope[4] = get_syncRunningState;
      const get_reconnectRef = arg1.reconnectRef;
      scope[5] = get_reconnectRef;
      const get_isContentSettled = arg1.isContentSettled;
      scope[6] = get_isContentSettled;
      const get_onContentSynced = arg1.onContentSynced;
      scope[7] = get_onContentSynced;
      const value = env[3];
      const get_useRef = value.useRef;
      const value2 = get_useRef(false);
      scope[8] = value2;
      const get_useCallback = value.useCallback;
      const value3 = env[2];
      const get_default = value3.default;
      const value4 = make27892(scope);
      const value5 = get_default(value4);
      const value6 = [];
      value6[0] = get_isContentSettled;
      value6[1] = get_mountedRef;
      value6[2] = get_onContentSynced;
      value6[3] = get_reconnectRef;
      value6[4] = get_resync;
      value6[5] = get_setError;
      value6[6] = get_setLoading;
      value6[7] = get_syncRunningState;
      return get_useCallback(value5, value6);
    }, env);
  }

  // F27892
  function make27892(env) {
    return H.capture(function fn27892() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make34517(scope));
    }, env);
  }

  // F34517 · ?anon_0_
  function make34517(env) {
    return H.capture(function fn34517() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1301; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = true;
              r14 = "";
              r13 = void 0;
              r12 = env.p;
              r11 = false;
              r10 = 4;
              r9 = null;
              r8 = "common.retryConnecting";
              if (r17 === r7) { block = 1267; continue; }
            case 66:
              handler = 1219;
              r2 = r4;
              r1[5] = r4;
              r17 = r1[4];
              if (r16 === r17) { block = 1049; continue; }
              if (r5 === r17) { block = 997; continue; }
              if (r4 === r17) { block = 737; continue; }
              if (r7 === r17) { block = 297; continue; }
              if (r3 === r5) { block = 288; continue; }
              if (r3 === r4) { block = 226; continue; }
              r17 = r1[1];
              r18 = r17[5];
              r17 = r18.current;
              if (r17 == r9) { block = 137; continue; }
              r17 = Reflect.apply(r17, r18, []);
            case 137:
              handler = 1219;
              r17 = r1[1];
              r17 = r17[0];
              r17 = r17.current;
              if (!r17) { block = 217; continue; }
              r17 = r1[1];
              r17 = r17.p;
              r19 = r17[0];
              r18 = r17[1];
              r18 = r18[3];
              r18 = Reflect.apply(r19, r13, [r18]);
              r18 = r18.reportRetryResult;
              r19 = r17[0];
              r17 = r17[1];
              r17 = r17[5];
              r17 = Reflect.apply(r19, r13, [r17]);
              r17 = r17.t;
              r17 = Reflect.apply(r17, r13, [r8]);
              r17 = Reflect.apply(r18, r13, [r15, r17]);
            case 217:
              handler = 1219;
              r1[3] = r5;
              block = 935; continue;
            case 226:
              handler = 1219;
              r1[3] = r16;
              r17 = r1[1];
              r18 = r17[8];
              r18.current = r11;
              r17 = r17[0];
              r17 = r17.current;
              if (!r17) { block = 269; continue; }
              r17 = r1[1];
              r17 = r17[2];
              r17 = Reflect.apply(r17, r13, [r11]);
            case 269:
              handler = 1219;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 288:
              handler = 1219;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 297:
              handler = 1219;
              if (r3 === r5) { block = 728; continue; }
              if (r3 === r4) { block = 666; continue; }
              r17 = r1[0];
              r17[0] = r0;
              r18 = r17[0];
              r17 = r1[1];
              if (r18) { block = 404; continue; }
              r19 = r17[6];
              r20 = r19 == r9;
              r18 = void 0;
              if (r20) { block = 347; continue; }
              r18 = Reflect.apply(r19, r13, []);
            case 347:
              handler = 1219;
              if (!r18) { block = 365; continue; }
              r18 = r1[1];
              r18 = r18[7];
              if (!r18) { block = 365; continue; }
              r18 = Reflect.apply(r18, r13, []);
            case 365:
              handler = 1219;
              r18 = r1[1];
              r18 = r18[4];
              r19 = Reflect.apply(r18, r13, []);
              r1[4] = r10;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 404:
              handler = 1219;
              r17 = r17[0];
              r17 = r17.current;
              if (!r17) { block = 512; continue; }
              r19 = r1[0];
              r17 = r1[1];
              r17 = r17.p;
              r20 = r17[0];
              r18 = r17[1];
              r18 = r18[3];
              r18 = Reflect.apply(r20, r13, [r18]);
              r18 = r18.reportRetryResult;
              r21 = r17[0];
              r20 = r17[1];
              r20 = r20[4];
              r20 = Reflect.apply(r21, r13, [r20]);
              r20 = r20.failureText;
              r19 = r19[0];
              r21 = r17[0];
              r17 = r17[1];
              r17 = r17[5];
              r17 = Reflect.apply(r21, r13, [r17]);
              r17 = r17.t;
              r17 = Reflect.apply(r20, r13, [r19, r17]);
              r17 = Reflect.apply(r18, r13, [r11, r17]);
            case 512:
              handler = 1219;
              r17 = r1[1];
              r17 = r17[0];
              r17 = r17.current;
              if (!r17) { block = 604; continue; }
              r19 = r1[0];
              r17 = r1[1];
              r18 = r17[1];
              r17 = r17.p;
              r21 = r17[0];
              r20 = r17[1];
              r20 = r20[4];
              r20 = Reflect.apply(r21, r13, [r20]);
              r20 = r20.failureText;
              r19 = r19[0];
              r21 = r17[0];
              r17 = r17[1];
              r17 = r17[5];
              r17 = Reflect.apply(r21, r13, [r17]);
              r17 = r17.t;
              r17 = Reflect.apply(r20, r13, [r19, r17]);
              r17 = Reflect.apply(r18, r13, [r17]);
            case 604:
              handler = 1219;
              r1[3] = r16;
              r17 = r1[1];
              r18 = r17[8];
              r18.current = r11;
              r17 = r17[0];
              r17 = r17.current;
              if (!r17) { block = 647; continue; }
              r17 = r1[1];
              r17 = r17[2];
              r17 = Reflect.apply(r17, r13, [r11]);
            case 647:
              handler = 1219;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 666:
              handler = 1219;
              r1[3] = r16;
              r17 = r1[1];
              r18 = r17[8];
              r18.current = r11;
              r17 = r17[0];
              r17 = r17.current;
              if (!r17) { block = 709; continue; }
              r17 = r1[1];
              r17 = r17[2];
              r17 = Reflect.apply(r17, r13, [r11]);
            case 709:
              handler = 1219;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 728:
              handler = 1219;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 737:
              handler = 1219;
              r19 = r1[0];
              r17 = r1[1];
              r18 = r1[2];
              r6 = r18;
              r1[3] = r5;
              r19[1] = r18;
              r17 = r17[0];
              r17 = r17.current;
              if (!r17) { block = 935; continue; }
              r19 = r1[0];
              r17 = r1[1];
              r20 = r17[1];
              r17 = r17.p;
              r21 = r17[0];
              r18 = r17[1];
              r18 = r18[4];
              r18 = Reflect.apply(r21, r13, [r18]);
              r22 = r18.failureText;
              r21 = r19[1];
              r23 = r17[0];
              r18 = r17[1];
              r18 = r18[5];
              r18 = Reflect.apply(r23, r13, [r18]);
              r18 = r18.t;
              r18 = Reflect.apply(r22, r13, [r21, r18]);
              r18 = Reflect.apply(r20, r13, [r18]);
              r20 = r17[0];
              r18 = r17[1];
              r18 = r18[3];
              r18 = Reflect.apply(r20, r13, [r18]);
              r18 = r18.reportRetryResult;
              r21 = r17[0];
              r20 = r17[1];
              r20 = r20[4];
              r20 = Reflect.apply(r21, r13, [r20]);
              r20 = r20.failureText;
              r19 = r19[1];
              r21 = r17[0];
              r17 = r17[1];
              r17 = r17[5];
              r17 = Reflect.apply(r21, r13, [r17]);
              r17 = r17.t;
              r17 = Reflect.apply(r20, r13, [r19, r17]);
              r17 = Reflect.apply(r18, r13, [r11, r17]);
            case 935:
              handler = 1219;
              r1[3] = r16;
              r17 = r1[1];
              r18 = r17[8];
              r18.current = r11;
              r17 = r17[0];
              r17 = r17.current;
              if (!r17) { block = 978; continue; }
              r17 = r1[1];
              r17 = r17[2];
              r17 = Reflect.apply(r17, r13, [r11]);
            case 978:
              handler = 1219;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 997:
              handler = 1219;
              r18 = r1[1];
              r17 = r1[2];
              r6 = r17;
              r1[3] = r16;
              r19 = r18[8];
              r19.current = r11;
              r18 = r18[0];
              r18 = r18.current;
              if (!r18) { block = 1047; continue; }
              r18 = r1[1];
              r18 = r18[2];
              r18 = Reflect.apply(r18, r13, [r11]);
            case 1047:
              handler = 1219;
              throw r17;
            case 1049:
              handler = 1219;
              if (r3 === r5) { block = 1210; continue; }
              if (r3 === r4) { block = 1191; continue; }
              r1[1] = r12;
              r17 = H.scope(null);
              r1[0] = r17;
              r17[0] = r13;
              r17 = r12[0];
              r17 = r17.current;
              if (!r17) { block = 1172; continue; }
              r17 = r12[8];
              r17 = r17.current;
              if (r17) { block = 1172; continue; }
              r17 = r12[8];
              r17.current = r15;
              r17 = r12[1];
              r17 = Reflect.apply(r17, r13, [r14]);
              r17 = r12[2];
              r17 = Reflect.apply(r17, r13, [r15]);
              r1[3] = r4;
              r17 = r12[3];
              r18 = Reflect.apply(r17, r13, []);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 1172:
              handler = 1219;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 1191:
              handler = 1219;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 1210:
              handler = 1219;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1219:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[2] = r17;
              r17 = r1[3];
              if (r16 === r17) { block = 1258; continue; }
              if (r5 === r17) { block = 1249; continue; }
              r1[4] = r4;
              block = 66; continue;
            case 1249:
              handler = -1;
              r1[4] = r5;
              block = 66; continue;
            case 1258:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 1267:
              handler = -1;
              if (r3 === r5) { block = 1299; continue; }
              if (r3 === r4) { block = 1287; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1287:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1299:
              handler = -1;
              throw r0;
            case 1301:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r25 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r25);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2571(void 0);
};
