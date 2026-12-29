// Metro 718 · EventEmitter
module.exports = function(H) {
  // F719
  function make719(env) {
    return H.capture(function module718(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = H.scope(env);
      r1 = void 0;
      r2 = make6596(r1);
      r5[2] = r2;
      r3 = make6597(r1);
      r5[3] = r3;
      r6 = globalThis;
      r3 = H.globalValue("Object");
      r3 = r3.prototype;
      r3 = r3.hasOwnProperty;
      r5[0] = r3;
      r3 = "~";
      r5[1] = r3;
      r4 = H.globalValue("Object");
      r7 = r4.create;
      r4 = r3;
      if (r7) {
        r7 = H.globalValue("Object");
        r6 = r7.create;
        r0 = null;
        r6 = Reflect.apply(r6, r7, [r0]);
        r2.prototype = r6;
        r2 = r2.prototype;
        r2 = H.objectOf(r2);
        r2 = r2.__proto__;
        r4 = r3;
        if (!(r2)) {
          r0 = false;
          r5[1] = r0;
          r4 = false;
        }
      }
      r3 = moduleRecord;
      r2 = make6598(r5);
      r7 = r2.prototype;
      r6 = make6599(r5);
      r7.eventNames = r6;
      r7 = r2.prototype;
      r6 = make6600(r5);
      r7.listeners = r6;
      r7 = r2.prototype;
      r6 = make6601(r5);
      r7.listenerCount = r6;
      r7 = r2.prototype;
      r6 = make6602(r5);
      r7.emit = r6;
      r7 = r2.prototype;
      r6 = make6603(r5);
      r7.on = r6;
      r7 = r2.prototype;
      r6 = make6604(r5);
      r7.once = r6;
      r7 = r2.prototype;
      r6 = make6605(r5);
      r7.removeListener = r6;
      r6 = r2.prototype;
      r5 = make6606(r5);
      r6.removeAllListeners = r5;
      r6 = r2.prototype;
      r5 = r2.prototype;
      r5 = r5.removeListener;
      r6.off = r5;
      r6 = r2.prototype;
      r5 = r2.prototype;
      r5 = r5.on;
      r6.addListener = r5;
      r2.prefixed = r4;
      r2.EventEmitter = r2;
      if (!(typeof r3 === "undefined")) {
        r3.exports = r2;
      }
      return r1;
    }, env);
  }

  // F6596 · Events
  function make6596(env) {
    return H.capture(function Events() {
      "use strict";
      return void 0;
    }, env);
  }

  // F6597 · EE
  function make6597(env) {
    return H.capture(function EE(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3;
      r2 = this;
      r1 = arg3;
      r3 = arg1;
      r2.fn = r3;
      r3 = arg2;
      r2.context = r3;
      if (!(r1)) {
        r1 = false;
      }
      r2.once = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F6598 · EventEmitter
  function make6598(env) {
    return H.capture(function EventEmitter() {
      "use strict";
      const value = env[2];
      const get_prototype = value.prototype;
      const value2 = H.objectOf(get_prototype);
      this._events = value2;
      this._eventsCount = 0;
      return void 0;
    }, env);
  }

  // F6599 · eventNames
  function make6599(env) {
    return H.capture(function eventNames() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = this;
            r8 = env;
            r3 = [];
            r5 = r4._eventsCount;
            r0 = 0;
            if (r5 === r0) { block = 166; continue; }
            r7 = r4._events;
            r5 = r7;
            r0 = 1;
            r6 = H.keys(r5); r1 = 0; r2 = r6 && r6.length;
            if (r6 === void 0) { block = 118; continue; }
          case 45:
            r4 = r6[r1++];
            if (r4 === void 0) { block = 118; continue; }
            r12 = r4;
            r10 = r8[0];
            r9 = r10.call;
            if (r9 === Function.prototype.call) { block = 78; continue; }
            r9 = Reflect.apply(r9, r10, [r7, r12]);
            block = 83; continue;
          case 78:
            r9 = Reflect.apply(r10, r7, [r12]);
          case 83:
            if (!r9) { block = 45; continue; }
            r10 = r3.push;
            r11 = r8[1];
            r9 = r12;
            if (!r11) { block = 111; continue; }
            r11 = r12.slice;
            r9 = Reflect.apply(r11, r12, [r0]);
          case 111:
            r9 = Reflect.apply(r10, r3, [r9]);
            block = 45; continue;
          case 118:
            r4 = globalThis;
            r5 = H.globalValue("Object");
            r5 = r5.getOwnPropertySymbols;
            if (r5) { block = 137; continue; }
            return r3;
          case 137:
            r5 = r3.concat;
            r6 = H.globalValue("Object");
            r4 = r6.getOwnPropertySymbols;
            r4 = Reflect.apply(r4, r6, [r7]);
            r4 = Reflect.apply(r5, r3, [r4]);
            return r4;
          case 166:
            return r3;
        }
      }
    }, env);
  }

  // F6600 · listeners
  function make6600(env) {
    return H.capture(function listeners(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r4 = env;
            r4 = r4[1];
            r5 = r6;
            if (!r4) { block = 20; continue; }
            r5 = r4 + r6;
          case 20:
            r4 = this;
            r4 = r4._events;
            r4 = r4[r5];
            if (r4) { block = 42; continue; }
            r5 = [];
            return r5;
          case 42:
            r5 = r4.fn;
            if (r5) { block = 118; continue; }
            r6 = r4.length;
            r5 = globalThis;
            r5 = H.globalValue("Array");
            r7 = void 0;
            r9 = r7;
            r8 = r6;
            r5 = Reflect.construct(r5, [r8]);
            r5 = H.isObject(r5) ? r5 : r7;
            r0 = 0;
            r3 = r0 < r6;
            r1 = 1;
            if (!r3) { block = 116; continue; }
          case 94:
            r7 = r4[r0];
            r7 = r7.fn;
            r5[r0] = r7;
            r0 = r0 + r1;
            if (r0 < r6) { block = 94; continue; }
          case 116:
            return r5;
          case 118:
            r5 = r4.fn;
            r4 = [];
            r4[0] = r5;
            return r4;
        }
      }
    }, env);
  }

  // F6601 · listenerCount
  function make6601(env) {
    return H.capture(function listenerCount(arg1) {
      "use strict";
      var r0, r1, r2, r3;
      r3 = arg1;
      r1 = env;
      r1 = r1[1];
      r2 = r3;
      if (r1) {
        r2 = r1 + r3;
      }
      r1 = this;
      r1 = r1._events;
      r1 = r1[r2];
      if (!(r1)) {
        r0 = 0;
        return r0;
      }
      r2 = r1.fn;
      if (!(r2)) {
        r1 = r1.length;
        return r1;
      }
      r0 = 1;
      return r0;
    }, env);
  }

  // F6602 · emit
  function make6602(env) {
    return H.capture(function emit(arg1, arg2, arg3, arg4, arg5, arg6) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = void 0;
            r20 = arg1;
            r11 = env;
            r11 = r11[1];
            r12 = r20;
            if (!r11) { block = 22; continue; }
            r12 = r11 + r20;
          case 22:
            r19 = this;
            r11 = r19._events;
            r11 = r11[r12];
            if (r11) { block = 42; continue; }
            r8 = false;
            return r8;
          case 42:
            r14 = arg2;
            r15 = arg3;
            r16 = arg4;
            r11 = r19._events;
            r11 = r11[r12];
            r12 = r13;
            r12 = arguments.length;
            r17 = r11.fn;
            if (r17) { block = 527; continue; }
            r21 = r11.length;
            r5 = 0;
            r10 = r5 < r21;
            r1 = 1;
            r18 = globalThis;
            r7 = 4;
            r6 = 3;
            r4 = 2;
            r17 = void 0;
            if (!r10) { block = 702; continue; }
          case 112:
            r22 = r11[r5];
            r22 = r22.once;
            r2 = r5;
            r23 = r17;
            if (!r22) { block = 161; continue; }
            r24 = r19.removeListener;
            r22 = r11[r2];
            r31 = r22.fn;
            r33 = r19;
            r32 = r20;
            r30 = void 0;
            r29 = true;
            r22 = Reflect.apply(r24, r33, [r32, r31, r30, r29]);
          case 161:
            if (r1 === r12) { block = 462; continue; }
            if (r4 === r12) { block = 412; continue; }
            if (r6 === r12) { block = 360; continue; }
            if (r7 === r12) { block = 289; continue; }
            r22 = r23;
            if (r23) { block = 253; continue; }
            r24 = H.globalValue("Array");
            r32 = r12 - r1;
            r25 = void 0;
            r33 = r25;
            r24 = Reflect.construct(r24, [r32]);
            r24 = H.isObject(r24) ? r24 : r25;
            r10 = r1 < r12;
            r0 = r1;
            r22 = r24;
            if (!r10) { block = 253; continue; }
          case 230:
            r25 = arguments[r0];
            r3 = r0 - r1;
            r24[r3] = r25;
            r0 = r0 + r1;
            r22 = r24;
            if (r0 < r12) { block = 230; continue; }
          case 253:
            r24 = r11[r2];
            r26 = r24.fn;
            r25 = r26.apply;
            r24 = r11[r2];
            r24 = r24.context;
            r24 = Reflect.apply(r25, r26, [r24, r22]);
            block = 508; continue;
          case 289:
            r24 = r11[r2];
            r25 = r24.fn;
            r26 = r25.call;
            r24 = r11[r2];
            r24 = r24.context;
            if (r26 === Function.prototype.call) { block = 345; continue; }
            r33 = r25;
            r32 = r24;
            r31 = r14;
            r30 = r15;
            r29 = r16;
            r26 = Reflect.apply(r26, r33, [r32, r31, r30, r29]);
            r22 = r23;
            block = 508; continue;
          case 345:
            r24 = Reflect.apply(r25, r24, [r14, r15, r16]);
            r22 = r23;
            block = 508; continue;
          case 360:
            r24 = r11[r2];
            r25 = r24.fn;
            r26 = r25.call;
            r24 = r11[r2];
            r24 = r24.context;
            if (r26 === Function.prototype.call) { block = 401; continue; }
            r26 = Reflect.apply(r26, r25, [r24, r14, r15]);
            r22 = r23;
            block = 508; continue;
          case 401:
            r24 = Reflect.apply(r25, r24, [r14, r15]);
            r22 = r23;
            block = 508; continue;
          case 412:
            r24 = r11[r2];
            r25 = r24.fn;
            r26 = r25.call;
            r24 = r11[r2];
            r24 = r24.context;
            if (r26 === Function.prototype.call) { block = 452; continue; }
            r26 = Reflect.apply(r26, r25, [r24, r14]);
            r22 = r23;
            block = 508; continue;
          case 452:
            r24 = Reflect.apply(r25, r24, [r14]);
            r22 = r23;
            block = 508; continue;
          case 462:
            r24 = r11[r2];
            r25 = r24.fn;
            r26 = r25.call;
            r24 = r11[r2];
            r24 = r24.context;
            if (r26 === Function.prototype.call) { block = 501; continue; }
            r26 = Reflect.apply(r26, r25, [r24]);
            r22 = r23;
            block = 508; continue;
          case 501:
            r24 = Reflect.apply(r25, r24, []);
            r22 = r23;
          case 508:
            r5 = r2 + r1;
            r17 = r22;
            if (r5 < r21) { block = 112; continue; }
            block = 702; continue;
          case 527:
            r17 = r11.once;
            if (!r17) { block = 562; continue; }
            r18 = r19.removeListener;
            r31 = r11.fn;
            r29 = true;
            r33 = r19;
            r32 = r20;
            r30 = void 0;
            r17 = Reflect.apply(r18, r33, [r32, r31, r30, r29]);
          case 562:
            r6 = 1;
            if (r6 === r12) { block = 982; continue; }
            r4 = 2;
            if (r4 === r12) { block = 944; continue; }
            r4 = 3;
            if (r4 === r12) { block = 904; continue; }
            r4 = 4;
            if (r4 === r12) { block = 851; continue; }
            r17 = arg5;
            r4 = 5;
            if (r4 === r12) { block = 783; continue; }
            r4 = 6;
            if (r4 === r12) { block = 706; continue; }
            r18 = globalThis;
            r18 = H.globalValue("Array");
            r32 = r12 - r6;
            r19 = void 0;
            r33 = r19;
            r18 = Reflect.construct(r18, [r32]);
            r19 = H.isObject(r18) ? r18 : r19;
            r8 = r6 < r12;
            r4 = r6;
            if (!r8) { block = 679; continue; }
          case 659:
            r18 = arguments[r4];
            r7 = r4 - r6;
            r19[r7] = r18;
            r4 = r4 + r6;
            if (r4 < r12) { block = 659; continue; }
          case 679:
            r18 = r11.fn;
            r13 = r18.apply;
            r12 = r11.context;
            r12 = Reflect.apply(r13, r18, [r12, r19]);
          case 702:
            r8 = true;
            return r8;
          case 706:
            r18 = arg6;
            r13 = r11.fn;
            r19 = r13.call;
            r12 = r11.context;
            if (r19 === Function.prototype.call) { block = 757; continue; }
            r33 = r13;
            r32 = r12;
            r31 = r14;
            r30 = r15;
            r29 = r16;
            r28 = r17;
            r27 = r18;
            r19 = Reflect.apply(r19, r33, [r32, r31, r30, r29, r28, r27]);
            block = 779; continue;
          case 757:
            r33 = r12;
            r32 = r14;
            r31 = r15;
            r30 = r16;
            r29 = r17;
            r28 = r18;
            r12 = Reflect.apply(r13, r33, [r32, r31, r30, r29, r28]);
          case 779:
            r8 = true;
            return r8;
          case 783:
            r13 = r11.fn;
            r18 = r13.call;
            r12 = r11.context;
            if (r18 === Function.prototype.call) { block = 828; continue; }
            r33 = r13;
            r32 = r12;
            r31 = r14;
            r30 = r15;
            r29 = r16;
            r28 = r17;
            r18 = Reflect.apply(r18, r33, [r32, r31, r30, r29, r28]);
            block = 847; continue;
          case 828:
            r33 = r12;
            r32 = r14;
            r31 = r15;
            r30 = r16;
            r29 = r17;
            r12 = Reflect.apply(r13, r33, [r32, r31, r30, r29]);
          case 847:
            r8 = true;
            return r8;
          case 851:
            r13 = r11.fn;
            r17 = r13.call;
            r12 = r11.context;
            if (r17 === Function.prototype.call) { block = 893; continue; }
            r33 = r13;
            r32 = r12;
            r31 = r14;
            r30 = r15;
            r29 = r16;
            r17 = Reflect.apply(r17, r33, [r32, r31, r30, r29]);
            block = 900; continue;
          case 893:
            r12 = Reflect.apply(r13, r12, [r14, r15, r16]);
          case 900:
            r8 = true;
            return r8;
          case 904:
            r13 = r11.fn;
            r16 = r13.call;
            r12 = r11.context;
            if (r16 === Function.prototype.call) { block = 934; continue; }
            r16 = Reflect.apply(r16, r13, [r12, r14, r15]);
            block = 940; continue;
          case 934:
            r12 = Reflect.apply(r13, r12, [r14, r15]);
          case 940:
            r8 = true;
            return r8;
          case 944:
            r13 = r11.fn;
            r15 = r13.call;
            r12 = r11.context;
            if (r15 === Function.prototype.call) { block = 973; continue; }
            r15 = Reflect.apply(r15, r13, [r12, r14]);
            block = 978; continue;
          case 973:
            r12 = Reflect.apply(r13, r12, [r14]);
          case 978:
            r8 = true;
            return r8;
          case 982:
            r12 = r11.fn;
            r13 = r12.call;
            r11 = r11.context;
            if (r13 === Function.prototype.call) { block = 1010; continue; }
            r13 = Reflect.apply(r13, r12, [r11]);
            block = 1014; continue;
          case 1010:
            r11 = Reflect.apply(r12, r11, []);
          case 1014:
            r8 = true;
            return r8;
        }
      }
    }, env);
  }

  // F6603 · on
  function make6603(env) {
    return H.capture(function on(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r6 = arg2;
      if (!(!(typeof r6 === "function"))) {
        r1 = this;
        r2 = env;
        r4 = arg3;
        r5 = r2[3];
        if (!(r4)) {
          r4 = r1;
        }
        r3 = arg1;
        r5 = r5.prototype;
        r5 = H.objectOf(r5);
        r5.fn = r6;
        r5.context = r4;
        r0 = false;
        r5.once = r0;
        r2 = r2[1];
        r4 = r3;
        if (r2) {
          r4 = r2 + r3;
        }
        r2 = r1._events;
        r3 = r2[r4];
        r2 = r1._events;
        if (!(r3)) {
          r2[r4] = r5;
          r3 = r1._eventsCount;
          r3 = H.inc(r3);
          r1._eventsCount = r3;
        } else {
          r2 = r2[r4];
          r2 = r2.fn;
          r3 = r1._events;
          if (!(r2)) {
            r6 = r3[r4];
            r2 = r6.push;
            r2 = Reflect.apply(r2, r6, [r5]);
          } else {
            r2 = r1._events;
            r6 = r2[r4];
            r2 = [];
            r2[0] = r6;
            r2[1] = r5;
            r3[r4] = r2;
          }
        }
        return r1;
      }
      r1 = globalThis;
      r3 = H.globalValue("TypeError");
      r2 = void 0;
      r7 = "The listener must be a function";
      r8 = r2;
      r1 = Reflect.construct(r3, [r7]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F6604 · once
  function make6604(env) {
    return H.capture(function once(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r6 = arg2;
      if (!(!(typeof r6 === "function"))) {
        r1 = this;
        r2 = env;
        r4 = arg3;
        r5 = r2[3];
        if (!(r4)) {
          r4 = r1;
        }
        r3 = arg1;
        r5 = r5.prototype;
        r5 = H.objectOf(r5);
        r5.fn = r6;
        r5.context = r4;
        r0 = true;
        r5.once = r0;
        r2 = r2[1];
        r4 = r3;
        if (r2) {
          r4 = r2 + r3;
        }
        r2 = r1._events;
        r3 = r2[r4];
        r2 = r1._events;
        if (!(r3)) {
          r2[r4] = r5;
          r3 = r1._eventsCount;
          r3 = H.inc(r3);
          r1._eventsCount = r3;
        } else {
          r2 = r2[r4];
          r2 = r2.fn;
          r3 = r1._events;
          if (!(r2)) {
            r6 = r3[r4];
            r2 = r6.push;
            r2 = Reflect.apply(r2, r6, [r5]);
          } else {
            r2 = r1._events;
            r6 = r2[r4];
            r2 = [];
            r2[0] = r6;
            r2[1] = r5;
            r3[r4] = r2;
          }
        }
        return r1;
      }
      r1 = globalThis;
      r3 = H.globalValue("TypeError");
      r2 = void 0;
      r7 = "The listener must be a function";
      r8 = r2;
      r1 = Reflect.construct(r3, [r7]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F6605 · removeListener
  function make6605(env) {
    return H.capture(function removeListener(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r7 = arg1;
            r5 = r6[1];
            r8 = r7;
            if (!r5) { block = 20; continue; }
            r8 = r5 + r7;
          case 20:
            r5 = this;
            r7 = r5._events;
            r7 = r7[r8];
            if (r7) { block = 38; continue; }
            return r5;
          case 38:
            r12 = arg2;
            if (r12) { block = 98; continue; }
            r7 = r5._eventsCount;
            r7 = H.dec(r7);
            r5._eventsCount = r7;
            r2 = 0;
            if (r7 === r2) { block = 78; continue; }
            r7 = r5._events;
            r4 = delete r7[r8];
            block = 96; continue;
          case 78:
            r7 = r6[2];
            r7 = r7.prototype;
            r7 = H.objectOf(r7);
            r5._events = r7;
          case 96:
            return r5;
          case 98:
            r9 = arg3;
            r10 = arg4;
            r7 = r5._events;
            r7 = r7[r8];
            r11 = r7.fn;
            if (r11) { block = 312; continue; }
            r14 = [];
            r11 = r7.length;
            r3 = 0;
            r4 = r3 < r11;
            r2 = 1;
            r0 = 0;
            if (!r4) { block = 221; continue; }
          case 149:
            r13 = r7[r0];
            r13 = r13.fn;
            r1 = r0;
            if (!(r13 === r12)) { block = 199; continue; }
            if (!r10) { block = 182; continue; }
            r13 = r7[r1];
            r13 = r13.once;
            if (!r13) { block = 199; continue; }
          case 182:
            if (!r9) { block = 213; continue; }
            r13 = r7[r1];
            r13 = r13.context;
            if (r13 === r9) { block = 213; continue; }
          case 199:
            r15 = r14.push;
            r13 = r7[r1];
            r13 = Reflect.apply(r15, r14, [r13]);
          case 213:
            r0 = r1 + r2;
            if (r0 < r11) { block = 149; continue; }
          case 221:
            r11 = r14.length;
            if (r11) { block = 284; continue; }
            r11 = r5._eventsCount;
            r11 = H.dec(r11);
            r5._eventsCount = r11;
            if (r11 === r3) { block = 264; continue; }
            r11 = r5._events;
            r4 = delete r11[r8];
            block = 399; continue;
          case 264:
            r11 = r6[2];
            r11 = r11.prototype;
            r11 = H.objectOf(r11);
            r5._events = r11;
            block = 399; continue;
          case 284:
            r13 = r5._events;
            r15 = r14.length;
            r11 = r14;
            if (!(r15 === r2)) { block = 306; continue; }
            r11 = r14[0];
          case 306:
            r13[r8] = r11;
            block = 399; continue;
          case 312:
            r11 = r7.fn;
            if (!(r11 === r12)) { block = 399; continue; }
            if (!r10) { block = 334; continue; }
            r10 = r7.once;
            if (!r10) { block = 399; continue; }
          case 334:
            if (!r9) { block = 347; continue; }
            r7 = r7.context;
            if (!(r7 === r9)) { block = 399; continue; }
          case 347:
            r7 = r5._eventsCount;
            r7 = H.dec(r7);
            r5._eventsCount = r7;
            r2 = 0;
            if (r7 === r2) { block = 381; continue; }
            r7 = r5._events;
            r4 = delete r7[r8];
            block = 399; continue;
          case 381:
            r6 = r6[2];
            r6 = r6.prototype;
            r6 = H.objectOf(r6);
            r5._events = r6;
          case 399:
            return r5;
        }
      }
    }, env);
  }

  // F6606 · removeAllListeners
  function make6606(env) {
    return H.capture(function removeAllListeners(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6;
      r2 = this;
      r3 = env;
      r6 = arg1;
      if (!(r6)) {
        r4 = r3[2];
        r4 = r4.prototype;
        r4 = H.objectOf(r4);
        r2._events = r4;
        r0 = 0;
        r2._eventsCount = r0;
      } else {
        r4 = r3[1];
        r5 = r6;
        if (r4) {
          r5 = r4 + r6;
        }
        r4 = r2._events;
        r4 = r4[r5];
        if (r4) {
          r4 = r2._eventsCount;
          r4 = H.dec(r4);
          r2._eventsCount = r4;
          r0 = 0;
          if (!(r4 === r0)) {
            r4 = r2._events;
            r1 = delete r4[r5];
          } else {
            r3 = r3[2];
            r3 = r3.prototype;
            r3 = H.objectOf(r3);
            r2._events = r3;
          }
        }
      }
      return r2;
    }, env);
  }

  return make719(void 0);
};
