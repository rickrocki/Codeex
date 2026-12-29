// Metro 2472 · monitorConfirmsSession
module.exports = function(H) {
  // F2473
  function make2473(env) {
    return H.capture(function module2472(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_monitorConfirmsSession = make17044(void 0);
      scope[1] = fn_monitorConfirmsSession;
      scope[2] = make17046(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.monitorConfirmsSession = fn_monitorConfirmsSession;
      exports.verifyNotificationSession = make17045(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      return void 0;
    }, env);
  }

  // F17044 · monitorConfirmsSession
  function make17044(env) {
    return H.capture(function monitorConfirmsSession(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = H.scope(env);
            r2 = arg1;
            r3 = arg2;
            r1[0] = r3;
            if (!r2) { block = 19; continue; }
            if (r3) { block = 23; continue; }
          case 19:
            r0 = false;
            return r0;
          case 23:
            r3 = r2.items;
            r2 = r3.some;
            r1 = make27423(r1);
            r1 = Reflect.apply(r2, r3, [r1]);
            return r1;
        }
      }
    }, env);
  }

  // F17045 · verifyNotificationSession
  function make17045(env) {
    return H.capture(function verifyNotificationSession(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[2];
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

  // F17046 · _verifyNotificationSession
  function make17046(env) {
    return H.capture(function _verifyNotificationSession() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make27424(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[2] = r2;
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

  // F27423
  function make27423(env) {
    return H.capture(function fn27423(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r1 = r3;
      if (r1) {
        r2 = env;
        r3 = r3.sessionId;
        r2 = r2[0];
        r1 = r3 === r2;
      }
      return r1;
    }, env);
  }

  // F27424
  function make27424(env) {
    return H.capture(function fn27424(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make34283(scope));
    }, env);
  }

  // F34283 · ?anon_0_
  function make34283(env) {
    return H.capture(function fn34283(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 406; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 372; continue; }
            case 49:
              handler = 344;
              r2 = r4;
              r1[7] = r4;
              r6 = r1[6];
              if (r10 === r6) { block = 172; continue; }
              if (r5 === r6) { block = 149; continue; }
              if (r3 === r5) { block = 140; continue; }
              if (r3 === r4) { block = 117; continue; }
              r11 = r1[3];
              r6 = r1[4];
              r6 = r6[0];
              r11 = Reflect.apply(r11, r8, [r0, r6]);
              r1[5] = r10;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r11;
              return r6;
            case 117:
              handler = 344;
              r1[5] = r10;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 140:
              handler = 344;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 149:
              handler = 344;
              r1[5] = r10;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 172:
              handler = 344;
              if (r3 === r5) { block = 335; continue; }
              if (r3 === r4) { block = 316; continue; }
              r13 = H.scope(null);
              r1[4] = r13;
              r11 = r1[0];
              r6 = r1[1];
              r12 = r1[2];
              r13[0] = r12;
              if (!r6) { block = 218; continue; }
              if (r12) { block = 237; continue; }
            case 218:
              handler = 344;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r13 = {value: false, done: true};
              return r13;
            case 237:
              handler = 344;
              r11 = Reflect.apply(r11, r8, [r6]);
              if (r11) { block = 264; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 264:
              handler = 344;
              r1[5] = r5;
              r6 = r9[1];
              r1[3] = r6;
              r6 = r11.monitor;
              r11 = Reflect.apply(r6, r11, [r8, r10, r12]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 316:
              handler = 344;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 335:
              handler = 344;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 344:
              handler = -1;
              r6 = caught;
              r11 = r1[5];
              if (r10 === r11) { block = 363; continue; }
              r1[6] = r5;
              block = 49; continue;
            case 363:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 372:
              handler = -1;
              if (r3 === r5) { block = 404; continue; }
              if (r3 === r4) { block = 392; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 392:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 404:
              handler = -1;
              throw r0;
            case 406:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2473(void 0);
};
