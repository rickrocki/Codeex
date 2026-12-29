// Metro 1217 · retryableDownloadError
module.exports = function(H) {
  // F1218
  function make1218(env) {
    return H.capture(function module1217(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_retryableDownloadError = make9303(void 0);
      scope[3] = fn_retryableDownloadError;
      const fn_downloadRetryDelay = make9304(void 0);
      scope[4] = fn_downloadRetryDelay;
      scope[5] = make9305(scope);
      scope[6] = make9307(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.downloadRetryDelay = fn_downloadRetryDelay;
      exports.retryableDownloadError = fn_retryableDownloadError;
      exports.runDownloadWithRetry = make9306(scope);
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

  // F9303 · retryableDownloadError
  function make9303(env) {
    return H.capture(function retryableDownloadError(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            if (!r1) { block = 121; continue; }
            if (!(typeof r1 === "object")) { block = 121; continue; }
            r2 = "code";
            r0 = r2 in r1;
            r4 = void 0;
            if (!r0) { block = 32; continue; }
            r4 = r1.code;
          case 32:
            if (typeof r4 === "string") { block = 73; continue; }
            r2 = "i18nKey";
            r0 = r2 in r1;
            if (!r0) { block = 65; continue; }
            r2 = r1.i18nKey;
            r1 = "err.net.connectFailed";
            if (r2 === r1) { block = 69; continue; }
          case 65:
            r0 = false;
            return r0;
          case 69:
            r0 = true;
            return r0;
          case 73:
            r1 = "network";
            r1 = r4 === r1;
            if (r1) { block = 92; continue; }
            r2 = "timeout";
            r1 = r4 === r2;
          case 92:
            if (r1) { block = 119; continue; }
            r3 = new RegExp("^http-(408|429|5\\d\\d)$", "");
            r2 = r3.test;
            r1 = Reflect.apply(r2, r3, [r4]);
          case 119:
            return r1;
          case 121:
            r0 = false;
            return r0;
        }
      }
    }, env);
  }

  // F9304 · downloadRetryDelay
  function make9304(env) {
    return H.capture(function downloadRetryDelay(arg1) {
      const global_Math = H.globalValue("Math");
      const get_min = global_Math.min;
      const global_Math2 = H.globalValue("Math");
      const get_min2 = global_Math2.min;
      const global_Math3 = H.globalValue("Math");
      const get_max = global_Math3.max;
      const value = Reflect.apply(get_max, global_Math3, [0, arg1]);
      const value2 = Reflect.apply(get_min2, global_Math2, [5, value]);
      const value3 = 2 ** value2;
      const value4 = 1000 * value3;
      return Reflect.apply(get_min, global_Math, [30000, value4]);
    }, env);
  }

  // F9305 · waitForDownloadRetry
  function make9305(env) {
    return H.capture(function waitForDownloadRetry(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const global_Promise = H.globalValue("Promise");
      const value = make21948(scope);
      const value2 = Reflect.construct(global_Promise, [value]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F9306 · runDownloadWithRetry
  function make9306(env) {
    return H.capture(function runDownloadWithRetry(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[6];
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

  // F9307 · _runDownloadWithRetry
  function make9307(env) {
    return H.capture(function _runDownloadWithRetry() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21949(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[6] = r2;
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

  // F21948
  function make21948(env) {
    return H.capture(function fn21948(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r3 = env;
      r9 = H.scope(env);
      r4 = arg1;
      r9[0] = r4;
      r4 = arg2;
      r9[1] = r4;
      r0 = false;
      r9[2] = r0;
      r0 = void 0;
      r5 = make31391(r0);
      r9[3] = r5;
      r8 = make31392(r9);
      r9[4] = r8;
      r6 = globalThis;
      r10 = H.globalValue("setTimeout");
      r7 = r3[0];
      r5 = make31393(r9);
      r7 = Reflect.apply(r10, r0, [r5, r7]);
      r9[5] = r7;
      r5 = r3[1];
      r12 = r5.signal;
      r2 = null;
      if (!(r12 == r2)) {
        r11 = r12.addEventListener;
        r10 = "abort";
        r3 = {once: true};
        r3 = Reflect.apply(r11, r12, [r10, r8, r3]);
      }
      r10 = r5.subscribeWake;
      r3 = make31394(r9);
      r3 = Reflect.apply(r10, r5, [r3]);
      r9[3] = r3;
      r1 = r9[2];
      if (r1) {
        r10 = Reflect.apply(r3, r0, []);
      }
      r11 = r5.signal;
      r1 = r11 == r2;
      r10 = void 0;
      if (!(r1)) {
        r10 = r11.aborted;
      }
      if (r10) {
        r1 = r9[2];
        if (!(r1)) {
          r1 = true;
          r9[2] = r1;
          r6 = H.globalValue("clearTimeout");
          r6 = Reflect.apply(r6, r0, [r7]);
          r7 = r5.signal;
          if (!(r7 == r2)) {
            r6 = r7.removeEventListener;
            r5 = "abort";
            r5 = Reflect.apply(r6, r7, [r5, r8]);
          }
          r3 = Reflect.apply(r3, r0, []);
          r3 = env.p;
          r5 = r3[0];
          r3 = r3[1];
          r3 = r3[2];
          r3 = Reflect.apply(r5, r0, [r3]);
          r3 = r3.DeliverableCancelledError;
          r5 = void 0;
          r16 = r5;
          r3 = Reflect.construct(r3, []);
          r3 = H.isObject(r3) ? r3 : r5;
          r3 = Reflect.apply(r4, r0, [r3]);
        }
      }
      return r0;
    }, env);
  }

  // F21949
  function make21949(env) {
    return H.capture(function fn21949(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make31395(scope));
    }, env);
  }

  // F31391 · unsubscribe
  function make31391(env) {
    return H.capture(function unsubscribe() {
      return void 0;
    }, env);
  }

  // F31392 · onAbort
  function make31392(env) {
    return H.capture(function onAbort() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r0 = r2[2];
      if (!(r0)) {
        r0 = true;
        r2[2] = r0;
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2[5];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = env.p;
        r3 = r3[1];
        r6 = r3.signal;
        r1 = null;
        if (!(r6 == r1)) {
          r5 = r6.removeEventListener;
          r4 = r2[4];
          r3 = "abort";
          r3 = Reflect.apply(r5, r6, [r3, r4]);
        }
        r3 = r2[3];
        r3 = Reflect.apply(r3, r0, []);
        r3 = r2[1];
        r2 = env.p.p;
        r4 = r2[0];
        r2 = r2[1];
        r2 = r2[2];
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = r2.DeliverableCancelledError;
        r4 = void 0;
        r9 = r4;
        r2 = Reflect.construct(r2, []);
        r2 = H.isObject(r2) ? r2 : r4;
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31393
  function make31393(env) {
    return H.capture(function fn31393() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r0 = r2[2];
      if (!(r0)) {
        r0 = true;
        r2[2] = r0;
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2[5];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = env.p;
        r3 = r3[1];
        r6 = r3.signal;
        r1 = null;
        if (!(r6 == r1)) {
          r5 = r6.removeEventListener;
          r4 = r2[4];
          r3 = "abort";
          r3 = Reflect.apply(r5, r6, [r3, r4]);
        }
        r3 = r2[3];
        r3 = Reflect.apply(r3, r0, []);
        r2 = r2[0];
        r2 = Reflect.apply(r2, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31394
  function make31394(env) {
    return H.capture(function fn31394() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r0 = r2[2];
      if (!(r0)) {
        r0 = true;
        r2[2] = r0;
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2[5];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = env.p;
        r3 = r3[1];
        r6 = r3.signal;
        r1 = null;
        if (!(r6 == r1)) {
          r5 = r6.removeEventListener;
          r4 = r2[4];
          r3 = "abort";
          r3 = Reflect.apply(r5, r6, [r3, r4]);
        }
        r3 = r2[3];
        r3 = Reflect.apply(r3, r0, []);
        r2 = r2[0];
        r2 = Reflect.apply(r2, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31395 · ?anon_0_
  function make31395(env) {
    return H.capture(function fn31395(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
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
              if (r0 === r4) { block = 870; continue; }
              r0 = arg2;
              r3 = arg1;
              r16 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = void 0;
              r13 = null;
              r12 = Infinity;
              r11 = env.p;
              r10 = 4;
              r9 = true;
              r8 = false;
              if (r16 === r7) { block = 836; continue; }
            case 68:
              handler = 788;
              r2 = r4;
              r1[8] = r4;
              r16 = r1[7];
              if (r15 === r16) { block = 546; continue; }
              if (r5 === r16) { block = 314; continue; }
              if (r4 === r16) { block = 251; continue; }
              if (r7 === r16) { block = 215; continue; }
              if (r3 === r5) { block = 206; continue; }
              if (r3 === r4) { block = 160; continue; }
              r1[6] = r15;
              r16 = r1[3];
              r17 = r16[1];
              r16 = r17.onWaiting;
              if (r16 == r13) { block = 139; continue; }
              r16 = Reflect.apply(r16, r17, [r8]);
            case 139:
              handler = 788;
              r17 = r1[3];
              r16 = r17[3];
              r16 = r16 + r5;
              r17[3] = r16;
              block = 642; continue;
            case 160:
              handler = 788;
              r1[6] = r15;
              r16 = r1[3];
              r17 = r16[1];
              r16 = r17.onWaiting;
              if (r16 == r13) { block = 187; continue; }
              r16 = Reflect.apply(r16, r17, [r8]);
            case 187:
              handler = 788;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 206:
              handler = 788;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 215:
              handler = 788;
              r17 = r1[3];
              r16 = r1[5];
              r6 = r16;
              r1[6] = r15;
              r18 = r17[1];
              r17 = r18.onWaiting;
              if (r17 == r13) { block = 249; continue; }
              r17 = Reflect.apply(r17, r18, [r8]);
            case 249:
              handler = 788;
              throw r16;
            case 251:
              handler = 788;
              if (r3 === r5) { block = 305; continue; }
              if (r3 === r4) { block = 282; continue; }
              r1[6] = r15;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 282:
              handler = 788;
              r1[6] = r15;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 305:
              handler = 788;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 314:
              handler = 788;
              r16 = r1[3];
              r17 = r1[5];
              r6 = r17;
              r1[6] = r15;
              r16[4] = r17;
              r16 = r16[1];
              r17 = r16.signal;
              r18 = r17 == r13;
              r16 = void 0;
              if (r18) { block = 357; continue; }
              r16 = r17.aborted;
            case 357:
              handler = 788;
              if (r16) { block = 502; continue; }
              r16 = r1[3];
              r17 = r1[4];
              r17 = r17[3];
              r16 = r16[4];
              r16 = Reflect.apply(r17, r14, [r16]);
              if (!r16) { block = 492; continue; }
              r16 = r1[3];
              r17 = r16[3];
              r16 = r16[2];
              if (r17 >= r16) { block = 492; continue; }
              r16 = r1[3];
              r17 = r16[1];
              r16 = r17.onWaiting;
              if (r16 == r13) { block = 426; continue; }
              r16 = Reflect.apply(r16, r17, [r9]);
            case 426:
              handler = 788;
              r16 = r1[3];
              r17 = r1[4];
              r1[6] = r4;
              r18 = r17[5];
              r19 = r17[4];
              r17 = r16[3];
              r17 = Reflect.apply(r19, r14, [r17]);
              r16 = r16[1];
              r17 = Reflect.apply(r18, r14, [r17, r16]);
              r1[7] = r10;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 492:
              handler = 788;
              r16 = r1[3];
              r16 = r16[4];
              throw r16;
            case 502:
              handler = 788;
              r16 = r1[4];
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[2];
              r16 = Reflect.apply(r17, r14, [r16]);
              r16 = r16.DeliverableCancelledError;
              r17 = void 0;
              r22 = r17;
              r16 = Reflect.construct(r16, []);
              r16 = H.isObject(r16) ? r16 : r17;
              throw r16;
            case 546:
              handler = 788;
              if (r3 === r5) { block = 779; continue; }
              if (r3 === r4) { block = 760; continue; }
              r1[4] = r11;
              r16 = H.scope(null);
              r1[3] = r16;
              r17 = r1[0];
              r16[0] = r17;
              r17 = r1[1];
              r16[1] = r17;
              r16[2] = r14;
              r16[3] = r14;
              r18 = r17.maxRetries;
              r1[2] = r18;
              if (!(r18 == r13)) { block = 630; continue; }
              r18 = r17.signal;
              r17 = r7;
              if (!r18) { block = 626; continue; }
              r17 = r12;
            case 626:
              handler = 788;
              r1[2] = r17;
            case 630:
              handler = 788;
              r17 = r1[2];
              r16[2] = r17;
              r16[3] = r15;
            case 642:
              handler = 788;
              r16 = r1[3];
              r16 = r16[1];
              r17 = r16.signal;
              r18 = r17 == r13;
              r16 = void 0;
              if (r18) { block = 670; continue; }
              r16 = r17.aborted;
            case 670:
              handler = 788;
              if (r16) { block = 716; continue; }
              r16 = r1[3];
              r1[6] = r5;
              r16 = r16[0];
              r17 = Reflect.apply(r16, r14, []);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 716:
              handler = 788;
              r16 = r1[4];
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[2];
              r16 = Reflect.apply(r17, r14, [r16]);
              r16 = r16.DeliverableCancelledError;
              r17 = void 0;
              r22 = r17;
              r16 = Reflect.construct(r16, []);
              r16 = H.isObject(r16) ? r16 : r17;
              throw r16;
            case 760:
              handler = 788;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 779:
              handler = 788;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 788:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[5] = r16;
              r16 = r1[6];
              if (r15 === r16) { block = 827; continue; }
              if (r5 === r16) { block = 818; continue; }
              r1[7] = r7;
              block = 68; continue;
            case 818:
              handler = -1;
              r1[7] = r5;
              block = 68; continue;
            case 827:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 836:
              handler = -1;
              if (r3 === r5) { block = 868; continue; }
              if (r3 === r4) { block = 856; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 856:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 868:
              handler = -1;
              throw r0;
            case 870:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1218(void 0);
};
