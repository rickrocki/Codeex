// Metro 2159 · createListRefreshControl
module.exports = function(H) {
  // F2160
  function make2160(env) {
    return H.capture(function module2159(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[1] = make15237(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.createListRefreshControl = make15235(scope);
      exports.readSessionLists = make15236(scope);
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

  // F15235 · createListRefreshControl
  function make15235(env) {
    return H.capture(function createListRefreshControl() {
      const scope = H.scope(env);
      scope[0] = 0;
      scope[1] = null;
      scope[2] = 0;
      scope[3] = 0;
      const global_Set = H.globalValue("Set");
      const value = Reflect.construct(global_Set, []);
      const value2 = H.isObject(value) ? value : void 0;
      scope[4] = value2;
      const value3 = {requireFresh: null, canJoin: null, begin: null, isCurrent: null, read: null, drain: null, complete: null, cancel: null};
      value3.requireFresh = make25826(scope);
      value3.canJoin = make25827(scope);
      value3.begin = make25828(scope);
      value3.isCurrent = make25829(scope);
      value3.read = make25830(scope);
      value3.drain = make25831(scope);
      value3.complete = make25832(scope);
      value3.cancel = make25833(scope);
      return value3;
    }, env);
  }

  // F15236 · readSessionLists
  function make15236(env) {
    return H.capture(function readSessionLists(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[1];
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

  // F15237 · _readSessionLists
  function make15237(env) {
    return H.capture(function _readSessionLists() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make25834(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[1] = r2;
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

  // F25826 · requireFresh
  function make25826(env) {
    return H.capture(function requireFresh() {
      const value = env[2];
      const value2 = value + 1;
      env[2] = value2;
      return void 0;
    }, env);
  }

  // F25827 · canJoin
  function make25827(env) {
    return H.capture(function canJoin() {
      var r0, r1, r2;
      r2 = env;
      r2 = r2[1];
      r0 = null;
      r0 = r2 !== r0;
      if (r0) {
        r2 = r2.cancelled;
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  // F25828 · begin
  function make25828(env) {
    return H.capture(function begin(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r7 = env;
      r8 = H.scope(null);
      r9 = arg1;
      r4 = arg2;
      r8[0] = r4;
      if (!(r9)) {
        r0 = r7[2];
        r3 = r7[3];
        r9 = r0 > r3;
      }
      r6 = r7[1];
      r3 = globalThis;
      r3 = H.globalValue("AbortController");
      r5 = void 0;
      r14 = r5;
      r3 = Reflect.construct(r3, []);
      r5 = H.isObject(r3) ? r3 : r5;
      r8[1] = r5;
      r10 = make33403(r8);
      r8[2] = r10;
      r3 = {epoch: null, controller: null, fresh: null, freshRevision: null, cancelled: false, detach: null};
      r1 = r7[0];
      r0 = 1;
      r0 = r1 + r0;
      r7[0] = r0;
      r3.epoch = r0;
      r3.controller = r5;
      r3.fresh = r9;
      r0 = r7[2];
      r3.freshRevision = r0;
      r9 = make33404(r8);
      r3.detach = r9;
      r8[3] = r3;
      r7[1] = r3;
      r2 = null;
      if (!(r6 == r2)) {
        r7 = r6.controller;
        r6 = r7.abort;
        r6 = Reflect.apply(r6, r7, []);
      }
      r9 = r4.signal;
      if (!(r9 == r2)) {
        r8 = r9.addEventListener;
        r7 = "abort";
        r6 = {once: true};
        r6 = Reflect.apply(r8, r9, [r7, r10, r6]);
      }
      r6 = r4.signal;
      r2 = r6 == r2;
      r4 = void 0;
      if (!(r2)) {
        r4 = r6.aborted;
      }
      if (r4) {
        r2 = true;
        r3.cancelled = r2;
        r4 = r5.abort;
        r4 = Reflect.apply(r4, r5, []);
      }
      return r3;
    }, env);
  }

  // F25829 · isCurrent
  function make25829(env) {
    return H.capture(function isCurrent(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r3 = env;
      r3 = r3[1];
      r0 = r3 === r2;
      if (r0) {
        r2 = r2.cancelled;
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  // F25830 · read
  function make25830(env) {
    return H.capture(function read(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const get_p = env.p;
      const value = get_p[0];
      const get_default = value.default;
      const value2 = make33405(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F25831 · drain
  function make25831(env) {
    return H.capture(function drain() {
      const get_p = env.p;
      const value = get_p[0];
      const get_default = value.default;
      const value2 = make33406(env);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F25832 · complete
  function make25832(env) {
    return H.capture(function complete(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = arg1;
      r3 = r2.detach;
      r3 = Reflect.apply(r3, r2, []);
      r3 = r1[1];
      if (!(!(r3 === r2))) {
        r3 = arg2;
        if (r3) {
          r3 = r2.controller;
          r3 = r3.signal;
          r3 = r3.aborted;
          if (!(r3)) {
            r3 = r2.fresh;
            if (r3) {
              r2 = r2.freshRevision;
              r1[3] = r2;
            }
          }
        }
        r0 = null;
        r1[1] = r0;
        r0 = true;
        return r0;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F25833 · cancel
  function make25833(env) {
    return H.capture(function cancel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r4 = env;
      r1 = r4[0];
      r0 = 1;
      r0 = r1 + r0;
      r4[0] = r0;
      r3 = r4[1];
      r2 = null;
      r4[1] = r2;
      if (!(r3 == r2)) {
        r4 = r3.controller;
        r3 = r4.abort;
        r3 = Reflect.apply(r3, r4, []);
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F25834
  function make25834(env) {
    return H.capture(function fn25834(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg2;
      scope[1] = arg3;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make33407(scope));
    }, env);
  }

  // F33403 · abort
  function make33403(env) {
    return H.capture(function abort() {
      const value = env[3];
      value.cancelled = true;
      const value2 = env[1];
      const get_abort = value2.abort;
      Reflect.apply(get_abort, value2, []);
      return void 0;
    }, env);
  }

  // F33404 · detach
  function make33404(env) {
    return H.capture(function detach() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r1 = r2[0];
      r5 = r1.signal;
      r0 = null;
      r0 = r5 == r0;
      r1 = void 0;
      if (!(r0)) {
        r4 = r5.removeEventListener;
        r3 = r2[2];
        r2 = "abort";
        r1 = Reflect.apply(r4, r5, [r2, r3]);
      }
      return r1;
    }, env);
  }

  // F33405
  function make33405(env) {
    return H.capture(function fn33405() {
      const scope = H.scope(env);
      scope[8] = 0;
      scope[9] = 0;
      scope[6] = 0;
      return H.generator(make37235(scope));
    }, env);
  }

  // F33406
  function make33406(env) {
    return H.capture(function fn33406() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make37236(scope));
    }, env);
  }

  // F33407 · ?anon_0_
  function make33407(env) {
    return H.capture(function fn33407(arg1, arg2, arg3) {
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
              if (r0 === r4) { block = 373; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 336; continue; }
              handler = 325;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 182; continue; }
              r5 = 1;
              if (r3 === r5) { block = 173; continue; }
              if (r3 === r4) { block = 154; continue; }
              r5 = r1[2];
              r5[0] = r0;
              r9 = void 0;
              r7 = make37238(r9);
              r5[1] = r7;
              r8 = r5[1];
              r7 = r5[0];
              r7 = r7[0];
              r8 = Reflect.apply(r8, r9, [r7]);
              r7 = [];
              r7[0] = r8;
              r8 = r5[1];
              r5 = r5[0];
              r5 = r5[1];
              r5 = Reflect.apply(r8, r9, [r5]);
              r7[1] = r5;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 154:
              handler = 325;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 173:
              handler = 325;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 182:
              handler = 325;
              r5 = 1;
              if (r3 === r5) { block = 316; continue; }
              if (r3 === r4) { block = 297; continue; }
              r8 = H.scope(null);
              r1[2] = r8;
              r7 = r1[0];
              r12 = r1[1];
              r11 = void 0;
              r8[0] = r11;
              r8[1] = r11;
              r10 = make37237(r11);
              r8 = globalThis;
              r9 = H.globalValue("Promise");
              r8 = r9.allSettled;
              r13 = Reflect.apply(r10, r11, [r7]);
              r7 = [];
              r7[0] = r13;
              r10 = Reflect.apply(r10, r11, [r12]);
              r7[1] = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 297:
              handler = 325;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 316:
              handler = 325;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 325:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 336:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 371; continue; }
              if (r3 === r4) { block = 359; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 359:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 371:
              handler = -1;
              throw r0;
            case 373:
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

  // F37235 · ?anon_0_
  function make37235(env) {
    return H.capture(function fn37235() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[9];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1085; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r21 = r2;
              r7 = 3;
              r5 = 1;
              r20 = 0;
              r19 = globalThis;
              r18 = 4;
              r17 = "iterator.next() did not return an object";
              r16 = void 0;
              r15 = Symbol;
              r14 = "iterator is not an object";
              r13 = env.p;
              r12 = r13.p;
              r11 = "iterator.return() did not return an object";
              r10 = "return";
              r9 = "iterator.throw() did not return an object";
              r8 = "throw";
              if (r21 === r7) { block = 1051; continue; }
            case 93:
              handler = 1003;
              r2 = r4;
              r1[9] = r4;
              r21 = r1[8];
              if (r20 === r21) { block = 563; continue; }
              if (r5 === r21) { block = 413; continue; }
              if (r4 === r21) { block = 298; continue; }
              if (r7 === r21) { block = 255; continue; }
              if (r3 === r5) { block = 246; continue; }
              if (r3 === r4) { block = 193; continue; }
              r1[6] = r20;
              r21 = r1[4];
              r22 = r1[5];
              r22 = r22.p;
              r23 = r22[4];
              r22 = r23.delete;
              r21 = r21[1];
              r21 = Reflect.apply(r22, r23, [r21]);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 193:
              handler = 1003;
              r1[6] = r20;
              r21 = r1[4];
              r22 = r1[5];
              r22 = r22.p;
              r23 = r22[4];
              r22 = r23.delete;
              r21 = r21[1];
              r21 = Reflect.apply(r22, r23, [r21]);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 246:
              handler = 1003;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 255:
              handler = 1003;
              r22 = r1[4];
              r23 = r1[5];
              r21 = r1[7];
              r6 = r21;
              r1[6] = r20;
              r23 = r23.p;
              r24 = r23[4];
              r23 = r24.delete;
              r22 = r22[1];
              r22 = Reflect.apply(r23, r24, [r22]);
              throw r21;
            case 298:
              handler = 1003;
              r27 = r1[3];
              r23 = r1[7];
              r6 = r23;
              r1[6] = r20;
              r26 = r8;
              r22 = H.method(r27, r26);
              if (r22 === r16) { block = 373; continue; }
              r21 = r1[3];
              r21 = Reflect.apply(r22, r21, [r23]);
              r27 = r21;
              r26 = r9;
              r22 = H.verify(r27, r26);
              r22 = r21.done;
              if (r22) { block = 364; continue; }
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              return r21;
            case 364:
              handler = 1003;
              r1[1] = r21;
              block = 755; continue;
            case 373:
              handler = 1003;
              r27 = r1[3];
              r26 = r10;
              r22 = H.method(r27, r26);
              if (r22 === r16) { block = 403; continue; }
              r21 = r1[3];
              r27 = Reflect.apply(r22, r21, []);
              r26 = r11;
              r21 = H.verify(r27, r26);
            case 403:
              handler = 1003;
              r27 = "yield* delegate must have a .throw() method";
              r21 = H.invalid(r27);
            case 413:
              handler = 1003;
              r1[6] = r5;
              if (r3 === r5) { block = 554; continue; }
              r1[0] = r0;
              if (r3 === r4) { block = 444; continue; }
              r1[6] = r20;
              r23 = r0;
              block = 707; continue;
            case 444:
              handler = 1003;
              r1[0] = r0;
              r1[6] = r20;
              r27 = r1[3];
              r26 = r10;
              r24 = H.method(r27, r26);
              if (r24 === r16) { block = 535; continue; }
              r22 = r1[3];
              r21 = r1[0];
              r21 = Reflect.apply(r24, r22, [r21]);
              r27 = r21;
              r26 = r11;
              r22 = H.verify(r27, r26);
              r22 = r21.done;
              if (r22) { block = 511; continue; }
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              return r21;
            case 511:
              handler = 1003;
              r22 = r21.value;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r22;
              return r21;
            case 535:
              handler = 1003;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 554:
              handler = 1003;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 563:
              handler = 1003;
              if (r3 === r5) { block = 994; continue; }
              if (r3 === r4) { block = 975; continue; }
              r1[5] = r13;
              r22 = H.scope(r13);
              r1[4] = r22;
              r22[1] = r16;
              r21 = make38512(r22);
              r22[0] = r21;
              r21 = r12[4];
              r21 = r21.size;
              if (!(r21 >= r4)) { block = 821; continue; }
              r22 = r12[1];
              r21 = r13[0];
              if (!(r22 === r21)) { block = 821; continue; }
              r21 = r13[0];
              r21 = r21.cancelled;
              if (r21) { block = 821; continue; }
            case 652:
              handler = 1003;
              r21 = r1[4];
              r21 = r21[0];
              r22 = Reflect.apply(r21, r16, []);
              r21 = r15.iterator;
              r21 = r22[r21];
              r21 = Reflect.apply(r21, r22, []);
              r1[3] = r21;
              r27 = r21;
              r26 = r14;
              r22 = H.verify(r27, r26);
              r21 = r21.next;
              r1[2] = r21;
              r1[0] = r16;
              r23 = void 0;
            case 707:
              handler = 1003;
              r22 = r1[2];
              r21 = r1[3];
              r21 = Reflect.apply(r22, r21, [r23]);
              r27 = r21;
              r26 = r17;
              r22 = H.verify(r27, r26);
              r1[1] = r21;
              r22 = r21.done;
              if (r22) { block = 755; continue; }
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              return r21;
            case 755:
              handler = 1003;
              r21 = r1[1];
              r21 = r21.value;
              r21 = r1[5];
              r21 = r21.p;
              r21 = r21[4];
              r21 = r21.size;
              if (!(r21 >= r4)) { block = 821; continue; }
              r21 = r1[5];
              r22 = r21.p;
              r23 = r22[1];
              r22 = r21[0];
              if (!(r23 === r22)) { block = 821; continue; }
              r21 = r21[0];
              r21 = r21.cancelled;
              if (!r21) { block = 652; continue; }
            case 821:
              handler = 1003;
              r21 = r1[5];
              r22 = r21.p;
              r23 = r22[1];
              r22 = r21[0];
              if (!(r23 === r22)) { block = 956; continue; }
              r21 = r21[0];
              r21 = r21.cancelled;
              if (r21) { block = 956; continue; }
              r21 = r1[4];
              r22 = r1[5];
              r24 = H.globalValue("Promise");
              r23 = r24.resolve;
              r25 = Reflect.apply(r23, r24, []);
              r24 = r25.then;
              r23 = r22[1];
              r23 = Reflect.apply(r24, r25, [r23]);
              r21[1] = r23;
              r22 = r22.p;
              r23 = r22[4];
              r22 = r23.add;
              r21 = r21[1];
              r21 = Reflect.apply(r22, r23, [r21]);
              r21 = r1[4];
              r1[6] = r4;
              r22 = r21[1];
              r1[8] = r18;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 956:
              handler = 1003;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: void 0, done: true};
              return r21;
            case 975:
              handler = 1003;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 994:
              handler = 1003;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1003:
              handler = -1;
              r21 = caught;
              r6 = r21;
              r1[7] = r21;
              r21 = r1[6];
              if (r20 === r21) { block = 1042; continue; }
              if (r5 === r21) { block = 1033; continue; }
              r1[8] = r7;
              block = 93; continue;
            case 1033:
              handler = -1;
              r1[8] = r4;
              block = 93; continue;
            case 1042:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 1051:
              handler = -1;
              if (r3 === r5) { block = 1083; continue; }
              if (r3 === r4) { block = 1071; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1071:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1083:
              handler = -1;
              throw r0;
            case 1085:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
              r27 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r27);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37236 · ?anon_0_
  function make37236(env) {
    return H.capture(function fn37236() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 313; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 276; continue; }
              handler = 265;
              r2 = r4;
              r1[2] = r4;
              r5 = r1[1];
              r10 = 0;
              if (r10 === r5) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r5 = r1[0];
              r5 = r5[4];
              r5 = r5.size;
              if (r5 > r10) { block = 167; continue; }
              block = 148; continue;
            case 86:
              handler = 265;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 265;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 114:
              handler = 265;
              r5 = 1;
              if (r3 === r5) { block = 256; continue; }
              if (r3 === r4) { block = 237; continue; }
              r5 = env.p;
              r1[0] = r5;
              r5 = r5[4];
              r5 = r5.size;
              if (r5 > r10) { block = 167; continue; }
            case 148:
              handler = 265;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 167:
              handler = 265;
              r5 = r1[0];
              r7 = globalThis;
              r8 = H.globalValue("Promise");
              r7 = r8.allSettled;
              r12 = r5[4];
              r5 = [];
              r13 = r5;
              r11 = 0;
              r9 = H.append(r13, r12, r11);
              r7 = Reflect.apply(r7, r8, [r5]);
              r5 = 1;
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 237:
              handler = 265;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 256:
              handler = 265;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 265:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 276:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 311; continue; }
              if (r3 === r4) { block = 299; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 299:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 311:
              handler = -1;
              throw r0;
            case 313:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37237 · read
  function make37237(env) {
    return H.capture(function read(arg1) {
      const global_Promise = H.globalValue("Promise");
      const get_resolve = global_Promise.resolve;
      const value = Reflect.apply(get_resolve, global_Promise, []);
      const get_then = value.then;
      return Reflect.apply(get_then, value, [arg1]);
    }, env);
  }

  // F37238 · settle
  function make37238(env) {
    return H.capture(function settle(arg1) {
      var r0, r1, r2;
      r2 = arg1;
      r1 = r2.status;
      r0 = "fulfilled";
      if (!(r1 === r0)) {
        r0 = {ok: false, error: null};
        r1 = r2.reason;
        r0.error = r1;
      } else {
        r1 = {ok: true, page: null};
        r2 = r2.value;
        r1.page = r2;
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F38512 · _loop
  function make38512(env) {
    return H.capture(function _loop() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make39031(scope));
    }, env);
  }

  // F39031 · _loop
  function make39031(env) {
    return H.capture(function _loop() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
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
              if (r0 === r4) { block = 583; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = env.p;
              r12 = void 0;
              r11 = globalThis;
              r10 = r13.p;
              r9 = "abort";
              r8 = r13.p.p;
              if (r15 === r7) { block = 549; continue; }
            case 63:
              handler = 514;
              r2 = r4;
              r1[5] = r4;
              r15 = r1[4];
              if (r14 === r15) { block = 296; continue; }
              if (r5 === r15) { block = 240; continue; }
              if (r3 === r5) { block = 231; continue; }
              if (r3 === r4) { block = 165; continue; }
              r1[3] = r14;
              r15 = r1[0];
              r16 = r1[1];
              r16 = r16.p;
              r16 = r16[0];
              r16 = r16.controller;
              r17 = r16.signal;
              r16 = r17.removeEventListener;
              r15 = r15[0];
              r15 = Reflect.apply(r16, r17, [r9, r15]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 165:
              handler = 514;
              r1[3] = r14;
              r15 = r1[0];
              r16 = r1[1];
              r16 = r16.p;
              r16 = r16[0];
              r16 = r16.controller;
              r17 = r16.signal;
              r16 = r17.removeEventListener;
              r15 = r15[0];
              r15 = Reflect.apply(r16, r17, [r9, r15]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 231:
              handler = 514;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 240:
              handler = 514;
              r16 = r1[0];
              r17 = r1[1];
              r15 = r1[2];
              r6 = r15;
              r1[3] = r14;
              r17 = r17.p;
              r17 = r17[0];
              r17 = r17.controller;
              r18 = r17.signal;
              r17 = r18.removeEventListener;
              r16 = r16[0];
              r16 = Reflect.apply(r17, r18, [r9, r16]);
              throw r15;
            case 296:
              handler = 514;
              if (r3 === r5) { block = 505; continue; }
              if (r3 === r4) { block = 486; continue; }
              r1[1] = r13;
              r16 = H.scope(null);
              r1[0] = r16;
              r16[0] = r12;
              r17 = H.globalValue("Promise");
              r20 = void 0;
              r24 = make39228(r16);
              r25 = r20;
              r15 = Reflect.construct(r17, [r24]);
              r17 = r10[0];
              r17 = r17.controller;
              r19 = r17.signal;
              r18 = r19.addEventListener;
              r17 = r16[0];
              r16 = {once: true};
              r16 = Reflect.apply(r18, r19, [r9, r17, r16]);
              r1[3] = r5;
              r17 = H.globalValue("Promise");
              r16 = r17.race;
              r23 = r8[4];
              r21 = [];
              r24 = r21;
              r22 = 0;
              r18 = H.append(r24, r23, r22);
              r19 = r21.map;
              r18 = make39229(r12);
              r19 = Reflect.apply(r19, r21, [r18]);
              r18 = r19.concat;
              r15 = H.isObject(r15) ? r15 : r20;
              r15 = Reflect.apply(r18, r19, [r15]);
              r16 = Reflect.apply(r16, r17, [r15]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 486:
              handler = 514;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 505:
              handler = 514;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 514:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[2] = r15;
              r15 = r1[3];
              if (r14 === r15) { block = 540; continue; }
              r1[4] = r5;
              block = 63; continue;
            case 540:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 549:
              handler = -1;
              if (r3 === r5) { block = 581; continue; }
              if (r3 === r4) { block = 569; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 569:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 581:
              handler = -1;
              throw r0;
            case 583:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r24 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r24);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F39228
  function make39228(env) {
    return H.capture(function fn39228(arg1) {
      env[0] = arg1;
      return void 0;
    }, env);
  }

  // F39229
  function make39229(env) {
    return H.capture(function fn39229(arg1) {
      const get_catch = arg1.catch;
      const value = make39295(void 0);
      return Reflect.apply(get_catch, arg1, [value]);
    }, env);
  }

  // F39295
  function make39295(env) {
    return H.capture(function fn39295() {
      return void 0;
    }, env);
  }

  return make2160(void 0);
};
