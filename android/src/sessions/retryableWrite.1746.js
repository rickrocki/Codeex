// Metro 1746 · retryableWrite
module.exports = function(H) {
  // F1747
  function make1747(env) {
    return H.capture(function module1746(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_retryableWrite = make12006(void 0);
      scope[4] = fn_retryableWrite;
      scope[5] = make12009(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.isAmbiguousWriteFailure = make12007(void 0);
      exports.retryableWrite = fn_retryableWrite;
      exports.withWriteRetry = make12008(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      scope[1] = 3;
      scope[2] = 500;
      scope[3] = make12010(void 0);
      return void 0;
    }, env);
  }

  // F12006 · retryableWrite
  function make12006(env) {
    return H.capture(function retryableWrite(arg1) {
      var r0, r1, r2, r3, r4;
      r4 = arg1;
      r3 = void 0;
      if (r4) {
        r3 = void 0;
        if (!(!(typeof r4 === "object"))) {
          r2 = "code";
          r1 = r2 in r4;
          r3 = void 0;
          if (r1) {
            r3 = r4.code;
          }
        }
      }
      if (!(typeof r3 === "string")) {
        r2 = globalThis;
        r2 = H.globalValue("Error");
        r1 = r4 instanceof r2;
        return r1;
      }
      r2 = "timeout";
      r1 = r3 === r2;
      return r1;
    }, env);
  }

  // F12007 · isAmbiguousWriteFailure
  function make12007(env) {
    return H.capture(function isAmbiguousWriteFailure(arg1) {
      var r0, r1, r2, r3, r4;
      r4 = arg1;
      r3 = void 0;
      if (r4) {
        r3 = void 0;
        if (!(!(typeof r4 === "object"))) {
          r2 = "code";
          r0 = r2 in r4;
          r3 = void 0;
          if (r0) {
            r3 = r4.code;
          }
        }
      }
      if (!(typeof r3 === "string")) {
        r2 = globalThis;
        r2 = H.globalValue("Error");
        r0 = r4 instanceof r2;
      } else {
        r2 = "timeout";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F12008 · withWriteRetry
  function make12008(env) {
    return H.capture(function withWriteRetry(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[5];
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

  // F12009 · _withWriteRetry
  function make12009(env) {
    return H.capture(function _withWriteRetry() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make23503(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[5] = r2;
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

  // F12010 · realSleep
  function make12010(env) {
    return H.capture(function realSleep(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const global_Promise = H.globalValue("Promise");
      const value = make23504(scope);
      const value2 = Reflect.construct(global_Promise, [value]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F23503
  function make23503(env) {
    return H.capture(function fn23503(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[9] = 0;
      scope[10] = 0;
      scope[8] = 0;
      const value2 = H.generator(make32172(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F23504
  function make23504(env) {
    return H.capture(function fn23504(arg1) {
      const global_setTimeout = H.globalValue("setTimeout");
      const value = env[0];
      global_setTimeout(arg1, value);
      return void 0;
    }, env);
  }

  // F32172 · ?anon_0_
  function make32172(env) {
    return H.capture(function fn32172(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 799; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r14 = r2;
              r7 = 3;
              r13 = 0;
              r12 = void 0;
              r5 = 1;
              r11 = env.p;
              r10 = null;
              r9 = globalThis;
              r8 = 4;
              if (r14 === r7) { block = 765; continue; }
            case 56:
              handler = 730;
              r2 = r4;
              r1[10] = r4;
              r14 = r1[9];
              if (r13 === r14) { block = 611; continue; }
              if (r5 === r14) { block = 336; continue; }
              if (r4 === r14) { block = 227; continue; }
              if (r7 === r14) { block = 164; continue; }
              if (r3 === r5) { block = 155; continue; }
              if (r3 === r4) { block = 136; continue; }
              r14 = r1[5];
              r15 = r14[6];
              r15 = r15 + r5;
              r14[6] = r15;
              r15 = r14[6];
              r14 = r14[2];
              if (r15 <= r14) { block = 540; continue; }
              block = 530; continue;
            case 136:
              handler = 730;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 155:
              handler = 730;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 164:
              handler = 730;
              if (r3 === r5) { block = 218; continue; }
              if (r3 === r4) { block = 195; continue; }
              r1[8] = r13;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 195:
              handler = 730;
              r1[8] = r13;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 218:
              handler = 730;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 227:
              handler = 730;
              r14 = r1[5];
              r15 = r1[7];
              r6 = r15;
              r1[8] = r13;
              r14[7] = r15;
              r14[5] = r15;
              r16 = r14[6];
              r14 = r14[2];
              if (r16 === r14) { block = 530; continue; }
              r14 = r1[6];
              r14 = r14[4];
              r14 = Reflect.apply(r14, r12, [r15]);
              if (!r14) { block = 530; continue; }
              r14 = r1[5];
              r15 = r14[4];
              r16 = r14[3];
              r14 = r14[6];
              r14 = r16 * r14;
              r15 = Reflect.apply(r15, r12, [r14]);
              r1[9] = r8;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 336:
              handler = 730;
              if (r3 === r5) { block = 602; continue; }
              if (r3 === r4) { block = 583; continue; }
              r14 = r1[5];
              r17 = H.globalValue("Math");
              r16 = r17.max;
              r14 = r14[1];
              r14 = r14.attempts;
              r1[2] = r14;
              if (!(r14 == r10)) { block = 395; continue; }
              r14 = r1[6];
              r14 = r14[1];
              r1[2] = r14;
            case 395:
              handler = 730;
              r14 = r1[5];
              r15 = r1[2];
              r15 = Reflect.apply(r16, r17, [r5, r15]);
              r14[2] = r15;
              r17 = H.globalValue("Math");
              r16 = r17.max;
              r14 = r14[1];
              r14 = r14.delayMs;
              r1[3] = r14;
              if (!(r14 == r10)) { block = 454; continue; }
              r14 = r1[6];
              r14 = r14[2];
              r1[3] = r14;
            case 454:
              handler = 730;
              r14 = r1[5];
              r15 = r1[3];
              r15 = Reflect.apply(r16, r17, [r13, r15]);
              r14[3] = r15;
              r14 = r14[1];
              r14 = r14.sleep;
              r1[4] = r14;
              if (!(r14 == r10)) { block = 502; continue; }
              r14 = r1[6];
              r14 = r14[3];
              r1[4] = r14;
            case 502:
              handler = 730;
              r14 = r1[5];
              r15 = r1[4];
              r14[4] = r15;
              r14[6] = r5;
              r15 = r14[6];
              r14 = r14[2];
              if (r15 <= r14) { block = 540; continue; }
            case 530:
              handler = 730;
              r14 = r1[5];
              r14 = r14[5];
              throw r14;
            case 540:
              handler = 730;
              r14 = r1[5];
              r1[8] = r5;
              r14 = r14[0];
              r15 = Reflect.apply(r14, r12, []);
              r1[9] = r7;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 583:
              handler = 730;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 602:
              handler = 730;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 611:
              handler = 730;
              if (r3 === r5) { block = 721; continue; }
              if (r3 === r4) { block = 702; continue; }
              r1[6] = r11;
              r14 = H.scope(null);
              r1[5] = r14;
              r14[1] = r12;
              r15 = r1[0];
              r14[0] = r15;
              r15 = r1[1];
              if (!(r15 === r12)) { block = 655; continue; }
              r15 = {};
            case 655:
              handler = 730;
              r14[1] = r15;
              r14[2] = r12;
              r14[3] = r12;
              r14[4] = r12;
              r14[5] = r12;
              r14[6] = r12;
              r1[9] = r5;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r14 = {value: void 0, done: false};
              return r14;
            case 702:
              handler = 730;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 721:
              handler = 730;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 730:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[7] = r14;
              r14 = r1[8];
              if (r13 === r14) { block = 756; continue; }
              r1[9] = r4;
              block = 56; continue;
            case 756:
              handler = -1;
              r2 = r7;
              r1[10] = r7;
              throw r6;
            case 765:
              handler = -1;
              if (r3 === r5) { block = 797; continue; }
              if (r3 === r4) { block = 785; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 785:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 797:
              handler = -1;
              throw r0;
            case 799:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[10] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1747(void 0);
};
