// Metro 2336 · forgetStepDetail
module.exports = function(H) {
  // F2337
  function make2337(env) {
    return H.capture(function module2336(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[4] = make16291(void 0);
      scope[5] = make16292(scope);
      scope[6] = make16294(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.forgetStepDetail = make16290(scope);
      exports.loadStepDetailCached = make16293(scope);
      exports.peekStepDetail = make16289(scope);
      exports.stepKeyOf = make16288(void 0);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      scope[1] = 200;
      const global_Map = H.globalValue("Map");
      const value5 = Reflect.construct(global_Map, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[2] = value6;
      const global_Map2 = H.globalValue("Map");
      const value7 = Reflect.construct(global_Map2, []);
      const value8 = H.isObject(value7) ? value7 : void 0;
      scope[3] = value8;
      return void 0;
    }, env);
  }

  // F16288 · stepKeyOf
  function make16288(env) {
    return H.capture(function stepKeyOf(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arg4;
      r2 = globalThis;
      r4 = H.globalValue("JSON");
      r3 = r4.stringify;
      r2 = [];
      r6 = arg1;
      r2[0] = r6;
      r6 = arg2;
      r2[1] = r6;
      r0 = null;
      r1 = r5 == r0;
      r7 = void 0;
      if (!(r1)) {
        r7 = r5.parentSessionId;
      }
      if (!(!(r7 == r0))) {
        r7 = "";
      }
      r2[2] = r7;
      r1 = r5 == r0;
      r6 = void 0;
      if (!(r1)) {
        r6 = r5.mode;
      }
      if (!(!(r6 == r0))) {
        r6 = "";
      }
      r5 = arg3;
      r2[3] = r6;
      r6 = r5.kind;
      r2[4] = r6;
      r6 = r5.callId;
      if (!(!(r6 == r0))) {
        r6 = "";
      }
      r2[5] = r6;
      r6 = r5.seq;
      if (!(!(r6 == r0))) {
        r6 = "";
      }
      r2[6] = r6;
      r5 = r5.index;
      if (!(!(r5 == r0))) {
        r5 = "";
      }
      r2[7] = r5;
      r2 = Reflect.apply(r3, r4, [r2]);
      return r2;
    }, env);
  }

  // F16289 · peekStepDetail
  function make16289(env) {
    return H.capture(function peekStepDetail(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[2];
      r2 = r3.get;
      r1 = arg1;
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = null;
      }
      return r1;
    }, env);
  }

  // F16290 · forgetStepDetail
  function make16290(env) {
    return H.capture(function forgetStepDetail(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r4 = arg1;
      r3 = r1[2];
      r2 = r3.delete;
      r2 = Reflect.apply(r2, r3, [r4]);
      r3 = r1[3];
      r1 = r3.get;
      r1 = Reflect.apply(r1, r3, [r4]);
      r2 = r3.delete;
      r2 = Reflect.apply(r2, r3, [r4]);
      r0 = null;
      if (!(r1 == r0)) {
        r2 = r1.controller;
        r1 = r2.abort;
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F16291 · cancelled
  function make16291(env) {
    return H.capture(function cancelled() {
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["Step detail request aborted"]);
      const value2 = H.isObject(value) ? value : void 0;
      value2.name = "AbortError";
      return value2;
    }, env);
  }

  // F16292 · follow
  function make16292(env) {
    return H.capture(function follow(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      const global_Promise = H.globalValue("Promise");
      const value = make26804(scope);
      const value2 = Reflect.construct(global_Promise, [value]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F16293 · loadStepDetailCached
  function make16293(env) {
    return H.capture(function loadStepDetailCached(arg1, arg2, arg3) {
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

  // F16294 · _loadStepDetailCached
  function make16294(env) {
    return H.capture(function _loadStepDetailCached() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make26805(r4);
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

  // F26804
  function make26804(env) {
    return H.capture(function fn26804(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r5 = env;
      r4 = H.scope(env);
      r3 = arg1;
      r4[0] = r3;
      r3 = arg2;
      r4[1] = r3;
      r6 = r5[1];
      r3 = r6.readers;
      r0 = 1;
      r3 = r3 + r0;
      r6.readers = r3;
      r1 = false;
      r4[2] = r1;
      r3 = make33909(r4);
      r4[3] = r3;
      r3 = make33910(r4);
      r4[4] = r3;
      r5 = r5[2];
      r1 = null;
      if (!(r5 == r1)) {
        r9 = r5.addEventListener;
        r8 = "abort";
        r7 = {once: true};
        r7 = Reflect.apply(r9, r5, [r8, r3, r7]);
      }
      r8 = r6.promise;
      r7 = r8.then;
      r6 = make33912(r4);
      r4 = make33911(r4);
      r4 = Reflect.apply(r7, r8, [r4, r6]);
      r2 = r5 == r1;
      r1 = void 0;
      r4 = void 0;
      if (!(r2)) {
        r4 = r5.aborted;
      }
      if (r4) {
        r2 = Reflect.apply(r3, r1, []);
      }
      return r1;
    }, env);
  }

  // F26805
  function make26805(env) {
    return H.capture(function fn26805(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = 0;
      return H.generator(make33913(scope));
    }, env);
  }

  // F33909 · finish
  function make33909(env) {
    return H.capture(function finish(arg1) {
    }, env);
  }

  // F33910 · abort
  function make33910(env) {
    return H.capture(function abort() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r3 = r2[3];
      if (!(typeof r3 === "function")) {
        r9 = "Trying to call a non-function";
        r3 = H.invalid(r9);
      }
      r1 = r2[2];
      if (!(r1)) {
        r1 = true;
        r2[2] = r1;
        r5 = env.p;
        r7 = r5[2];
        r1 = null;
        if (!(r7 == r1)) {
          r6 = r7.removeEventListener;
          r4 = r2[4];
          r3 = "abort";
          r3 = Reflect.apply(r6, r7, [r3, r4]);
        }
        r3 = r5[1];
        r4 = r3.readers;
        r0 = 1;
        r0 = r4 - r0;
        r3.readers = r0;
        r4 = r3.readers;
        r0 = 0;
        if (!(!(r4 === r0))) {
          r4 = env.p.p;
          r6 = r4[3];
          r4 = r6.get;
          r5 = r5[0];
          r4 = Reflect.apply(r4, r6, [r5]);
          if (!(!(r4 === r3))) {
            r4 = r6.delete;
            r4 = Reflect.apply(r4, r6, [r5]);
            r4 = r3.controller;
            r3 = r4.abort;
            r3 = Reflect.apply(r3, r4, []);
          }
        }
        r3 = r2[1];
        r2 = globalThis;
        r5 = H.globalValue("Error");
        r4 = void 0;
        r9 = "Step detail request aborted";
        r10 = r4;
        r2 = Reflect.construct(r5, [r9]);
        r2 = H.isObject(r2) ? r2 : r4;
        r4 = "AbortError";
        r2.name = r4;
        r1 = void 0;
        r2 = Reflect.apply(r3, r1, [r2]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F33911
  function make33911(env) {
    return H.capture(function fn33911(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r3 = r2[3];
      if (!(typeof r3 === "function")) {
        r9 = "Trying to call a non-function";
        r3 = H.invalid(r9);
      }
      r1 = r2[2];
      if (!(r1)) {
        r1 = true;
        r2[2] = r1;
        r5 = env.p;
        r7 = r5[2];
        r1 = null;
        if (!(r7 == r1)) {
          r6 = r7.removeEventListener;
          r4 = r2[4];
          r3 = "abort";
          r3 = Reflect.apply(r6, r7, [r3, r4]);
        }
        r3 = r5[1];
        r4 = r3.readers;
        r0 = 1;
        r0 = r4 - r0;
        r3.readers = r0;
        r4 = r3.readers;
        r0 = 0;
        if (!(!(r4 === r0))) {
          r4 = env.p.p;
          r6 = r4[3];
          r4 = r6.get;
          r5 = r5[0];
          r4 = Reflect.apply(r4, r6, [r5]);
          if (!(!(r4 === r3))) {
            r4 = r6.delete;
            r4 = Reflect.apply(r4, r6, [r5]);
            r4 = r3.controller;
            r3 = r4.abort;
            r3 = Reflect.apply(r3, r4, []);
          }
        }
        r3 = arg1;
        r2 = r2[0];
        r1 = void 0;
        r2 = Reflect.apply(r2, r1, [r3]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F33912
  function make33912(env) {
    return H.capture(function fn33912(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r3 = r2[3];
      if (!(typeof r3 === "function")) {
        r9 = "Trying to call a non-function";
        r3 = H.invalid(r9);
      }
      r1 = r2[2];
      if (!(r1)) {
        r1 = true;
        r2[2] = r1;
        r5 = env.p;
        r7 = r5[2];
        r1 = null;
        if (!(r7 == r1)) {
          r6 = r7.removeEventListener;
          r4 = r2[4];
          r3 = "abort";
          r3 = Reflect.apply(r6, r7, [r3, r4]);
        }
        r3 = r5[1];
        r4 = r3.readers;
        r0 = 1;
        r0 = r4 - r0;
        r3.readers = r0;
        r4 = r3.readers;
        r0 = 0;
        if (!(!(r4 === r0))) {
          r4 = env.p.p;
          r6 = r4[3];
          r4 = r6.get;
          r5 = r5[0];
          r4 = Reflect.apply(r4, r6, [r5]);
          if (!(!(r4 === r3))) {
            r4 = r6.delete;
            r4 = Reflect.apply(r4, r6, [r5]);
            r4 = r3.controller;
            r3 = r4.abort;
            r3 = Reflect.apply(r3, r4, []);
          }
        }
        r3 = arg1;
        r2 = r2[1];
        r1 = void 0;
        r2 = Reflect.apply(r2, r1, [r3]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F33913 · ?anon_0_
  function make33913(env) {
    return H.capture(function fn33913(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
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
              if (r0 === r4) { block = 417; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 380; continue; }
              handler = 369;
              r2 = r4;
              r1[3] = r4;
              r5 = 1;
              if (r3 === r5) { block = 360; continue; }
              if (r3 === r4) { block = 341; continue; }
              r5 = env.p;
              r13 = H.scope(r5);
              r12 = r1[0];
              r13[0] = r12;
              r7 = r1[1];
              r13[1] = r7;
              r11 = r1[2];
              r7 = null;
              r9 = r11 == r7;
              r7 = void 0;
              r8 = void 0;
              if (r9) { block = 112; continue; }
              r8 = r11.aborted;
            case 112:
              handler = 369;
              if (r8) { block = 331; continue; }
              r9 = r5[2];
              r8 = r9.get;
              r9 = Reflect.apply(r8, r9, [r12]);
              if (r9) { block = 312; continue; }
              r14 = r5[3];
              r8 = r14.get;
              r10 = Reflect.apply(r8, r14, [r12]);
              if (r10) { block = 282; continue; }
              r15 = globalThis;
              r8 = H.globalValue("AbortController");
              r16 = void 0;
              r21 = r16;
              r8 = Reflect.construct(r8, []);
              r16 = H.isObject(r8) ? r8 : r16;
              r13[2] = r16;
              r8 = {controller: null, readers: 0, promise: null};
              r8.controller = r16;
              r16 = H.globalValue("Promise");
              r15 = r16.resolve;
              r17 = Reflect.apply(r15, r16, []);
              r16 = r17.then;
              r15 = make37364(r13);
              r17 = Reflect.apply(r16, r17, [r15]);
              r16 = r17.then;
              r15 = make37365(r13);
              r17 = Reflect.apply(r16, r17, [r15]);
              r16 = r17.finally;
              r15 = make37366(r13);
              r15 = Reflect.apply(r16, r17, [r15]);
              r8.promise = r15;
              r13[3] = r8;
              r13 = r14.set;
              r13 = Reflect.apply(r13, r14, [r12, r8]);
              r10 = r8;
            case 282:
              handler = 369;
              r8 = r5[5];
              r10 = Reflect.apply(r8, r7, [r12, r10, r11]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r8 = {value: null, done: true};
              r8.value = r10;
              return r8;
            case 312:
              handler = 369;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r8 = {value: null, done: true};
              r8.value = r9;
              return r8;
            case 331:
              handler = 369;
              r5 = r5[4];
              r5 = Reflect.apply(r5, r7, []);
              throw r5;
            case 341:
              handler = 369;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 360:
              handler = 369;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 369:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 380:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 415; continue; }
              if (r3 === r4) { block = 403; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 403:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 415:
              handler = -1;
              throw r0;
            case 417:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37364
  function make37364(env) {
    return H.capture(function fn37364() {
      const value = env[1];
      const value2 = env[2];
      const get_signal = value2.signal;
      return value(get_signal);
    }, env);
  }

  // F37365
  function make37365(env) {
    return H.capture(function fn37365(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r1 = arg1;
            r3 = env.p;
            r6 = r3[3];
            r4 = r6.get;
            r5 = r2[0];
            r6 = Reflect.apply(r4, r6, [r5]);
            r4 = r2[3];
            if (!(r6 === r4)) { block = 148; continue; }
            r2 = r2[2];
            r2 = r2.signal;
            r2 = r2.aborted;
            if (r2) { block = 148; continue; }
            r2 = r1.live;
            if (r2) { block = 148; continue; }
            r2 = r3[2];
            r4 = r2.set;
            r4 = Reflect.apply(r4, r2, [r5, r1]);
            r2 = r2.size;
            r0 = r3[1];
            if (!(r2 > r0)) { block = 148; continue; }
          case 90:
            r2 = r3[2];
            r4 = r2.keys;
            r5 = Reflect.apply(r4, r2, []);
            r4 = r5.next;
            r4 = Reflect.apply(r4, r5, []);
            r5 = r4.done;
            if (r5) { block = 148; continue; }
            r5 = r2.delete;
            r4 = r4.value;
            r4 = Reflect.apply(r5, r2, [r4]);
            r2 = r2.size;
            r0 = r3[1];
            if (r2 > r0) { block = 90; continue; }
          case 148:
            return r1;
        }
      }
    }, env);
  }

  // F37366
  function make37366(env) {
    return H.capture(function fn37366() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = env.p;
      r3 = r2[3];
      r4 = r3.get;
      r2 = r1[0];
      r4 = Reflect.apply(r4, r3, [r2]);
      r1 = r1[3];
      if (!(!(r4 === r1))) {
        r1 = r3.delete;
        r1 = Reflect.apply(r1, r3, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make2337(void 0);
};
