// Metro 2442 · forgetQueuedSession
module.exports = function(H) {
  // F2443
  function make2443(env) {
    return H.capture(function module2442(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make16889(scope);
      scope[9] = make16890(scope);
      scope[10] = make16891(scope);
      scope[11] = make16893(scope);
      scope[12] = make16895(scope);
      scope[13] = make16897(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.forgetQueuedSession = make16894(scope);
      exports.listQueuedSessions = make16896(scope);
      exports.rememberQueuedSession = make16892(scope);
      exports.resetUploadQueueForTest = make16898(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      scope[4] = "dsh.upload-queue.v1";
      const value8 = [];
      scope[5] = value8;
      scope[6] = null;
      const global_Promise = H.globalValue("Promise");
      const get_resolve = global_Promise.resolve;
      const value9 = Reflect.apply(get_resolve, global_Promise, []);
      scope[7] = value9;
      return void 0;
    }, env);
  }

  // F16889 · load
  function make16889(env) {
    return H.capture(function load() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[9];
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

  // F16890 · _load
  function make16890(env) {
    return H.capture(function _load() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27318(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[9] = r2;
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

  // F16891 · mutate
  function make16891(env) {
    return H.capture(function mutate(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[2];
      const get_default = value.default;
      const value2 = make27319(scope);
      const value3 = get_default(value2);
      const value4 = env[7];
      const get_then = value4.then;
      const value5 = Reflect.apply(get_then, value4, [value3, value3]);
      const get_then2 = value5.then;
      const value6 = make27317(void 0);
      const value7 = make27316(void 0);
      const value8 = Reflect.apply(get_then2, value5, [value7, value6]);
      env[7] = value8;
      return value5;
    }, env);
  }

  // F16892 · rememberQueuedSession
  function make16892(env) {
    return H.capture(function rememberQueuedSession(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[11];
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

  // F16893 · _rememberQueuedSession
  function make16893(env) {
    return H.capture(function _rememberQueuedSession() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27320(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[11] = r2;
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

  // F16894 · forgetQueuedSession
  function make16894(env) {
    return H.capture(function forgetQueuedSession(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[12];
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

  // F16895 · _forgetQueuedSession
  function make16895(env) {
    return H.capture(function _forgetQueuedSession() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27321(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[12] = r2;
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

  // F16896 · listQueuedSessions
  function make16896(env) {
    return H.capture(function listQueuedSessions() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[13];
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

  // F16897 · _listQueuedSessions
  function make16897(env) {
    return H.capture(function _listQueuedSessions() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27322(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[13] = r2;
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

  // F16898 · resetUploadQueueForTest
  function make16898(env) {
    return H.capture(function resetUploadQueueForTest() {
      const value = [];
      env[5] = value;
      env[6] = null;
      const global_Promise = H.globalValue("Promise");
      const get_resolve = global_Promise.resolve;
      const value2 = Reflect.apply(get_resolve, global_Promise, []);
      env[7] = value2;
      return void 0;
    }, env);
  }

  // F27316
  function make27316(env) {
    return H.capture(function fn27316() {
      return void 0;
    }, env);
  }

  // F27317
  function make27317(env) {
    return H.capture(function fn27317() {
      return void 0;
    }, env);
  }

  // F27318
  function make27318(env) {
    return H.capture(function fn27318() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make34222(scope));
    }, env);
  }

  // F27319
  function make27319(env) {
    return H.capture(function fn27319() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make34223(scope));
    }, env);
  }

  // F27320
  function make27320(env) {
    return H.capture(function fn27320(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = 0;
      return H.generator(make34224(scope));
    }, env);
  }

  // F27321
  function make27321(env) {
    return H.capture(function fn27321(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = 0;
      return H.generator(make34225(scope));
    }, env);
  }

  // F27322
  function make27322(env) {
    return H.capture(function fn27322() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make34226(scope));
    }, env);
  }

  // F34222 · ?anon_0_
  function make34222(env) {
    return H.capture(function fn34222() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 270; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 233; continue; }
              handler = 222;
              r2 = r4;
              r1[0] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 222;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 222;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 222;
              r5 = 1;
              if (r3 === r5) { block = 213; continue; }
              if (r3 === r4) { block = 194; continue; }
              r9 = env.p;
              r7 = r9[6];
              if (r7) { block = 167; continue; }
              r8 = r9[2];
              r11 = r8.default;
              r10 = void 0;
              r8 = make37516(r9);
              r8 = Reflect.apply(r11, r10, [r8]);
              r8 = Reflect.apply(r8, r10, []);
              r9[6] = r8;
              r7 = r8;
            case 167:
              handler = 222;
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 194:
              handler = 222;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 213:
              handler = 222;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 222:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 233:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 268; continue; }
              if (r3 === r4) { block = 256; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 256:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 268:
              handler = -1;
              throw r0;
            case 270:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34223 · ?anon_0_
  function make34223(env) {
    return H.capture(function fn34223() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 491; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = r10.p;
              r5 = 1;
              if (r6 === r7) { block = 457; continue; }
            case 53:
              handler = 429;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r11 === r6) { block = 340; continue; }
              if (r5 === r6) { block = 161; continue; }
              if (r4 === r6) { block = 138; continue; }
              if (r3 === r5) { block = 129; continue; }
              if (r3 === r4) { block = 106; continue; }
              r1[2] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: true, done: true};
              return r6;
            case 106:
              handler = 429;
              r1[2] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 129:
              handler = 429;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 138:
              handler = 429;
              r1[2] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 161:
              handler = 429;
              if (r3 === r5) { block = 331; continue; }
              if (r3 === r4) { block = 312; continue; }
              r6 = r1[0];
              r12 = r1[1];
              r14 = r12[0];
              r12 = r12.p;
              r13 = r12[5];
              r13 = Reflect.apply(r14, r9, [r13]);
              r6[0] = r13;
              r6 = r6[0];
              r12[5] = r6;
              r6 = r1[0];
              r12 = r1[1];
              r1[2] = r5;
              r15 = r12.p;
              r12 = r15[3];
              r14 = r12.default;
              r13 = r14.setItem;
              r12 = r15[4];
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[3];
              r15 = Reflect.apply(r16, r9, [r15]);
              r15 = r15.serializeUploadQueue;
              r6 = r6[0];
              r6 = Reflect.apply(r15, r9, [r6]);
              r12 = Reflect.apply(r13, r14, [r12, r6]);
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 312:
              handler = 429;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 331:
              handler = 429;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 340:
              handler = 429;
              if (r3 === r5) { block = 420; continue; }
              if (r3 === r4) { block = 401; continue; }
              r1[1] = r10;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r9;
              r6 = r8[8];
              r12 = Reflect.apply(r6, r9, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 401:
              handler = 429;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 420:
              handler = 429;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 429:
              handler = -1;
              r6 = caught;
              r12 = r1[2];
              if (r11 === r12) { block = 448; continue; }
              r1[3] = r4;
              block = 53; continue;
            case 448:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 457:
              handler = -1;
              if (r3 === r5) { block = 489; continue; }
              if (r3 === r4) { block = 477; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 477:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 489:
              handler = -1;
              throw r0;
            case 491:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F34224 · ?anon_0_
  function make34224(env) {
    return H.capture(function fn34224(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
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
              if (r0 === r4) { block = 202; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 165; continue; }
              handler = 154;
              r2 = r4;
              r1[3] = r4;
              r5 = 1;
              if (r3 === r5) { block = 145; continue; }
              if (r3 === r4) { block = 126; continue; }
              r7 = env.p;
              r5 = H.scope(r7);
              r8 = r1[0];
              r5[0] = r8;
              r8 = r1[1];
              r5[1] = r8;
              r8 = r1[2];
              r5[2] = r8;
              r8 = r7[10];
              r7 = void 0;
              r5 = make37517(r5);
              r7 = Reflect.apply(r8, r7, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 126:
              handler = 154;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 145:
              handler = 154;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 154:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 165:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 200; continue; }
              if (r3 === r4) { block = 188; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 188:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 200:
              handler = -1;
              throw r0;
            case 202:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r9 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r9);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34225 · ?anon_0_
  function make34225(env) {
    return H.capture(function fn34225(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 183; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 146; continue; }
              handler = 135;
              r2 = r4;
              r1[1] = r4;
              r5 = 1;
              if (r3 === r5) { block = 126; continue; }
              if (r3 === r4) { block = 107; continue; }
              r7 = env.p;
              r5 = H.scope(r7);
              r8 = r1[0];
              r5[0] = r8;
              r8 = r7[10];
              r7 = void 0;
              r5 = make37518(r5);
              r7 = Reflect.apply(r8, r7, [r5]);
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 107:
              handler = 135;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 126:
              handler = 135;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 135:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 146:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 181; continue; }
              if (r3 === r4) { block = 169; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 169:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 181:
              handler = -1;
              throw r0;
            case 183:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r9 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r9);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34226 · ?anon_0_
  function make34226(env) {
    return H.capture(function fn34226() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 344; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 307; continue; }
              handler = 296;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r9 = 0;
              if (r9 === r7) { block = 213; continue; }
              r5 = 1;
              if (r5 === r7) { block = 142; continue; }
              if (r3 === r5) { block = 133; continue; }
              if (r3 === r4) { block = 114; continue; }
              r7 = r1[0];
              r11 = r7[5];
              r8 = [];
              r12 = r8;
              r10 = 0;
              r7 = H.append(r12, r11, r10);
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 114:
              handler = 296;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 133:
              handler = 296;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 142:
              handler = 296;
              if (r3 === r5) { block = 204; continue; }
              if (r3 === r4) { block = 185; continue; }
              r7 = r1[0];
              r7 = r7[7];
              r1[1] = r4;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 185:
              handler = 296;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 204:
              handler = 296;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 213:
              handler = 296;
              r5 = 1;
              if (r3 === r5) { block = 287; continue; }
              if (r3 === r4) { block = 268; continue; }
              r7 = env.p;
              r1[0] = r7;
              r8 = r7[8];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, []);
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 268:
              handler = 296;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 287:
              handler = 296;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 296:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 307:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 342; continue; }
              if (r3 === r4) { block = 330; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 330:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 342:
              handler = -1;
              throw r0;
            case 344:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37516
  function make37516(env) {
    return H.capture(function fn37516() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make38593(scope));
    }, env);
  }

  // F37517
  function make37517(env) {
    return H.capture(function fn37517(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_upsertUploadQueueEntry = value4.upsertUploadQueueEntry;
      const value5 = {sessionId: null, deviceId: null, files: null, at: null};
      const value6 = env[0];
      value5.sessionId = value6;
      const value7 = env[1];
      value5.deviceId = value7;
      const value8 = env[2];
      const value9 = [];
      H.append(value9, value8, 0);
      value5.files = value9;
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value10 = Reflect.apply(get_now, global_Date, []);
      value5.at = value10;
      return get_upsertUploadQueueEntry(arg1, value5);
    }, env);
  }

  // F37518
  function make37518(env) {
    return H.capture(function fn37518(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_dropUploadQueueEntry = value4.dropUploadQueueEntry;
      const value5 = env[0];
      return get_dropUploadQueueEntry(arg1, value5);
    }, env);
  }

  // F38593 · ?anon_0_
  function make38593(env) {
    return H.capture(function fn38593() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 372; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = null;
              r8 = void 0;
              if (r6 === r7) { block = 338; continue; }
            case 51:
              handler = 310;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r11 === r6) { block = 201; continue; }
              if (r5 === r6) { block = 127; continue; }
              if (r3 === r5) { block = 118; continue; }
              if (r3 === r4) { block = 95; continue; }
              r6 = r1[0];
              r6[0] = r0;
              r1[2] = r11;
              block = 142; continue;
            case 95:
              handler = 310;
              r1[2] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 118:
              handler = 310;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 127:
              handler = 310;
              r12 = r1[0];
              r1[2] = r11;
              r12[0] = r9;
              r6 = r12;
            case 142:
              handler = 310;
              r12 = r1[1];
              r14 = r12[0];
              r13 = r12[1];
              r13 = r13[3];
              r13 = Reflect.apply(r14, r8, [r13]);
              r13 = r13.parseUploadQueue;
              r6 = r6[0];
              r6 = Reflect.apply(r13, r8, [r6]);
              r12[5] = r6;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 201:
              handler = 310;
              if (r3 === r5) { block = 301; continue; }
              if (r3 === r4) { block = 282; continue; }
              r1[1] = r10;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r9;
              r1[2] = r5;
              r6 = r10[3];
              r13 = r6.default;
              r12 = r13.getItem;
              r6 = r10[4];
              r12 = Reflect.apply(r12, r13, [r6]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 282:
              handler = 310;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 301:
              handler = 310;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 310:
              handler = -1;
              r6 = caught;
              r12 = r1[2];
              if (r11 === r12) { block = 329; continue; }
              r1[3] = r5;
              block = 51; continue;
            case 329:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 338:
              handler = -1;
              if (r3 === r5) { block = 370; continue; }
              if (r3 === r4) { block = 358; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 358:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 370:
              handler = -1;
              throw r0;
            case 372:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2443(void 0);
};
