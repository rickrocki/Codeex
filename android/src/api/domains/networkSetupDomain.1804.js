// Metro 1804 · networkSetupDomain
module.exports = function(H) {
  // F1805
  function make1805(env) {
    return H.capture(function module1804(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.networkSetupDomain = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = {getNetworkSetup: null, getNetworkAccount: null, getNetworkTraffic: null};
      value5.getNetworkSetup = make12592(scope);
      value5.getNetworkAccount = make12593(scope);
      value5.getNetworkTraffic = make12594(scope);
      exports.networkSetupDomain = value5;
      return void 0;
    }, env);
  }

  // F12592 · getNetworkSetup
  function make12592(env) {
    return H.capture(function getNetworkSetup() {
      const scope = H.scope(env);
      const value = H.thisArg(this);
      scope[0] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23812(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12593 · getNetworkAccount
  function make12593(env) {
    return H.capture(function getNetworkAccount(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23813(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12594 · getNetworkTraffic
  function make12594(env) {
    return H.capture(function getNetworkTraffic(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23814(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F23812
  function make23812(env) {
    return H.capture(function fn23812() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32383(scope));
    }, env);
  }

  // F23813
  function make23813(env) {
    return H.capture(function fn23813() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32384(scope));
    }, env);
  }

  // F23814
  function make23814(env) {
    return H.capture(function fn23814() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32385(scope));
    }, env);
  }

  // F32383 · ?anon_0_
  function make32383(env) {
    return H.capture(function fn32383() {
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
              r14 = r7.networkSetup;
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

  // F32384 · ?anon_0_
  function make32384(env) {
    return H.capture(function fn32384() {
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
              if (r0 === r4) { block = 420; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 383; continue; }
              handler = 372;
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
              handler = 372;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 372;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 144:
              handler = 372;
              r5 = 1;
              if (r3 === r5) { block = 363; continue; }
              if (r3 === r4) { block = 344; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r10 = r11[1];
              r9 = r10.request;
              r12 = r11[1];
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
              r14 = r7.networkAccount;
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r15, r14]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null, signal: null, longRequest: true};
              r13 = r11[1];
              r12 = r13.headers;
              r12 = Reflect.apply(r12, r13, []);
              r7.headers = r12;
              r11 = r11[0];
              r7.signal = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 344:
              handler = 372;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 363:
              handler = 372;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 372:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 383:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 418; continue; }
              if (r3 === r4) { block = 406; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 406:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 418:
              handler = -1;
              throw r0;
            case 420:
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

  // F32385 · ?anon_0_
  function make32385(env) {
    return H.capture(function fn32385() {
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
              if (r0 === r4) { block = 420; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 383; continue; }
              handler = 372;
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
              handler = 372;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 372;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 144:
              handler = 372;
              r5 = 1;
              if (r3 === r5) { block = 363; continue; }
              if (r3 === r4) { block = 344; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r10 = r11[1];
              r9 = r10.request;
              r12 = r11[1];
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
              r14 = r7.networkTraffic;
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r15, r14]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null, signal: null, longRequest: true};
              r13 = r11[1];
              r12 = r13.headers;
              r12 = Reflect.apply(r12, r13, []);
              r7.headers = r12;
              r11 = r11[0];
              r7.signal = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 344:
              handler = 372;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 363:
              handler = 372;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 372:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 383:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 418; continue; }
              if (r3 === r4) { block = 406; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 406:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 418:
              handler = -1;
              throw r0;
            case 420:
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

  return make1805(void 0);
};
