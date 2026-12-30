// Metro 1771 · statusDomain
module.exports = function(H) {
  // F1772
  function make1772(env) {
    return H.capture(function module1771(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.statusDomain = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = {tunnelEnroll: null, status: null, connectionInfo: null};
      value5.tunnelEnroll = make12214(scope);
      value5.status = make12215(scope);
      value5.connectionInfo = make12216(scope);
      exports.statusDomain = value5;
      return void 0;
    }, env);
  }

  // F12214 · tunnelEnroll
  function make12214(env) {
    return H.capture(function tunnelEnroll(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23619(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12215 · status
  function make12215(env) {
    return H.capture(function status(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23620(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12216 · connectionInfo
  function make12216(env) {
    return H.capture(function connectionInfo() {
      const scope = H.scope(env);
      const value = H.thisArg(this);
      scope[0] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23621(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F23619
  function make23619(env) {
    return H.capture(function fn23619() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32223(scope));
    }, env);
  }

  // F23620
  function make23620(env) {
    return H.capture(function fn23620() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32224(scope));
    }, env);
  }

  // F23621
  function make23621(env) {
    return H.capture(function fn23621() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32225(scope));
    }, env);
  }

  // F32223 · ?anon_0_
  function make32223(env) {
    return H.capture(function fn32223() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 449; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 412; continue; }
              handler = 401;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 144; continue; }
              r5 = 1;
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 116; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[0] = r0;
              r8 = r7[1];
              r7 = r8.unwrap;
              r5 = r5[0];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 116:
              handler = 401;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 401;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 144:
              handler = 401;
              r5 = 1;
              if (r3 === r5) { block = 392; continue; }
              if (r3 === r4) { block = 373; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r10 = r14[1];
              r9 = r10.request;
              r12 = r14[1];
              r8 = r12.base;
              r7 = r14.p;
              r11 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r11, r13, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r15 = r7.tunnel;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r14[1];
              r13 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r15, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {publicKey: null};
              r14 = r14[0];
              r11.publicKey = r14;
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 373:
              handler = 401;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 392:
              handler = 401;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 401:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 412:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 447; continue; }
              if (r3 === r4) { block = 435; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 435:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 447:
              handler = -1;
              throw r0;
            case 449:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32224 · ?anon_0_
  function make32224(env) {
    return H.capture(function fn32224() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 453; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 416; continue; }
              handler = 405;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 144; continue; }
              r5 = 1;
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 116; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[0] = r0;
              r8 = r7[1];
              r7 = r8.unwrap;
              r5 = r5[0];
              r7 = Reflect.apply(r7, r8, [r5, false, r1[1][0]?.signal]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 116:
              handler = 405;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 405;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 144:
              handler = 405;
              r5 = 1;
              if (r3 === r5) { block = 396; continue; }
              if (r3 === r4) { block = 377; continue; }
              r12 = env.p;
              r1[1] = r12;
              r7 = H.scope(null);
              r1[0] = r7;
              r11 = void 0;
              r7[0] = r11;
              r10 = r12[1];
              r9 = r10.request;
              r13 = r12[1];
              r8 = r13.base;
              r7 = r12.p;
              r14 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r14, r11, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r14, r11, [r7]);
              r7 = r7.PATH;
              r15 = r7.status;
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r14, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r13, [r7]);
              r7 = {headers: null};
              r14 = r12[1];
              r13 = r14.headers;
              r13 = Reflect.apply(r13, r14, []);
              r7.headers = r13;
              r12 = r12[0];
              if (r12?.signal) r7.signal = r12.signal;
              r13 = null;
              r13 = r12 == r13;
              if (r13) { block = 317; continue; }
              r11 = r12.suppressCloudflareFallback;
            case 317:
              handler = 405;
              if (r11) { block = 324; continue; }
              r11 = {};
              block = 334; continue;
            case 324:
              handler = 405;
              r11 = {suppressCloudflareFallback: true};
            case 334:
              handler = 405;
              r18 = r7;
              r17 = r11;
              r11 = H.spread(r18, r17);
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 377:
              handler = 405;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 396:
              handler = 405;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 405:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 416:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 451; continue; }
              if (r3 === r4) { block = 439; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 439:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 451:
              handler = -1;
              throw r0;
            case 453:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32225 · ?anon_0_
  function make32225(env) {
    return H.capture(function fn32225() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 408; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 371; continue; }
              handler = 360;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 144; continue; }
              r5 = 1;
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 116; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[0] = r0;
              r8 = r7[0];
              r7 = r8.unwrap;
              r5 = r5[0];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 116:
              handler = 360;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 360;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 144:
              handler = 360;
              r5 = 1;
              if (r3 === r5) { block = 351; continue; }
              if (r3 === r4) { block = 332; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r10 = r11[0];
              r9 = r10.request;
              r12 = r11[0];
              r8 = r12.base;
              r7 = r11.p;
              r13 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r13, r14, [r15]);
              r15 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r13, r14, [r7]);
              r7 = r7.PATH;
              r14 = r7.connectionInfo;
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r15, r14]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[0];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 332:
              handler = 360;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 351:
              handler = 360;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 360:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 371:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 406; continue; }
              if (r3 === r4) { block = 394; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 394:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 406:
              handler = -1;
              throw r0;
            case 408:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1772(void 0);
};
