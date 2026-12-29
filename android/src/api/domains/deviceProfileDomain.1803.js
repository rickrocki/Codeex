// Metro 1803 · deviceProfileDomain
module.exports = function(H) {
  // F1804
  function make1804(env) {
    return H.capture(function module1803(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.deviceProfileDomain = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = {getDeviceProfile: null, refreshDeviceProfile: null, studyDeviceProfile: null, getLearningSwitches: null, setLearningSwitches: null};
      value5.getDeviceProfile = make12587(scope);
      value5.refreshDeviceProfile = make12588(scope);
      value5.studyDeviceProfile = make12589(scope);
      value5.getLearningSwitches = make12590(scope);
      value5.setLearningSwitches = make12591(scope);
      exports.deviceProfileDomain = value5;
      return void 0;
    }, env);
  }

  // F12587 · getDeviceProfile
  function make12587(env) {
    return H.capture(function getDeviceProfile() {
      const scope = H.scope(env);
      const value = H.thisArg(this);
      scope[0] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23807(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12588 · refreshDeviceProfile
  function make12588(env) {
    return H.capture(function refreshDeviceProfile() {
      const scope = H.scope(env);
      const value = H.thisArg(this);
      scope[0] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23808(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12589 · studyDeviceProfile
  function make12589(env) {
    return H.capture(function studyDeviceProfile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = H.scope(env);
      r2[0] = r3;
      r4 = env;
      r4 = r4[2];
      r4 = r4.default;
      r2 = make23809(r2);
      r2 = Reflect.apply(r4, r0, [r2]);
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

  // F12590 · getLearningSwitches
  function make12590(env) {
    return H.capture(function getLearningSwitches() {
      const scope = H.scope(env);
      const value = H.thisArg(this);
      scope[0] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23810(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12591 · setLearningSwitches
  function make12591(env) {
    return H.capture(function setLearningSwitches(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23811(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F23807
  function make23807(env) {
    return H.capture(function fn23807() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32378(scope));
    }, env);
  }

  // F23808
  function make23808(env) {
    return H.capture(function fn23808() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32379(scope));
    }, env);
  }

  // F23809
  function make23809(env) {
    return H.capture(function fn23809() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      const value2 = arguments[1];
      scope[1] = value2;
      scope[4] = 0;
      scope[5] = 0;
      const value3 = H.generator(make32380(scope));
      const get_next = value3.next;
      Reflect.apply(get_next, value3, []);
      return value3;
    }, env);
  }

  // F23810
  function make23810(env) {
    return H.capture(function fn23810() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32381(scope));
    }, env);
  }

  // F23811
  function make23811(env) {
    return H.capture(function fn23811() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32382(scope));
    }, env);
  }

  // F32378 · ?anon_0_
  function make32378(env) {
    return H.capture(function fn32378() {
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
              r14 = r7.deviceProfile;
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

  // F32379 · ?anon_0_
  function make32379(env) {
    return H.capture(function fn32379() {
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
              if (r0 === r4) { block = 415; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 378; continue; }
              handler = 367;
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
              handler = 367;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 367;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 144:
              handler = 367;
              r5 = 1;
              if (r3 === r5) { block = 358; continue; }
              if (r3 === r4) { block = 339; continue; }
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
              r14 = r7.deviceProfileRefresh;
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r15, r14]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null};
              r13 = r11[0];
              r12 = r13.headers;
              r11 = true;
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 339:
              handler = 367;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 358:
              handler = 367;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 367:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 378:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 413; continue; }
              if (r3 === r4) { block = 401; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 401:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 413:
              handler = -1;
              throw r0;
            case 415:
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

  // F32380 · ?anon_0_
  function make32380(env) {
    return H.capture(function fn32380() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 553; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 516; continue; }
              handler = 505;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 390; continue; }
              r5 = 1;
              if (r5 === r7) { block = 151; continue; }
              if (r3 === r5) { block = 142; continue; }
              if (r3 === r4) { block = 123; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r7[2] = r0;
              r9 = r8[0];
              r8 = r9.unwrap;
              r7 = r7[2];
              r8 = Reflect.apply(r8, r9, [r7]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 123:
              handler = 505;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 142:
              handler = 505;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 151:
              handler = 505;
              if (r3 === r5) { block = 381; continue; }
              if (r3 === r4) { block = 362; continue; }
              r11 = r1[2];
              r13 = r1[3];
              r10 = r13[0];
              r9 = r10.request;
              r14 = r13[0];
              r8 = r14.base;
              r7 = r13.p;
              r15 = r7[0];
              r7 = r7[1];
              r16 = r7[2];
              r12 = void 0;
              r16 = Reflect.apply(r15, r12, [r16]);
              r17 = r16.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r15, r12, [r7]);
              r7 = r7.PATH;
              r16 = r7.deviceProfileStudy;
              r12 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r15 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r15, r7, [r17, r16]);
              r8 = Reflect.apply(r8, r14, [r7]);
              r7 = {method: "POST", headers: null, body: null, signal: null, longRequest: true};
              r15 = r13[0];
              r14 = r15.headers;
              r13 = true;
              r13 = Reflect.apply(r14, r15, [r13]);
              r7.headers = r13;
              r14 = H.globalValue("JSON");
              r13 = r14.stringify;
              r12 = r11[0];
              r12 = Reflect.apply(r13, r14, [r12]);
              r7.body = r12;
              r11 = r11[1];
              r7.signal = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 362:
              handler = 505;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 381:
              handler = 505;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 390:
              handler = 505;
              r5 = 1;
              if (r3 === r5) { block = 496; continue; }
              if (r3 === r4) { block = 477; continue; }
              r7 = env.p;
              r1[3] = r7;
              r8 = H.scope(null);
              r1[2] = r8;
              r7 = void 0;
              r8[0] = r7;
              r8[1] = r7;
              r9 = r1[0];
              if (!(r9 === r7)) { block = 438; continue; }
              r9 = {};
            case 438:
              handler = 505;
              r8[0] = r9;
              r9 = r1[1];
              r8[1] = r9;
              r8[2] = r7;
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 477:
              handler = 505;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 496:
              handler = 505;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 505:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 516:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 551; continue; }
              if (r3 === r4) { block = 539; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 539:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 551:
              handler = -1;
              throw r0;
            case 553:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F32381 · ?anon_0_
  function make32381(env) {
    return H.capture(function fn32381() {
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
              r14 = r7.learningSwitches;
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

  // F32382 · ?anon_0_
  function make32382(env) {
    return H.capture(function fn32382() {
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
              if (r0 === r4) { block = 439; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 402; continue; }
              handler = 391;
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
              handler = 391;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 391;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 144:
              handler = 391;
              r5 = 1;
              if (r3 === r5) { block = 382; continue; }
              if (r3 === r4) { block = 363; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r10 = r11[1];
              r9 = r10.request;
              r13 = r11[1];
              r8 = r13.base;
              r7 = r11.p;
              r12 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r12, r14, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r12, r14, [r7]);
              r7 = r7.PATH;
              r15 = r7.learningSwitches;
              r12 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r14, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r13, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r11[1];
              r14 = r15.headers;
              r13 = true;
              r13 = Reflect.apply(r14, r15, [r13]);
              r7.headers = r13;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = r11[0];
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
            case 363:
              handler = 391;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 382:
              handler = 391;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 391:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 402:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 437; continue; }
              if (r3 === r4) { block = 425; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 425:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 437:
              handler = -1;
              throw r0;
            case 439:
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

  return make1804(void 0);
};
