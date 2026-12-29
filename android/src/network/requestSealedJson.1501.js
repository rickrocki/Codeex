// Metro 1501 · requestSealedJson
module.exports = function(H) {
  // F1502
  function make1502(env) {
    return H.capture(function module1501(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make10856(scope);
      scope[4] = make10858(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.requestSealedJson = make10857(scope);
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

  // F10856 · withSuffix
  function make10856(env) {
    return H.capture(function withSuffix(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r5 = arg1;
      r3 = r5.indexOf;
      r4 = r2[0];
      r2 = r2[1];
      r2 = r2[2];
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r2]);
      r2 = r2.API_BASE;
      r4 = Reflect.apply(r3, r5, [r2]);
      r0 = 0;
      r2 = r5;
      if (!(!(r4 >= r0))) {
        r6 = arg2;
        r3 = r5.slice;
        r5 = Reflect.apply(r3, r5, [r0, r4]);
        r3 = globalThis;
        r3 = H.globalValue("HermesInternal");
        r4 = r3.concat;
        r3 = "";
        r2 = Reflect.apply(r4, r3, [r5, r6]);
      }
      return r2;
    }, env);
  }

  // F10857 · requestSealedJson
  function make10857(env) {
    return H.capture(function requestSealedJson(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[4];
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

  // F10858 · _requestSealedJson
  function make10858(env) {
    return H.capture(function _requestSealedJson() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22819(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[4] = r2;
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

  // F22819
  function make22819(env) {
    return H.capture(function fn22819(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      const value2 = arguments[3];
      scope[3] = value2;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      const value3 = H.generator(make31797(scope));
      const get_next = value3.next;
      Reflect.apply(get_next, value3, []);
      return value3;
    }, env);
  }

  // F31797 · ?anon_0_
  function make31797(env) {
    return H.capture(function fn31797(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1476; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r20 = 6;
              r19 = 0;
              r18 = void 0;
              r5 = 1;
              r17 = env.p;
              r16 = 5;
              r15 = globalThis;
              r14 = 4;
              r13 = null;
              r12 = "GET";
              r11 = 7;
              r10 = 8;
              r9 = "";
              r8 = "x-dsh-proto";
              if (r6 === r7) { block = 1442; continue; }
            case 84:
              handler = 1414;
              r2 = r4;
              r1[8] = r4;
              r6 = r1[7];
              if (r19 === r6) { block = 1260; continue; }
              if (r5 === r6) { block = 911; continue; }
              if (r4 === r6) { block = 795; continue; }
              if (r7 === r6) { block = 687; continue; }
              if (r14 === r6) { block = 532; continue; }
              if (r16 === r6) { block = 496; continue; }
              if (r20 === r6) { block = 245; continue; }
              if (r11 === r6) { block = 191; continue; }
              if (r3 === r5) { block = 182; continue; }
              if (r3 === r4) { block = 163; continue; }
              r21 = r1[4];
              r21[11] = r0;
              block = 285; continue;
            case 163:
              handler = 1414;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 182:
              handler = 1414;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 191:
              handler = 1414;
              if (r3 === r5) { block = 236; continue; }
              if (r3 === r4) { block = 213; continue; }
              r6 = r1[4];
              r6[11] = r0;
              r1[6] = r19;
              block = 249; continue;
            case 213:
              handler = 1414;
              r1[6] = r19;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 236:
              handler = 1414;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 245:
              handler = 1414;
              r1[6] = r19;
            case 249:
              handler = 1414;
              r6 = r1[4];
              r22 = r6[5];
              r21 = r6;
              if (!r22) { block = 285; continue; }
              r22 = r6[11];
              r21 = r6;
              if (r22 === r13) { block = 285; continue; }
              r22 = r6[11];
              r21 = r6;
              if (!(r22 === r18)) { block = 348; continue; }
            case 285:
              handler = 1414;
              r22 = {ok: null, status: null, body: null};
              r23 = r21[10];
              r23 = r23.ok;
              r22.ok = r23;
              r23 = r21[10];
              r23 = r23.status;
              r22.status = r23;
              r21 = r21[11];
              r22.body = r21;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r22;
              return r21;
            case 348:
              handler = 1414;
              r21 = r1[5];
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[3];
              r21 = Reflect.apply(r22, r18, [r21]);
              r25 = r21.openEnvelopeBody;
              r24 = r6[5];
              r23 = r6[11];
              r21 = r6[10];
              r22 = r21.status;
              r26 = H.globalValue("String");
              r6 = r6[10];
              r27 = r6.headers;
              r6 = r27 == r13;
              r21 = void 0;
              if (r6) { block = 435; continue; }
              r6 = r27.get;
              r28 = r6 == r13;
              r21 = void 0;
              if (r28) { block = 435; continue; }
              r21 = Reflect.apply(r6, r27, [r8]);
            case 435:
              handler = 1414;
              if (r21) { block = 441; continue; }
              r21 = r9;
            case 441:
              handler = 1414;
              r6 = r1[4];
              r30 = Reflect.apply(r26, r18, [r21]);
              r29 = r6[8];
              r34 = void 0;
              r33 = r24;
              r32 = r23;
              r31 = r22;
              r21 = Reflect.apply(r25, r34, [r33, r32, r31, r30, r29]);
              r1[7] = r10;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r21;
              return r6;
            case 496:
              handler = 1414;
              if (r3 === r5) { block = 523; continue; }
              if (!(r3 === r4)) { block = 543; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 523:
              handler = 1414;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 532:
              handler = 1414;
              if (r3 === r5) { block = 678; continue; }
              if (r3 === r4) { block = 659; continue; }
            case 543:
              handler = 1414;
              r6 = r1[4];
              r6[10] = r0;
              r21 = r6[5];
              if (!r21) { block = 606; continue; }
              r21 = r6[8];
              if (!r21) { block = 606; continue; }
              r21 = r1[5];
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[3];
              r21 = Reflect.apply(r22, r18, [r21]);
              r22 = r21.tagResponse;
              r21 = r6[10];
              r6 = r6[8];
              r6 = Reflect.apply(r22, r18, [r21, r6]);
            case 606:
              handler = 1414;
              r6 = r1[4];
              r6[11] = r13;
              r1[6] = r5;
              r21 = r6[10];
              r6 = r21.json;
              r21 = Reflect.apply(r6, r21, []);
              r1[7] = r11;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r21;
              return r6;
            case 659:
              handler = 1414;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 678:
              handler = 1414;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 687:
              handler = 1414;
              if (r3 === r5) { block = 786; continue; }
              if (r3 === r4) { block = 767; continue; }
              r21 = r1[4];
              r6 = r1[5];
              r21[9] = r0;
              r23 = r6[3];
              r22 = r21[1];
              r6 = r21[9];
              r6 = r6.suffix;
              r6 = Reflect.apply(r23, r18, [r22, r6]);
              r21[6] = r6;
              r6 = r21[9];
              r6 = r6.init;
              r21[7] = r6;
              r6 = r21[9];
              r6 = r6.request;
              r21[8] = r6;
              block = 1043; continue;
            case 767:
              handler = 1414;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 786:
              handler = 1414;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 795:
              handler = 1414;
              if (r3 === r5) { block = 902; continue; }
              if (r3 === r4) { block = 883; continue; }
              r6 = r1[4];
              r21 = r1[5];
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[3];
              r21 = Reflect.apply(r22, r18, [r21]);
              r24 = r21.sealOnce;
              r33 = r6[5];
              r32 = r6[1];
              r31 = r6[2];
              r30 = r6[4];
              r34 = void 0;
              r21 = Reflect.apply(r24, r34, [r33, r32, r31, r30]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r21;
              return r6;
            case 883:
              handler = 1414;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 902:
              handler = 1414;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 911:
              handler = 1414;
              if (r3 === r5) { block = 1251; continue; }
              if (r3 === r4) { block = 1232; continue; }
              r6 = r1[4];
              r23 = H.globalValue("String");
              r6 = r6[2];
              r22 = r6.method;
              if (r22) { block = 950; continue; }
              r22 = r12;
            case 950:
              handler = 1414;
              r6 = r1[4];
              r21 = r1[5];
              r23 = Reflect.apply(r23, r18, [r22]);
              r22 = r23.toUpperCase;
              r22 = Reflect.apply(r22, r23, []);
              r6[4] = r22;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[3];
              r21 = Reflect.apply(r22, r18, [r21]);
              r22 = r21.e2eeContextOf;
              r21 = r6[0];
              r21 = Reflect.apply(r22, r18, [r21]);
              r6[5] = r21;
              r21 = r6[1];
              r6[6] = r21;
              r21 = r6[2];
              r6[7] = r21;
              r6[8] = r13;
              r6 = r6[5];
              if (r6) { block = 1174; continue; }
            case 1043:
              handler = 1414;
              r6 = r1[4];
              r21 = r6[3];
              if (r21) { block = 1101; continue; }
              r23 = H.globalValue("fetch");
              r22 = r6[6];
              r21 = r6[7];
              r22 = Reflect.apply(r23, r18, [r22, r21]);
              r1[7] = r14;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 1101:
              handler = 1414;
              r21 = r1[5];
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[5];
              r21 = Reflect.apply(r22, r18, [r21]);
              r23 = r21.requestWithTimeout;
              r22 = r6[6];
              r21 = r6[7];
              r6 = r6[3];
              r21 = Reflect.apply(r23, r18, [r22, r21, r6]);
              r1[7] = r16;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r21;
              return r6;
            case 1174:
              handler = 1414;
              r6 = r1[5];
              r21 = r6[0];
              r6 = r6[1];
              r6 = r6[4];
              r6 = Reflect.apply(r21, r18, [r6]);
              r6 = r6.ensureRandom;
              r21 = Reflect.apply(r6, r18, []);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r21;
              return r6;
            case 1232:
              handler = 1414;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1251:
              handler = 1414;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1260:
              handler = 1414;
              if (r3 === r5) { block = 1405; continue; }
              if (r3 === r4) { block = 1386; continue; }
              r1[5] = r17;
              r6 = H.scope(null);
              r1[4] = r6;
              r6[2] = r18;
              r6[3] = r18;
              r21 = r1[0];
              r6[0] = r21;
              r21 = r1[1];
              r6[1] = r21;
              r21 = r1[2];
              if (!(r21 === r18)) { block = 1319; continue; }
              r21 = {};
            case 1319:
              handler = 1414;
              r6[2] = r21;
              r21 = r1[3];
              r6[3] = r21;
              r6[4] = r18;
              r6[5] = r18;
              r6[6] = r18;
              r6[7] = r18;
              r6[8] = r18;
              r6[9] = r18;
              r6[10] = r18;
              r6[11] = r18;
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r6 = {value: void 0, done: false};
              return r6;
            case 1386:
              handler = 1414;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1405:
              handler = 1414;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1414:
              handler = -1;
              r6 = caught;
              r21 = r1[6];
              if (r19 === r21) { block = 1433; continue; }
              r1[7] = r20;
              block = 84; continue;
            case 1433:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 1442:
              handler = -1;
              if (r3 === r5) { block = 1474; continue; }
              if (r3 === r4) { block = 1462; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1462:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1474:
              handler = -1;
              throw r0;
            case 1476:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r33 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r33);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1502(void 0);
};
