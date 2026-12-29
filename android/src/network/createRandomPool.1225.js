// Metro 1225 · createRandomPool
module.exports = function(H) {
  // F1226
  function make1226(env) {
    return H.capture(function module1225(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make9376(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.createRandomPool = make9377(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      scope[4] = 2500;
      scope[5] = 4096;
      scope[6] = 1024;
      return void 0;
    }, env);
  }

  // F9376 · pauseThen
  function make9376(env) {
    return H.capture(function pauseThen(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const global_Promise = H.globalValue("Promise");
      const value = make21968(scope);
      const value2 = Reflect.construct(global_Promise, [value]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F9377 · createRandomPool
  function make9377(env) {
    return H.capture(function createRandomPool(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = env;
      r4 = H.scope(env);
      r3 = arg1;
      r4[0] = r3;
      r6 = make21969(r4);
      r4[6] = r6;
      r6 = r3.batch;
      r1 = null;
      if (!(!(r6 == r1))) {
        r6 = r5[5];
      }
      r4[1] = r6;
      r3 = r3.lowWater;
      if (!(!(r3 == r1))) {
        r3 = r5[6];
      }
      r4[2] = r3;
      r3 = globalThis;
      r3 = H.globalValue("Uint8Array");
      r5 = void 0;
      r7 = 0;
      r8 = r5;
      r3 = Reflect.construct(r3, [r7]);
      r3 = H.isObject(r3) ? r3 : r5;
      r4[3] = r3;
      r4[4] = r1;
      r4[5] = r1;
      r3 = {available: null, prime: null, take: null};
      r5 = make21970(r4);
      r3.available = r5;
      r5 = make21971(r4);
      r3.prime = r5;
      r4 = make21972(r4);
      r3.take = r4;
      return r3;
    }, env);
  }

  // F21968
  function make21968(env) {
    return H.capture(function fn21968(arg1) {
      const global_setTimeout = H.globalValue("setTimeout");
      const value = env[0];
      global_setTimeout(arg1, value);
      return void 0;
    }, env);
  }

  // F21969 · fill
  function make21969(env) {
    return H.capture(function fill(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r1 = H.scope(env);
      r5 = arg1;
      r1[0] = r5;
      r0 = r2[4];
      if (!(r0)) {
        r4 = r2[0];
        r3 = r4.fetch;
        r4 = Reflect.apply(r3, r4, [r5]);
        r3 = r4.catch;
        r1 = make31406(r1);
        r4 = Reflect.apply(r3, r4, [r1]);
        r3 = r4.then;
        r1 = make31407(r2);
        r4 = Reflect.apply(r3, r4, [r1]);
        r3 = r4.catch;
        r1 = make31408(r2);
        r4 = Reflect.apply(r3, r4, [r1]);
        r3 = r4.finally;
        r1 = make31409(r2);
        r1 = Reflect.apply(r3, r4, [r1]);
        r2[4] = r1;
        return r1;
      }
      return r0;
    }, env);
  }

  // F21970 · available
  function make21970(env) {
    return H.capture(function available() {
      const value = env[3];
      return value.length;
    }, env);
  }

  // F21971 · prime
  function make21971(env) {
    return H.capture(function prime(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make31410(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F21972 · take
  function make21972(env) {
    return H.capture(function take(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r6 = arg1;
      r3 = r2[3];
      r3 = r3.length;
      if (!(r3 < r6)) {
        r4 = r2[3];
        r3 = r4.slice;
        r0 = 0;
        r3 = Reflect.apply(r3, r4, [r0, r6]);
        r5 = r2[3];
        r4 = r5.slice;
        r4 = Reflect.apply(r4, r5, [r6]);
        r2[3] = r4;
        r5 = r4.length;
        r4 = r2[2];
        if (!(!(r5 < r4))) {
          r7 = r2[1];
          r4 = H.scope(env);
          r4[0] = r7;
          r5 = r2[4];
          if (!(r5)) {
            r6 = r2[0];
            r5 = r6.fetch;
            r6 = Reflect.apply(r5, r6, [r7]);
            r5 = r6.catch;
            r4 = make31406(r4);
            r6 = Reflect.apply(r5, r6, [r4]);
            r5 = r6.then;
            r4 = make31407(r2);
            r6 = Reflect.apply(r5, r6, [r4]);
            r5 = r6.catch;
            r4 = make31408(r2);
            r6 = Reflect.apply(r5, r6, [r4]);
            r5 = r6.finally;
            r4 = make31409(r2);
            r4 = Reflect.apply(r5, r6, [r4]);
            r2[4] = r4;
          }
        }
        return r3;
      }
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[2];
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r4 = r3.LocalizedError;
      r3 = r2[5];
      r2 = "err.e2ee.randomEmpty";
      if (r3) {
        r2 = "err.e2ee.randomFailed";
      }
      r3 = void 0;
      r10 = r3;
      r9 = r2;
      r2 = Reflect.construct(r4, [r9]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F31406
  function make31406(env) {
    return H.capture(function fn31406() {
      const scope = H.scope(null);
      scope[0] = 60;
      const global_Promise = H.globalValue("Promise");
      const value = make21968(scope);
      const value2 = Reflect.construct(global_Promise, [value]);
      const value3 = H.isObject(value2) ? value2 : void 0;
      const get_then = value3.then;
      const value4 = make36358(env);
      return Reflect.apply(get_then, value3, [value4]);
    }, env);
  }

  // F31407
  function make31407(env) {
    return H.capture(function fn31407(arg1) {
      const global_Uint8Array = H.globalValue("Uint8Array");
      const value = env[3];
      const get_length = value.length;
      const get_length2 = arg1.length;
      const value2 = get_length + get_length2;
      const value3 = Reflect.construct(global_Uint8Array, [value2]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_set = value4.set;
      const value5 = env[3];
      Reflect.apply(get_set, value4, [value5]);
      const get_set2 = value4.set;
      const value6 = env[3];
      const get_length3 = value6.length;
      Reflect.apply(get_set2, value4, [arg1, get_length3]);
      env[3] = value4;
      env[5] = null;
      return void 0;
    }, env);
  }

  // F31408
  function make31408(env) {
    return H.capture(function fn31408(arg1) {
      env[5] = arg1;
      return void 0;
    }, env);
  }

  // F31409
  function make31409(env) {
    return H.capture(function fn31409() {
      env[4] = null;
      return void 0;
    }, env);
  }

  // F31410
  function make31410(env) {
    return H.capture(function fn31410() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make36359(scope));
    }, env);
  }

  // F36358
  function make36358(env) {
    return H.capture(function fn36358() {
      const get_p = env.p;
      const value = get_p[0];
      const get_fetch = value.fetch;
      const value2 = env[0];
      return Reflect.apply(get_fetch, value, [value2]);
    }, env);
  }

  // F36359 · ?anon_0_
  function make36359(env) {
    return H.capture(function fn36359() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 578; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 541; continue; }
              handler = 530;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 233; continue; }
              r5 = 1;
              if (r3 === r5) { block = 224; continue; }
              if (r3 === r4) { block = 205; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r7 = r7.p;
              r7 = r7[3];
              r7 = r7.length;
              r5 = r5[1];
              if (r7 === r5) { block = 186; continue; }
              r5 = r1[0];
              r7 = globalThis;
              r8 = H.globalValue("Date");
              r7 = r8.now;
              r7 = Reflect.apply(r7, r8, []);
              r5 = r5[0];
              if (r7 > r5) { block = 167; continue; }
              r5 = r1[1];
              r7 = r5.p;
              r7 = r7[3];
              r7 = r7.length;
              r5 = r5[0];
              if (r7 < r5) { block = 350; continue; }
              block = 331; continue;
            case 167:
              handler = 530;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 186:
              handler = 530;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 205:
              handler = 530;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 224:
              handler = 530;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 233:
              handler = 530;
              r5 = 1;
              if (r3 === r5) { block = 521; continue; }
              if (r3 === r4) { block = 502; continue; }
              r5 = env.p;
              r1[1] = r5;
              r8 = H.scope(null);
              r1[0] = r8;
              r7 = void 0;
              r8[0] = r7;
              r8[1] = r7;
              r7 = globalThis;
              r9 = H.globalValue("Date");
              r7 = r9.now;
              r9 = Reflect.apply(r7, r9, []);
              r7 = r5.p.p;
              r7 = r7[4];
              r7 = r9 + r7;
              r8[0] = r7;
              r7 = r5.p;
              r7 = r7[3];
              r7 = r7.length;
              r5 = r5[0];
              if (r7 < r5) { block = 350; continue; }
            case 331:
              handler = 530;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 350:
              handler = 530;
              r8 = r1[0];
              r9 = r1[1];
              r5 = r9.p;
              r7 = r5[3];
              r7 = r7.length;
              r8[1] = r7;
              r11 = globalThis;
              r8 = H.globalValue("Promise");
              r7 = r8.race;
              r10 = r5[6];
              r13 = H.globalValue("Math");
              r12 = r13.max;
              r11 = r5[1];
              r14 = r9[0];
              r5 = r5[3];
              r5 = r5.length;
              r5 = r14 - r5;
              r5 = Reflect.apply(r12, r13, [r11, r5]);
              r11 = void 0;
              r10 = Reflect.apply(r10, r11, [r5]);
              r5 = [];
              r5[0] = r10;
              r9 = r9.p.p;
              r10 = r9[3];
              r9 = r9[4];
              r9 = Reflect.apply(r10, r11, [r9]);
              r5[1] = r9;
              r7 = Reflect.apply(r7, r8, [r5]);
              r5 = 1;
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 502:
              handler = 530;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 521:
              handler = 530;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 530:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 541:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 576; continue; }
              if (r3 === r4) { block = 564; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 564:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 576:
              handler = -1;
              throw r0;
            case 578:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  return make1226(void 0);
};
