// Metro 2451 · historyKeyOf
module.exports = function(H) {
  // F2452
  function make2452(env) {
    return H.capture(function module2451(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make16932(void 0);
      const fn_historyKeyOf = make16933(void 0);
      scope[7] = fn_historyKeyOf;
      scope[8] = make16936(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.HISTORY_KEY_RETRY_MS = void 0;
      exports.claimHistoryKey = make16935(scope);
      exports.historyKeyOf = fn_historyKeyOf;
      exports.needsHistoryKey = make16934(void 0);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      scope[3] = 8000;
      exports.HISTORY_KEY_RETRY_MS = 600000;
      scope[4] = 600000;
      const global_Map = H.globalValue("Map");
      const value5 = Reflect.construct(global_Map, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[5] = value6;
      return void 0;
    }, env);
  }

  // F16932 · candidates
  function make16932(env) {
    return H.capture(function candidates(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg1;
              r6 = void 0;
              r7 = void 0;
              r5 = globalThis;
              r0 = H.globalValue("Set");
              r1 = void 0;
              r13 = r1;
              r0 = Reflect.construct(r0, []);
              r4 = H.isObject(r0) ? r0 : r1;
              r0 = [];
              r3 = r2.baseUrl;
              r1 = [];
              r1[0] = r3;
              r3 = r2.lanBaseUrl;
              r1[1] = r3;
              r2 = r2.relayBaseUrl;
              r1[2] = r2;
              r3 = r1;
              r2 = H.begin(r3);
              r1 = "";
            case 77:
              handler = -1;
              r8 = r3;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r8 = r2;
              if (r8 === r6) { block = 198; continue; }
              handler = 191;
              r8 = H.globalValue("String");
              if (r9) { block = 103; continue; }
              r9 = r1;
            case 103:
              handler = 191;
              r9 = Reflect.apply(r8, r6, [r9]);
              r8 = r9.trim;
              r10 = Reflect.apply(r8, r9, []);
              r9 = r10.replace;
              r8 = new RegExp("\\/+$", "");
              r8 = Reflect.apply(r9, r10, [r8, r1]);
              r7 = r8;
              if (!r8) { block = 189; continue; }
              r9 = r4.has;
              r8 = r7;
              r8 = Reflect.apply(r9, r4, [r8]);
              if (r8) { block = 189; continue; }
              r8 = r4.add;
              r9 = r7;
              r8 = Reflect.apply(r8, r4, [r9]);
              r8 = r0.push;
              r8 = Reflect.apply(r8, r0, [r9]);
              block = 77; continue;
            case 189:
              handler = 191;
              block = 77; continue;
            case 191:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 198:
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

  // F16933 · historyKeyOf
  function make16933(env) {
    return H.capture(function historyKeyOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = arg1;
      if (r1) {
        if (!(!(typeof r1 === "object"))) {
          r3 = r1.historyKey;
          r1 = null;
          if (!(!(typeof r3 === "string"))) {
            r2 = r3.trim;
            r2 = Reflect.apply(r2, r3, []);
            r1 = null;
            if (r2) {
              r2 = r3.trim;
              r1 = Reflect.apply(r2, r3, []);
            }
          }
          return r1;
        }
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F16934 · needsHistoryKey
  function make16934(env) {
    return H.capture(function needsHistoryKey(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      if (r2) {
        r3 = r2.credentialRevokedAt;
        if (!(r3)) {
          r3 = r2.historyKey;
          if (!(r3)) {
            r2 = r2.proto;
            r0 = 2;
            r1 = r2 === r0;
            return r1;
          }
          r1 = false;
          return r1;
        }
      }
      r1 = false;
      return r1;
    }, env);
  }

  // F16935 · claimHistoryKey
  function make16935(env) {
    return H.capture(function claimHistoryKey(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[8];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F16936 · _claimHistoryKey
  function make16936(env) {
    return H.capture(function _claimHistoryKey() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27351(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[8] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F27351
  function make27351(env) {
    return H.capture(function fn27351(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      const value2 = arguments[2];
      scope[2] = value2;
      scope[9] = 0;
      scope[10] = 0;
      scope[8] = 0;
      const value3 = H.generator(make34240(scope));
      const get_next = value3.next;
      Reflect.apply(get_next, value3, []);
      return value3;
    }, env);
  }

  // F34240 · ?anon_0_
  function make34240(env) {
    return H.capture(function fn34240(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[10];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1024; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r18 = r2;
              r7 = 3;
              r5 = 1;
              r17 = 0;
              r16 = void 0;
              r14 = globalThis;
              r13 = env.p;
              r12 = "";
              r11 = 4;
              r10 = "default";
              r9 = 405;
              r8 = 404;
              if (r18 === r7) { block = 990; continue; }
            case 74:
              handler = 942;
              r2 = r4;
              r1[10] = r4;
              r18 = r1[9];
              if (r17 === r18) { block = 789; continue; }
              if (r5 === r18) { block = 323; continue; }
              if (r4 === r18) { block = 303; continue; }
              if (r7 === r18) { block = 294; continue; }
              if (r3 === r5) { block = 285; continue; }
              if (r3 === r4) { block = 255; continue; }
              r18 = r1[5];
              r18[7] = r0;
              r18 = r18[7];
              r18 = r18.status;
              if (r18 === r8) { block = 246; continue; }
              r18 = r1[5];
              r18 = r18[7];
              r18 = r18.status;
              if (r18 === r9) { block = 246; continue; }
              r18 = r1[5];
              r18 = r18[7];
              r18 = r18.ok;
              if (r18) { block = 190; continue; }
              r1[8] = r17;
              block = 569; continue;
            case 190:
              handler = 942;
              r18 = r1[5];
              r19 = r1[6];
              r19 = r19[7];
              r18 = r18[7];
              r18 = r18.body;
              r19 = Reflect.apply(r19, r16, [r18]);
              r1[8] = r17;
              r18 = r1[3];
              H.close(r18, false);
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r19;
              return r18;
            case 246:
              handler = 942;
              r1[8] = r17;
              block = 569; continue;
            case 255:
              handler = 942;
              r1[8] = r17;
              r18 = r1[3];
              H.close(r18, false);
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 285:
              handler = 942;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 294:
              handler = 942;
              r1[8] = r17;
              block = 569; continue;
            case 303:
              handler = 942;
              r18 = r1[7];
              r6 = r18;
              r1[8] = r17;
              r19 = r1[3];
              H.close(r19, true);
              throw r18;
            case 323:
              handler = 942;
              if (r3 === r5) { block = 780; continue; }
              if (r3 === r4) { block = 761; continue; }
              r18 = r1[5];
              r18 = r18[0];
              r20 = r18.deviceId;
              if (r20) { block = 366; continue; }
              r18 = r1[5];
              r18 = r18[0];
              r20 = r18.instanceId;
            case 366:
              handler = 942;
              if (r20) { block = 372; continue; }
              r20 = r10;
            case 372:
              handler = 942;
              r18 = r1[5];
              r19 = r1[6];
              r18[3] = r20;
              r20 = r19[5];
              r19 = r20.get;
              r18 = r18[3];
              r18 = Reflect.apply(r19, r20, [r18]);
              if (r18) { block = 407; continue; }
              r18 = 0;
            case 407:
              handler = 942;
              r19 = r1[5];
              r19[4] = r18;
              r18 = r19[2];
              if (r18) { block = 468; continue; }
              r18 = r19[4];
              if (!r18) { block = 468; continue; }
              r18 = r1[6];
              r20 = r19[1];
              r19 = r19[4];
              r19 = r20 - r19;
              r18 = r18[4];
              if (!(r19 < r18)) { block = 468; continue; }
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              return r18;
            case 468:
              handler = 942;
              r18 = r1[5];
              r19 = r1[6];
              r23 = r19[5];
              r22 = r23.set;
              r21 = r18[3];
              r20 = r18[1];
              r20 = Reflect.apply(r22, r23, [r21, r20]);
              r20 = r19[6];
              r19 = r18[0];
              r19 = Reflect.apply(r20, r16, [r19]);
              r18[5] = r19;
              r18 = r18[5];
              r18 = r18.length;
              if (r18) { block = 543; continue; }
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              return r18;
            case 543:
              handler = 942;
              r18 = r1[5];
              r18 = r18[5];
              r1[4] = r18;
              r19 = r18;
              r18 = H.begin(r19);
              r1[4] = r19;
              r1[3] = r18;
            case 569:
              handler = 942;
              r18 = r1[4];
              r19 = r1[3];
              step = H.next(r19); if (step) { r18 = step.value; } else { r19 = r18 = void 0; };
              r1[3] = r19;
              if (r19 === r16) { block = 746; continue; }
              r23 = r1[5];
              r23[6] = r18;
              r18 = r1[6];
              r1[8] = r4;
              r20 = r18[0];
              r19 = r18[1];
              r21 = r19[2];
              r21 = Reflect.apply(r20, r16, [r21]);
              r22 = r21.requestSealedJson;
              r21 = r23[0];
              r24 = r23[6];
              r23 = r19[3];
              r23 = Reflect.apply(r20, r16, [r23]);
              r23 = r23.API_BASE;
              r19 = r19[3];
              r19 = Reflect.apply(r20, r16, [r19]);
              r19 = r19.PATH;
              r20 = r19.historyKey;
              r19 = H.globalValue("HermesInternal");
              r19 = r19.concat;
              r27 = Reflect.apply(r19, r12, [r24, r23, r20]);
              r19 = {headers: null};
              r23 = {};
              r19.headers = r23;
              r25 = r18[3];
              r29 = void 0;
              r28 = r21;
              r26 = r19;
              r19 = Reflect.apply(r22, r29, [r28, r27, r26, r25]);
              r1[9] = r11;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 746:
              handler = 942;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              return r18;
            case 761:
              handler = 942;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 780:
              handler = 942;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 789:
              handler = 942;
              if (r3 === r5) { block = 933; continue; }
              if (r3 === r4) { block = 914; continue; }
              r1[6] = r13;
              r18 = H.scope(null);
              r1[5] = r18;
              r18[1] = r16;
              r18[2] = r16;
              r19 = r1[0];
              r18[0] = r19;
              r19 = r1[1];
              if (!(r19 === r16)) { block = 853; continue; }
              r21 = H.globalValue("Date");
              r20 = r21.now;
              r19 = Reflect.apply(r20, r21, []);
            case 853:
              handler = 942;
              r18[1] = r19;
              r19 = r1[2];
              if (!(r19 === r16)) { block = 867; continue; }
              r19 = false;
            case 867:
              handler = 942;
              r18[2] = r19;
              r18[3] = r16;
              r18[4] = r16;
              r18[5] = r16;
              r18[6] = r16;
              r18[7] = r16;
              r1[9] = r5;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r18 = {value: void 0, done: false};
              return r18;
            case 914:
              handler = 942;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 933:
              handler = 942;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 942:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[7] = r18;
              r18 = r1[8];
              if (r17 === r18) { block = 981; continue; }
              if (r5 === r18) { block = 972; continue; }
              r1[9] = r7;
              block = 74; continue;
            case 972:
              handler = -1;
              r1[9] = r4;
              block = 74; continue;
            case 981:
              handler = -1;
              r2 = r7;
              r1[10] = r7;
              throw r6;
            case 990:
              handler = -1;
              if (r3 === r5) { block = 1022; continue; }
              if (r3 === r4) { block = 1010; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1010:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1022:
              handler = -1;
              throw r0;
            case 1024:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[10] = r0;
              r28 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r28);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2452(void 0);
};
