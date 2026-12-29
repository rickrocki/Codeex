// Metro 1224 · ensureRandom
module.exports = function(H) {
  // F1225
  function make1225(env) {
    return H.capture(function module1224(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make9368(scope);
      scope[7] = make9371(scope);
      scope[8] = make9373(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ensureRandom = make9370(scope);
      exports.randomBytes = make9369(scope);
      exports.randomKey = void 0;
      exports.randomNonce = void 0;
      exports.warmUpRandom = make9372(scope);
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
      scope[4] = null;
      scope[5] = 256;
      exports.randomNonce = make9374(scope);
      exports.randomKey = make9375(scope);
      return void 0;
    }, env);
  }

  // F9368 · randomPool
  function make9368(env) {
    return H.capture(function randomPool() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r1 = r2[4];
      if (!(r1)) {
        r3 = r2[3];
        r3 = r3.NativeModules;
        r3 = r3.DSHCipher;
        if (r3) {
          r4 = r3.randomBytes;
          if (!(!(typeof r4 === "function"))) {
            r5 = H.scope(env);
            r5[0] = r3;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[4];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.createRandomPool;
            r3 = {fetch: null};
            r5 = H.scope(r5);
            r5[0] = r0;
            r6 = r2[2];
            r7 = r6.default;
            r6 = make31402(r5);
            r6 = Reflect.apply(r7, r0, [r6]);
            r5[0] = r6;
            r5 = make31403(r5);
            r3.fetch = r5;
            r3 = Reflect.apply(r4, r0, [r3]);
            r2[4] = r3;
            return r3;
          }
        }
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[3];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r4 = r2.LocalizedError;
        r3 = void 0;
        r8 = "err.e2ee.randomUnavailable";
        r9 = r3;
        r2 = Reflect.construct(r4, [r8]);
        r2 = H.isObject(r2) ? r2 : r3;
        throw r2;
      }
      return r1;
    }, env);
  }

  // F9369 · randomBytes
  function make9369(env) {
    return H.capture(function randomBytes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r3 = r1[4];
            if (r3) { block = 186; continue; }
            r2 = r1[3];
            r2 = r2.NativeModules;
            r2 = r2.DSHCipher;
            if (!r2) { block = 140; continue; }
            r4 = r2.randomBytes;
            if (!(typeof r4 === "function")) { block = 140; continue; }
            r5 = H.scope(env);
            r5[0] = r2;
            r4 = r1[0];
            r2 = r1[1];
            r2 = r2[4];
            r0 = void 0;
            r2 = Reflect.apply(r4, r0, [r2]);
            r4 = r2.createRandomPool;
            r2 = {fetch: null};
            r5 = H.scope(r5);
            r5[0] = r0;
            r6 = r1[2];
            r7 = r6.default;
            r6 = make31402(r5);
            r6 = Reflect.apply(r7, r0, [r6]);
            r5[0] = r6;
            r5 = make31403(r5);
            r2.fetch = r5;
            r2 = Reflect.apply(r4, r0, [r2]);
            r1[4] = r2;
            r3 = r2;
            block = 186; continue;
          case 140:
            r2 = r1[0];
            r1 = r1[1];
            r1 = r1[3];
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            r4 = r1.LocalizedError;
            r2 = void 0;
            r8 = "err.e2ee.randomUnavailable";
            r9 = r2;
            r1 = Reflect.construct(r4, [r8]);
            r1 = H.isObject(r1) ? r1 : r2;
            throw r1;
          case 186:
            r2 = arg1;
            r1 = r3.take;
            r1 = Reflect.apply(r1, r3, [r2]);
            return r1;
        }
      }
    }, env);
  }

  // F9370 · ensureRandom
  function make9370(env) {
    return H.capture(function ensureRandom() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[7];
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

  // F9371 · _ensureRandom
  function make9371(env) {
    return H.capture(function _ensureRandom() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21966(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[7] = r2;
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

  // F9372 · warmUpRandom
  function make9372(env) {
    return H.capture(function warmUpRandom() {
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

  // F9373 · _warmUpRandom
  function make9373(env) {
    return H.capture(function _warmUpRandom() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21967(r4);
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

  // F9374 · randomNonce
  function make9374(env) {
    return H.capture(function randomNonce() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = r2[4];
            if (r3) { block = 186; continue; }
            r4 = r2[3];
            r4 = r4.NativeModules;
            r4 = r4.DSHCipher;
            if (!r4) { block = 140; continue; }
            r5 = r4.randomBytes;
            if (!(typeof r5 === "function")) { block = 140; continue; }
            r6 = H.scope(env);
            r6[0] = r4;
            r5 = r2[0];
            r4 = r2[1];
            r4 = r4[4];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r5 = r4.createRandomPool;
            r4 = {fetch: null};
            r6 = H.scope(r6);
            r6[0] = r1;
            r7 = r2[2];
            r8 = r7.default;
            r7 = make31402(r6);
            r7 = Reflect.apply(r8, r1, [r7]);
            r6[0] = r7;
            r6 = make31403(r6);
            r4.fetch = r6;
            r4 = Reflect.apply(r5, r1, [r4]);
            r2[4] = r4;
            r3 = r4;
            block = 186; continue;
          case 140:
            r4 = r2[0];
            r2 = r2[1];
            r2 = r2[3];
            r1 = void 0;
            r2 = Reflect.apply(r4, r1, [r2]);
            r5 = r2.LocalizedError;
            r4 = void 0;
            r9 = "err.e2ee.randomUnavailable";
            r10 = r4;
            r2 = Reflect.construct(r5, [r9]);
            r2 = H.isObject(r2) ? r2 : r4;
            throw r2;
          case 186:
            r2 = r3.take;
            r0 = 12;
            r2 = Reflect.apply(r2, r3, [r0]);
            return r2;
        }
      }
    }, env);
  }

  // F9375 · randomKey
  function make9375(env) {
    return H.capture(function randomKey() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = r2[4];
            if (r3) { block = 186; continue; }
            r4 = r2[3];
            r4 = r4.NativeModules;
            r4 = r4.DSHCipher;
            if (!r4) { block = 140; continue; }
            r5 = r4.randomBytes;
            if (!(typeof r5 === "function")) { block = 140; continue; }
            r6 = H.scope(env);
            r6[0] = r4;
            r5 = r2[0];
            r4 = r2[1];
            r4 = r4[4];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r5 = r4.createRandomPool;
            r4 = {fetch: null};
            r6 = H.scope(r6);
            r6[0] = r1;
            r7 = r2[2];
            r8 = r7.default;
            r7 = make31402(r6);
            r7 = Reflect.apply(r8, r1, [r7]);
            r6[0] = r7;
            r6 = make31403(r6);
            r4.fetch = r6;
            r4 = Reflect.apply(r5, r1, [r4]);
            r2[4] = r4;
            r3 = r4;
            block = 186; continue;
          case 140:
            r4 = r2[0];
            r2 = r2[1];
            r2 = r2[3];
            r1 = void 0;
            r2 = Reflect.apply(r4, r1, [r2]);
            r5 = r2.LocalizedError;
            r4 = void 0;
            r9 = "err.e2ee.randomUnavailable";
            r10 = r4;
            r2 = Reflect.construct(r5, [r9]);
            r2 = H.isObject(r2) ? r2 : r4;
            throw r2;
          case 186:
            r2 = r3.take;
            r0 = 32;
            r2 = Reflect.apply(r2, r3, [r0]);
            return r2;
        }
      }
    }, env);
  }

  // F21966
  function make21966(env) {
    return H.capture(function fn21966() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      scope[3] = 0;
      scope[4] = 0;
      const value2 = H.generator(make31404(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F21967
  function make21967(env) {
    return H.capture(function fn21967() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      scope[3] = 0;
      scope[4] = 0;
      const value2 = H.generator(make31405(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F31402
  function make31402(env) {
    return H.capture(function fn31402(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make36357(scope));
    }, env);
  }

  // F31403 · fetch
  function make31403(env) {
    return H.capture(function fetch(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F31404 · ?anon_0_
  function make31404(env) {
    return H.capture(function fn31404() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 455; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 418; continue; }
              handler = 407;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 303; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 407;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 407;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 121:
              handler = 407;
              if (r3 === r5) { block = 294; continue; }
              if (r3 === r4) { block = 275; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r9 = r8[6];
              r8 = void 0;
              r8 = Reflect.apply(r9, r8, []);
              r7[1] = r8;
              r9 = r7[1];
              r8 = r9.available;
              r8 = Reflect.apply(r8, r9, []);
              r7 = r7[0];
              if (r8 >= r7) { block = 256; continue; }
              r10 = r1[1];
              r7 = r1[2];
              r9 = r10[1];
              r8 = r9.prime;
              r11 = globalThis;
              r12 = H.globalValue("Math");
              r11 = r12.max;
              r10 = r10[0];
              r7 = r7[5];
              r7 = Reflect.apply(r11, r12, [r10, r7]);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 256:
              handler = 407;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 275:
              handler = 407;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 294:
              handler = 407;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 303:
              handler = 407;
              r5 = 1;
              if (r3 === r5) { block = 398; continue; }
              if (r3 === r4) { block = 379; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(null);
              r1[1] = r8;
              r7 = void 0;
              r8[0] = r7;
              r9 = r1[0];
              if (!(r9 === r7)) { block = 348; continue; }
              r9 = 24;
            case 348:
              handler = 407;
              r8[0] = r9;
              r8[1] = r7;
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 379:
              handler = 407;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 398:
              handler = 407;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 407:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 418:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 453; continue; }
              if (r3 === r4) { block = 441; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 441:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 453:
              handler = -1;
              throw r0;
            case 455:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31405 · ?anon_0_
  function make31405(env) {
    return H.capture(function fn31405() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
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
              if (r0 === r4) { block = 368; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 331; continue; }
              handler = 320;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 217; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 320;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 320;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 121:
              handler = 320;
              if (r3 === r5) { block = 208; continue; }
              if (r3 === r4) { block = 189; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r9 = r8[6];
              r8 = void 0;
              r9 = Reflect.apply(r9, r8, []);
              r8 = r9.prime;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 189:
              handler = 320;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 208:
              handler = 320;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 217:
              handler = 320;
              r5 = 1;
              if (r3 === r5) { block = 311; continue; }
              if (r3 === r4) { block = 292; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(null);
              r1[1] = r8;
              r9 = void 0;
              r8[0] = r9;
              r7 = r1[0];
              if (!(r7 === r9)) { block = 265; continue; }
              r7 = 256;
            case 265:
              handler = 320;
              r8[0] = r7;
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 292:
              handler = 320;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 311:
              handler = 320;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 320:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 331:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 366; continue; }
              if (r3 === r4) { block = 354; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 354:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 366:
              handler = -1;
              throw r0;
            case 368:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36357 · ?anon_0_
  function make36357(env) {
    return H.capture(function fn36357(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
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
              if (r0 === r4) { block = 371; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 334; continue; }
              handler = 323;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 211; continue; }
              r5 = 1;
              if (r3 === r5) { block = 202; continue; }
              if (r3 === r4) { block = 183; continue; }
              r5 = r1[1];
              r5[0] = r0;
              r7 = r5[0];
              if (typeof r7 === "string") { block = 122; continue; }
              r7 = globalThis;
              r9 = H.globalValue("Uint8Array");
              r11 = r5[0];
              r8 = void 0;
              r12 = r8;
              r7 = Reflect.construct(r9, [r11]);
              r7 = H.isObject(r7) ? r7 : r8;
              block = 164; continue;
            case 122:
              handler = 323;
              r8 = r1[2];
              r8 = r8.p.p;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[5];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.base64ToBytes;
              r5 = r5[0];
              r7 = Reflect.apply(r8, r9, [r5]);
            case 164:
              handler = 323;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 183:
              handler = 323;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 202:
              handler = 323;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 211:
              handler = 323;
              r5 = 1;
              if (r3 === r5) { block = 314; continue; }
              if (r3 === r4) { block = 295; continue; }
              r7 = env.p;
              r1[2] = r7;
              r10 = H.scope(null);
              r1[1] = r10;
              r9 = r1[0];
              r8 = void 0;
              r10[0] = r8;
              r7 = r7.p;
              r8 = r7[0];
              r7 = r8.randomBytes;
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 295:
              handler = 323;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 314:
              handler = 323;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 323:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 334:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 369; continue; }
              if (r3 === r4) { block = 357; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 357:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 369:
              handler = -1;
              throw r0;
            case 371:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1225(void 0);
};
